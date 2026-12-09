import { test, expect } from '@playwright/test';
import { readdir, access } from 'node:fs/promises';
import path from 'node:path';
const discoveredSkillNamesPromise=(async ()=>{
  const entries=await readdir(path.resolve(process.cwd(),'../skills'),{withFileTypes:true});
  const slugs=entries.filter(e=>e.isDirectory()&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(e.name)).map(e=>e.name);
  const real=await Promise.all(slugs.map(async slug=>{
    try{await access(path.resolve(process.cwd(),'../skills',slug,'SKILL.md'));return true}
    catch{return false}
  }));
  return slugs.filter((_,i)=>real[i]).sort();
})();
const discoveredSkillCountPromise=discoveredSkillNamesPromise.then(names=>names.length);

const expectedFeaturedProjects=[
  'Enterprise AI Foundation','Enterprise AI Office','OpenCore · Haswell H81','ToolScout',
  'ai-writing-audit','armor-memory','lottery-calculate','GreenRAM','disable-macos-auto-updates'
];
const featuredProjectCount=expectedFeaturedProjects.length;

test('homepage surfaces the latest blog articles in the active language', async ({page}) => {
 const locales = [
  {route:'/',archive:'/blog/'},
  {route:'/en/',archive:'/en/blog/'},
 ];
 for (const locale of locales) {
  // Compare against the dated archive instead of a hard-coded article slug.
  await page.goto(locale.archive);
  const latest = await page.locator('.blog-list-item h3 a').evaluateAll(links =>
    links.slice(0, 3).map(link => ({ href: link.getAttribute('href'), title: link.textContent?.trim() })));
  expect(latest).toHaveLength(3);
  await page.goto(locale.route);
  const section=page.locator('#blog');
  await expect(section).toBeVisible();
  const previews = section.locator('.home-blog-feature, .home-blog-item');
  await expect(previews).toHaveCount(3);
  for (const [index, article] of latest.entries()) {
   await expect(previews.nth(index)).toHaveAttribute('href', article.href!);
   await expect(previews.nth(index).locator('h3')).toHaveText(article.title!);
  }
  await expect(section.locator('.home-blog-item')).toHaveCount(2);
  await expect(section.locator('.home-blog-footer a')).toHaveAttribute('href',locale.archive);
  await expect(page.locator('.home-section-nav a[href="#blog"]')).toBeVisible();
  const links=await section.locator('a[href*="/blog/"]').evaluateAll(elements =>
   elements.map(element=>element.getAttribute('href')||''));
  const prefix=locale.route==='/en/'?'/en/blog/':'/blog/';
  expect(links.length).toBeGreaterThanOrEqual(4);
  expect(links.every(href=>href.startsWith(prefix))).toBe(true);
 }
});

test('background video cache miss is deferred until page load without console errors', async ({page}) => {
 const cacheMissErrors:string[]=[];
 const videoRequests:{afterLoad:boolean}[]=[];
 let pageLoadComplete=false;
 page.on('load',()=>{pageLoadComplete=true;});
 page.on('console',message=>{
  if(message.type()==='error'&&message.text().includes('ERR_CACHE_MISS')) cacheMissErrors.push(message.text());
 });
 page.on('request',request=>{
  if(request.url().includes('/assets/licat-hero_background_video_20261205.mp4')) videoRequests.push({afterLoad:pageLoadComplete});
 });
 await page.goto('/');
 await expect(page.locator('.site-background-video video')).toHaveAttribute('src',/^blob:/,{timeout:20000});
 expect(videoRequests).toHaveLength(1);
 expect(videoRequests[0].afterLoad).toBe(true);
 expect(cacheMissErrors).toEqual([]);
});

test('fixed background video loops without revealing the static image', async ({page}) => {
 await page.goto('/');
 const layer=page.locator('.site-background-video');
 const video=page.locator('.site-background-video video');
 await expect(layer).toBeAttached();

 // The versioned resource is fetched once and played from its local bytes.
 await expect(video).toHaveAttribute('data-src','/assets/licat-hero_background_video_20261205.mp4');
 await expect(video).toHaveAttribute('src',/^blob:/,{timeout:15000});
 await expect(video).toHaveJSProperty('loop',true);
 await expect(layer).toHaveClass(/is-ready/,{timeout:15000});
 await video.evaluate(element=>{
  const media=element as HTMLVideoElement;
  media.currentTime=Math.max(0,media.duration-0.8);
 });
 await expect.poll(()=>video.evaluate(element=>(element as HTMLVideoElement).currentTime),{timeout:5000}).toBeLessThan(2);
 await expect(layer).toHaveClass(/is-ready/);
 await expect(layer).not.toHaveClass(/is-loop-transition/);
 await expect(layer).toHaveCSS('opacity','1');
});

