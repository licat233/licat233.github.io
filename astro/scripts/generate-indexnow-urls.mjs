import { execFileSync } from 'node:child_process';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const SITE = 'https://licat.xyz';
const KEY_FILE = '99809c8a-3b39-4181-b4ab-0e0be0d56894.txt';
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, '../..');
const distRoot = path.resolve(scriptDir, '../dist');
const [baseInput, headInput, outputInput] = process.argv.slice(2);

if (!outputInput) {
  throw new Error('Usage: node generate-indexnow-urls.mjs <base-sha> <head-sha> <output-json>');
}

const baseSha = baseInput && !/^0+$/.test(baseInput) ? baseInput : null;
const headSha = headInput || 'HEAD';
const outputPath = path.resolve(outputInput);

function git(args) {
  return execFileSync('git', args, {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

function gitShow(ref, file) {
  try {
    return git(['show', ref + ':' + file]);
  } catch {
    return null;
  }
}

async function sourceAt(ref, file) {
  if (!ref || ref === headSha || ref === 'HEAD') {
    try {
      return await readFile(path.join(repoRoot, file), 'utf8');
    } catch {
      return null;
    }
  }
  return gitShow(ref, file);
}

function normalizeUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim(), SITE + '/');
    if (url.origin !== SITE || url.protocol !== 'https:' || url.search || url.hash) return null;
    if (!url.pathname.endsWith('/') && !/\.[a-z0-9]{1,8}$/i.test(url.pathname)) {
      url.pathname += '/';
    }
    return url.href;
  } catch {
    return null;
  }
}

function xmlLocs(xml) {
  return [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)]
    .map(match => match[1].trim()
      .replaceAll('&amp;', '&')
      .replaceAll('&lt;', '<')
      .replaceAll('&gt;', '>')
      .replaceAll('&quot;', '"')
      .replaceAll('&apos;', "'"));
}

async function currentSitemapUrls() {
  const names = await readdir(distRoot);
  const files = names.filter(name => /^sitemap(?:-\d+)?\.xml$/i.test(name));
  if (!files.length) throw new Error('No generated sitemap-*.xml found in astro/dist');
  const urls = new Set();
  for (const name of files) {
    const xml = await readFile(path.join(distRoot, name), 'utf8');
    for (const value of xmlLocs(xml)) {
      const url = normalizeUrl(value);
      if (url) urls.add(url);
    }
  }
  return urls;
}

