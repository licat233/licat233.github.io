import { test, expect } from '@playwright/test';

test('standard pages share clear breadcrumbs, aligned content and footer in both themes', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const prefix of ['', '/en']) {
    for (const path of ['/tools/','/projects/','/ai/','/skills/','/prompts/','/blog/','/resources/','/me/','/topics/','/updates/','/blog/website-seo-geo-basics/','/prompts/ai-natural-communication/']) {
      await page.goto(prefix+path);
      const footer=page.locator('footer.site-footer');
      await expect(footer).toHaveCount(1);
      const geometry=await page.evaluate(()=>{
        const rect=(selector:string)=>document.querySelector(selector)!.getBoundingClientRect();
        return {nav:rect('.site-header').bottom, crumb:rect('.seo-breadcrumbs').top, left:rect('.seo-breadcrumbs').left, main:rect('body > main').left, overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth};
      });
      expect(geometry.crumb,prefix+path).toBeGreaterThan(geometry.nav+8);
      expect(Math.abs(geometry.left-geometry.main),prefix+path).toBeLessThan(2);
      expect(geometry.overflow,prefix+path).toBeLessThanOrEqual(2);
      for (const theme of ['light','dark']) {
        await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
        const fg=await footer.locator('.footer-note').evaluate(el=>getComputedStyle(el).color);
        const material=await footer.locator(':scope > .lg-glass-overlay').evaluate(el=>({color:getComputedStyle(el).backgroundColor,reflection:getComputedStyle(el).backgroundImage}));
        const bg=material.color;
        expect(material.reflection).toContain('linear-gradient');
        const b=bg.match(/[\d.]+/g)!.map(Number), a=b[3]??1;
        expect(a).toBeLessThanOrEqual(.36);
        expect(a).toBeGreaterThanOrEqual(.32);
        expect(fg).toBe(theme==='dark'?'rgb(240, 246, 251)':'rgb(16, 29, 37)');
      }
    }
  }
});

// Footer must end the document; floating controls must not create a trailing row.
test('public footer reaches the document bottom and retains page options', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  for (const prefix of ['', '/en']) {
    for (const path of ['/','/tools/','/projects/','/blog/','/prompts/','/resources/','/eaf/','/blog/website-seo-geo-basics/']) {
      await page.goto(prefix+(path==='/'?'/':path));
      const footer=page.locator('footer.site-footer');
      await expect(footer.locator('[data-site-utilities]')).toBeVisible();
      await expect(footer.locator('[data-utility-background]')).toBeVisible();
      await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
      const gap=await footer.evaluate(el=>document.documentElement.scrollHeight-el.getBoundingClientRect().bottom-window.scrollY);
      expect(Math.abs(gap),prefix+path).toBeLessThanOrEqual(2);
      if(path!=='/blog/website-seo-geo-basics/') {
        await expect(page.locator('body > [data-utility-top]')).toBeVisible();
        await page.locator('body > [data-utility-top]').click();
        await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBeLessThanOrEqual(2);
      }
    }
  }
});