test('global navigation nests Skills and Prompts under AI', async ({page}) => {
 await page.goto('/');
 await expect(page.locator('.site-header .nav-pill')).toHaveCount(6);
 await expect(page.locator('#journey')).toBeAttached();
 await expect(page.locator('.home-section-nav a[href="#journey"]')).toBeVisible();
 const trigger=page.locator('.site-header .nav-submenu-trigger');
 await trigger.click();
 await expect(trigger).toHaveAttribute('aria-expanded','true');
 await expect(page.locator('.site-header .ai-subnav a')).toHaveCount(2);
 await page.locator('.site-header .ai-subnav a[href="/prompts/"]').click();
 await expect(page).toHaveURL(/\/prompts\/$/);
 await expect(page.locator('.site-header .nav-pill.active')).toHaveAttribute('href','/ai/');
 await expect(page.locator('.site-header .ai-subnav a[aria-current="page"]')).toHaveAttribute('href','/prompts/');
 await page.locator('.site-header .nav-language-trigger').click();
 await page.locator('.site-header .lang a[data-locale="en"]').click();
 await expect(page).toHaveURL(/\/en\/prompts\/$/);
 await expect(page.locator('.site-header .nav-pill.active')).toHaveAttribute('href','/en/ai/');
 await expect(page.locator('.site-header .ai-subnav a[aria-current="page"]')).toHaveAttribute('href','/en/prompts/');
 await page.locator('.site-header .nav-pill[href="/en/blog/"]').click();
 await expect(page).toHaveURL(/\/en\/blog\/$/);
 await expect(page.locator('.site-header .nav-pill.active')).toHaveAttribute('href','/en/blog/');
 await page.locator('.site-header .nav-pill[href="/en/resources/"]').click();
 await expect(page).toHaveURL(/resources/);
 await expect(page.locator('.site-header .nav-pill.active')).toHaveAttribute('href','/en/resources/');
});

test('AI active Liquid Glass pill includes the chevron in both locales and themes',async ({page})=>{
 for(const route of ['/ai/','/skills/','/en/ai/','/en/prompts/']){
  await page.goto(route,{waitUntil:'domcontentloaded'});
  const nav=page.locator('.site-header .nav-links');
  await expect(nav).toHaveClass(/nav-ready/);
  for(const theme of ['light','dark'] as const){
   await page.evaluate(value=>document.documentElement.dataset.theme=value,theme);
   const geometry=await page.locator('.site-header .nav-group').evaluate(group=>{
    const nav=group.parentElement!;
    const indicator=nav.querySelector<HTMLElement>('.nav-indicator')!;
    const link=group.querySelector<HTMLElement>('a.nav-pill')!;
    const button=group.querySelector<HTMLElement>('button.nav-submenu-trigger')!;
    const gi=indicator.getBoundingClientRect();
    const gg=group.getBoundingClientRect();
    const gb=button.getBoundingClientRect();
    return {
     leftDelta:Math.abs(gi.left-gg.left),
     rightDelta:Math.abs(gi.right-gg.right),
     chevronInside:gb.right<=gi.right+2 && gb.left>=gi.left-2,
     textColor:getComputedStyle(link).color,
     arrowColor:getComputedStyle(button).color,
     glassOpacity:getComputedStyle(indicator).opacity
    };
   });
   expect(geometry.leftDelta).toBeLessThan(2.1);
   expect(geometry.rightDelta).toBeLessThan(2.1);
   expect(geometry.chevronInside).toBe(true);
   // Active anchor text eases its color over 320ms on theme changes.
   // Wait until the glass control and chevron have settled to the same ink.
   await expect.poll(async()=>page.locator('.site-header .nav-group').evaluate(group=>{
     const link=group.querySelector<HTMLElement>('.nav-pill')!;
     const chevron=group.querySelector<HTMLElement>('.nav-submenu-trigger')!;
     return getComputedStyle(link).color===getComputedStyle(chevron).color;
   }),{timeout:3000}).toBe(true);
   expect(Number(geometry.glassOpacity)).toBeGreaterThan(.9);
  }
  const trigger=page.locator('.site-header .nav-submenu-trigger');
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded','true');
  await expect(page.locator('.site-header .ai-subnav')).toBeVisible();
 }
});

test('AI subnavigation supports Escape, keyboard and mobile click without clipping',async ({page})=>{
 await page.setViewportSize({width:320,height:844});
 await page.goto('/en/skills/');
 const navLinks=page.locator('.site-header .nav-links');
 const mobileNav=await navLinks.evaluate(el=>({
  overflowX:getComputedStyle(el).overflowX,
  scrollWidth:el.scrollWidth,
  clientWidth:el.clientWidth,
 }));
 expect(mobileNav.overflowX).toBe('auto');
 expect(mobileNav.scrollWidth).toBeGreaterThanOrEqual(mobileNav.clientWidth);
 const trigger=page.locator('.site-header .nav-submenu-trigger');
 await trigger.click();
 await expect(trigger).toHaveAttribute('aria-expanded','true');
 const menu=page.locator('.site-header .ai-subnav');
 await expect(menu).toBeVisible();
 await expect(menu).toHaveAttribute('popover','manual');
 const position=await menu.evaluate(el=>{
  const menu=el.getBoundingClientRect();
  const header=document.querySelector('.site-header')!.getBoundingClientRect();
  return {width:menu.width,overlap:menu.bottom-header.bottom};
 });
 expect(position.width).toBeGreaterThan(100);
 expect(position.overlap).toBeGreaterThan(0);
 // Bounding boxes can extend outside their container but still be paint-clipped.
 const hitTest=await menu.evaluate(el=>{
   const header=document.querySelector<HTMLElement>('.site-header')!;
   const links=[...el.querySelectorAll<HTMLAnchorElement>('a')];
   return {
     headerOverflow:getComputedStyle(header).overflow,
     reachable:links.map(link=>{
       const r=link.getBoundingClientRect();
       const target=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
       return target===link || link.contains(target);
     })
   };
 });
 expect(hitTest.headerOverflow).toBe('visible');
 expect(hitTest.reachable).toEqual([true,true]);
 await page.keyboard.press('Escape');
 await expect(menu).toBeHidden();
 await trigger.click();
 await page.locator('.site-header .ai-subnav a[href="/en/prompts/"]').click();
 await expect(page).toHaveURL(/\/en\/prompts\/$/);
});

