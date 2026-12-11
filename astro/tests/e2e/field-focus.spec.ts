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
    const read=()=>field.evaluate(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {width:r.width,height:r.height,border:s.borderColor,outline:s.outlineStyle,shadow:s.boxShadow,radius:s.borderRadius,card:getComputedStyle(e.closest('.licat-card')!).borderColor,bg:s.backgroundColor}});
    await expect(field).toHaveCSS('border-color',theme==='dark'?'rgb(177, 201, 219)':'rgb(82, 108, 128)');
    const normal=await read();
    await field.focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');
    await expect(field).toBeFocused();await expect(field).toHaveCSS('outline-style','none');await expect(field).toHaveCSS('border-color',theme==='dark'?'rgb(142, 218, 255)':'rgb(0, 83, 149)');
    await expect.poll(async()=> (await read()).shadow).toContain((theme==='dark'?'rgb(142, 218, 255)':'rgb(0, 83, 149)')+' 0px 0px 0px 1px inset');
    const focused=await read();
    expect(focused.outline).toBe('none');expect(focused.shadow).toContain(focused.border+' 0px 0px 0px 1px inset');expect(focused.radius).toBe(normal.radius);expect(focused.border).not.toBe(normal.border);expect(focused.width).toBe(normal.width);expect(focused.height).toBe(normal.height);expect(focused.card).toBe(normal.card);expect(focused.bg).toBe(normal.bg);
    await field.evaluate(e=>(e as HTMLElement).blur());await expect(field).toHaveCSS('border-color',normal.border);
   }
   const invalid=page.locator('#forms [aria-invalid=true]');
   await invalid.focus();await expect(invalid).toHaveCSS('border-color',theme==='dark'?'rgb(255, 157, 167)':'rgb(165, 29, 50)');
   await expect(invalid).toHaveCSS('outline-style','none');
   await page.locator('#forms textarea').click();
   await expect(page.locator('#forms textarea')).toBeFocused();
   await page.locator('#forms textarea').fill('Liquid Glass');
   await expect(page.locator('#forms textarea')).toHaveValue('Liquid Glass');
  }
 }
});

test('real page fields do not inherit a detached global focus ring',async({page})=>{
 test.setTimeout(60000);
 for(const [route,selector] of [['/','#contact input[name=name]'],['/en/','#contact input[name=email]'],['/services/','.service-contact input[name=name]'],['/blog/','select[data-tag]'],['/resources/','#rd-search']]){
  await page.goto(route,{waitUntil:'domcontentloaded'});
  const field=page.locator(selector).first();
  await field.scrollIntoViewIfNeeded();
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   await field.focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');
   await expect(field).toBeFocused();
   await expect(field).toHaveCSS('outline-style','none');
   const color=theme==='dark'?'rgb(142, 218, 255)':'rgb(0, 83, 149)';
   await expect(field).toHaveCSS('border-color',color);
   await expect.poll(()=>field.evaluate(e=>getComputedStyle(e).boxShadow)).toContain(color+' 0px 0px 0px 1px inset');
  }
 }
});
test('fields retain visible system focus in forced colors',async({page})=>{
 await page.emulateMedia({forcedColors:'active'});
 await page.goto('/design-system/',{waitUntil:'domcontentloaded'});
 const field=page.locator('#forms input[type=text]').first();
 await field.focus();
 await expect(field).toHaveCSS('outline-style','solid');
 await expect(field).toHaveCSS('outline-offset','-2px');
});
