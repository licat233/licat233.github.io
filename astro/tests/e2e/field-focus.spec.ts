import {test,expect} from '@playwright/test';
test('glass fields illuminate a single edge without layout shifts',async({page})=>{
 test.setTimeout(60000);
 for(const route of ['/design-system/','/en/design-system/']){
  await page.goto(route,{waitUntil:'domcontentloaded'});
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   for(const selector of ['input[type=text]:not(:disabled)','input[type=search]','textarea','select']){
    const field=page.locator('#forms .licat-field-shell > '+selector).first();
    await field.scrollIntoViewIfNeeded();
    await page.evaluate(()=>{if(document.activeElement instanceof HTMLElement)document.activeElement.blur()});
    const read=()=>field.evaluate(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {width:r.width,height:r.height,border:s.borderColor,outline:s.outlineStyle,offset:s.outlineOffset,shadow:s.boxShadow,card:getComputedStyle(e.closest('.licat-card')!).borderColor,bg:s.backgroundColor}});
    const normal=await read();
    await field.focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');
    await expect(field).toBeFocused();await expect(field).toHaveCSS('outline-offset','-2px');await expect(field).toHaveCSS('border-color',theme==='dark'?'rgb(183, 228, 255)':'rgb(7, 81, 127)');
    const focused=await read();
    expect(focused.outline).toBe('solid');expect(focused.shadow).toContain('10px');expect(focused.border).not.toBe(normal.border);expect(focused.width).toBe(normal.width);expect(focused.height).toBe(normal.height);expect(focused.card).toBe(normal.card);expect(focused.bg).toBe(normal.bg);
    await field.evaluate(e=>(e as HTMLElement).blur());await expect(field).toHaveCSS('border-color',normal.border);
   }
   await page.locator('#forms textarea').click();
   await expect(page.locator('#forms textarea')).toBeFocused();
   await page.locator('#forms textarea').fill('Liquid Glass');
   await expect(page.locator('#forms textarea')).toHaveValue('Liquid Glass');
  }
 }
});