test('AI submenu has genuine three-layer Liquid Glass in both themes and languages', async ({page})=>{
 for(const route of ['/','/en/','/skills/','/en/prompts/']){
  await page.goto(route);
  const trigger=page.locator('.site-header .nav-submenu-trigger');
  await trigger.click();
  const menu=page.locator('.site-header .ai-subnav');
  await expect(menu).toBeVisible();
  await expect(menu).toHaveClass(/liquid-demo/);
  for(const theme of ['light','dark'] as const){
   await page.evaluate(value=>document.documentElement.dataset.theme=value,theme);
   const optics=await menu.evaluate(el=>{
    const style=getComputedStyle(el);
    const layer=(name:string)=>getComputedStyle(el.querySelector<HTMLElement>(':scope > .'+name)!);
    const filter=layer('lg-glass-filter');
    const overlay=layer('lg-glass-overlay');
    const rim=layer('lg-glass-specular');
    const rgba=style.backgroundColor.match(/^rgba?\(([^)]+)\)$/);
    const alpha=rgba?(rgba[1].split(',').length===4?Number(rgba[1].split(',')[3]):1):0;
    return {
     alpha,
     backdrop:filter.backdropFilter||filter.webkitBackdropFilter,
     reflection:overlay.backgroundImage,
     rim:rim.boxShadow,
     z:style.zIndex,
     parentOverflow:getComputedStyle(document.querySelector('.site-header')!).overflow
    };
   });
   expect(optics.alpha,'Submenu must not carry an opaque white background').toBeLessThan(.1);
   expect(optics.backdrop).toContain('blur(6px)');
   expect(optics.reflection).toContain('linear-gradient');
   expect(optics.rim).toContain('inset');
   expect(optics.parentOverflow).toBe('visible');
  }
  const links=menu.locator('a');
  await expect(links).toHaveCount(2);
  await page.keyboard.press('Escape');
 }
});
test('prompt library search, detail and share deep links work', async ({page}) => {
 await page.goto('/prompts/');
 await expect(page.locator('#library-view')).toBeVisible();
 await page.locator('#search').fill('Codex');
 await expect(page.locator('#prompt-grid [data-open]').first()).toBeVisible();
 await page.locator('#prompt-grid [data-open]').first().click();
 await expect(page.locator('#detail-view')).toBeVisible();
 await expect(page).toHaveURL(/\/prompts\/[\w.-]+\/$/);
 await expect(page.locator('#prompt-article')).not.toBeEmpty();
 const deepLink=page.url();
 await page.reload();
 await expect(page).toHaveURL(deepLink);
 await expect(page.locator('#detail-view')).toBeVisible();
 await page.locator('#back-link').click();
 await expect(page.locator('#library-view')).toBeVisible();
});
test('minimal necessary agent prompt has six rules and a working dedicated URL', async ({page}) => {
 await page.goto('/prompts/ai-agent-minimal-necessary-execution/');
 await expect(page.locator('#detail-title')).toHaveText('AI Agent 最小必要执行原则 V1.1');
 await expect(page.locator('#prompt-article')).toContainText('普通文章、博客、营销材料、产品宣传册及日常业务工作');
 await expect(page.locator('#prompt-article')).toContainText('任务完成立即停止');
 await expect(page.locator('#prompt-article')).toContainText('以下是强制执行约束');
 await expect(page.locator('#prompt-article')).not.toContainText('适用：约束 AI Agent');
 await expect(page.locator('#copy-btn')).toBeEnabled();
 await page.goto('/en/prompts/ai-agent-minimal-necessary-execution/');
 await expect(page.locator('#detail-title')).toContainText('Minimum Necessary Execution Principles');
 await expect(page.locator('#prompt-article')).toContainText('Stop immediately when the task is complete');
});

test('new coding guideline survives Astro catalogue, deep link and copy boundaries', async ({page}) => {
 await page.goto('/prompts/ai-coding-minimal-defensive/');
 await expect(page.locator('#detail-view')).toBeVisible();
 await expect(page.locator('#detail-title')).toHaveText('AI 编程反过度防御与最小实现指令 V1.0');
 await expect(page.locator('#prompt-article')).toContainText('九、必要的安全与正确性边界');
 await expect(page.locator('#prompt-article')).not.toContainText('适用：Codex');
 await expect(page.locator('#copy-btn')).toBeEnabled();
 await page.locator('#back-link').click();
 await page.locator('#search').fill('过度防御');
 await expect(page.locator('#prompt-grid [data-open="ai-coding-minimal-defensive-v1"]')).toBeVisible();
});

