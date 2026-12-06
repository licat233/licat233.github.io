import {test,expect} from '@playwright/test';

test('prompt detail actions have aligned glass layers', async ({page})=>{
  for(const prefix of ['', '/en']){
    await page.goto(prefix+'/prompts/ai-natural-communication/');
    for(const selector of ['#copy-btn']){
      const button=page.locator(selector);
      await expect(button).toBeVisible();
      const layers=await button.evaluate(el=>[...el.querySelectorAll(':scope > .lg-glass-filter,:scope > .lg-glass-overlay,:scope > .lg-glass-specular')].map(layer=>({margin:getComputedStyle(layer).marginLeft,offset:Math.abs(layer.getBoundingClientRect().left-el.getBoundingClientRect().left)})));
      expect(layers.length).toBeGreaterThanOrEqual(2);
      for(const layer of layers){expect(layer.margin).toBe('0px');expect(layer.offset).toBeLessThanOrEqual(2);}
    }
    const share=page.locator("#share-btn");await expect(share).toBeVisible();await expect(share).toHaveAttribute("aria-label",/.+/);await expect(share.locator(":scope > [class^=lg-glass-]")).toHaveCount(0);
  }
});
