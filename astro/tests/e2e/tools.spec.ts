import { test, expect } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';

test('online tools expose bilingual pages and usable local text tools', async ({page}) => {
  await page.goto('/tools/');
  await expect(page.locator('[data-tool-card]')).toHaveCount(19);
  await page.locator('[data-tool-search]').fill('PDF');
  await expect(page.locator('[data-tool-card]:visible')).toHaveCount(1);
  await page.goto('/en/tools/prompt-template/');
  await page.locator('[data-extra="input"]').fill('Write about {{topic}}.');
  await page.locator('[data-variable="topic"]').fill('Astro');
  await expect(page.locator('[data-extra="output"]')).toHaveValue('Write about Astro.');
  await page.goto('/en/tools/encoding/');
  await page.locator('[data-extra="input"]').fill('Hello, 世界');
  await page.locator('[data-extra-action="run"]').click();
  await expect(page.locator('[data-extra="output"]')).toHaveValue(Buffer.from('Hello, 世界','utf8').toString('base64'));
  await page.goto('/en/tools/profit-calculator/');
  await page.locator('[data-extra="mode"]').selectOption('margin');
  await page.locator('[data-extra="target"]').fill('20');
  await expect(page.locator('[data-extra="output"]')).toHaveValue(/Suggested price: 125/);
});

test('PDF page organizer creates a reordered and rotated local PDF', async ({page}) => {
  const a=await PDFDocument.create();a.addPage([200,300]);a.addPage([400,500]);
  const b=await PDFDocument.create();b.addPage([600,700]);
  await page.goto('/en/tools/pdf-tools/');
  await page.locator('[data-extra="files"]').setInputFiles([
    {name:'a.pdf',mimeType:'application/pdf',buffer:Buffer.from(await a.save())},
    {name:'b.pdf',mimeType:'application/pdf',buffer:Buffer.from(await b.save())}
  ]);
  await page.locator('[data-extra="pages"]').fill('3,1');
  await page.locator('[data-extra="rotation"]').selectOption('90');
  await page.locator('[data-extra-action="run"]').click();
  const link=page.locator('[data-extra-downloads] a');
  await expect(link).toBeVisible();
  const bytes=await link.evaluate(async a=>Array.from(new Uint8Array(await (await fetch((a as HTMLAnchorElement).href)).arrayBuffer())));
  const pdf=await PDFDocument.load(new Uint8Array(bytes));
  expect(pdf.getPageCount()).toBe(2);
  expect(pdf.getPage(0).getWidth()).toBe(600);
  expect(pdf.getPage(1).getWidth()).toBe(200);
  expect(pdf.getPage(0).getRotation().angle).toBe(90);
});

test('image converter and QR generator produce local output',async ({page})=>{
  await page.goto('/en/tools/image-tools/');
  const png=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=4;c.height=2;c.getContext('2d')!.fillRect(0,0,4,2);return c.toDataURL('image/png').split(',')[1]});
  await page.locator('[data-extra="files"]').setInputFiles({name:'sample.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
  await page.locator('[data-extra="format"]').selectOption('image/png');
  await page.locator('[data-extra="width"]').fill('8');
  await page.locator('[data-extra-action="run"]').click();
  await expect(page.locator('[data-extra-downloads] a')).toContainText('8 × 4');
  await page.goto('/en/tools/qr-generator/');
  await page.locator('[data-extra="input"]').fill('Licat 中文');
  await page.locator('[data-extra-action="run"]').click();
  await expect(page.locator('[data-extra-qr]')).toBeVisible();
  await expect(page.locator('[data-toast-stack] [data-toast-message]')).toHaveText('Done');
});

test('tool favorites and recent visits are shared with personal space; settings can be restored',async({page})=>{
 await page.goto('/en/tools/');
 const card=page.locator('[data-tool-item]').filter({has:page.locator('a[href="/en/tools/profit-calculator/"]')});
 await card.locator('[data-bookmark-url]').click();
 await expect(card.locator('[data-bookmark-url]')).toHaveAttribute('aria-pressed','true');
 await page.locator('[data-tool-view="saved"]').click();
 await expect(page.locator('[data-tool-card]:visible')).toHaveCount(1);
 await card.locator('a').click();
 await expect(page.locator('[data-bookmark-url]')).toHaveAttribute('aria-pressed','true');
 await page.locator('[data-extra="mode"]').selectOption('margin');
 await page.locator('[data-extra="target"]').fill('25');
 await page.locator('[data-extra-action="save-settings"]').click();
 await page.reload();
 await page.locator('[data-extra-action="load-settings"]').click();
 await expect(page.locator('[data-extra="mode"]')).toHaveValue('margin');
 await expect(page.locator('[data-extra="target"]')).toHaveValue('25');
 await page.goto('/en/me/');
 await expect(page.locator('[data-list="tools"] a[href$="/tools/profit-calculator/"]')).toBeVisible();
 await page.goto('/en/tools/');
 await page.locator('[data-tool-view="recent"]').click();
 await expect(page.locator('[data-tool-card]:visible').first()).toHaveAttribute('href','/en/tools/profit-calculator/');
 await page.locator('[data-tool-reset]').first().click();
 await expect(page.locator('[data-tool-card]:visible')).toHaveCount(19);
});
