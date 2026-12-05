import { test, expect } from '@playwright/test';
test('glass controls retain native semantics with custom visual states',async({page},testInfo)=>{
 test.setTimeout(60000);
 for(const route of ['/design-system/','/en/design-system/']){
  await page.goto(route);const forms=page.locator('#forms');
  const check=forms.locator('.licat-choice--checkbox input').first();
  const mark=forms.locator('.licat-choice--checkbox .licat-choice-mark').first();
  await expect(check).toHaveCSS('opacity','0');
  await expect(mark).toHaveCSS('opacity','0');
  await forms.locator('.licat-choice--checkbox').first().click();
  await expect(check).toBeChecked();await expect(mark).toHaveCSS('opacity','1');
  await check.focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');await expect(check.locator('+ .licat-choice-glass')).toHaveCSS('outline-style','solid');
  await page.keyboard.press('Space');await expect(check).not.toBeChecked();
  const radios=forms.locator('.licat-choice--radio input');await forms.locator('.licat-choice--radio').nth(1).click();
  await expect(radios.nth(1)).toBeChecked();await expect(radios.first()).not.toBeChecked();await expect(radios.nth(2)).toBeDisabled();
  const sw=forms.locator('.licat-switch').first();await forms.locator('.licat-choice--switch').first().click();await expect(sw).toBeChecked();
  await expect(sw.locator('+ .licat-choice-glass .licat-choice-mark')).toHaveCSS('transform','matrix(1, 0, 0, 1, 23, 0)');
  const text=forms.locator('input[type=text]').first();await text.fill('Licat');await expect(text).toHaveValue('Licat');
  const search=forms.locator('input[type=search]');
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   const geometry=await search.evaluate(e=>{const style=getComputedStyle(e),icon=getComputedStyle(e.parentElement!,'::before');return {padding:parseFloat(style.paddingInlineStart),iconEnd:parseFloat(icon.left)+parseFloat(icon.width),radius:parseFloat(style.borderRadius),appearance:style.appearance};});
   expect(geometry.padding).toBeGreaterThanOrEqual(geometry.iconEnd+8);
   expect(geometry.radius).toBe(999);
   expect(geometry.appearance).toBe('none');
  }
  await search.fill('glass');await expect(search).toHaveValue('glass');
  const select=forms.locator('select');await select.selectOption({label:'Thick'});await expect(select).toHaveValue('Thick');
  const range=forms.locator('.licat-range').first();await range.focus();await page.keyboard.press('ArrowRight');await expect(range).toHaveValue('41');await expect(range).toHaveCSS('--ui-range-position','41%');
  const tabs=page.locator('#navigation [role=tab]');await tabs.first().focus();await page.keyboard.press('ArrowRight');await expect(tabs.nth(1)).toHaveAttribute('aria-selected','true');await expect(page.locator('#ds-tabs-panel-1')).toBeVisible();await expect(page.locator('#ds-tabs-panel-0')).toBeHidden();
  await page.locator('.licat-menu-trigger').click();await expect(page.locator('#ds-menu')).toBeVisible();
  await page.keyboard.press('Escape');await expect(page.locator('#ds-menu')).toBeHidden();
  const accordion=page.locator('.licat-accordion').first();await accordion.locator('summary').click();await expect(accordion).toHaveAttribute('open','');
  await accordion.locator('summary').click();await expect(accordion).not.toHaveAttribute('open','');
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   const state=await forms.evaluate(el=>{
    const lens=el.querySelector('.licat-choice-glass')!,input=el.querySelector('.licat-field-shell input')!,range=el.querySelector('.licat-range')!;
    return {lens:getComputedStyle(lens).boxShadow,input:getComputedStyle(input).boxShadow,inputBackground:getComputedStyle(input).backgroundColor,range:getComputedStyle(range).appearance,overflow:document.documentElement.scrollWidth>innerWidth+1};
   });expect(state.lens).toContain('inset');expect(state.input).toContain('inset');expect(state.inputBackground).toBe(theme==='dark'?'rgba(13, 26, 36, 0.14)':'rgba(246, 250, 253, 0.12)');expect(state.range).toBe('none');expect(state.overflow).toBe(false);
   if(route==='/design-system/') await forms.screenshot({path:testInfo.outputPath('forms-'+theme+'.png'),animations:'disabled'});
  }
 }
});