test('four newly localized prompts show English instructions and preserve language deep links', async ({page}) => {
 const cases = [
  ['ai-natural-communication-v1.6.0', 'ai-natural-communication', 'The purpose of writing is not to display knowledge'],
  ['ai-high-value-writing-audit-v1.1', 'ai-high-value-writing-audit', 'what is worth saying'],
  ['detailflow-ecommerce', 'detailflow-ecommerce', 'Approval Gate 2'],
  ['ai-coding-minimal-defensive-v1', 'ai-coding-minimal-defensive', 'Avoid repeated validation'],
 ] as const;
 for (const [id,slug,phrase] of cases) {
  await page.goto('/en/prompts/'+slug+'/');
  await expect(page.locator('#detail-view')).toBeVisible();
  await expect(page.locator('#prompt-article')).toContainText(phrase);
  await expect(page.locator('#prompt-article')).not.toContainText('Original Chinese prompt.');
  await expect(page.locator('#copy-btn')).toBeEnabled();
  await expect(page.locator('#source-btn')).toHaveAttribute(
   'href','https://github.com/licat233/licat233.github.io/blob/main/en/prompts/content/'+id+'.md');
  const englishText=await page.locator('#prompt-article').innerText();
  expect(/[\u3400-\u9fff]/.test(englishText),'English prompt should not include Chinese text').toBe(false);
  // Large Markdown tables must scroll within the reader, not stretch mobile viewport.
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.visualViewport.width+3);
  expect(overflow,'Prompt content must not widen mobile viewport: '+id).toBe(false);
  await page.locator('.site-header .nav-language-trigger').click();
  await page.locator('.site-header .lang a[data-locale="zh"]').click();
  await expect(page).toHaveURL('http://127.0.0.1:4321/prompts/'+slug+'/');
  await expect(page.locator('#copy-btn')).toBeEnabled();
  await page.locator('.site-header .nav-language-trigger').click();
  await page.locator('.site-header .lang a[data-locale="en"]').click();
  await expect(page).toHaveURL('http://127.0.0.1:4321/en/prompts/'+slug+'/');
  await expect(page.locator('#prompt-article')).toContainText(phrase);
 }
});

test('writing review guide links the current natural communication guide without a pinned version',async ({page})=>{
 for(const prefix of ['/','/en/']){
  await page.goto(prefix+'prompts/ai-high-value-writing-audit/');
  const guideHref=await page.locator('#prompt-grid a[data-open^="ai-natural-communication-v"]').getAttribute('href');
  const companion=page.locator('#detail-tags a.detail-tag');
  await expect(companion).toHaveAttribute('href',guideHref!);
  await expect(companion).not.toContainText(/V\d+(?:\.\d+)+/);
  await expect(page.locator('#detail-summary')).not.toContainText(/V\d+(?:\.\d+)+/);
 }
});

test('natural communication V1.6.0 is readable at its permanent URL in both languages',async ({page})=>{
 await page.goto('/prompts/ai-natural-communication/');
 await expect(page.locator('#detail-title')).toHaveText('AI 说人话指南 V1.6.0');
 await expect(page.locator('#prompt-article')).toContainText('写作的目的不是展示知识，而是让读者理解知识');
 await expect(page.locator('#prompt-article')).not.toContainText('副标题：');
 await page.goto('/en/prompts/ai-natural-communication/');
 await expect(page.locator('#detail-title')).toContainText('V1.6.0');
 await expect(page.locator('#prompt-article')).toContainText('The purpose of writing is not to display knowledge');
 await expect(page.locator('#prompt-article')).not.toContainText('Subtitle:');
});

test('Agent V3 replaces V2 at the existing permanent URL',async ({page})=>{
 await page.goto('/prompts/agent-efficient-execution/');
 await expect(page.locator('#detail-title')).toHaveText('AI Agent 高效执行与防漂移指令 V3.0');
 await expect(page.locator('#prompt-article')).toContainText('任务锚定');
 await page.goto('/prompts/agent-efficient-execution-v3/');
 await expect(page).toHaveURL('http://127.0.0.1:4321/prompts/agent-efficient-execution/');
 await expect(page.locator('#detail-title')).toHaveText('AI Agent 高效执行与防漂移指令 V3.0');
 await page.goto('/prompts/?p=agent-efficient-execution');
 await expect(page).toHaveURL('http://127.0.0.1:4321/prompts/agent-efficient-execution/');
 await expect(page.locator('#detail-title')).toHaveText('AI Agent 高效执行与防漂移指令 V3.0');
});

test('English prompt library displays its translated copy', async ({page}) => {
 await page.goto('/en/prompts/agent-efficient-execution/');
 await expect(page.locator('#detail-view')).toBeVisible();
 await expect(page.locator('#prompt-article')).toContainText(/execution agent/i);
 await expect(page.locator('#copy-btn')).toBeEnabled();
});

test('prompt URLs expose exactly one H1 for their visible page', async ({page}) => {
 for (const route of ['/prompts/','/en/prompts/','/prompts/ai-natural-communication/','/en/prompts/ai-natural-communication/']) {
  await page.goto(route);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toBeVisible();
 }
});

