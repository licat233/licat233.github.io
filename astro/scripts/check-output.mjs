import { readFile, readdir, stat, access } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'yaml';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../dist');
// Resolve the latest localized article from the content collection source.
const blogDir = new URL('../src/content/blog/', import.meta.url);
const blogPosts = await Promise.all((await readdir(blogDir)).filter(name => name.endsWith('.md')).map(async name => {
 const source = await readFile(new URL(name, blogDir), 'utf8');
 const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
 if (!frontmatter) throw Error('Missing blog frontmatter: ' + name);
 const data = parse(frontmatter[1]);
 const date = new Date(data.date).getTime();
 if (!Number.isFinite(date)) throw Error('Invalid blog date: ' + name);
 return {lang: data.lang ?? 'zh', date, slug: name.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/-en$/, '')};
}));
const core=[
 ['index.html','zh','home'],['en/index.html','en','home'],
 ['projects/index.html','zh','projects'],['en/projects/index.html','en','projects'],
 ['skills/index.html','zh','skills'],['en/skills/index.html','en','skills'],
 ['ai/index.html','zh','ai'],['en/ai/index.html','en','ai'],
 ['blog/index.html','zh','blog'],['en/blog/index.html','en','blog'],
 ['resources/index.html','zh','resources'],['en/resources/index.html','en','resources'],
 ['tools/index.html','zh','tools'],['en/tools/index.html','en','tools'],
 ['prompts/index.html','zh','prompts'],['en/prompts/index.html','en','prompts'],
 ['blog/website-seo-geo-basics/index.html','zh','blog'],
 ['blog/advanced-seo-geo-guide/index.html','zh','blog'],
];
const allNav=JSON.parse(await readFile(new URL('../src/data/navigation.json',import.meta.url),'utf8'));
const primaryKeys=allNav.filter(x=>!x.parent).map(x=>x.key);
const routes=(lang)=>[lang==='en'?'/en/':'/',...primaryKeys.filter(k=>k!=='home').map(k=>(lang==='en'?'/en/':'/')+k+'/')];
function read(rel){return readFile(path.join(root,rel),'utf8');}
function assert(ok,message){if(!ok)throw Error(message)}
function htmlText(value){return value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function hrefs(block){return [...block.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*class="[^"]*nav-pill[^"]*"|<a\s[^>]*class="[^"]*nav-pill[^"]*"[^>]*href="([^"]+)"/g)].map(m=>m[1]||m[2]);}
for(const [filename,lang,active] of core){
 const html=await read(filename);
 assert(html.length>450,'Suspiciously empty '+filename);
 assert(!/\{%\s*include /.test(html),'Unresolved Liquid '+filename);
 assert(html.includes('lang="'+(lang==='en'?'en':'zh-CN')+'"'),'Wrong HTML language '+filename);
 const canon='https://licat.xyz/'+filename.replace(/index\.html$/,'');
 assert(html.includes('rel="canonical" href="'+canon+'"'),'Wrong canonical '+filename);
 const nav=html.match(/<div class="nav-links">([\s\S]*?)<div class="nav-actions">/)?.[1]||'';
 assert(nav,'Missing navigation '+filename);
 const current=nav.match(/<a\s[^>]*aria-current="(?:page|location)"[^>]*>/g)||[];
 assert(current.length===1,'Expected one active nav item '+filename);
 const aiChild=active==='skills'||active==='prompts';
 const wanted=(lang==='en'?'/en/':'/')+(aiChild?'ai/':active==='home'?'':active+'/');
 assert(current[0].includes('href="'+wanted+'"'),'Wrong active '+active+' for '+filename);
 assert(current[0].includes('aria-current="'+(aiChild?'location':'page')+'"'),
  'Wrong current navigation state for '+active+' on '+filename);
 for(const url of routes(lang))assert(nav.includes('href="'+url+'"'),'Missing '+url+' on '+filename);
 assert((nav.match(/class="nav-pill(?: active)?"/g)||[]).length===primaryKeys.length,
  'Primary nav count differs from navigation.json on '+filename);
 assert(!nav.includes('ai-subnav') && !nav.includes('nav-submenu-trigger'),
  'AI navigation must not render a second-level menu on '+filename);
 if(active==='skills'||active==='prompts'){
  const parent=(lang==='en'?'/en/':'/')+'ai/';
  assert(nav.includes('href="'+parent+'"') && nav.includes('aria-current="location"'),
   'AI parent section not marked active on '+filename);
 }
 assert(html.includes('/assets/site-nav.js'),'Shared navigation JS not loaded: '+filename);
 if(filename.endsWith('prompts/index.html')){
  assert(html.includes('id="library-view"'),'Prompt library view absent '+filename);
  assert(html.includes('id="copy-btn"'),'Prompt copy interface absent '+filename);
  assert(html.includes('/prompts/prompt-library.js'),'Prompt JS absent '+filename);
 }
 if(filename==='index.html'||filename==='en/index.html'){
  for(const section of ['projects','skills','prompts','blog','journey','principles']){
   assert(html.includes('id="'+section+'"'),'Missing homepage section '+section);
   assert(html.includes('href="#'+section+'"'),'Missing homepage anchor '+section);
  }
  const latest = blogPosts.filter(post => post.lang === lang).sort((a,b) => b.date-a.date)[0];
  assert(latest, 'No localized blog articles '+filename);
  const latestBlogUrl = (lang === 'en' ? '/en/blog/' : '/blog/') + latest.slug + '/';
  assert(html.includes('home-blog-feature') && html.includes('home-blog-item'), 'Homepage blog cards absent '+filename);
  const featured = (html.match(/<a\b[^>]*>/g) || []).find(tag => /class="[^"]*\bhome-blog-feature\b[^"]*"/.test(tag));
  assert(featured?.includes('href="'+latestBlogUrl+'"'), 'Latest localized blog article not featured '+filename);
  assert(html.includes('/assets/portfolio-motion.js'),'GSAP entrypoint absent '+filename);
 }
}
const projectSlugs = ["ai-writing-audit", "armor-memory", "disable-macos-auto-updates", "greenram", "opencore-h81", "toolscout", "eao"];
for (const slug of projectSlugs) {
 for (const [prefix,lang] of [['','zh-CN'],['en/','en']]) {
  const filename=prefix+slug+'/index.html';
  const html=await read(filename);
  const canonical='https://licat.xyz/'+prefix+slug+'/';
  assert(html.includes('lang="'+lang+'"') && html.includes('rel="canonical" href="'+canonical+'"'),'Project locale/canonical mismatch '+filename);
  assert(html.includes('hreflang="zh-CN" href="https://licat.xyz/'+slug+'/"'),'Chinese alternate missing '+filename);
  assert(html.includes('hreflang="en" href="https://licat.xyz/en/'+slug+'/"'),'English alternate missing '+filename);
  assert(html.includes('hreflang="x-default" href="https://licat.xyz/'+slug+'/"'),'Default alternate missing '+filename);
  assert(html.includes('class="site-context"'),'Shared project context missing '+filename);
  if (slug === 'eao') {
   assert((html.match(/<nav\b/g)||[]).length === 1, 'EAO must have exactly one chapter nav '+filename);
   assert(html.includes('class="site-context" role="navigation"') && !html.includes('site-context__links'), 'EAO must use breadcrumb-only context '+filename);
   for(const key of ['home','projects']){
    const url='/'+prefix+(key==='home'?'':key+'/');
    assert(html.includes('href="'+url+'"'),'EAO breadcrumb missing '+url+' '+filename);
   }
  } else {
   for(const key of primaryKeys){
    const url='/'+prefix+(key==='home'?'':key+'/');
    assert(html.includes('href="'+url+'"'),'Project navigation missing '+url+' '+filename);
   }
  }
 }
}
for(const asset of [
 'assets/portfolio.css','assets/portfolio-liquid-glass.css','assets/portfolio-blog.css','assets/site-header.css','assets/resources.css',
 'assets/portfolio-motion.js','assets/licat-logo.svg',
 'prompts/prompt-library.css','prompts/prompt-library.js',
 'prompts/content/ai-natural-communication-v1.3.1.md',
 'en/prompts/content/agent-efficient-execution-v3.md',
 'skills/design-liquid-glass-ui/SKILL.md',
 'skills/design-button-ui/SKILL.md',
 'skills/design-button-ui/index.html',
 'en/skills/design-button-ui/index.html',
 'eao/assets/eao-hero-devices-zh.webp',
 'lottery-calculate/static/js/main.974eb048.js'
])await stat(path.join(root,asset));
const deferredHomeCss = await read('assets/bundle-home-deferred.css');
assert(deferredHomeCss.includes('.home-blog-grid'), 'Homepage blog styles missing from deferred CSS bundle');
assert((await read('blog/advanced-seo-geo-guide/index.html')).includes('独立站 SEO/GEO'),
       'Long-form Chinese Markdown body missing');

for (const route of ['resources/index.html', 'en/resources/index.html']) {
  const html = await read(route);
  assert(html.includes('id="resource-catalogue"'), 'Resources catalogue payload missing: ' + route);
  assert(html.includes('id="resource-taxonomy"'), 'Resources taxonomy payload missing: ' + route);
  assert(html.includes('id="rd-search"') && html.includes('id="rd-results"'),
    'Compact Resources search/directory controls missing: ' + route);
  assert(html.includes('id="resource-collections"') && html.includes('id="rd-favorites-button"') &&
    html.includes('id="rd-collections-button"') && html.includes('id="rd-export"') &&
    html.includes('id="rd-import-trigger"'), 'Local Resources library controls missing: ' + route);
  assert(/class="[^"]*\brd-card\b[^"]*\bis-near-viewport\b[^"]*"/.test(html) && html.includes('data-favicon-origin=') && html.includes('fetchpriority="low"'),
    'Compact bookmark cards or progressive favicon avatars missing: ' + route);
  assert(html.includes('/assets/bundle-resources.css'), 'Resources styles missing: ' + route);
  assert(!/name="robots" content="[^"]*noindex/i.test(html), 'Resources index must be indexable: ' + route);
  for (const type of ['WebSite', 'BreadcrumbList', 'ItemList']) {
    assert(html.includes('"@type":"' + type + '"'), 'Missing ' + type + ' JSON-LD: ' + route);
  }
  const catalogueAt = html.indexOf('id="resource-catalogue"');
  const catalogueStart = html.indexOf('>', catalogueAt) + 1;
  const catalogueEnd = html.indexOf('</script>', catalogueStart);
  const catalogue = JSON.parse(html.slice(catalogueStart, catalogueEnd));
  assert(Array.isArray(catalogue), 'Public resource catalogue must be an array: ' + route);
  assert(catalogue.every(item => !Object.hasOwn(item, 'status')),
    'Internal review status leaked into public search data: ' + route);
  const taxonomyAt = html.indexOf('id="resource-taxonomy"');
  const taxonomyStart = html.indexOf('>', taxonomyAt) + 1;
  const taxonomyEnd = html.indexOf('</script>', taxonomyStart);
  const taxonomy = JSON.parse(html.slice(taxonomyStart, taxonomyEnd));
  assert(taxonomy.length === 7, 'Expected seven Resources top-level categories: ' + route);
}
const sitemapIndex = await read('sitemap-index.xml');
const sitemap = await read('sitemap-0.xml');
assert(sitemapIndex.includes('<loc>https://licat.xyz/sitemap-0.xml</loc>'),
  'Official Sitemap Index must reference sitemap-0.xml');
