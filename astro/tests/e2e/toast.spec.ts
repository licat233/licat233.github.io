import {test,expect} from '@playwright/test';
test('global toast supports types, deduplication, dismiss and expiry',async({page})=>{
  test.setTimeout(60000);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/design-system/');
  const stack=page.locator('[data-toast-stack]');
  const notify=(type:string)=>page.locator('[data-ds-toast="'+type+'"]').click();
  await notify('success');await notify('success');
  await expect(stack.locator('.licat-toast')).toHaveCount(1);
  await expect(stack.locator('[data-toast-message]')).toHaveText('链接已复制到剪贴板');
  await notify('info');await notify('warning');await notify('error');
  await expect(stack.locator('.licat-toast')).toHaveCount(3);
  await expect(stack.locator('[data-type="success"]')).toHaveCount(0);
  await stack.locator('[data-type="error"] [data-toast-close]').click();
  await page.mouse.move(0,400);
  await expect(stack.locator('[data-type="error"]')).toHaveCount(0);
  await expect(stack.locator('[data-type="info"]')).toHaveCount(0,{timeout:5000});
  await page.setViewportSize({width:390,height:844});
  await page.goto('/en/design-system/');
  await page.evaluate(()=>document.documentElement.dataset.theme='dark');
  await notify('success');
  await expect(stack.locator('[data-toast-title]')).toHaveText('Success');
  const bounds=await stack.boundingBox();
  expect(bounds).not.toBeNull();
  expect(Math.abs(bounds!.x+bounds!.width/2-195)).toBeLessThan(2);
});

test('Toast regular material is identical on prompt and other content pages',async({page})=>{
  test.setTimeout(60000);
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const theme of ['light','dark']){
    let reference: {tint:string;blur:string;ink:string}|undefined;
    for(const route of ['/design-system/','/prompts/ai-natural-communication/','/en/prompts/ai-natural-communication/','/blog/customer-centric-product-marketing/','/resources/','/greenram/']){
      await page.goto(route,{waitUntil:"domcontentloaded"});
      await page.evaluate(theme=>{
        document.documentElement.dataset.theme=theme;
        document.dispatchEvent(new CustomEvent('licat:toast',{detail:{type:'success',message:'Material check'}}));
      },theme);
      const notice=page.locator('[data-toast-stack] .licat-toast');
      await expect(notice).toBeVisible();
      await expect(notice).toHaveClass(/apple-glass-regular/);
      const actual=await notice.evaluate(el=>({
        tint:getComputedStyle(el.querySelector('.lg-glass-overlay')!).backgroundColor,
        blur:getComputedStyle(el.querySelector('.lg-glass-filter')!).backdropFilter,
        ink:getComputedStyle(el.querySelector('[data-toast-message]')!).color
      }));
      expect(actual.tint).not.toBe('rgba(0, 0, 0, 0)');
      expect(actual.blur).toBe('blur(4px) saturate(1.25)');
      if(reference)expect(actual,theme+' '+route).toEqual(reference);else reference=actual;
    }
  }
});