test('old shared query URLs and versioned detail URLs reach permanent prompt pages',async ({page})=>{
 await page.goto('/en/prompts/?p=ai-coding-minimal-defensive-v1');
 await expect(page).toHaveURL('http://127.0.0.1:4321/en/prompts/ai-coding-minimal-defensive/');
 await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
  'href','https://licat.xyz/en/prompts/ai-coding-minimal-defensive/');
 await expect(page.locator('#prompt-article')).toContainText('Avoid repeated validation');
 await page.goto('/prompts/?p=ai-natural-communication-v1.3');
 await expect(page).toHaveURL('http://127.0.0.1:4321/prompts/ai-natural-communication/');
 for (const oldSlug of [
  'ai-natural-communication-v1.3',
  'ai-natural-communication-v1.3.1',
  'ai-natural-communication-v1.3.2',
  'ai-natural-communication-v1.3.3',
  'ai-natural-communication-v1.3.4',
  'ai-natural-communication-v1.4.0'
 ]) {
  await page.goto('/prompts/'+oldSlug+'/');
  await expect(page).toHaveURL('http://127.0.0.1:4321/prompts/ai-natural-communication/');
 }
 for (const [oldSlug,newSlug] of [
  ['ai-high-value-writing-audit-v1.1','ai-high-value-writing-audit'],
  ['ai-agent-minimal-necessary-execution-v1','ai-agent-minimal-necessary-execution'],
  ['agent-efficient-execution-v3','agent-efficient-execution'],
  ['ai-coding-minimal-defensive-v1','ai-coding-minimal-defensive']
 ]) {
  await page.goto('/en/prompts/'+oldSlug+'/');
  await expect(page).toHaveURL('http://127.0.0.1:4321/en/prompts/'+newSlug+'/');
 }
});