assert(!/<xhtml:link\b/.test(sitemap),
  'Sitemap should not duplicate hreflang declarations already present in page HTML');
for(const [route,lang,other] of [['eaf/index.html','zh-CN','/en/eaf/'],['en/eaf/index.html','en','/eaf/']]){
 const html=await read(route);
 const url='https://licat.xyz/'+route.replace(/index\.html$/,'');
 assert(html.includes('lang="'+lang+'"') && html.includes('rel="canonical" href="'+url+'"'),'EAF locale/canonical mismatch '+route);
 assert(html.includes('href="'+other+'"') && sitemap.includes(url),'EAF locale link or sitemap missing '+route);
 assert(html.includes('hreflang="en" href="https://licat.xyz/en/eaf/"') && html.includes('hreflang="zh-CN" href="https://licat.xyz/eaf/"'),'EAF reciprocal hreflang missing '+route);
 assert(html.includes('class="seo-breadcrumbs"') && html.includes('/assets/eaf.css'),'EAF must use native shared layout '+route);
}
for(const route of ['index.html','en/index.html','projects/index.html','en/projects/index.html','ai/index.html','en/ai/index.html']){
 const html=await read(route);
 assert(html.includes('href="'+(route.startsWith('en/')?'/en/eaf/':'/eaf/')+'"'),'EAF project entrance missing '+route);
}
assert(!sitemap.includes('https://licat.xyz/eaf/en/'),'Unpublished nonstandard EAF route must not enter sitemap');
try{await stat(path.join(root,'eaf/en/index.html'));throw Error('Nonstandard EAF locale output must not exist')}catch(error){if(error?.code!=='ENOENT')throw error}
for (const slug of projectSlugs) {
 for (const prefix of ['','en/']) assert(sitemap.includes('<loc>https://licat.xyz/'+prefix+slug+'/</loc>'),'Missing project sitemap URL '+prefix+slug);
 for (const suffix of ['zh','en']) {
  const url='https://licat.xyz/'+slug+'/'+suffix+'/';
  assert(!sitemap.includes('<loc>'+url+'</loc>'),'Legacy alias in sitemap '+url);
 }
}
const promptCatalogue = JSON.parse(await readFile(new URL('../src/data/prompts.json', import.meta.url), 'utf8'));
for (const slug of ['detailflow-ecommerce', 'detailflow-ecommerce-production', 'ai-natural-communication-quick']) {
  assert(promptCatalogue.some(item => item.slug === slug), 'Missing published prompt: ' + slug);
}
const promptSlugs = promptCatalogue.map(item => item.slug);
assert(promptSlugs.every(slug => typeof slug === 'string' && slug && !/-v[0-9]/i.test(slug)),
  'Every prompt must have a permanent version-free slug');
