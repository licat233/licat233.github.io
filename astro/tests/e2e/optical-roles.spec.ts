import {test,expect} from '@playwright/test';
test('shared optical roles stay consistent in both languages and themes',async({page})=>{
 test.setTimeout(60000);
 for(const route of ['/design-system/','/en/design-system/']){
  await page.goto(route,{waitUntil:'domcontentloaded'});
  await page.locator('.ui-motion-scene[data-motion-ready]').first().waitFor({state:'attached'});
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   const data=await page.evaluate(()=>{
    const rim=getComputedStyle(document.querySelector('.licat-card--regular')!).borderColor;
    const lens=(e:Element)=>{const s=getComputedStyle(e);return [s.backgroundImage,s.borderColor,s.backdropFilter,getComputedStyle(e,'::before').backgroundImage,getComputedStyle(e,'::after').backgroundImage]};
    const rows=[...document.querySelectorAll('.licat-button.liquid-demo:not([aria-pressed=true]),.licat-notice,.licat-accordion,.licat-badge,.licat-notice-icon')].map(e=>({class:e.className,border:getComputedStyle(e).borderColor}));
    const buttons=[...document.querySelectorAll('.motion-controls .licat-button.liquid-demo,.licat-button--secondary.liquid-demo:has(> .lg-glass-filter)')].map(e=>({layers:e.querySelectorAll(':scope > [class^=lg-glass-]').length,blur:getComputedStyle(e.querySelector('.lg-glass-filter')!).backdropFilter}));
    const label=document.querySelector('.motion-range span')!;
    return {rim,rows,buttons,ghost:[...document.querySelectorAll(".licat-button--ghost")].map(e=>e.querySelectorAll(":scope > [class^=lg-glass-]").length),label:getComputedStyle(label).backgroundColor,carrier:document.querySelectorAll('.motion-controls.liquid-demo').length,notice:document.querySelector('.licat-notice')!.querySelectorAll(':scope > [class^=lg-glass-]').length,selected:lens(document.querySelector('[data-ds-toggle][aria-pressed=true]')!),tab:lens(document.querySelector('.licat-tab-indicator')!),dialogBlur:getComputedStyle(document.querySelector('.licat-dialog .lg-glass-filter')!).backdropFilter,overflow:document.documentElement.scrollWidth>innerWidth+1};
   });
   for(const row of data.rows)expect(row.border,row.class).toBe(data.rim);
   expect(data.ghost.every(n=>n===0)).toBe(true);
   for(const button of data.buttons){expect(button.layers).toBe(3);expect(button.blur).toContain('blur(');}
   expect(data.carrier).toBe(3);expect(data.notice).toBe(3);expect(data.label).toBe('rgba(0, 0, 0, 0)');expect(data.selected).toEqual(data.tab);expect(data.dialogBlur).toContain('blur(7px)');expect(data.overflow).toBe(false);
  }
  const motion=page.locator('.ui-motion-scene').first();await motion.locator('[data-motion-replay]').click();await expect.poll(async()=>Number(await motion.locator('[data-motion-range]').inputValue())).toBe(100);
  await motion.locator('[data-motion-reverse]').click();await expect.poll(async()=>Number(await motion.locator('[data-motion-range]').inputValue())).toBe(0);
  await motion.locator('[data-motion-resume]').click();
  const toggle=page.locator('[data-ds-toggle]');await toggle.click();await expect(toggle).toHaveAttribute('aria-pressed','false');await toggle.click();await expect(toggle).toHaveAttribute('aria-pressed','true');
 }
});
