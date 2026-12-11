import { test, expect } from '@playwright/test';

test('public navigation keeps quiet controls and responsive geometry', async ({ page }) => {
  test.setTimeout(90000);
  for (const width of [1280, 1024, 390, 320]) {
    await page.setViewportSize({ width, height: 850 });
    for (const route of ['/resources/', '/en/resources/']) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await page.mouse.move(0, 0);
      const header = page.locator('.site-header');
      const nav = header.locator('.nav-links');
      const toggle = header.locator('.theme-toggle');
      const language = header.locator('.nav-language-trigger');
      await expect(nav).toHaveClass(/nav-ready/);
      await expect(header.locator('.nav-preferences')).toHaveCount(0);
      await expect(header.locator('.nav-actions :is(.site-search-trigger,.theme-toggle,.nav-language-trigger,.personal-trigger).licat-button--ghost')).toHaveCount(4);
      for (const theme of ['light','dark']) {
        await page.evaluate(t => document.documentElement.dataset.theme = t, theme);
        await toggle.evaluate((el, t) => el.setAttribute('aria-pressed', String(t === 'dark')), theme);
        await expect(toggle).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        await expect(toggle).toHaveCSS('box-shadow', 'none');
        await expect(toggle).toHaveCSS('backdrop-filter', 'none');
        await expect(language).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
      }
      const geometry = await header.evaluate(el => {
        const nav = el.querySelector('.nav-links')!;
        const active = nav.querySelector('.nav-pill.active')!;
        const bounds = el.getBoundingClientRect(), a = active.getBoundingClientRect(), n = nav.getBoundingClientRect();
        const actions = Array.from(el.querySelectorAll('.nav-actions > .licat-button, .nav-actions > div > .licat-button')).map(e => e.getBoundingClientRect());
        return { right:bounds.right, left:bounds.left, overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
          activeVisible:a.left >= n.left-2 && a.right <= n.right+2, direction:getComputedStyle(active).flexDirection,
          actions:actions.map(r=>[r.width,r.height]), crumb:document.querySelector('.seo-breadcrumbs')!.getBoundingClientRect().top, bottom:bounds.bottom };
      });
      expect(geometry.overflow).toBeLessThanOrEqual(2);
      expect(geometry.left).toBeGreaterThanOrEqual(0);
      expect(geometry.right).toBeLessThanOrEqual(width+1);
      expect(geometry.activeVisible).toBe(true);
      expect(geometry.crumb).toBeGreaterThan(geometry.bottom+8);
      expect(geometry.direction).toBe(width <=760?'column':'row');
      if(width <=760) for(const [w,h] of geometry.actions){expect(w).toBeGreaterThanOrEqual(44);expect(h).toBeGreaterThanOrEqual(44)}
      await language.click();
      const menu=header.locator('.nav-language-menu');
      await expect(menu).toBeVisible();
      await expect(menu.locator('[aria-current="page"]')).toHaveCount(1);
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
    }
  }
});
