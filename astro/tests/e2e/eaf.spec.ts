import {test,expect} from '@playwright/test';
for(const locale of ['zh','en'] as const){
 const route=locale==='en'?'/en/eaf/':'/eaf/';
 test('EAF '+locale+' editorial glass, motion and responsive layout',async({page},testInfo)=>{
   const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
   for(const [width,height] of [[1440,900],[1280,720],[820,1180],[390,844],[375,667],[360,740]]){
     await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width,height});await page.goto(route);
     await expect(page.locator('main h1')).toHaveCount(1);
     await expect(page.locator('.site-header')).toHaveCount(1);
     const crop=await page.locator('.eaf-sculpture').evaluate(el=>{const a=el.getBoundingClientRect();return [...el.querySelectorAll('.eaf-plate')].map(p=>{const b=p.getBoundingClientRect();return Math.max(a.top-b.top,b.bottom-a.bottom,a.left-b.left,b.right-a.right)})});
     expect(Math.max(...crop)).toBeLessThanOrEqual(2);
     await expect(page.locator('.eaf-architecture-svg[role="img"]')).toHaveCount(1);
     await expect(page.locator('.eaf-architecture-svg text')).toHaveCount(12);
     await expect(page.locator('.eaf-architecture-svg')).toHaveAccessibleName(locale==='zh'?/EAF 实际访问架构/:/EAF access architecture/);
     const diagram=await page.locator('.eaf-architecture-svg').evaluate(el=>{const box=el.getBoundingClientRect();return [...el.querySelectorAll('text')].every(n=>{const b=n.getBoundingClientRect();return b.left>=box.left-1&&b.right<=box.right+1&&b.top>=box.top-1&&b.bottom<=box.bottom+1})});
     expect(diagram).toBe(true);
     await expect(page.locator('#security .eaf-security')).toHaveCount(3);
     await expect(page.locator('.eaf-channel-grid .eaf-channel')).toHaveCount(3);
     await expect(page.locator('main a[href*="/eao"]')).toHaveCount(0);
     await expect(page.locator('main')).not.toContainText(/EAO|历史项目|Historical EAO project|尚待验收|仍需全面验收|comprehensive acceptance|reference deployment|参考部署/i);
     await expect(page.locator('.eaf-foundation-figure .eaf-client-names span')).toHaveCount(1);
     await expect(page.locator('.eaf-foundation-figure .eaf-client-names span')).toHaveText(locale==='zh'?'员工个人 ChatGPT 账户（ARMOR 当前部署）':"Personal ChatGPT accounts (ARMOR's current deployment)");
     await expect(page.locator('.eaf-foundation-symbol')).toBeVisible();
     await expect(page.locator('.eaf-workflow-visual svg')).toHaveCount(9);
     await expect(page.locator('.eaf-scope-svg[role="img"]')).toHaveCount(1);
     await expect(page.locator('#status, a[href="#status"], .eaf-status, .eaf-status-grid')).toHaveCount(0);
     await expect(page.locator('#faq details')).toHaveCount(6);
     const dims=await page.evaluate(()=>{const n=document.querySelector('.site-header')!.getBoundingClientRect();const b=document.querySelector('.seo-breadcrumbs li')!.getBoundingClientRect();return {width:document.documentElement.scrollWidth,nav:n.bottom,crumb:b.top}});
     expect(dims.width).toBeLessThanOrEqual(width+1);expect(dims.crumb).toBeGreaterThanOrEqual(dims.nav-1);
     await page.locator('#faq summary').first().click();await expect(page.locator('#faq details').first()).toHaveAttribute('open','');
   }
   for(const theme of ['light','dark']){
     await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);
     const glass=page.locator('.eaf-glass').first();
     await expect(glass.locator(':scope > .lg-glass-filter')).toHaveCount(1);
     await expect(glass.locator(':scope > .lg-glass-overlay')).toHaveCount(1);
     await expect(glass.locator(':scope > .lg-glass-specular')).toHaveCount(1);
     await expect(glass).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
   }
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.setViewportSize(testInfo.project.name==='mobile-chromium'?{width:390,height:844}:{width:1440,height:900});await page.goto(route);
   await page.waitForFunction(()=>!!(window as any).ScrollTrigger?.getById('eaf-resource-structure'));
   await page.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';(window as any).ScrollTrigger.refresh()});
   const before=await page.evaluate(()=>document.documentElement.scrollHeight);
   const heroBounds=await page.evaluate(async()=>{const st=(window as any).ScrollTrigger.getById('eaf-hero-assembly');const result=[];for(const progress of [0,.2,.45,.7,1,.45,0]){window.scrollTo(0,Math.max(0,Math.round(st.start+(st.end-st.start)*progress)));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));(window as any).ScrollTrigger.update();const el=document.querySelector('.eaf-sculpture')!;const a=el.getBoundingClientRect();result.push(Math.max(...[...el.querySelectorAll('.eaf-plate')].map(p=>{const b=p.getBoundingClientRect();return Math.max(a.top-b.top,b.bottom-a.bottom,a.left-b.left,b.right-a.right)})))}return result});
   expect(Math.max(...heroBounds)).toBeLessThanOrEqual(2);
   const samples:number[]=[];
   for(const progress of [0,.2,.45,.7,1,.45,0]){
     const expected=await page.evaluate(progress=>{const st=(window as any).ScrollTrigger.getById('eaf-resource-structure');const y=Math.round(st.start+(st.end-st.start)*progress);window.scrollTo(0,y);return y},progress);
     await page.waitForFunction(y=>Math.abs(window.scrollY-y)<=2,expected);
     await page.evaluate(()=> (window as any).ScrollTrigger.update());
     samples.push(await page.evaluate(()=>Number((window as any).gsap.getProperty(document.querySelector('.eaf-visual-file'),'x'))));
   }
   expect(samples[0]-samples[4]).toBeGreaterThan(30);
   expect(samples[2]).toBeGreaterThan(samples[4]+5);
   expect(Math.abs(samples[2]-samples[5])).toBeLessThan(4);
   expect(Math.abs(samples[0]-samples[6])).toBeLessThan(4);
   expect(await page.evaluate(()=>document.documentElement.scrollHeight)).toBe(before);
   await page.emulateMedia({reducedMotion:'reduce'});await page.reload();
   await expect(page.locator('.eaf-lead')).toBeVisible();expect(await page.evaluate(()=>!(window as any).ScrollTrigger?.getById('eaf-resource-structure'))).toBe(true);
   expect(errors).toEqual([]);
 });
}