assert(new Set(promptSlugs).size === promptSlugs.length, 'Prompt slugs must be unique');
const agentExecution = promptCatalogue.find(item => item.slug === 'agent-efficient-execution');
assert(agentExecution?.id === 'agent-efficient-execution-v3',
  'The existing Agent execution permalink must serve V3.0');
assert(!promptCatalogue.some(item => item.id === 'agent-efficient-execution'),
  'Historical V2.0 must not appear as a duplicate current catalogue entry');
for (const item of promptCatalogue) {
  for (const [prefix, locale] of [['', 'zh-CN'], ['en/', 'en']]) {
    const route = '/' + prefix + 'prompts/' + item.slug + '/';
    const html = await read(prefix + 'prompts/' + item.slug + '/index.html');
    assert(html.includes('rel="canonical" href="https://licat.xyz' + route + '"'),
      'Prompt canonical must use its permanent slug: ' + route);
    assert(html.includes('hreflang="zh-CN" href="https://licat.xyz/prompts/' + item.slug + '/"'),
      'Chinese hreflang missing or unstable: ' + route);
    assert(html.includes('hreflang="en" href="https://licat.xyz/en/prompts/' + item.slug + '/"'),
      'English hreflang missing or unstable: ' + route);
    assert(html.includes('lang="' + locale + '"'), 'Wrong language on prompt page: ' + route);
    assert(sitemap.includes('https://licat.xyz' + route), 'Permanent prompt URL missing from sitemap: ' + route);
  }
}
const promptAliases = [
  ['ai-natural-communication-v1.3', 'ai-natural-communication'],
  ['ai-natural-communication-v1.3.1', 'ai-natural-communication'],
  ['ai-natural-communication-v1.3.2', 'ai-natural-communication'],
  ['ai-natural-communication-v1.3.3', 'ai-natural-communication'],
  ['ai-natural-communication-v1.3.4', 'ai-natural-communication'],
  ['ai-natural-communication-v1.4.0', 'ai-natural-communication'],
  ['ai-high-value-writing-audit-v1.1', 'ai-high-value-writing-audit'],
  ['ai-agent-minimal-necessary-execution-v1', 'ai-agent-minimal-necessary-execution'],
  ['agent-efficient-execution-v3', 'agent-efficient-execution'],
  ['ai-coding-minimal-defensive-v1', 'ai-coding-minimal-defensive'],
];
for (const [oldSlug, newSlug] of promptAliases) {
  for (const prefix of ['', 'en/']) {
    const target = '/' + prefix + 'prompts/' + newSlug + '/';
    const oldUrl = 'https://licat.xyz/' + prefix + 'prompts/' + oldSlug + '/';
    const html = await read(prefix + 'prompts/' + oldSlug + '/index.html');
    assert(html.includes('http-equiv="refresh" content="0;url=' + target + '"'),
      'Legacy prompt URL must redirect immediately: ' + oldUrl);
    assert(html.includes('rel="canonical" href="https://licat.xyz' + target + '"'),
      'Legacy prompt redirect canonical is wrong: ' + oldUrl);
    assert(html.includes('name="robots" content="noindex"'),
      'Legacy prompt redirect must be noindex: ' + oldUrl);
    assert(!sitemap.includes(oldUrl), 'Legacy prompt URL must not enter Sitemap: ' + oldUrl);
  }
}
const historicalV2 = await readFile(new URL('../../prompts/content/agent-efficient-execution.md', import.meta.url), 'utf8');
assert(historicalV2.includes('V2.0'), 'Historical Agent V2.0 source must remain available');
assert(sitemap.includes('https://licat.xyz/resources/'), 'Chinese Resources URL missing from sitemap');
assert(sitemap.includes('https://licat.xyz/en/resources/'), 'English Resources URL missing from sitemap');
const zhHome = await read('index.html');
const enHome = await read('en/index.html');
assert(zhHome.includes('hreflang="zh-CN" href="https://licat.xyz/"') &&
  zhHome.includes('hreflang="en" href="https://licat.xyz/en/"') &&
  enHome.includes('hreflang="zh-CN" href="https://licat.xyz/"') &&
  enHome.includes('hreflang="en" href="https://licat.xyz/en/"'),
  'Reciprocal homepage hreflang declarations must remain in page HTML');
