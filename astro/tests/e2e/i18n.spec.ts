import { test, expect } from '@playwright/test';

const paths = ['', 'projects/', 'ai/', 'skills/', 'blog/', 'resources/', 'prompts/', 'tools/'];

for (const suffix of paths) {
  test('Astro i18n URLs, nav and alternates: '+(suffix||'home'), async ({ page }) => {
    for (const lang of ['zh', 'en'] as const) {
      const url = (lang === 'zh' ? '/' : '/en/') + suffix;
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('html')).toHaveAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://licat.xyz' + url);
      const selected=page.locator(suffix==='skills/'||suffix==='prompts/'
        ? '.site-header .ai-subnav [aria-current="page"]'
        : '.site-header .nav-pill[aria-current="page"]');
      await expect(selected).toHaveAttribute('href', url);
      if(suffix==='skills/'||suffix==='prompts/'){
        await expect(page.locator('.site-header .nav-pill.active')).toHaveAttribute(
          'href',lang==='zh'?'/ai/':'/en/ai/');
      }
      await expect(page.locator('.site-header .lang a[data-locale="zh"]')).toHaveAttribute('href', '/' + suffix);
      await expect(page.locator('.site-header .lang a[data-locale="en"]')).toHaveAttribute('href', '/en/' + suffix);
      await expect(page.locator('link[hreflang="zh-CN"]')).toHaveAttribute('href', 'https://licat.xyz/' + suffix);
      await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', 'https://licat.xyz/en/' + suffix);
    }
  });
}

test('untranslated Blog posts never advertise fake English translations', async ({ page }) => {
  await page.goto('/blog/advanced-seo-geo-guide/');
  await expect(page.locator('link[hreflang="en"]')).toHaveCount(0);
  await expect(page.locator('.site-header a[data-locale="en"]')).toHaveAttribute('href', '/en/blog/');
});

test('prompt detail pages preserve ID and language-specific canonical URLs', async ({ page }) => {
  await page.goto('/prompts/codex-workflow-tips/');
  await expect(page.locator('.site-header a[data-locale="en"]')).toHaveAttribute('href', '/en/prompts/codex-workflow-tips/');
  await page.locator('.site-header .nav-language-trigger').click();
  await page.locator('.site-header a[data-locale="en"]').click();
  await expect(page).toHaveURL(/\/en\/prompts\/codex-workflow-tips\/$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://licat.xyz/en/prompts/codex-workflow-tips/');
  await expect(page.locator('#prompt-article')).not.toBeEmpty();
  await expect(page.locator('.site-header a[data-locale="zh"]')).toHaveAttribute('href', '/prompts/codex-workflow-tips/');
});

test('featured and directory project links retain the language of their entry page', async ({ page, request }) => {
  for (const [route, expected] of [
    ['/', 'zh-CN'], ['/en/', 'en'],
    ['/projects/', 'zh-CN'], ['/en/projects/', 'en'],
  ] as const) {
    await page.goto(route);
    const links = await page.locator('.hero-actions a.hero-cta[href^="/"], .hero-resources a.hero-resource, #projects .projects a.project, .site-section-grid a.site-section-card')
      .evaluateAll(elements => elements.map(element => element.getAttribute('href')).filter((href): href is string => Boolean(href)));
    expect(links.length, 'No project links on ' + route).toBeGreaterThan(0);
    for (const href of new Set(links)) {
      // Lottery calculator is a Chinese-only application.
      if (href === '/lottery-calculate/') continue;
      expect(href.startsWith('/'), 'External/unknown project link on ' + route).toBe(true);
      const response = await request.get(href);
      expect(response.ok(), 'Broken project link ' + route + ' -> ' + href).toBe(true);
      const html = await response.text();
      const actual = /<html\b[^>]*\blang=['"]([^'"]+)['"]/.exec(html)?.[1];
      expect(actual, 'Wrong project language ' + route + ' -> ' + href).toBe(expected);
    }
  }
});

test('EAF native locale routes use one shared layout and reciprocal alternatives', async ({page,request}) => {
  for(const [route,lang,other] of [['/eaf/','zh-CN','/en/eaf/'],['/en/eaf/','en','/eaf/']]){
    await page.goto(route);
    await expect(page.locator('html')).toHaveAttribute('lang',lang);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://licat.xyz'+route);
    await expect(page.locator('link[hreflang="zh-CN"]')).toHaveAttribute('href','https://licat.xyz/eaf/');
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href','https://licat.xyz/en/eaf/');
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('.site-header .lang a[data-locale="'+(lang==='en'?'zh':'en')+'"]')).toHaveAttribute('href',other);
  }
  expect((await request.get('/eaf/en/')).status()).toBe(404);
});

for (const slug of ["ai-writing-audit", "armor-memory", "disable-macos-auto-updates", "greenram", "opencore-h81", "toolscout", "eao"]) {
 test('Native project locale routes: '+slug, async ({page,request}) => {
  for (const [prefix,lang] of [['','zh-CN'],['en/','en']]) {
   const route='/'+prefix+slug+'/';
   await page.goto(route,{waitUntil:'domcontentloaded'});
   await expect(page.locator('html')).toHaveAttribute('lang',lang);
   await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://licat.xyz'+route);
   await expect(page.locator('link[hreflang="zh-CN"]')).toHaveAttribute('href','https://licat.xyz/'+slug+'/');
   await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href','https://licat.xyz/en/'+slug+'/');
   await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href','https://licat.xyz/'+slug+'/');
   await expect(page.locator('main h1')).toHaveCount(1);
   await expect(page.locator('.site-context')).toBeVisible();
   const other=(prefix?'':'en/')+slug+'/';
   const href='/'+other;
   await expect(page.locator('.lang-btn[href="'+href+'"], .lang-switch a[href="'+href+'"], .lang-toggle a[href="'+href+'"]')).toHaveCount(1);
  }
 });
}

test('legacy project aliases are non-indexable and do not use HTTP 301', async ({request})=>{
 for (const slug of ['eao','toolscout','ai-writing-audit','armor-memory','disable-macos-auto-updates','greenram','opencore-h81']) {
  for (const suffix of (['eao','toolscout'].includes(slug)?['zh','en']:['zh'])) {
   const response=await request.get('/'+slug+'/'+suffix+'/',{maxRedirects:0});
   expect(response.status()).toBe(200);
   const html=await response.text();
   expect(html).toContain('content="noindex,follow"');
   expect(html).toContain('https://licat.xyz/'+(suffix==='en'?'en/':'')+slug+'/');
  }
 }
 expect((await request.get('/en/lottery-calculate/')).status()).toBe(404);
});

test('Chinese-only calculator shell renders its existing application without fake alternates', async ({page})=>{
 await page.goto('/lottery-calculate/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('html')).toHaveAttribute('lang','zh-CN');
 await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://licat.xyz/lottery-calculate/');
 await expect(page.locator('link[hreflang="en"]')).toHaveCount(0);
 await expect(page.locator('#root')).not.toBeEmpty();
});
