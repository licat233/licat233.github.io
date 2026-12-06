import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Validate the complete published Sitemap, not a hand-picked set of pages.
// This is a build-output audit. Search indexing and Rich Results eligibility
// still require the external Google tools and cannot be inferred from this run.
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const origin = 'https://licat.xyz';
const text = name => readFile(path.join(dist, name), 'utf8');
function ensure(ok, message) {
  if (!ok) throw new Error('SEO_AUDIT_FAIL: ' + message);
}
function tags(html, tag) {
  return html.match(new RegExp('<' + tag + '\\b[^>]*>', 'gi')) || [];
}
function attrs(markup) {
  return Object.fromEntries([...markup.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/g)]
    .map(match => [match[1].toLowerCase(), match[3]]));
}
// Count decoded Unicode code points, not HTML entity bytes or UTF-16 units.
function decodedText(value) {
  const named = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: '\u00a0' };
  return value.replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (entity, key) => {
    if (key.startsWith('#')) return String.fromCodePoint(key[1].toLowerCase() === 'x'
      ? parseInt(key.slice(2), 16) : Number(key.slice(1)));
    return named[key.toLowerCase()] ?? entity;
  });
}
const sitemapIndex = await text('sitemap-index.xml');
ensure(sitemapIndex.includes('<loc>https://licat.xyz/sitemap-0.xml</loc>'),
  'Official Sitemap Index does not reference sitemap-0.xml');
const xml = await text('sitemap-0.xml');
ensure(!/<xhtml:link\b/.test(xml),
  'Sitemap should keep hreflang in page HTML rather than duplicate it in XML');
const urls = [...xml.matchAll(/<loc>(https:\/\/licat\.xyz\/[^<]*)<\/loc>/g)]
  .map(match => match[1].replaceAll('&amp;', '&'));