test('EAF visual review captures',async({page},testInfo)=>{
  test.skip(testInfo.project.name!=='desktop-chromium','Capture each visual once');
  test.setTimeout(90000);
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const lang of ['zh','en']){
    const route=lang==='en'?'/en/eaf/':'/eaf/';
    for(const [width,height,view] of [[1440,900,'desktop'],[390,844,'mobile']] as const){
      await page.setViewportSize({width,height});
      await page.goto(route);
      for(const theme of ['light','dark']){
        await page.evaluate(theme=>{document.documentElement.dataset.theme=theme;window.scrollTo({top:0,behavior:'instant' as ScrollBehavior})},theme);
        await page.screenshot({path:testInfo.outputPath('eaf-review-'+lang+'-'+view+'-'+theme+'.png'),fullPage:true,animations:'disabled'});
      }
    }
  }
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/eaf/');
  await page.evaluate(()=>{document.documentElement.dataset.theme='light';document.documentElement.style.scrollBehavior='auto'});
  await page.waitForFunction(()=>!!(window as any).ScrollTrigger?.getById('eaf-resource-structure'));
  await page.evaluate(()=> (window as any).ScrollTrigger.refresh());
  for(const [id,name] of [['eaf-hero-assembly','hero'],['eaf-resource-structure','resource']]){
    for(const [index,progress] of [0,.2,.45,.7,1,.45,0].entries()){
      const y=await page.evaluate(({id,progress})=>{const t=(window as any).ScrollTrigger.getById(id);const y=Math.max(0,Math.round(t.start+(t.end-t.start)*progress));window.scrollTo(0,y);return y},{id,progress});
      await page.waitForFunction(y=>Math.abs(window.scrollY-y)<=2,y);
      await page.evaluate(()=> (window as any).ScrollTrigger.update());
      await page.screenshot({path:testInfo.outputPath('eaf-review-motion-'+name+'-'+(index>4?'reverse-':'forward-')+Math.round(progress*100)+'.png')});
    }
  }
});

