import { test, expect } from '@playwright/test';

test('standard pages retain visible video and matching poster tint', async ({page}) => {
  await page.goto('/design-system/');
  const layer = page.locator('.site-background-video');
  const video = layer.locator('video');
  await expect(layer).toHaveClass(/is-ready/, {timeout:15000});
  await expect(video).toHaveJSProperty('paused', false);
  await expect(layer).toHaveCSS('opacity','1');
  for (const [theme,alpha] of [['light',0.3],['dark',0.5]] as const) {
    await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
    const {tint,poster}=await layer.evaluate(el=>({tint:getComputedStyle(el,'::before').backgroundColor,poster:getComputedStyle(document.body,'::before').backgroundImage}));
    expect(tint).toMatch(new RegExp('rgba\\(.*,'+' '+alpha+'\\)'));
    expect(poster).toContain(tint);
  }
});
