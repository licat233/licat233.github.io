import { test, expect } from '@playwright/test';

test('learning topics and dated updates are linked and usable', async ({page})=>{
 await page.goto('/en/');
 await expect(page.locator('#useful a[href="/en/tools/pdf-tools/"]')).toBeVisible();
 await page.locator('#useful a[href="/en/topics/"]').click();
 await expect(page.locator('[data-learning-article]').first()).toBeVisible();
 await expect(page.locator('[data-learning-state]').first()).not.toBeEmpty();
 await page.goto('/en/updates/');
 await expect(page.locator('[data-update-type]').first()).toBeVisible();
 await page.locator('[data-update-filter]').selectOption('blog');
 await expect(page.locator('[data-update-type]:visible:not([data-update-type="blog"])')).toHaveCount(0);
 const feed=await page.request.get('/en/updates/rss.xml');
 expect(feed.ok()).toBe(true);
 expect(await feed.text()).toContain('<rss');
 await page.goto('/en/tools/');
 await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href','/tools-en.webmanifest');
});
