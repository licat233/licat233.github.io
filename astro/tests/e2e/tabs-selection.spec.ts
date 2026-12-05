import { test, expect } from '@playwright/test';
test('tabs use the navigation selection glass and sliding motion',async({page})=>{
 for(const route of ['/design-system/','/en/design-system/']){
  await page.goto(route,{waitUntil:'domcontentloaded'});
  const tabs=page.locator('#navigation [role=tab]'), indicator=page.locator('.licat-tab-indicator');
  await tabs.first().scrollIntoViewIfNeeded();
  for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   await expect(page.locator('.site-header .nav-pill.active')).toHaveCSS('color',theme==='dark'?'rgb(241, 251, 255)':'rgb(23, 50, 64)');
   const styles=await page.evaluate(()=>{
    const read=(e:Element)=>{const s=getComputedStyle(e);return [s.backgroundImage,s.borderColor,s.boxShadow,s.backdropFilter,getComputedStyle(e,'::before').backgroundImage,getComputedStyle(e,'::after').backgroundImage]};
    return {header:read(document.querySelector('.site-header .nav-indicator')!),tab:read(document.querySelector('.licat-tab-indicator')!),ink:getComputedStyle(document.querySelector('.licat-tab-list [aria-selected=true]')!).color,headerInk:getComputedStyle(document.querySelector('.site-header .nav-pill.active')!).color};
   });
   expect(styles.tab).toEqual(styles.header);expect(styles.ink).toEqual(styles.headerInk);
   await page.evaluate(()=>{if(document.activeElement instanceof HTMLElement)document.activeElement.blur()});
   const card=page.locator('#navigation .licat-card:has(.licat-tab-list)');
   const border=await card.evaluate(e=>getComputedStyle(e).borderColor);
   await tabs.first().click();await tabs.last().click();await expect(tabs.last()).toHaveAttribute('aria-selected','true');
   await expect(card).toHaveCSS('border-color',border);
   await expect.poll(async()=>{const a=await indicator.boundingBox(),b=await tabs.last().boundingBox();return a&&b?Math.max(Math.abs(a.x-b.x),Math.abs(a.width-b.width)):99}).toBeLessThan(2);
   await tabs.last().press('Home');await expect(tabs.first()).toHaveAttribute('aria-selected','true');
   await expect(tabs.first()).toHaveCSS('outline-style','solid');await expect(card).toHaveCSS('border-color',border);
   await expect.poll(async()=>{const a=await indicator.boundingBox(),b=await tabs.first().boundingBox();return a&&b?Math.abs(a.x-b.x):99}).toBeLessThan(2);
  }
 }
});
