import {test,expect} from '@playwright/test';

test('blog bookmark SVG keeps its intended size and toggles correctly',async ({page})=>{
  for(const route of ['/blog/','/en/blog/']){
    await page.goto(route);
    const bookmark=page.locator('[data-bookmark]').first();
    await expect(bookmark).toBeVisible();
    for(const theme of ['light','dark']){
      await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
      const size=await bookmark.locator('svg').evaluate(el=>({w:el.getBoundingClientRect().width,h:el.getBoundingClientRect().height}));
      expect(size.w).toBeGreaterThanOrEqual(16);
      expect(size.h).toBeGreaterThanOrEqual(16);
      const pressed=await bookmark.getAttribute('aria-pressed');
      await bookmark.click();
      await expect(bookmark).toHaveAttribute('aria-pressed',pressed==='true'?'false':'true');
    }
  }
});
