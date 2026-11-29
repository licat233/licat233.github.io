import { test, expect } from '@playwright/test';

for(const locale of ['zh','en'] as const){
  const route=locale==='en'?'/en/eaf/':'/eaf/';
  test('EAF '+locale+' architecture, security and responsive layout',async({page})=>{
    for(const width of [390,1280]){
      await page.setViewportSize({width,height:900});
      await page.goto(route);
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('.eaf-diagram .eaf-node.resource')).toHaveCount(2);
      await expect(page.locator('#architecture')).toBeVisible();
      await expect(page.locator('#security .eaf-security')).toHaveCount(4);
      await expect(page.locator('#status .eaf-verified')).toBeVisible();
      await expect(page.locator('#faq details')).toHaveCount(5);
      await page.locator('#faq summary').first().click();
      await expect(page.locator('#faq details').first()).toHaveAttribute('open','');
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    }
    for(const theme of ['light','dark']){
      await page.evaluate(theme=>{document.documentElement.dataset.theme=theme},theme);
      await expect(page.locator('.eaf-card').first()).toHaveCSS('background-color',theme==='dark'?'rgb(24, 35, 47)':'rgb(255, 255, 255)');
    }
  });
}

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
