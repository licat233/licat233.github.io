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
