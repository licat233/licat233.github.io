import {test, expect} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
import path from 'node:path';

// This is a one-time PR regression check against the published Astro site.
// Release builds after merging intentionally skip the old-live comparison.
test('shared GlassSurface preserves live site card/header geometry and optics',async ({page})=>{
 test.skip(process.env.GITHUB_EVENT_NAME!=='pull_request','Baseline applies only before merge');
 test.setTimeout(150000);
 const live=await page.context().newPage();
 await page.emulateMedia({reducedMotion:'reduce',colorScheme:'light'});
 await live.emulateMedia({reducedMotion:'reduce',colorScheme:'light'});
 const cases=[
   {url:'/',items:['.site-header','.hero-cta.liquid-demo','.hero-resources','.phase-glass','.principle','.site-footer','#projects .project','#skills .skill-card']},
   {url:'/en/',items:['.site-header','.hero-resources','.phase-glass','.principle','#projects .project','#skills .skill-card']},
   {url:'/projects/',items:['.site-header','.site-section-card']},
   {url:'/skills/',items:['.site-header','.site-section-card']},
   {url:'/en/projects/',items:['.site-header','.site-section-card']},
   {url:'/en/skills/',items:['.site-header','.site-section-card']}
 ];
 const errors:string[]=[];
 const report:any[]=[];
 const attrs=async (p:typeof page,selectors:string[])=>p.evaluate((sels)=>{
  const obj:Record<string,object>={};
  for(const sel of sels){
   const el=document.querySelector<HTMLElement>(sel);
   if(!el){obj[sel]={missing:true};continue}
   const rec=el.getBoundingClientRect();
   const css=getComputedStyle(el);
   const filter=el.querySelector<HTMLElement>(':scope > .lg-glass-filter');
   const overlay=el.querySelector<HTMLElement>(':scope > .lg-glass-overlay');
   const specular=el.querySelector<HTMLElement>(':scope > .lg-glass-specular');
   obj[sel]={tag:el.tagName,top:Math.round(rec.top+scrollY),left:Math.round(rec.left),
    width:Math.round(rec.width),height:Math.round(rec.height),
    radius:css.borderRadius,background:css.backgroundColor,
    filter:filter?getComputedStyle(filter).backdropFilter:null,
    reflection:overlay?getComputedStyle(overlay).backgroundImage:null,
    highlight:specular?getComputedStyle(specular).boxShadow:null,
    layers:[filter,overlay,specular].every(Boolean)};
  }
  return obj;
 },selectors);
 try{
  for(const c of cases){
   const [a,b]=await Promise.all([
    live.goto('https://licat.xyz'+c.url,{waitUntil:'domcontentloaded',timeout:30000}),
    page.goto('http://127.0.0.1:4321'+c.url,{waitUntil:'domcontentloaded',timeout:30000})
   ]);
   expect(a?.status()).toBe(200);expect(b?.status()).toBe(200);
   await Promise.all([live.evaluate(()=>document.fonts.ready),page.evaluate(()=>document.fonts.ready)]);
   await Promise.all([live.waitForTimeout(120),page.waitForTimeout(120)]);
   const old=await attrs(live,c.items),cur=await attrs(page,c.items);
   // Compare actual breadcrumb heights; existing live site already has one.
   const crumbHeight=async (p:typeof page)=>p.evaluate(()=>{
     const el=document.querySelector<HTMLElement>('.seo-breadcrumbs');
     return el ? Math.round(el.getBoundingClientRect().height+parseFloat(getComputedStyle(el).marginTop)) : 0;
   });
   const breadcrumbOffset=await crumbHeight(page)-await crumbHeight(live);
   // Adding a featured project can increase the home Projects section height.
   // Compare downstream sections after accounting for that intentional content delta.
   const projectHeight=async(p:typeof page)=>p.locator('#projects')
     .evaluate(el=>Math.round(el.getBoundingClientRect().height));
   const projectHeightOffset=(c.url==='/'||c.url==='/en/')
     ? await projectHeight(page)-await projectHeight(live) : 0;
   // Adding a Skill changes the height of the home Skills section, just as adding a project does.
   const skillsHeight=async(p:typeof page)=>p.locator('#skills')
     .evaluate(el=>Math.round(el.getBoundingClientRect().height));
   const skillsHeightOffset=(c.url==='/'||c.url==='/en/')
     ? await skillsHeight(page)-await skillsHeight(live) : 0;
   // The new Useful shortcuts section intentionally shifts the existing journey
   // and later sections. Measure the inserted space including normal margins.
   const usefulOffset=async(p:typeof page)=>p.evaluate(()=>{
     const section=document.getElementById('useful');
     const journey=document.getElementById('journey');
     if(!section||!journey)return 0;
     const before=journey.getBoundingClientRect().top;
     const original=section.style.display;
     section.style.display='none';
     const without=journey.getBoundingClientRect().top;
     section.style.display=original;
     return Math.round(before-without);
   });
   const usefulHeightOffset=(c.url==='/'||c.url==='/en/')
     ? await usefulOffset(page)-await usefulOffset(live):0;
   // The home directory now includes a direct tools link; allow its actual wrapped height.
   const homeNavHeight=async(p:typeof page)=>p.locator('.home-section-nav').evaluate(el=>Math.round(el.getBoundingClientRect().height));
   const homeNavOffset=(c.url==='/'||c.url==='/en/')?await homeNavHeight(page)-await homeNavHeight(live):0;
   for(const selector of c.items){
     const reference=(old as any)[selector],after=(cur as any)[selector];
     if(reference.missing||after.missing){errors.push(c.url+': missing '+selector);continue}
     if(reference.tag!==after.tag||!after.layers)errors.push(c.url+': tag/optical layer mismatch '+selector);
     for(const dim of ['top','left','width','height']){
      // The approved common layout deliberately changes directory cards and footer height.
      // Their new geometry is covered by shared-layout.spec.ts; compare all unchanged surfaces.
      if(selector==='.site-section-card'||(selector==='.site-footer'&&dim==='height'))continue;
      const followsHomepageProjects=['#skills .skill-card','.phase-glass','.principle','.site-footer'].includes(selector);
      const expected=reference[dim]+
       (dim==='top'&&selector==='.site-section-card'?breadcrumbOffset:0)+
       (dim==='top'&&followsHomepageProjects?projectHeightOffset:0)+
       (dim==='top'&&['#projects .project','#skills .skill-card','.phase-glass','.principle','.site-footer'].includes(selector)?homeNavOffset:0)+
       (dim==='top'&&['.phase-glass','.principle','.site-footer'].includes(selector)?skillsHeightOffset+usefulHeightOffset:0);
      if(Math.abs(expected-after[dim])>5)
       errors.push(c.url+': layout drift '+selector+' '+dim+' expected='+expected+' new='+after[dim]);
     }
     // Crystal Clear deliberately changes optics; current shared material is covered by card-material-parity and tabs tests.
     for(const property of ['radius','background']){
      if(selector==='.site-section-card'&&property==='radius')continue;
      // The footer's new optical material is covered by the shared layout test.
      if(selector==='.site-footer'&&['filter','reflection','highlight'].includes(property))continue;
      if(reference[property]!==after[property])
       errors.push(c.url+': optical CSS drift '+selector+' '+property);
     }
   }
   report.push({url:c.url,baseline:old,candidate:cur});
  }
 }finally{await live.close()}
 console.log('GLASS_LIVE_BASELINE_PARITY',JSON.stringify({cases:report.length,errors}));
 expect(errors).toEqual([]);
});