// Visibility alone does not detect an opaque pointer-events:none background layer.
for(const lang of ['zh','en']){
 test('EAF '+lang+' backdrop remains behind wrapped semantic content',async({page})=>{
  for(const width of [390,1440]){
   await page.setViewportSize({width,height:844});
   await page.goto(lang==='en'?'/en/eaf/':'/eaf/');
   for(const theme of ['light','dark']){
    await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);
    const layers=await page.evaluate(()=>{const b=getComputedStyle(document.body,'::before');const c=getComputedStyle(document.querySelector('body > .eaf-content')!);const n=getComputedStyle(document.querySelector('.site-header')!);const crumb=getComputedStyle(document.querySelector('.seo-breadcrumbs')!);return {background:b.content==='none'?null:Number(b.zIndex),content:Number(c.zIndex),crumb:Number(crumb.zIndex),nav:Number(n.zIndex),position:c.position}});
    expect(layers.position).toBe('relative');
    expect(layers.content).toBeGreaterThan(0);
    expect(layers.crumb).toBeGreaterThan(0);
    expect(layers.nav).toBeGreaterThan(layers.content);
    if(layers.background!==null)expect(layers.background).toBeLessThan(layers.content);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('main a[href="#architecture"]').first()).toBeVisible();
    await page.locator('main a[href="#architecture"]').first().click();
    await expect(page.locator('#architecture')).toBeVisible();
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant' as ScrollBehavior}));
   }
  }
 });
}

test('EAF uses neutral full-rim glass and no decorative numerical UI',async({page})=>{
 await page.goto('/eaf/');
 await expect(page.locator('.eaf-facts,.eaf-small-index,.eaf-section-label,.eaf-use-number,.eaf-card')).toHaveCount(0);
 for(const theme of ['light','dark']){
  await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);
  const styles=await page.locator('.eaf-content main .liquid-demo').evaluateAll(nodes=>nodes.map(el=>{const s=getComputedStyle(el);const filter=getComputedStyle(el.querySelector('.lg-glass-filter')!);return {colors:[s.borderTopColor,s.borderRightColor,s.borderBottomColor,s.borderLeftColor],widths:[s.borderTopWidth,s.borderRightWidth,s.borderBottomWidth,s.borderLeftWidth],blur:filter.backdropFilter,background:s.backgroundColor}}));
  for(const s of styles){expect(new Set(s.colors).size).toBe(1);expect(new Set(s.widths).size).toBe(1);expect(s.blur).toContain('blur(');expect(s.background).toBe('rgba(0, 0, 0, 0)')}
  expect(await page.evaluate(()=>getComputedStyle(document.body,'::before').backgroundImage)).toContain('licat-hero');
 }
});

test('Public EAF architecture explains the deployed components without exposing credentials',async({page})=>{
 for(const lang of ['zh','en']){
  await page.goto(lang==='en'?'/en/eaf/':'/eaf/');
  const diagram=page.locator('.eaf-architecture-svg');
  await expect(diagram).toBeVisible();
  const labels=(await diagram.locator('text').allTextContents()).join(' ');
  for(const term of (lang==='zh'?['ChatGPT','Custom Instructions','RDC','NAS','SMB','ACL','知识库主机','knowledge.py','WeKnora','Company Knowledge']:['ChatGPT','Custom Instructions','RDC','NAS','SMB','ACL','Knowledge host','knowledge.py','WeKnora','Company Knowledge'])){
   expect(labels).toContain(term);
  }
  const markup=await page.locator('main').evaluate(el=>el.outerHTML);
  expect(markup).not.toMatch(/eaf-8q3m6v2x|smb:\/\/|\/mnt\/armor\/|password|credential|secret|access[_ -]?key/i);
  await expect(page.locator('.eaf-channel-grid .eaf-channel')).toHaveCount(3);
  await expect(page.locator('#status, a[href="#status"]')).toHaveCount(0);
 }
});