async function previousLiveSitemapUrls() {
  const indexResponse = await fetch(SITE + '/sitemap-index.xml', {
    signal: AbortSignal.timeout(12000),
  });
  if (!indexResponse.ok) throw new Error('Previous sitemap index returned HTTP ' + indexResponse.status);
  const indexXml = await indexResponse.text();
  const childSitemaps = [...indexXml.matchAll(/<sitemap\b[^>]*>[\s\S]*?<loc>([\s\S]*?)<\/loc>[\s\S]*?<\/sitemap>/gi)]
    .map(match => match[1].trim().replaceAll('&amp;', '&'));
  const urls = new Set();
  if (!childSitemaps.length) {
    for (const value of xmlLocs(indexXml)) {
      const url = normalizeUrl(value);
      if (url) urls.add(url);
    }
    return urls;
  }
  for (const location of childSitemaps) {
    const response = await fetch(new URL(location, SITE), {
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error('Previous sitemap returned HTTP ' + response.status + ': ' + location);
    for (const value of xmlLocs(await response.text())) {
      const url = normalizeUrl(value);
      if (url) urls.add(url);
    }
  }
  return urls;
}

function parseFrontmatter(source) {
  const match = source?.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return {};
  return parseYaml(match[1]) || {};
}

function blogUrl(file, source) {
  if (!source) return null;
  const metadata = parseFrontmatter(source);
  const basename = path.basename(file, '.md');
  const slug = basename
    .replace(/^\d{4}-\d{2}-\d{2}-/, '')
    .replace(/-en$/, '');
  if (!slug) return null;
  const lang = metadata.lang || (basename.endsWith('-en') ? 'en' : 'zh');
  return normalizeUrl((lang === 'en' ? '/en/' : '/') + 'blog/' + slug + '/');
}

function promptUrls(source) {
  if (!source) return [];
  const items = JSON.parse(source);
  const urls = [];
  for (const item of items) {
    if (!item?.slug) continue;
    urls.push(normalizeUrl('/prompts/' + item.slug + '/'));
    urls.push(normalizeUrl('/en/prompts/' + item.slug + '/'));
  }
  return urls.filter(Boolean);
}

const changes = [];
let fullSitemap = !baseSha;
if (baseSha) {
  const diff = git(['diff', '--name-status', '--no-renames', baseSha, headSha, '--']);
  for (const line of diff.split(/\r?\n/).filter(Boolean)) {
    const [status, file] = line.split('\t');
    if (status && file) changes.push({ status, file });
  }
}

const changedPaths = new Set(changes.map(change => change.file));
const setupPaths = new Set([
  KEY_FILE,
  'astro/scripts/prepare-public.mjs',
  'astro/scripts/generate-indexnow-urls.mjs',
  'astro/scripts/submit-indexnow.mjs',
  '.github/workflows/deploy-astro-pages.yml',
]);
const setupOnly = changes.length > 0 &&
  changedPaths.has(KEY_FILE) &&
  changedPaths.has('astro/scripts/generate-indexnow-urls.mjs') &&
  changedPaths.has('astro/scripts/submit-indexnow.mjs') &&
  [...changedPaths].every(file => setupPaths.has(file));

const candidates = new Map();
function add(value, allowMissing = false) {
  const url = normalizeUrl(value);
  if (!url) return;
  candidates.set(url, Boolean(candidates.get(url)) || allowMissing);
}
function addSharedRoutes(routes) {
  for (const route of routes) add(route);
}
function addProjectMetadata(source, allowMissing) {
  if (!source) return;
  const data = parseYaml(source) || {};
  for (const field of ['zh_url', 'en_url', 'featured_zh_url', 'featured_en_url']) {
    if (data[field]) add(data[field], allowMissing);
  }
  addSharedRoutes(['/', '/en/', '/projects/', '/en/projects/']);
}
function addPromptCollection(source, allowMissing) {
  for (const url of promptUrls(source)) add(url, allowMissing);
  addSharedRoutes([
    '/', '/en/', '/ai/', '/en/ai/',
    '/prompts/', '/en/prompts/',
  ]);
}
function addProjectSlug(slug, allowMissing) {
  if (!slug) return;
  add('/' + slug + '/', allowMissing);
  add('/en/' + slug + '/', allowMissing);
  addSharedRoutes(['/', '/en/', '/projects/', '/en/projects/']);
}

if (setupOnly) {
  fullSitemap = false;
} else {
  for (const change of changes) {
    const file = change.file;
    const status = change.status;
    if (file.startsWith('astro/src/content/blog/') && file.endsWith('.md')) {
      const oldSource = baseSha ? await sourceAt(baseSha, file) : null;
      const newSource = status === 'D' ? null : await sourceAt(headSha, file);
      const oldUrl = blogUrl(file, oldSource);
      const newUrl = blogUrl(file, newSource);
      if (oldUrl) add(oldUrl, status === 'D' || oldUrl !== newUrl);
      if (newUrl) add(newUrl);
      addSharedRoutes(['/', '/en/', '/blog/', '/en/blog/']);
      continue;
    }
    if (file.startsWith('astro/src/content/projects/') && file.endsWith('.yaml')) {
      const oldSource = baseSha ? await sourceAt(baseSha, file) : null;
      const newSource = status === 'D' ? null : await sourceAt(headSha, file);
      if (oldSource) addProjectMetadata(oldSource, true);
      if (newSource) addProjectMetadata(newSource, false);
      continue;
    }
    if (file.startsWith('astro/src/content/skills/') && file.endsWith('.yaml')) {
      addSharedRoutes([
        '/', '/en/', '/ai/', '/en/ai/',
        '/skills/', '/en/skills/',
      ]);
      continue;
    }
    if (file === 'astro/src/data/prompts.json') {
      const oldSource = baseSha ? await sourceAt(baseSha, file) : null;
      const newSource = status === 'D' ? null : await sourceAt(headSha, file);
      if (oldSource) addPromptCollection(oldSource, true);
      if (newSource) addPromptCollection(newSource, false);
      continue;
    }
    if (file.startsWith('astro/src/i18n/projects/') && file.endsWith('.json')) {
      const slug = path.basename(file, '.json');
      addProjectSlug(slug, status === 'D');
      continue;
    }
    if (
      file.startsWith('prompts/content/') ||
      file.startsWith('en/prompts/content/')
    ) {
      const promptSource = await sourceAt(headSha, 'astro/src/data/prompts.json');
      addPromptCollection(promptSource, false);
      continue;
    }
    if (file.startsWith('astro/src/')) {
      fullSitemap = true;
      break;
    }
    if (
      file.startsWith('public-sites/') ||
      file === 'astro/astro.config.mjs' ||
      file === 'astro/scripts/prepare-public.mjs' ||
      (file.startsWith('astro/scripts/') &&
        !file.endsWith('generate-indexnow-urls.mjs') &&
        !file.endsWith('submit-indexnow.mjs')) ||
      file === 'astro/package.json' ||
      file === 'astro/package-lock.json'
    ) {
      fullSitemap = true;
      break;
    }
  }
}

const currentUrls = await currentSitemapUrls();
const finalUrls = new Set();

if (fullSitemap) {
  for (const url of currentUrls) finalUrls.add(url);
  try {
    const previousUrls = await previousLiveSitemapUrls();
    for (const url of previousUrls) finalUrls.add(url);
    console.log('Included ' + previousUrls.size + ' URLs from the previously deployed sitemap.');
  } catch (error) {
    console.warn('Could not read the previous live sitemap; current sitemap URLs will still be submitted: ' + error.message);
  }
} else {
  for (const [url, allowMissing] of candidates) {
    if (allowMissing || currentUrls.has(url)) finalUrls.add(url);
  }
}

const urlList = [...finalUrls].sort();
await writeFile(outputPath, JSON.stringify({
  host: 'licat.xyz',
  base: baseSha,
  head: headSha,
  mode: fullSitemap ? 'full-sitemap' : setupOnly ? 'setup-only' : 'changed-pages',
  changedFiles: changes.map(change => change.status + ' ' + change.file),
  urlList,
}, null, 2) + '\n', 'utf8');

console.log('IndexNow mode: ' + (fullSitemap ? 'full sitemap' : setupOnly ? 'setup only' : 'changed pages'));
console.log('Changed files: ' + changes.length);
console.log('URLs queued: ' + urlList.length);