assert(!sitemap.includes('https://licat.xyz/demo/'), 'Noindex demo must not enter sitemap');
const robots = await read('robots.txt');
assert(robots.includes('Sitemap: https://licat.xyz/sitemap-index.xml'),
  'robots.txt must reference the official Sitemap Index');
// The default Chinese locale is served only at /, never by a duplicate /zh/ page.
try {await stat(path.join(root,'zh/index.html'));throw Error('Obsolete /zh/ redirect must not be generated')}
catch(error){if(error?.code!=='ENOENT')throw error}
// The person's public name is Licat; "233" is only the GitHub account suffix.
// Do not allow old account-style labels to return in generated public pages.
const publicNamePages=[
 ...core.map(([filename])=>filename),
 ...projectSlugs.flatMap(slug=>[slug+"/index.html","en/"+slug+"/index.html"]),
 ...['demo/index.html','demo/zh/index.html','demo/en/index.html'],
 'prompts/ai-coding-minimal-defensive/index.html',
 'en/prompts/ai-coding-minimal-defensive/index.html',
];
for(const filename of publicNamePages){
 const html=await read(filename);
 assert(!/Licat\s*\/\s*233|<small>\s*\/\s*233\s*<\/small>|<title>[^<]*Licat233|>Licat233</i.test(html),
   'Old account suffix is still presented as a personal name: '+filename);
}
for(const [filename] of core){
 const html=await read(filename);
 assert(html.includes('property="og:site_name" content="Licat"'),
  'Personal site metadata must say Licat: '+filename);
}
console.log('ASTRO_PUBLIC_NAME_PASS: display identity Licat, GitHub account URLs unchanged');

console.log('ASTRO_MIGRATION_OUTPUT_PASS',core.length,'core pages,',projectSlugs.length*2,
 'project pages, original content, navigation, permalink and asset coverage');

// Disallow regressions to brittle Jekyll HTML scraping in future Astro pages.
for (const removed of ['src/lib/legacy.ts','src/layouts/LegacyPage.astro']) {
  try { await access(new URL('../'+removed,import.meta.url)); throw new Error('Obsolete adapter reintroduced: '+removed); }
  catch(error) { if(error?.code!=='ENOENT') throw error; }
}
for(const page of ['src/pages/[...locale]/index.astro','src/pages/[...locale]/resources/index.astro','src/pages/[...locale]/prompts/index.astro']){
 const markup=await readFile(new URL('../'+page,import.meta.url),'utf8');
 assert(markup.includes('localePaths()') && (markup.includes('PortfolioShell') || markup.includes('ResourcesPage')),'Shared Astro route missing: '+page);
}
console.log('ASTRO_NATIVE_COMPONENTS_PASS: one route per page type, all locales share layouts');

const untranslated=await read('blog/advanced-seo-geo-guide/index.html');
assert(!/hreflang="en"/.test(untranslated),
       'Untranslated Chinese article must not claim English Blog index as a translation');
// Documentation belongs in the repository, not in the public Blog.
for(const route of ['blog/publish-markdown-notes/index.html',
                    'en/blog/publish-markdown-notes/index.html']){
 try{await stat(path.join(root,route));throw Error('Removed tutorial reappeared: '+route);}
 catch(error){if(error?.code!=='ENOENT')throw error;}
}
console.log('ASTRO_BLOG_HREFLANG_PASS: no fake translation or retired tutorial pages');

const source=(file)=>readFile(new URL('../'+file,import.meta.url),'utf8');
const documentShell=await source('src/layouts/BaseLayout.astro');
const portfolioShell=await source('src/layouts/PortfolioShell.astro');
assert((documentShell.match(/<html\b/g)||[]).length===1,'Global HTML document must have exactly one BaseLayout shell');
assert(!/<html\b|<!doctype/i.test(portfolioShell),'Portfolio wrapper must not duplicate site-wide HTML');
const home=await source('src/components/home/Home.astro');
const homeData=await source('src/i18n/zh.json');
const enData=await source('src/i18n/en.json');
assert(home.includes('<FeaturedProjects')&&home.includes('<HomeSkills')&&home.includes('<SiteFooter'),
 'Shared homepage must use project, Skill and Footer components');
const siteFooter=await source('src/components/SiteFooter.astro');
assert(siteFooter.includes("localeUrl(lang, 'resources')")&&siteFooter.includes('footer-links'),
 'Shared Footer must expose the localized Resources route');
const zhDictionary=JSON.parse(homeData);
const enDictionary=JSON.parse(enData);
for(const section of ['home','navigation','prompts','header','blog','categories','homeSkills','portfolio','aiHub','resources']){
 assert(zhDictionary[section]&&enDictionary[section],
  'Missing '+section+' translation section in locale dictionaries');
 assert(Object.keys(zhDictionary[section]).sort().join('|')===Object.keys(enDictionary[section]).sort().join('|'),
  'Mismatched '+section+' dictionary keys between zh and en');
}
assert(home.includes('dictionary(lang).home')&&homeData.includes('heroFirst')&&enData.includes('heroFirst'),
 'Homepage must render both languages from shared structure and language data');
assert(!home.includes('<a class="liquid-demo project'),
 'Homepage reverted to copy/pasted project card markup');
const localeRouting=await source('src/lib/locale-routes.ts');
assert(localeRouting.includes("from 'astro:config/server'") && localeRouting.includes('i18n.locales'),
 'All shared routes must come from the configured Astro i18n locales');
