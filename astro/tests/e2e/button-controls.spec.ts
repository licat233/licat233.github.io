import {test,expect} from '@playwright/test';
test('shared button sizes, tooltip and keyboard dismissal',async({page},info)=>{
  for(const path of ['/design-system/','/en/design-system/']){
    await page.goto(path);
    const group=page.locator('.ds-examples').first();
    const icon=group.locator('.licat-button--icon').first();
    await icon.scrollIntoViewIfNeeded();
    const sizes=await group.locator('.licat-button').evaluateAll(els=>els.slice(0,3).map(e=>Math.round(e.getBoundingClientRect().height)));
    expect(sizes).toEqual(info.project.name.includes('mobile')?[44,44,44]:[32,36,44]);
    if(!info.project.name.includes('mobile')){
      await page.mouse.move(0,0);
      await icon.hover();
      await expect(page.locator('#licat-action-tooltip')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#licat-action-tooltip')).toBeHidden();
    }
    await page.keyboard.press('Tab');await icon.focus();
    await expect(page.locator('#licat-action-tooltip')).toBeVisible();
    await page.keyboard.press('Escape');await expect(page.locator('#licat-action-tooltip')).toBeHidden();
  }
});
test('bookmark names remain stable and mobile targets are usable',async({page},info)=>{
 for(const route of ['/blog/','/en/skills/design-button-ui/','/en/prompts/ai-natural-communication/']){
  await page.goto(route);
  const bookmark=page.locator('.blog-index-bookmark,.bookmark-compact').first();
  await expect(bookmark).toBeVisible();
  const name=await bookmark.getAttribute('aria-label');
  if(info.project.name.includes('mobile')){const box=await bookmark.boundingBox();expect(box!.width).toBeGreaterThanOrEqual(44);expect(box!.height).toBeGreaterThanOrEqual(44);}
  await bookmark.click();await expect(bookmark).toHaveAttribute('aria-label',name!);await expect(bookmark).toHaveAttribute('aria-pressed','true');
 }
});

test('expanded dock keeps its localized close tooltip on hover and keyboard focus',async({page},info)=>{
  const mobile=info.project.name.includes('mobile');
  const tip=page.locator('#licat-action-tooltip');
  for(const [route,open,close] of [
    ['/design-system/','展开示例工具','收起示例工具'],
    ['/en/design-system/','Open example tools','Close example tools'],
  ]){
    await page.goto(route);
    await page.emulateMedia({reducedMotion:'reduce'});
    const trigger=page.locator('.floating-dock-preview [data-utility-toggle]');
    await trigger.scrollIntoViewIfNeeded();
    await expect(trigger).toHaveAttribute('aria-expanded','false');
    if(!mobile){
      await trigger.hover();await expect(tip).toHaveText(open);await expect(tip).toBeVisible();
    }
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded','true');
    await expect(trigger).toHaveAttribute('aria-label',close);
    await expect(tip).toBeHidden();
    if(!mobile){
      await page.mouse.move(0,0);await trigger.hover();
      await expect(tip).toHaveText(close);await expect(tip).toBeVisible();
      await expect(trigger).toHaveAttribute('aria-describedby','licat-action-tooltip');
      await page.mouse.move(0,0);await expect(tip).toBeHidden();
    }
    await trigger.blur();
    await page.keyboard.press('Tab');await trigger.focus();
    await expect(tip).toHaveText(close);await expect(tip).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(tip).toBeHidden();
    await expect(trigger).toHaveAttribute('aria-expanded','false');
    await expect(trigger).toHaveAttribute('aria-label',open);
    await expect(trigger).toBeFocused();
  }
});
