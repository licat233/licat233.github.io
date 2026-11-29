import {test,expect} from '@playwright/test';
for(const locale of ['zh','en'] as const){
 const route=locale==='en'?'/en/eaf/':'/eaf/';
 test('EAF '+locale+' editorial glass, motion and responsive layout',async({page})=>{
   const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
   for(const [width,height] of [[1440,900],[1280,720],[820,1180],[390,844],[375,667],[360,740]]){
     await page.setViewportSize({width,height});await page.goto(route);
     await expect(page.locator('main h1')).toHaveCount(1);
     await expect(page.locator('.site-header')).toHaveCount(1);
     await expect(page.locator('.eaf-channel-grid .eaf-glass')).toHaveCount(2);
     await expect(page.locator('#security .eaf-security')).toHaveCount(4);
     await expect(page.locator('#status .eaf-verified')).toBeVisible();
     await expect(page.locator('#faq details')).toHaveCount(5);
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
   await page.setViewportSize({width:1440,height:900});await page.goto(route);
   await page.waitForFunction(()=>!!(window as any).ScrollTrigger?.getById('eaf-resource-structure'));
   const states=await page.evaluate(async()=>{const st=(window as any).ScrollTrigger.getById('eaf-resource-structure');const node=document.querySelector('.eaf-visual-file')!;const before=document.documentElement.scrollHeight;const samples=[];for(const p of [0,.2,.45,.7,1,.45,0]){window.scrollTo({top:Math.max(0,st.start+(st.end-st.start)*p),behavior:'instant' as ScrollBehavior});await new Promise(r=>setTimeout(r,90));samples.push(node.getAttribute('transform'));}return {samples,before,after:document.documentElement.scrollHeight}});
   expect(new Set(states.samples).size).toBeGreaterThanOrEqual(4);expect(states.before).toBe(states.after);
   await page.emulateMedia({reducedMotion:'reduce'});await page.reload();
   await expect(page.locator('.eaf-glass-content').first()).toBeVisible();expect(await page.evaluate(()=>!(window as any).ScrollTrigger?.getById('eaf-resource-structure'))).toBe(true);
   expect(errors).toEqual([]);
 });
}
