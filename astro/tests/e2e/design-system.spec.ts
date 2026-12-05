import {test,expect} from '@playwright/test';
test('live design system shares real glass and reversible controls',async({page},testInfo)=>{
  test.setTimeout(60000);
  for(const route of ['/design-system/','/en/design-system/']){
    const response=await page.goto(route);
    expect(response?.status()).toBe(200);
    const regular=page.locator('#cards .licat-card--regular').first();
    await expect(regular).toBeVisible();
    for(const layer of ['filter','overlay','specular']) await expect(regular.locator(':scope > .lg-glass-'+layer)).toHaveCount(1);
    for(const theme of ['light','dark']){
      await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);
      const state=await regular.evaluate(el=>({color:getComputedStyle(el).color,blur:getComputedStyle(el.querySelector('.lg-glass-filter')!).backdropFilter,overflow:document.documentElement.scrollWidth>innerWidth+1}));
      expect(state.blur).toContain('blur(');expect(state.overflow).toBe(false);
      await page.locator('[data-ds-dialog]').click();
      const dialog=page.locator('#ds-dialog');
      await expect(dialog).toBeVisible();
      for(const layer of ['filter','overlay','specular']) await expect(dialog.locator(':scope > .lg-glass-'+layer)).toHaveCount(1);
      const optical=await dialog.evaluate(el=>({bg:getComputedStyle(el).backgroundColor,blur:getComputedStyle(el.querySelector(':scope > .lg-glass-filter')!).backdropFilter,tint:getComputedStyle(el.querySelector(':scope > .lg-glass-overlay')!).backgroundColor,rim:getComputedStyle(el.querySelector(':scope > .lg-glass-specular')!).boxShadow}));
      expect(optical.bg).toBe('rgba(0, 0, 0, 0)');
      expect(optical.blur).toContain('blur(');
      expect(optical.tint).toMatch(/rgba\(/);
      expect(optical.rim).toContain('inset');
      await expect(dialog.locator('button.liquid-demo')).toHaveCount(1);
      if(route==='/design-system/') await page.screenshot({path:testInfo.outputPath('glass-dialog-'+theme+'.png'),animations:'disabled'});
      await dialog.locator('button[type=submit]').click();
      await expect(dialog).not.toBeVisible();
      if(route==='/design-system/') await page.screenshot({path:testInfo.outputPath('design-system-'+theme+'.png'),animations:'disabled'});
    }
    await page.locator('[data-ds-dialog]').click();
    await expect(page.locator('#ds-dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#ds-dialog')).not.toBeVisible();
    await page.locator('[data-ds-notice]').click();
    await expect(page.locator('#ds-notice')).toBeVisible();
    const scene=page.locator('[data-ui-motion="assemble"]');
    await expect(scene).toHaveAttribute('data-motion-ready','true');
    const range=scene.locator('[data-motion-range]');
    await range.scrollIntoViewIfNeeded();
    const setProgress=(n:number)=>range.evaluate((el,n)=>{(el as HTMLInputElement).value=String(n);el.dispatchEvent(new Event('input',{bubbles:true}));},n);
    const actor=scene.locator('[data-motion-actor]').first();
    await setProgress(0);const start=await actor.evaluate(el=>getComputedStyle(el).transform);
    await setProgress(100);const end=await actor.evaluate(el=>getComputedStyle(el).transform);
    expect(start).not.toBe(end);
    await setProgress(0);expect(await actor.evaluate(el=>getComputedStyle(el).transform)).toBe(start);
  }
  for(const route of ['/tools/','/projects/','/skills/','/ai/','/blog/']){
    await page.goto(route);await expect(page.locator('.licat-card').first()).toBeVisible();
    if(route==='/tools/'){await page.locator('[data-tool-search]').fill('二维码');await expect(page.locator('[data-tool-item]:visible')).toHaveCount(1);await page.locator('[data-tool-reset]').first().click();expect(await page.locator('[data-tool-item]:visible').count()).toBeGreaterThan(1);}
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/design-system/');
  await expect(page.locator('[data-motion-range]').first()).not.toBeVisible();
  await expect(page.locator('[data-motion-actor]').first()).toBeVisible();
});