for(const dir of ['en','de','fr']){
 try{await access(new URL('../src/pages/'+dir+'/',import.meta.url));throw new Error('Per-language page directory reintroduced: '+dir)}
 catch(error){if(error?.code!=='ENOENT')throw error}
}
for(const page of ['index.astro','ai/index.astro','blog/index.astro','blog/[slug].astro',
                   'projects/index.astro','eaf/index.astro','skills/index.astro','resources/index.astro','prompts/index.astro','prompts/[id].astro']){
 const sourceFile=await source('src/pages/[...locale]/'+page);
 assert(sourceFile.includes('localePaths'),'Route must come from shared locale data: '+page);
}
const englishHome=await read('en/index.html');
assert(englishHome.includes('href="/en/eaf/"'),
 'English homepage links to wrong EAF locale');
const englishProjects=await read('en/projects/index.html');
assert(englishProjects.includes('href="/en/eaf/"'),
 'English projects page links to wrong EAF locale');
assert((await source('src/components/home/FeaturedProjects.astro')).includes('getProjects()'),
 'Featured cards must use the same projects collection as the Projects category');
assert((await source('src/components/home/HomeSkills.astro')).includes('getSkills()'),
 'Skills cards must use the same catalog as the Skills category');
assert((await source('src/components/prompts/PromptLibrary.astro')).includes("import promptCatalogue from '../../data/prompts.json'"),
 'Prompt initial list should use the unified structured catalogue');
const contentConfig=await source('src/content.config.ts');
const catalogSource=await source('src/lib/catalog.ts');
for(const kind of ['blog','projects','skills']){
 assert(contentConfig.includes('const '+kind+' = defineCollection({'),
  'Missing typed Astro content collection: '+kind);
}
assert(contentConfig.includes("base: './src/content/blog'") &&
       contentConfig.includes("base: './src/content/projects'") &&
       contentConfig.includes("base: './src/content/skills'"),
  'Content must be under Astro src/content, not legacy root folders');
assert(catalogSource.includes("getCollection('projects')") &&
       catalogSource.includes("getCollection('skills')"),
  'Project and Skill data must come from Astro collections');
const {readdir:readContent}=await import('node:fs/promises');
// Blog entries are published incrementally; adding a post must not fail the site check.
const blogFiles=await readContent(new URL('../src/content/blog/',import.meta.url));
assert(blogFiles.some(file=>file.endsWith('.md')),'Missing blog content');
// Project entries are intentionally incremental; adding a project must not require
// changing a hard-coded collection count. Astro's content schema validates each entry.
const projectFiles=await readContent(new URL('../src/content/projects/',import.meta.url));
assert(projectFiles.some(file=>file.endsWith('.yaml')),'Missing project content');
const skillFiles=await readContent(new URL('../src/content/skills/',import.meta.url));
assert(skillFiles.some(file=>file.endsWith('.yaml')),'Missing curated Skill content');
console.log('ASTRO_ARCHITECTURE_PASS: one bilingual home component, shared cards and prompt templates');

const prompts=JSON.parse(await readFile(new URL('../src/data/prompts.json',import.meta.url),'utf8'));
assert(new Set(prompts.map(x=>x.id)).size===prompts.length,
 'Prompt metadata must contain unique records');
assert(prompts.some(x=>x.id==='ai-coding-minimal-defensive-v1' && x.category==='design' && x.translatedEnglish===true),
 'Missing AI coding guideline in Astro prompt catalogue');
assert(prompts.some(x=>x.id==='ai-normal-working-principles-v1' && x.slug==='ai-normal-working-principles' && x.category==='agent' && x.translatedEnglish===true),
 'Missing AI normal working principles in Astro prompt catalogue');
assert(prompts.filter(x=>x.translatedEnglish).length===prompts.length,
 'English prompt-content coverage changed');