test('prompt detail URLs contain real static HTML, SEO metadata and working copy/share',async ({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write'],{origin:'http://127.0.0.1:4321'});
 const route='/en/prompts/ai-coding-minimal-defensive/';
 const response=await page.goto(route);
 expect(response?.status()).toBe(200);
 await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href','https://licat.xyz'+route);
 await expect(page.locator('link[hreflang="zh-CN"]')).toHaveAttribute('href','https://licat.xyz/prompts/ai-coding-minimal-defensive/');
 await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href','https://licat.xyz'+route);
 await expect(page.locator('#detail-view')).toBeVisible();
 await expect(page.locator('#prompt-article h2').first()).toBeVisible();
 await expect(page.locator('#prompt-article')).toContainText('Avoid repeated validation');
 await expect(page.locator('#copy-btn')).toBeEnabled();
 await page.locator('#share-btn').click();
 await expect.poll(()=>page.evaluate(()=>navigator.clipboard.readText())).toBe('http://127.0.0.1:4321'+route);
 await page.locator('#copy-btn').click();
 await expect.poll(()=>page.evaluate(()=>navigator.clipboard.readText())).toContain('Avoid repeated validation');
 await page.locator('#back-link').click();
 await expect(page).toHaveURL(/\/en\/prompts\/$/);
});

test('theme preference persists between content pages',async ({page})=>{
 await page.goto('/');
 const toggle=page.locator('.site-header .theme-toggle');
 const before=await page.locator('html').getAttribute('data-theme');
 await toggle.click();
 await expect.poll(()=>page.locator('html').getAttribute('data-theme')).not.toBe(before);
 const after=await page.locator('html').getAttribute('data-theme');
 await page.locator('.site-header .nav-pill[href="/blog/"]').click();
 await expect(page.locator('html')).toHaveAttribute('data-theme',after!);
});

test('project and Skill pages load with correct site hierarchy',async ({page})=>{
 await page.goto('/projects/');
 await expect(page.locator('.site-header .nav-pill.active')).toHaveAttribute('href','/projects/');
 await expect(page.locator('.site-section-card')).toHaveCount(featuredProjectCount);
 await page.locator('.site-section-card[href="/eao/"]').click();
 await expect(page).toHaveURL(/\/eao\/$/);
 await expect(page.locator('.site-context')).toContainText('Enterprise AI Office');
 await page.goto('/projects/');
 await page.locator('.site-section-card[href="/eaf/"]').click();
 await expect(page).toHaveURL(/\/eaf\/$/);
 await expect(page.locator('.seo-breadcrumbs')).toContainText('Enterprise AI Foundation');
 await expect(page.locator('.site-header a[href="/projects/"]').first()).toBeVisible();
 await page.goto('/skills/');
 await expect(page.locator('.site-section-card')).toHaveCount(await discoveredSkillCountPromise);
});

test('critical local links and assets return no HTTP errors', async ({page}) => {
 const failures: string[] = [];
 page.on('response', response => {
   if (response.url().startsWith('http://127.0.0.1:4321/') && response.status() >= 400)
     failures.push(response.status() + ' ' + response.url());
 });
 for (const route of ['/', '/en/', '/projects/', '/skills/', '/blog/', '/en/blog/',
                      '/prompts/', '/en/prompts/', '/eaf/', '/en/eaf/', '/eao/', '/en/eao/', '/en/toolscout/']) {
   await page.goto(route, {waitUntil:'domcontentloaded'});
   await expect(page.locator('main').first()).toBeAttached();
   await page.waitForTimeout(120);
 }
 await page.goto('/prompts/codex-workflow-tips/');
 await expect(page.locator('#prompt-article')).not.toBeEmpty();
 expect(failures, 'Broken local resources: ' + failures.join(', ')).toEqual([]);
});

test('prompt copy and cross-language sharing preserve the selected prompt', async ({page,context}) => {
 await context.grantPermissions(['clipboard-read','clipboard-write'], {
   origin: 'http://127.0.0.1:4321'
 });
 await page.goto('/prompts/codex-workflow-tips/');
 await expect(page.locator('#copy-btn')).toBeEnabled();
 await expect(page.locator('.site-header .lang a[data-locale="en"]'))
   .toHaveAttribute('href','/en/prompts/codex-workflow-tips/');
 await page.locator('#copy-btn').click();
 await expect(page.locator('[data-toast-stack]')).toContainText(/已复制/);
 const copied=await page.evaluate(() => navigator.clipboard.readText());
 expect(copied.length).toBeGreaterThan(100);
});

test('homepage project and Skill previews share one bilingual data structure',async ({page})=>{
  for(const url of ['/','/en/']){
   await page.goto(url);
   const cards=page.locator('#projects .projects > a.project');
   await expect(cards).toHaveCount(featuredProjectCount);
   await expect(cards.locator('h3')).toHaveText(expectedFeaturedProjects);
   await expect(page.locator('#skills .skill-card')).toHaveCount(await discoveredSkillCountPromise);
   expect((await page.locator('#skills .skill-card h3').allTextContents()).map(x=>x.trim()).sort()).toEqual(await discoveredSkillNamesPromise);
   await expect(cards.first().locator('.project-icon svg')).toBeAttached();
   await expect(page.locator('#projects a.project[href="'+(url==='/en/'?'/en/eao/':'/eao/')+'"] .project-icon svg')).toBeAttached();
 }
});

test('featured project grid keeps an unpaired final card readable at desktop and mobile widths',async ({page})=>{
 for(const url of ['/','/en/']){
  await page.setViewportSize({width:1280,height:900});
  await page.goto(url);
  const cards=page.locator('#projects .projects > a.project');
  await expect(cards).toHaveCount(featuredProjectCount);
  const desktop=await cards.last().evaluate(el=>{
   const style=getComputedStyle(el);
   return {
    start:style.gridColumnStart,
    end:style.gridColumnEnd,
    width:el.getBoundingClientRect().width,
    gridWidth:el.parentElement!.getBoundingClientRect().width,
    number:getComputedStyle(el,'::after').content
   };
  });
  if(featuredProjectCount%2===1){
   expect(desktop.start).toBe('4');
   expect(desktop.end).toBe('span 6');
  }
  expect(desktop.width).toBeGreaterThan(desktop.gridWidth*.3);
  expect(desktop.number).toContain('counter(featured-project, decimal-leading-zero)');

  await page.setViewportSize({width:390,height:844});
  await page.reload();
  const mobile=await cards.evaluateAll(elements=>elements.map(el=>{
   const style=getComputedStyle(el);
   return {start:style.gridColumnStart,width:el.getBoundingClientRect().width};
  }));
  expect(mobile.every(card=>card.start==='1'&&card.width>300)).toBe(true);
 }
});

test('both prompt languages render the shared catalog UI and all 18 items',async ({page})=>{
 for(const url of ['/prompts/','/en/prompts/']){
   await page.goto(url);
   await expect(page.locator('#prompt-grid .prompt-card')).toHaveCount(18);
   await expect(page.locator('#filters [data-filter]')).toHaveCount(5);
   await expect(page.locator('#copy-btn')).toBeAttached();
   await expect(page.locator('#share-btn')).toBeAttached();
 }
});

test('single Astro prompt catalogue powers SSR cards and search without second JS copy',async ({page})=>{
 for(const lang of ['','en/']){
   await page.goto('/'+lang+'prompts/');
   const data=await page.locator('#prompt-catalogue').textContent();
   const payload=JSON.parse(data!);
   expect(payload.items).toHaveLength(18);
   expect(payload.translatedEnglish).toHaveLength(18);
   await expect(page.locator('#prompt-grid [data-open]')).toHaveCount(18);
   await page.locator('#search').fill(lang?'memory':'记忆');
   await expect(page.locator('#prompt-grid [data-open]').first()).toBeVisible();
   await page.locator('#search').fill('');
 }
});

test('Projects and Skills directories use original three-layer Liquid Glass', async ({page}) => {
 for(const route of ['/projects/','/en/projects/','/skills/','/en/skills/']){
   await page.goto(route);
   const cards=page.locator('.site-section-grid > .site-section-card');
   const count=route.includes('projects')?featuredProjectCount:await discoveredSkillCountPromise;
   await expect(cards).toHaveCount(count);
   for(const mode of ['light','dark']){
     await page.evaluate(mode=>document.documentElement.setAttribute('data-theme',mode),mode);
     for(const card of await cards.all()){
       await expect(card).toHaveClass(/\bliquid-demo\b/);
       await expect(card.locator(':scope > .lg-glass-filter')).toHaveCount(1);
       await expect(card.locator(':scope > .lg-glass-overlay')).toHaveCount(1);
       await expect(card.locator(':scope > .lg-glass-specular')).toHaveCount(1);
     }
     const optical=await cards.first().evaluate(el=>{
       const filter=el.querySelector<HTMLElement>(':scope > .lg-glass-filter')!;
       const overlay=el.querySelector<HTMLElement>(':scope > .lg-glass-overlay')!;
       const specular=el.querySelector<HTMLElement>(':scope > .lg-glass-specular')!;
       const text=el.querySelector<HTMLElement>(':scope > .licat-card-content') || el.querySelector<HTMLElement>('h2')!;
       const card=getComputedStyle(el),blur=getComputedStyle(filter);
       return {
         cardBg:card.backgroundColor,
         blur:blur.backdropFilter||blur.webkitBackdropFilter,
         overlay:getComputedStyle(overlay).backgroundImage,
         rim:getComputedStyle(specular).boxShadow,
         textZ:getComputedStyle(text).zIndex,
         cardPosition:card.position
       };
     });
     expect(optical.cardBg).toMatch(/(?:rgba?\(0, 0, 0, 0\)|transparent|#0000)/);
     expect(optical.blur).toContain('blur(');
     expect(optical.overlay).toContain('linear-gradient');
     expect(optical.rim).toContain('inset');
     expect(Number(optical.textZ)).toBeGreaterThan(2);
     expect(optical.cardPosition).toBe('relative');
   }
 }
 // The existing homepage featured cards must keep their previously accepted
 // glass structure; do not fix the directory by changing the homepage UI.
 await page.goto('/');
 await expect(page.locator('#projects .project.liquid-demo')).toHaveCount(featuredProjectCount);
 await expect(page.locator('#projects .project > .lg-glass-filter')).toHaveCount(featuredProjectCount);
});

test('every Astro-owned glass surface uses the complete material in both languages',async ({page})=>{
 const routes=[
  {url:'/',minimum:23},{url:'/en/',minimum:23},
  {url:'/projects/',minimum:12},{url:'/en/projects/',minimum:12},
  {url:'/skills/',minimum:6},{url:'/en/skills/',minimum:6},
  {url:'/blog/',minimum:4},{url:'/en/blog/',minimum:4},
  {url:'/prompts/',minimum:4},{url:'/en/prompts/',minimum:4}
 ];
 for(const {url,minimum} of routes){
  await page.goto(url);
  const report=await page.evaluate(()=>{
   const nodes=[...document.querySelectorAll('.liquid-demo')];
   const classes=['lg-glass-filter','lg-glass-overlay','lg-glass-specular'];
   return {
    count:nodes.length,
    bad:nodes.flatMap(node=>{
     const children=[...node.children] as HTMLElement[];
     const layers=classes.map(name=>children.filter(child=>child.classList.contains(name)));
     const found=layers.every(items=>items.length===1 && items[0].getAttribute('aria-hidden')==='true');
     return found?[]:[{tag:node.tagName,classes:node.className,layers:layers.map(x=>x.length)}];
    }),
    cssLinked:[...document.styleSheets].some(sheet=>{
       if(!sheet.href || !/\/(?:portfolio-liquid-glass|bundle-(?:home|prompts|content|blog|resources))\.css/.test(sheet.href))return false;
       try {
         return [...sheet.cssRules].some(rule=>rule.cssText.includes('.lg-glass-filter'));
       }catch{return false}
     })
   };
  });
  expect(report.count, 'Glass surfaces missing on '+url).toBeGreaterThanOrEqual(minimum);
  expect(report.cssLinked, 'Optical CSS not loaded on '+url).toBe(true);
  expect(report.bad, 'Glass surfaces missing layers on '+url).toEqual([]);
 }
});

test('shared GlassSurface keeps link, button, nav, and footer semantics',async ({page})=>{
 for(const route of ['/','/en/']){
   await page.goto(route);
   await expect(page.locator('header.site-header.liquid-demo nav')).toBeVisible();
   await expect(page.locator('.nav-preferences.liquid-demo button.theme-toggle')).toHaveCount(1);
   await expect(page.locator('.site-header a.github-cta')).toHaveCount(0);
   await expect(page.locator('.site-footer a[href="https://github.com/licat233"]')).toBeVisible();
   await expect(page.locator('.hero-actions a.hero-cta.liquid-demo')).toHaveAttribute('href',route==='/en/'?'/en/eaf/':'/eaf/');
   await expect(page.locator('footer.site-footer.liquid-demo')).toHaveCount(1);
   await expect(page.locator('#projects a.project.liquid-demo')).toHaveCount(featuredProjectCount);
   await expect(page.locator('#skills article.skill-card.liquid-demo')).toHaveCount(await discoveredSkillCountPromise);
   await expect(page.locator('.principles article.principle.liquid-demo')).toHaveCount(3);
 }
});

test('bilingual Astro home does not hit unauthenticated GitHub REST or log malformed SVG',async ({page})=>{
  const errors:string[]=[];
  const forbidden:string[]=[];
  const dynamicApi:string[]=[];
  page.on('console',message=>{
    if(message.type()==='error' && /(?:<path> attribute d|Expected number)/i.test(message.text()))
      errors.push(message.text());
  });
  page.on('request',request=>{
    if(request.url().startsWith('https://api.github.com/'))dynamicApi.push(request.url());
  });
  page.on('response',response=>{
    if(response.url().startsWith('https://api.github.com/')&&response.status()>=400)
      forbidden.push(response.status()+' '+response.url());
  });
  for(const route of ['/','/en/']){
    await page.goto(route,{waitUntil:'load'});
    await expect(page.locator('.site-header .github-mark')).toHaveCount(0);
    await expect(page.locator('.site-footer a[href="https://github.com/licat233"]')).toBeVisible();
    const lengths=await page.locator('.site-header svg.nav-icon path').evaluateAll(paths=>paths.map(el=>(el as SVGPathElement).getTotalLength()));
    expect(lengths).toHaveLength(6);expect(lengths.every(len=>len>0)).toBe(true);
    await expect(page.locator('#skills .skill-card')).toHaveCount(await discoveredSkillCountPromise);
    await expect(page.locator('script[src*="portfolio-skills.js"]')).toHaveCount(0);
    await page.waitForTimeout(350);
  }
  expect(errors,'SVG parsing errors leaked into Chrome console').toEqual([]);
  expect(dynamicApi,'Site must not call GitHub REST in visitor browser').toEqual([]);
  expect(forbidden,'Unnecessary GitHub API 403s').toEqual([]);
});

test('AI toolkit links real published sources in both languages and preserves glass',async ({page})=>{
 for(const route of ['/ai/','/en/ai/']){
   await page.goto(route);
   await expect(page.locator('.site-header .nav-pill.active')).toHaveAttribute('href',route);
   const cards=page.locator('.site-section-grid > a.site-section-card');
   await expect(cards).toHaveCount(5);
   for(const card of await cards.all()){
     await expect(card).toHaveClass(/\bliquid-demo\b/);
     for(const name of ['lg-glass-filter','lg-glass-overlay','lg-glass-specular'])
       await expect(card.locator(':scope > .'+name)).toHaveCount(1);
   }
   const en=route.startsWith('/en/');
   await expect(cards.nth(0)).toHaveAttribute('href',en?'/en/skills/':'/skills/');
   await expect(cards.nth(1)).toHaveAttribute('href',en?'/en/prompts/':'/prompts/');
   await expect(cards.nth(2)).toHaveAttribute('href',en?'/en/toolscout/':'/toolscout/');
   await expect(cards.nth(3)).toHaveAttribute('href',en?'/en/eaf/':'/eaf/');
   await expect(cards.nth(4)).toHaveAttribute('href',en?'/en/armor-memory/':'/armor-memory/');
   await expect(page.locator('.site-header .lang a[data-locale="'+(en?'zh':'en')+'"]'))
     .toHaveAttribute('href',en?'/ai/':'/en/ai/');
 }
});



test('visible breadcrumbs match their BreadcrumbList JSON-LD on public content routes', async ({ page }) => {
  for (const route of ['/blog/website-seo-geo-basics/','/resources/','/projects/','/skills/','/ai/','/en/blog/ga4-gtm-lead-tracking/','/en/prompts/ai-natural-communication/']) {
    await page.goto(route);
    const nav = page.locator('nav.seo-breadcrumbs');
    await expect(nav).toBeVisible();
    const count = await nav.locator('li').count();
    const schema = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes =>
      nodes.map(node => {try {return JSON.parse(node.textContent || '{}')} catch {return {}}})
        .find(entry => entry['@type'] === 'BreadcrumbList'));
    expect(schema?.itemListElement?.length,route).toBe(count);
    expect(new URL(schema.itemListElement.at(-1).item).pathname,route).toBe(route);
    await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  }
});

test('personal space opens locally and bookmarks from the dock or detail action remain available',async ({page},info)=>{
 for(const prefix of ['','/en']){
   // Compact screens may intentionally hide the dock to protect content.
   const compact=info.project.name.includes('mobile');
   const path=compact?'/skills/design-button-ui/':'/projects/';
   await page.goto(prefix+path);
   const link=page.locator('.site-header a.personal-trigger');
   await expect(link).toHaveAttribute('href',prefix+'/me/');
   await expect(page.locator('.personal-dialog')).toHaveCount(0);
   const dock=page.locator('[data-site-utilities]'),toggle=dock.locator('[data-utility-toggle]');
   if(!compact){
     await page.evaluate(async()=>{for(let y=Math.ceil(innerHeight*.8);y<document.documentElement.scrollHeight-innerHeight;y+=80){scrollTo({top:y,behavior:'instant'});await new Promise<void>(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())));if(!document.querySelector<HTMLElement>('[data-site-utilities]')!.hidden)break;}});
     await expect(dock).toBeVisible();
     if(await toggle.getAttribute('aria-expanded')!=='true')await toggle.click();
   }
   const save=compact?page.locator('[data-bookmark-url]').first():dock.locator('[data-utility-save]');
   await expect(save).toBeVisible();
   await save.click();
   await expect(save).toHaveAttribute('aria-pressed','true');
   await link.click();
   await expect(page).toHaveURL(prefix+'/me/');
   await expect(page.locator('[data-list="saved"] a[href$="'+prefix+path+'"]')).toBeVisible();
 }
});