ensure(urls.length >= 60, 'Sitemap unexpectedly short');
ensure(new Set(urls).size === urls.length, 'Sitemap repeats canonical URLs');
const inbound = new Map(urls.map(url => [url, 0]));
let imageCount = 0, structuredCount = 0, linkCount = 0, contentSchemaCount = 0;
const projectSchemaTypes = {
  "greenram": "SoftwareApplication",
  "eao": "SoftwareApplication",
  "armor-memory": "SoftwareSourceCode",
  "ai-writing-audit": "SoftwareSourceCode",
  "toolscout": "SoftwareApplication",
  "disable-macos-auto-updates": "SoftwareSourceCode",
  "opencore-h81": "SoftwareSourceCode",
  "lottery-calculate": "WebApplication"
};
const articlePromptSlugs = new Set(['ai-natural-communication', 'codex-workflow-tips']);
for (const url of urls) {
  const pathname = new URL(url).pathname;
  ensure(pathname.endsWith('/'), 'noncanonical trailing slash: ' + url);
  const file = pathname.slice(1) + 'index.html';
  const html = await text(file);
  const head = html.split(/<\/head>/i)[0] || '';
  const htmlTag = tags(html, 'html')[0] || '';
  ensure(['zh-CN', 'en'].includes(attrs(htmlTag).lang), 'missing/invalid language: ' + url);
  ensure(/<title[^>]*>[^<]+<\/title>/i.test(head), 'missing title: ' + url);
  const descriptions = tags(head, 'meta').filter(tag => attrs(tag).name === 'description');
  ensure(descriptions.length === 1 && Boolean(attrs(descriptions[0]).content?.trim()),
    'missing/duplicate meta description: ' + url);
  const descriptionLength = [...decodedText(attrs(descriptions[0]).content)].length;
  ensure(descriptionLength <= 160, 'meta description exceeds 160 characters (' + descriptionLength + '): ' + url);
  const ogImages = tags(head, 'meta').filter(tag => attrs(tag).property === 'og:image');
  const twitterImages = tags(head, 'meta').filter(tag => attrs(tag).name === 'twitter:image');
  const twitterCards = tags(head, 'meta').filter(tag => attrs(tag).name === 'twitter:card');
  const expectedImage = origin + '/assets/licat-social.jpg';
  ensure(ogImages.length === 1 && attrs(ogImages[0]).content === expectedImage,
    'missing/duplicate/wrong Open Graph image: ' + url);
  ensure(twitterImages.length === 1 && attrs(twitterImages[0]).content === expectedImage,
    'missing/duplicate/wrong Twitter preview image: ' + url);
  ensure(twitterCards.length === 1 && attrs(twitterCards[0]).content === 'summary_large_image',
    'missing/wrong Twitter card type: ' + url);
  const ogTitles = tags(head, 'meta').filter(tag => attrs(tag).property === 'og:title');
  ensure(ogTitles.length === 1 && Boolean(attrs(ogTitles[0]).content),
    'Open Graph title is missing: ' + url);
  const canonicals = tags(head, 'link').filter(tag => attrs(tag).rel === 'canonical');
  ensure(canonicals.length === 1 && attrs(canonicals[0]).href === url,
    'canonical mismatch/duplicate: ' + url);
  ensure(!tags(head, 'meta').some(tag =>
      /noindex/i.test(attrs(tag).content || '') &&
      ['robots', 'googlebot'].includes(attrs(tag).name)),
    'unexpected noindex: ' + url);
  const headings = html.match(/<h1\b/gi) || [];
  ensure(headings.length === 1, 'expected exactly one H1: ' + url + ' found ' + headings.length);
  for (const image of tags(html, 'img')) {
    imageCount++;
    ensure(Object.hasOwn(attrs(image), 'alt'), 'image lacks alt attribute: ' + url);
  }
  const schemas = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match, i) => {
      try { return JSON.parse(match[1]); }
      catch (error) { throw new Error('SEO_AUDIT_FAIL: invalid JSON-LD: ' + url + ' script ' + i + ' ' + error); }
    });
  structuredCount += schemas.length;
  const route = pathname.replace(/^\/en\//, '/').split('/').filter(Boolean);
  const expectedType = route[0] === 'blog' && route.length === 2 ? 'BlogPosting'
    : route[0] === 'prompts' && route.length === 2
      ? (articlePromptSlugs.has(route[1]) ? 'Article' : 'CreativeWork')
      : route.length === 1 ? projectSchemaTypes[route[0]] : undefined;
  if (expectedType) {
    const nodes = schemas.flatMap(schema => schema['@graph'] || [schema]);
    const mainTypes = ['Article', 'BlogPosting', 'CreativeWork', 'SoftwareApplication', 'SoftwareSourceCode', 'WebApplication'];
    const main = nodes.filter(node => mainTypes.includes(node['@type']));
    ensure(main.length === 1 && main[0]['@type'] === expectedType, 'missing/duplicate/wrong main content Schema (' + expectedType + '): ' + url);
    const entity = main[0];
    ensure(entity['@context'] === 'https://schema.org' && entity['@id']?.startsWith(url + '#') &&
      (entity.name || entity.headline)?.trim() && entity.description?.trim() &&
      entity.inLanguage === attrs(htmlTag).lang && entity.mainEntityOfPage?.['@id'] === url &&
      entity.author?.name === 'Licat', 'invalid main content Schema properties: ' + url);
    if (expectedType === 'BlogPosting') ensure(entity.headline && !Number.isNaN(Date.parse(entity.datePublished)), 'invalid blog article fields: ' + url);
    else ensure(entity.url === url, 'main content Schema URL mismatch: ' + url);
    contentSchemaCount++;
  }
  const crumbs = schemas.filter(schema => schema['@type'] === 'BreadcrumbList');
  const isHome = pathname === '/' || pathname === '/en/';
  if (isHome) ensure(crumbs.length === 0, 'homepage should not have a breadcrumb: ' + url);
  else {
    ensure(crumbs.length === 1, 'missing/duplicate BreadcrumbList: ' + url);
    const steps = crumbs[0].itemListElement;
    ensure(Array.isArray(steps) && steps.length >= 2 &&
      steps.every((step, i) => step.position === i + 1 && step.name && step.item) &&
      steps.at(-1).item === url, 'invalid breadcrumb path: ' + url);
    ensure(html.includes('class="seo-breadcrumbs"') ||
      html.includes('class="site-context"') ||
      html.includes('aria-label="面包屑导航"'),
      'visible breadcrumb missing: ' + url);
  }
  for (const tag of tags(html, 'a')) {
    const href = attrs(tag).href;
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) continue;
    let target;
    try { target = new URL(href, url); }
    catch { continue; }
    if (target.origin !== origin || target.pathname === pathname) continue;
    const canonicalTarget = origin + target.pathname;
    if (inbound.has(canonicalTarget)) {
      inbound.set(canonicalTarget, inbound.get(canonicalTarget) + 1);
      linkCount++;
    }
  }
}
const orphans = [...inbound].filter(([_, count]) => count === 0).map(([url]) => url);
ensure(orphans.length === 0, 'orphaned Sitemap page(s): ' + orphans.join(', '));
const full = await text('llms-full.txt');
ensure(full.startsWith('# Licat — Published Knowledge Full Text'), 'missing knowledge bundle');
const articleUrls = urls.filter(url => /\/blog\/[^/]+\/$/.test(url));
const bundleUrls = [...full.matchAll(/^Canonical: (https:\/\/licat\.xyz\/[^\n]*)$/gm)].map(m => m[1]);
ensure(articleUrls.every(url => bundleUrls.includes(url)), 'missing blog in llms-full.txt');
const llms = await text('llms.txt');
ensure(llms.includes('https://licat.xyz/llms-full.txt'), 'llms.txt full bundle link missing');
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const mdPath = pathname === '/' || pathname === '/en/' ? pathname + 'index.md' : pathname.replace(/\/$/,'') + '.md';
  const markdown = await text(mdPath.slice(1));
  const html = await text(pathname.slice(1) + 'index.html');
  ensure(markdown.includes(url) && markdown.length > 100, 'invalid Markdown: ' + mdPath);
  ensure(html.includes('rel="alternate" type="text/markdown" href="' + origin + mdPath + '"'), 'missing Markdown alternate: ' + url);
  ensure(llms.includes(origin+mdPath), 'missing llms index entry: ' + mdPath);
  ensure(html.includes('rel="describedby" type="text/plain" href="' + origin + '/llms.txt"'), 'missing AI content index: ' + url);
  ensure(/data-ai-reading/.test(html) && html.includes('href="/llms.txt"') && html.includes('href="/llms-full.txt"') && html.includes('href="' + mdPath + '"'), 'missing visible AI reading links: ' + url);
}
const socialJpeg = await readFile(path.join(dist, 'assets/licat-social.jpg'));
ensure(socialJpeg.length > 10000 && socialJpeg[0] === 0xFF && socialJpeg[1] === 0xD8,
  'Social image is missing or not a valid JPEG');
console.log('SEO_SITEWIDE_AUDIT_PASS ' + JSON.stringify({
  pages: urls.length, canonical: urls.length, oneH1: urls.length, socialCards: urls.length,
  visibleBreadcrumbs: urls.length - 2, jsonLdScripts: structuredCount, contentSchemas: contentSchemaCount,
  imageAlts: imageCount, localLinks: linkCount, orphanPages: 0,
  publishedMarkdownArticles: articleUrls.length, markdownPages: urls.length, knowledgeBundleEntries: bundleUrls.length,
}));

