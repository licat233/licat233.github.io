import { readdir, readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import YAML from 'yaml';
const astro=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const root=path.dirname(astro);
const projects=path.join(astro,'src/content/projects');
for (const file of await readdir(projects)) {
 if (!file.endsWith('.yaml')) continue;
 const p=YAML.parse(await readFile(path.join(projects,file),'utf8'));
 const slug=p.zh_url.replace(/^\//,'').replace(/\/$/,'');
 if (slug==='lottery-calculate') {
  if(p.zh_url!=='/lottery-calculate/' || p.en_url!==p.zh_url) throw Error('Chinese-only project must not advertise an English route');
  await access(path.join(astro,'src/pages/[...locale]',slug,'index.astro'));
  continue;
 }
 if(p.zh_url!=='/'+slug+'/' || p.en_url!=='/en/'+slug+'/' || (p.featured_zh_url && p.featured_zh_url!==p.zh_url) || (p.featured_en_url && p.featured_en_url!==p.en_url)) throw Error('Invalid project locale URLs: '+file);
 await access(path.join(astro,'src/pages/[...locale]',slug,'index.astro'));
}
for (const dir of await readdir(path.join(root,'public-sites'),{withFileTypes:true})) {
 if(!dir.isDirectory()||['demo','previews'].includes(dir.name))continue;
 for(const suffix of ['index.html','zh/index.html','en/index.html']) {
  try {await access(path.join(root,'public-sites',dir.name,suffix));}
  catch(e){if(e.code==='ENOENT')continue;throw e;}
  throw Error('Independent project landing page is forbidden: '+dir.name+'/'+suffix);
 }
}
// Reject language-directory copies outside Astro's configured locale route.
for (const forbidden of ['src/pages/en','src/pages/zh']) {
 try { await access(path.join(astro,forbidden)); } catch (e) { if(e.code==='ENOENT')continue; throw e; }
 throw Error('Unexpected explicit locale directory: '+forbidden);
}
for (const entry of await readdir(path.join(astro,'src/pages/[...locale]'),{withFileTypes:true})) {
 if(!entry.isDirectory())continue;
 for (const suffix of ['zh','en']) {
  try {await access(path.join(astro,'src/pages/[...locale]',entry.name,suffix));} catch(e) {if(e.code==='ENOENT')continue;throw e;}
  throw Error('Unexpected locale suffix route: '+entry.name+'/'+suffix);
 }
}
console.log('ASTRO_PROJECT_I18N_SOURCE_PASS');
