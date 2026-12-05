import {test,expect} from '@playwright/test';
test('select has a stationary custom chevron and a glass picker',async({page})=>{
 test.setTimeout(60000);
 for(const route of ['/design-system/','/en/design-system/','/tools/']){
  await page.goto(route,{waitUntil:'domcontentloaded'});
  const select=page.locator('.licat-field-shell > select').first();
  await select.scrollIntoViewIfNeeded();
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   const read=()=>select.evaluate(e=>{
    const s=getComputedStyle(e),r=e.getBoundingClientRect(),i=getComputedStyle(e.parentElement!,'::after'),p=getComputedStyle(e,'::picker-icon'),picker=getComputedStyle(e,'::picker(select)');
    return {x:r.x,y:r.y,w:r.width,h:r.height,display:s.display,padding:parseFloat(s.paddingInlineEnd),iconTop:i.top,iconRight:i.right,iconWidth:i.width,iconHeight:i.height,iconDisplay:i.display,iconMask:i.maskImage,iconTransform:i.transform,nativeIcon:p.display,pickerBorder:picker.borderColor,pickerBlur:picker.backdropFilter,open:e.matches(':open')};
   });
   const closed=await read();
   expect(closed.h).toBe(44);expect(closed.display).toBe('flex');expect(closed.padding).toBeGreaterThanOrEqual(44);
   expect(closed.iconWidth).toBe('18px');expect(closed.iconHeight).toBe('18px');expect(closed.iconDisplay).not.toBe('none');expect(closed.iconMask).not.toBe('none');expect(closed.nativeIcon).toBe('none');
   await select.click();await expect.poll(async()=>(await read()).open).toBe(true);
   await expect.poll(async()=>(await read()).iconTransform).toContain('matrix(-1, 0, 0, -1');
   const open=await read();
   for(const key of ['x','y','w','h','iconTop','iconRight','iconWidth','iconHeight','padding'] as const)expect(open[key],key).toBe(closed[key]);
   expect(open.pickerBlur).toContain('blur(14px)');expect(open.pickerBorder).toBe(theme==='dark'?'rgba(225, 243, 255, 0.24)':'rgba(255, 255, 255, 0.78)');
   const opts=select.locator('option');const rows=await opts.evaluateAll(es=>es.map(e=>({height:e.getBoundingClientRect().height,display:getComputedStyle(e).display,mark:getComputedStyle(e,'::checkmark').visibility,selected:e.matches(':checked')})));
   for(const row of rows){expect(row.height).toBeGreaterThanOrEqual(44);expect(row.display).toBe('flex');expect(row.mark).toBe(row.selected?'visible':'hidden');}
   await opts.nth(1).click();await expect(select).not.toHaveCSS('appearance','auto');await expect.poll(async()=>(await read()).open).toBe(false);
   expect(await select.evaluate(e=>(e as HTMLSelectElement).selectedIndex)).toBe(1);
   await select.click();await page.keyboard.press('Escape');await expect.poll(async()=>(await read()).open).toBe(false);
   await select.selectOption({index:0});
  }
  if(route==='/tools/') {await select.selectOption({index:1});await page.locator('[data-tool-reset]').first().click();await expect(select).toHaveValue('all');}
 }
});