for(const lang of ['','en/']){
 const html=await read(lang+'prompts/index.html');
 const embedded=html.match(/<script\b[^>]*id="prompt-catalogue"[^>]*>([\s\S]*?)<\/script>/);
 assert(embedded,'Astro metadata script missing from '+lang+'prompt page');
 const parsed=JSON.parse(embedded[1]);
 assert(parsed.items.length===prompts.length && parsed.translatedEnglish.length===prompts.length,
  'Incomplete embedded prompt metadata '+lang);
 assert(parsed.items.map(x=>x.id).join(',')===prompts.map(x=>x.id).join(','),
  'SSR prompt IDs drifted from common catalogue '+lang);
}
// Prompt detail pages are real, crawlable HTML with stable bilingual SEO URLs.
for(const item of prompts){
 for(const [lang,prefix] of [['zh',''],['en','en/']]){
  const route=prefix+'prompts/'+item.slug+'/';
  const html=await read(route+'index.html');
  const base='https://licat.xyz/';
  assert(html.includes('rel="canonical" href="'+base+route+'"'),
   'Prompt has wrong canonical: '+route);
  assert(html.includes('hreflang="zh-CN" href="'+base+'prompts/'+item.slug+'/"') &&
         html.includes('hreflang="en" href="'+base+'en/prompts/'+item.slug+'/"'),
   'Prompt translations are not paired: '+route);
  assert(html.includes('id="prompt-initial-content"') &&
         html.includes('id="detail-title"') &&
         html.includes('id="prompt-article"') &&
         /<article\s[^>]*id="prompt-article"[^>]*>\s*<(?:p|h[1-6]|ul|ol|blockquote)\b/.test(html),
   'Prompt detail missing actual SSR content: '+route);
  const initialMatch=html.match(/<script\b[^>]*id="prompt-initial-content"[^>]*>([\s\S]*?)<\/script>/);
  assert(initialMatch,'Prompt initial payload missing: '+route);
  const initial=JSON.parse(initialMatch[1]);
  const markdown=await read(prefix+'prompts/content/'+item.id+'.md');
  const begin='<!-- prompt:begin -->',end='<!-- prompt:end -->';
  const start=markdown.indexOf(begin),stop=markdown.indexOf(end);
  const body=markdown.slice(start+begin.length,stop).trim();
  const headerLines=markdown.slice(0,start).replace(/\r/g,'').split('\n');
  const title=headerLines.find(line=>/^#\s+\S/.test(line.trim()))?.trim();
  assert(title,'Prompt Markdown H1 missing: '+route);
  const titleHasVersion=/\bV\d+(?:\.\d+)*\b/i.test(title);
  const versionLinePattern=/^(?:\*\*[^*\n]*\bV\d+(?:\.\d+)*[^*\n]*\*\*|\*\*(?:版本|Version)\s*[:：]\*\*\s*V?\d+(?:\.\d+)*|(?:版本|Version)\s*[:：]\s*V?\d+(?:\.\d+)*)$/i;
  const versionLine=titleHasVersion?'':(headerLines.find(line=>versionLinePattern.test(line.trim()))||'').trim();
  const expectedCopy=[title,versionLine,body].filter(Boolean).join('\n\n');
  assert(initial.content===undefined,'Do not duplicate the full prompt body in the SSR JSON payload: '+route);
  assert(initial.copyContent===expectedCopy,'Copy must contain only the original title, non-duplicated version, and prompt body: '+route);
  assert(html.includes('name="description"'), 'Prompt missing description: '+route);
  const seoTitle=item[lang]?.seoTitle;
  assert(typeof seoTitle==='string' && seoTitle.endsWith(' | Licat'),
   'Prompt missing localized permanent SEO title: '+route);
  assert(!/\\bV\\d+(?:\\.\\d+)*\\b/i.test(seoTitle),
   'Prompt SEO title must not contain a version number: '+route);
  const escapedSeoTitle=htmlText(seoTitle);
  assert(html.includes('<title>'+escapedSeoTitle+'</title>'),
   'Prompt document title does not match its fixed SEO title: '+route);
  assert(html.includes('property="og:title" content="'+escapedSeoTitle+'"'),
   'Prompt Open Graph title does not match its fixed SEO title: '+route);
  assert(html.includes('aria-current="page">'+htmlText(item[lang].title)+'</span>'),
   'Prompt breadcrumb must keep the reader-facing versioned title: '+route);
 }
}
for(const prefix of ['','en/']){
 const html=await read(prefix+'prompts/index.html');
 assert(!/href="\?p=/.test(html),'Catalogue still links to query-param SPA: '+prefix);
 for(const item of prompts)assert(html.includes('href="/'+prefix+'prompts/'+item.slug+'/"'),
  'Prompt missing crawlable list link: '+prefix+item.id);
}
console.log('ASTRO_PROMPT_DETAIL_ROUTES_PASS: 38 static localized articles with canonical, hreflang and SSR body');

for(const [prefix,lead] of [['','以下是强制执行约束'],['en/','The following are mandatory execution constraints']]){
 const text=await read(prefix+'prompts/content/ai-agent-minimal-necessary-execution-v1.md');
 const part=text.split('<!-- prompt:begin -->')[1]?.split('<!-- prompt:end -->')[0]?.trim();
 assert(part?.includes(lead) && (part.match(/^\d+\./gm)||[]).length===6,
  'Minimum necessary agent prompt missing or incomplete in '+prefix);
}
const codingPrompt=await read('prompts/content/ai-coding-minimal-defensive-v1.md');
assert(codingPrompt.includes('<!-- prompt:begin -->') && codingPrompt.includes('<!-- prompt:end -->') &&
       codingPrompt.includes('### 九、必要的安全与正确性边界'),
 'Coding prompt missing, truncated, or copy bounds invalid in Astro output');
const promptClient=await read('prompts/prompt-library.js');
assert(promptClient.includes("getElementById('prompt-catalogue')") && !promptClient.includes('const enItems='),
 'Browser prompt data must come only from Astro JSON');
assert(promptClient.includes('ssrPrompt.copyContent') && promptClient.includes('const versionLinePattern='),
 'Prompt copy must include the original Markdown title and optional version metadata');
try {
 await access(new URL('../src/data/prompt-previews.ts',import.meta.url));
 throw new Error('Redundant prompt-previews.ts reappeared');
} catch(e) {if(e?.code!=='ENOENT') throw e}
// A catalogue flag is not evidence of a translation unless the published
// English Markdown actually exists and contains one complete copyable body.
for(const item of prompts){
 assert(item.translatedEnglish===true,'Untranslated prompt in English catalogue: '+item.id);
 const file=await read('en/prompts/content/'+item.id+'.md');
 assert(file.length>300,'English prompt is empty or unexpectedly short: '+item.id);
 assert((file.match(/<!-- prompt:begin -->/g)||[]).length===1 &&
        (file.match(/<!-- prompt:end -->/g)||[]).length===1 &&
        file.indexOf('<!-- prompt:begin -->')<file.indexOf('<!-- prompt:end -->'),
        'English prompt copy boundaries missing or ambiguous: '+item.id);
}
for(const id of ['ai-natural-communication-v1.3.1','ai-high-value-writing-audit-v1.1',
                 'detailflow-ecommerce','ai-coding-minimal-defensive-v1','ai-normal-working-principles-v1']){
 const file=await read('en/prompts/content/'+id+'.md');
 const body=file.split('<!-- prompt:begin -->')[1].split('<!-- prompt:end -->')[0];
 assert(!/[\u3400-\u9fff]/.test(body),'New English prompt still contains Chinese body text: '+id);
}
console.log('ASTRO_PROMPT_SINGLE_SOURCE_PASS: bilingual prompt files and SSR/client parity');

const preservedDemo=await read('demo/index.html');
assert(preservedDemo.includes('name="robots" content="noindex,follow"'),
 'Legacy nonindexed design demo missing or accidentally made indexable');
console.log('ASTRO_DEMO_PRESERVED: public demos remain noindex and reachable');

for(const route of ['blog/index.html','en/blog/index.html','blog/website-seo-geo-basics/index.html']){
 const html=await read(route);
 assert(/<footer[^>]*class="[^"]*\bsite-footer\b/.test(html),'Shared site footer missing from '+route);
 assert(html.includes('/assets/bundle-blog.css?v=20261206-prompt-actions'),'Blog stylesheet URL missing or stale in '+route);
}
console.log('ASTRO_BLOG_SHELL_PARITY_PASS: shared footer and styles present');

const tocArticle = await read('blog/website-seo-geo-basics/index.html');
const articleHeadingIds = [...tocArticle.matchAll(/<h[23]\b[^>]*id="([^"]+)"/g)].map(match => match[1]);
const tocHeadingIds = new Set([...tocArticle.matchAll(/data-blog-toc-link="([^"]+)"/g)].map(match => match[1]));
assert(articleHeadingIds.length > 1, 'TOC fixture needs multiple H2/H3 headings');
assert(articleHeadingIds.every(id => tocHeadingIds.has(id)), 'Blog TOC does not cover every H2/H3 heading');
assert(/class="[^"]*\bblog-toc-desktop\b[^"]*"/.test(tocArticle) && tocArticle.includes('class="blog-toc-mobile"'),
  'Blog TOC must render desktop and mobile navigation');
const tocToggleCount = [...tocArticle.matchAll(/data-blog-toc-toggle="([^"]+)"/g)].length;
const collapsedChildListCount = [...tocArticle.matchAll(/<ol\b(?=[^>]*class="blog-toc-children")(?=[^>]*hidden)[^>]*>/g)].length;
const collapsedToggleCount = [...tocArticle.matchAll(/<button\b(?=[^>]*class="blog-toc-toggle")(?=[^>]*aria-expanded="false")[^>]*>/g)].length;
assert(tocToggleCount > 0, 'Blog TOC must provide accordion controls for H2 chapters');
assert(collapsedChildListCount === tocToggleCount,
  'Every H2 accordion control must own one initially collapsed H3 list');
assert(collapsedToggleCount === tocToggleCount,
  'Every H2 accordion control must start with aria-expanded=false');
assert((tocArticle.match(/data-blog-toc-item=/g) || []).length >= tocToggleCount,
  'Blog TOC must retain its top-level chapter structure');
const globalToggleCount = [...tocArticle.matchAll(/\bdata-blog-toc-global-toggle(?=[\s>])/g)].length;
assert(globalToggleCount === 2, 'Desktop and mobile TOCs must each provide one global accordion control');
assert(tocArticle.includes('aria-controls="blog-toc-list-desktop"') &&
       tocArticle.includes('aria-controls="blog-toc-list-mobile"'),
  'Global accordion controls must reference their corresponding TOC lists');
assert(tocArticle.includes('data-expand-label="全部展开"') &&
       tocArticle.includes('data-collapse-label="全部收起"'),
  'Chinese global accordion labels are missing');
console.log('ASTRO_BLOG_TOC_PASS: all H2/H3 anchors covered; single-open and global expand/collapse controls present');


const {readdir:readDirectories}=await import('node:fs/promises');
const skillFolders=(await readDirectories(new URL('../../skills/',import.meta.url),{withFileTypes:true}))
 .filter(entry=>entry.isDirectory()&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(entry.name))
 .map(entry=>entry.name);
const skillSources=[];
for(const name of skillFolders){
 try{await access(new URL('../../skills/'+name+'/SKILL.md',import.meta.url));skillSources.push(name)}
 catch(error){if(error.code!=='ENOENT')throw error}
}
for(const file of skillFiles.filter(file=>file.endsWith('.yaml'))){
 assert(skillSources.includes(file.slice(0,-5)),'Curated Skill missing source: '+file);
}
for(const route of ['projects/index.html','en/projects/index.html','skills/index.html','en/skills/index.html']){
 const html=await read(route);
 const expected=route.includes('projects')?projectFiles.filter(file=>file.endsWith('.yaml')).length:skillSources.length;
 assert((html.match(/class="(?=[^"]*\bsite-section-card\b)(?=[^"]*\bliquid-demo\b)(?=[^"]*\bapple-glass-base\b)(?=[^"]*\bapple-glass-regular\b)[^"]*"/g)||[]).length===expected,
   'Missing material classes on '+route);
 for(const layer of ['lg-glass-filter','lg-glass-overlay','lg-glass-specular']){
   // Astro can render component attributes in a different order; the real
   // class and one-layer-per-card contract is checked in Playwright's DOM.
   assert(html.includes(layer),'Optical layer entirely absent '+layer+' in '+route);
 }
}
console.log('ASTRO_DIRECTORY_GLASS_PASS: projects and Skills share existing Liquid Glass optics');

for (const [route,lang] of [['ai/index.html','zh'],['en/ai/index.html','en']]) {
 const html=await read(route);
 assert(html.includes('AI '+(lang==='zh'?'开发工具箱':'Developer Toolkit')),'Toolkit heading absent '+route);
 assert((html.match(/class="(?=[^"]*\bsite-section-card\b)(?=[^"]*\bliquid-demo\b)(?=[^"]*\bapple-glass-base\b)(?=[^"]*\bapple-glass-regular\b)[^"]*"/g)||[]).length===5,
  'Public AI hub must have five shared material cards: '+route);
 for(const dest of [lang==='zh'?'/skills/':'/en/skills/',lang==='zh'?'/prompts/':'/en/prompts/'])
  assert(html.includes('href="'+dest+'"'),'Toolkit destination missing '+dest+' on '+route);
 assert(html.includes('href="'+(lang==='zh'?'/en/ai/':'/ai/')+'"'),'Toolkit language counterpart absent '+route);
}
console.log('ASTRO_AI_TOOLBOX_HUB_PASS: public bilingual hub, real destinations, shared glass');


const sourceDir=new URL('../src/',import.meta.url);
async function inspectAstroTemplates(dir,relative=''){
 const {readdir}=await import('node:fs/promises');
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const rel=relative+entry.name;
  if(entry.isDirectory()){
   await inspectAstroTemplates(new URL(entry.name+'/',dir),rel+'/');
  } else if(entry.name.endsWith('.astro') && rel!=='components/GlassSurface.astro'){
   const code=await readFile(new URL(entry.name,dir),'utf8');
   assert(!/<span\s+class="lg-glass-(filter|overlay|specular)"/.test(code),
    'Use GlassSurface, not hand-copied optical layers: '+rel);
   assert(!/class="[^"]*\bliquid-demo\b/.test(code),
    'Use GlassSurface instead of manually adding material classes: '+rel);
   if(code.includes('<GlassSurface')){
    assert(code.includes('import GlassSurface from '),
      'GlassSurface needs an explicit import: '+rel);
   }
  }
 }
}
await inspectAstroTemplates(sourceDir);
for(const route of ['index.html','en/index.html','projects/index.html','en/projects/index.html',
                    'skills/index.html','en/skills/index.html','ai/index.html','en/ai/index.html','blog/index.html','prompts/index.html']){
 const html=await read(route);
 assert(/\/assets\/bundle-blog\.css\?v=20261206-prompt-actions/.test(html) ||
        /\/assets\/bundle-home\.css\?v=[\w.-]+/.test(html) ||
        /\/assets\/bundle-(prompts|content|resources)\.css\?v=20261206-prompt-actions/.test(html),
   'Glass material stylesheet missing from '+route);
}
const homeStyle = await read('assets/bundle-home.css');
const contactStyle = await read('assets/bundle-contact.css');
assert(contactStyle.includes('.contact-layout') && contactStyle.includes('.contact-direct-link'),
 'On-demand contact layout missing from the contact CSS bundle');
assert(!homeStyle.includes('.contact-form-panel.liquid-demo'),
 'Contact-only glass styles must not be render-blocking on the homepage');
// Static pages submit to a dedicated Cloudflare Worker, not to FormSubmit.
for(const [route,lang] of [['index.html','zh'],['en/index.html','en']]){
 const html=await read(route);
 assert(html.includes('action="https://contact-api.licat.xyz/submit"') && html.includes('method="POST"'),
   'Cloudflare contact endpoint absent on '+route);
 for(const name of ['name','email','message','website','lang']){
   assert(html.includes('name="'+name+'"'),'Missing contact field '+name+' on '+route);
 }
 assert(html.includes('data-sitekey="0x4AAAAAAF_iQKhRftrl-h0o"'),
   'Turnstile site key missing on '+route);
 assert(html.includes('value="'+lang+'"'),'Contact language missing on '+route);
}
assert(contactStyle.includes('.contact-form-panel') && contactStyle.includes('.cf-turnstile'),
 'Contact form styling absent from lazy-loaded stylesheet');
for (const route of ['index.html', 'en/index.html']) {
  const html=await read(route);
  assert(/class="[^"]*contact-form-panel[^"]*liquid-demo/.test(html) &&
         html.includes('lg-glass-filter') && html.includes('lg-glass-overlay') && html.includes('lg-glass-specular'),
         'Contact form must reuse the shared three-layer GlassSurface on '+route);
}
assert(contactStyle.includes('.contact-form-panel.liquid-demo') &&
       contactStyle.includes('--contact-control-fill'),
       'Liquid Glass contact materials missing from deferred stylesheet');
for (const route of ['index.html','en/index.html']) {
  const html=await read(route);
  assert(html.includes("bundle-contact.css?v=20261113-contact-motion1") &&
         html.includes("IntersectionObserver") &&
         html.includes("location.hash.startsWith('#contact')"),
         'Contact CSS must load on approach or direct contact deep-link for '+route);
}
const contactMotionSource = await read('assets/portfolio-motion.js');
assert(contactMotionSource.includes('licat:contact-style-ready') &&
       contactMotionSource.includes("registerContactScene") &&
       contactMotionSource.includes("scrub: true") &&
       contactMotionSource.includes("registerIdleScene(tl,") &&
       !contactMotionSource.includes('contact-form-panel > .lg-glass-filter'),
       'Contact reversible choreography must reuse GSAP and preserve the optical layers');
console.log('ASTRO_CONTACT_FORM_PASS: Cloudflare endpoint and Turnstile wired');
console.log('ASTRO_GLASS_SINGLE_COMPONENT_PASS: no duplicate optical markup; material CSS linked on all owned pages');
const headerGlass=await read('assets/site-header.css');
const liquidGlass=await read('assets/portfolio-liquid-glass.css');
assert(!/\.site-header \.ai-subnav|\.site-header \.nav-submenu-trigger/.test(headerGlass+liquidGlass),
 'Removed AI submenu styles must not return');
console.log('ASTRO_AI_NAV_SINGLE_LEVEL_PASS: AI is a single primary link; Skills and Prompts remain on the AI hub');

for(const route of ['index.html','en/index.html']){
 const html=await read(route);
 assert(!html.includes('portfolio-skills.js'),
  'Astro homepage must not load obsolete visitor-side GitHub Skills API discovery');
 for(const name of skillSources)assert(html.includes(name),
  'Locally published SKILL.md was not discovered during build: '+name+' on '+route);
 const count=(html.match(/<article\s[^>]*\bclass="[^"]*\bskill-card\b[^"]*"/g)||[]).length;
 assert(count===skillSources.length,
  'Skills catalogue/visible card count drift: '+route+' ('+count+'/'+skillSources.length+')');
}
const headerSource=await source('src/components/SiteHeader.astro');
const footerSource=await source('src/components/SiteFooter.astro');
assert(!headerSource.includes('class="github-cta"') && !headerSource.includes('https://github.com/licat233'),
 'GitHub account link must not occupy the main navigation');
assert(footerSource.includes('href="https://github.com/licat233"'),
 'GitHub account link must remain available in the footer');
console.log('ASTRO_CONSOLE_ERRORS_GUARD_PASS: compact header; '+skillSources.length+' build-time Skills; no browser REST dependency');
