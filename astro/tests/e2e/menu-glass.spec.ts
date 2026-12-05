import {test,expect} from '@playwright/test';
test('floating menu uses glass rim and accessible interactions',async({page})=>{
 for(const route of ['/design-system/','/en/design-system/']){
  await page.goto(route,{waitUntil:'domcontentloaded'});
  const trigger=page.locator('.licat-menu-trigger'),menu=page.locator('#ds-menu');
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   await trigger.click();await expect(menu).toBeVisible();
   const style=await menu.evaluate(e=>{
    const s=getComputedStyle(e),r=e.getBoundingClientRect(),overlay=getComputedStyle(e.querySelector(':scope > .lg-glass-overlay')!);
    return {border:s.borderColor,cardBorder:getComputedStyle(e.closest('.licat-card')!).borderColor,backdrop:getComputedStyle(e.querySelector(':scope > .lg-glass-filter')!).backdropFilter,tint:overlay.backgroundColor,within:r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1};
   });
   expect(style.border).toBe(style.cardBorder);expect(style.backdrop).toContain('blur(14px)');expect(style.tint).toBe(theme==='dark'?'rgba(13, 26, 36, 0.54)':'rgba(246, 250, 253, 0.42)');expect(style.within).toBe(true);
   await expect(menu.locator('a')).toHaveCount(3);
   await page.keyboard.press('Escape');await expect(menu).toBeHidden();
  }
  await trigger.click();await menu.locator('a[href="#forms"]').click();await expect(menu).toBeHidden();await expect(page).toHaveURL(/#forms$/);
 }
});
