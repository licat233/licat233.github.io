import path from 'node:path';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { load } from 'cheerio';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const origin = 'https://licat.xyz';
const markdownPath = pathname => pathname === '/' || pathname === '/en/'
  ? pathname + 'index.md' : pathname.replace(/\/$/, '') + '.md';
const sections = new Set(['blog','prompts','skills','projects','ai','tools','resources','topics','updates','design-system']);
const converter = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
converter.use(gfm);
converter.addRule('keepCodeLanguage', {
  filter: node => node.nodeName === 'PRE' && node.firstChild?.nodeName === 'CODE',
  replacement: (_content, node) => {
    const code = node.firstChild;
    const language = (code.getAttribute('class') || '').match(/(?:language|lang)-([\w-]+)/)?.[1] || '';
    const text = code.textContent;
    const fence = String.fromCharCode(96).repeat(Math.max(3, ...[...text.matchAll(/\x60+/g)].map(m => m[0].length + 1)));
    return '\n\n' + fence + language + '\n' + text.replace(/\n$/, '') + '\n' + fence + '\n\n';
  }
});
async function* pages(dir) {
  for (const entry of (await readdir(dir,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))) {
    const file = path.join(dir,entry.name);
    if (entry.isDirectory()) yield* pages(file);
    else if (entry.name === 'index.html') yield file;
  }
}
function absolute(href, base) {
  if (!href || /^(?:data:|javascript:|blob:)/i.test(href)) return '';
  try { return new URL(href,base).href; } catch { return href; }
}
// Preserve Markdown source, changing only ordinary relative link destinations.
// Fenced code blocks and inline code are left untouched.
function sourceLinks(source, base) {
  let fence = '';
  return source.split('\n').map(line=>{
    const marker = line.match(/^\s{0,3}(\x60{3,}|~{3,})/)?.[1];
    if (marker) {
      if (!fence) fence=marker;
      else if (marker[0]===fence[0] && marker.length>=fence.length) fence='';
      return line;
    }
    if(fence || /^(?: {4}|\t)/.test(line)) return line;
    return line.replace(/(\x60+)(.*?)\1|(\]\(\s*<?)([^<>\s)]+)(>?)(?=[\s)])/g,
      (all, tick, _code, lead, url, end)=> tick ? all : lead + (absolute(url,base)||url) + end)
      .replace(/^(\s{0,3}\[(?!\^)[^\]]+\]:\s*<?)([^<>\s]+)(>?)/,
        (all,lead,url,end)=>lead+(absolute(url,base)||url)+end);
  }).join('\n');
}
function cleanBody($, root, canonical) {
  root.find('script,style,template,noscript,svg,canvas,video,audio,iframe,form,button,input,select,textarea,nav,[hidden],[aria-hidden="true"],[role="dialog"],[role="status"],[role="alert"],.site-footer,.site-header,.skill-actions-row,.skill-tabs,.skill-back,.skill-related,.skill-file-search,.skill-kicker,.seo-breadcrumbs,.copy-for-ai-button,.site-utilities,.toast,.prompt-actions,.article-actions,.site-page-actions').remove();
  root.find('label[for]').remove();
  root.find('a[href],img[src]').each((_,el)=>{
    const attr=el.name==='img'?'src':'href';
    const value=absolute($(el).attr(attr),canonical);
    if(value) $(el).attr(attr,value); else $(el).removeAttr(attr);
  });
  return converter.turndown(root.html()||'').trim();
}

export function siteMarkdown() {
  return {
    name:'licat-site-markdown',
    hooks:{'astro:build:done':async ({dir,logger})=>{
      const dist=path.resolve(decodeURIComponent(dir.pathname));
      const catalogue=JSON.parse(await readFile(new URL('../src/data/prompts.json',import.meta.url),'utf8'));
      const records=[];
      for await(const file of pages(dist)) {
        const html=await readFile(file,'utf8');
        const $=load(html);
        const rel=path.relative(dist,file).split(path.sep).join('/');
        const pathname='/' + rel.replace(/index\.html$/,'');
        const canonical=origin+pathname;
        if($('link[rel="canonical"]').attr('href')!==canonical ||
           $('meta[name="robots"],meta[name="googlebot"]').toArray().some(el=>/\bnoindex\b/i.test($(el).attr('content')||'')) ||
           $('meta[http-equiv="refresh" i]').length) continue;
        const en=pathname.startsWith('/en/');
        const lang=en?'en':'zh-CN';
        const segments=pathname.replace(/^\/(?:en\/)?/,'').split('/').filter(Boolean);
        const [section='',slug]=segments;
        const mdPath=markdownPath(pathname);
        const target=path.join(dist,mdPath.slice(1));
        const root=$('main, .calculator-about').first();
        if(!root.length) throw new Error('No main content: '+canonical);
        const heading=root.find('h1').first();
        const title=heading.contents().map((_,node)=>$(node).text().trim()).get().filter(Boolean).join(' ')||$('title').text().trim();
        heading.remove();
        const description=$('meta[name="description"]').attr('content')||'';
        const metadata=(en?'Original: ':'原文：')+canonical+'\n\n'+(en?'Language: ':'语言：')+lang;
        let markdown;
        if(section==='blog'&&slug) {
          // Existing native blog endpoint is the authoritative Markdown source.
          markdown=sourceLinks(await readFile(target,'utf8'),canonical);
          if(!markdown.includes((en?'Language: ':'语言：')+lang))
            markdown=markdown.replace('\n\n---\n\n','\n\n'+(en?'Language: ':'语言：')+lang+'\n\n---\n\n');
        } else if(section==='prompts'&&slug) {
          const item=catalogue.find(item=>item.slug===slug);
          if(!item) throw new Error('Missing prompt source: '+canonical);
          const sourcePath=(en?'/en':'')+'/prompts/content/'+item.id+'.md';
          const raw=await readFile(path.join(dist,sourcePath.slice(1)),'utf8');
          const original=sourceLinks(raw,origin+sourcePath).replace(/^# [^\n]+\n+/, '').replace(/^<!-- prompt:(?:begin|end) -->\s*$/gm,'');
          markdown='# '+title+'\n\n'+metadata+'\n\n'+description+'\n\n'+(en?'Source: ':'源文件：')+origin+sourcePath+'\n\n---\n\n'+original;
        } else if(section==='skills'&&slug) {
          let sourcePath='/skills/'+slug+(en?'/SKILL.md':'/SKILL.zh-CN.md');
          let raw;
          try{raw=await readFile(path.join(dist,sourcePath.slice(1)),'utf8')}
          catch(error){
            if(en||error?.code!=='ENOENT')throw error;
            sourcePath='/skills/'+slug+'/SKILL.md';
            raw=await readFile(path.join(dist,sourcePath.slice(1)),'utf8');
          }
          // Keep original frontmatter, instructions, and reference-file links.
          root.find('.skill-content').remove();
          const intro=cleanBody($,root,canonical);
          markdown='# '+title+'\n\n'+metadata+'\n\n'+intro+'\n\n'+(en?'Skill source: ':'技能原文：')+origin+sourcePath+'\n\n---\n\n'+sourceLinks(raw,origin+sourcePath);
        } else {
          const body=cleanBody($,root,canonical);
          markdown='# '+title+'\n\n'+metadata+'\n\n'+body;
        }
        markdown=markdown.trim()+'\n';
        if(!title||markdown.length<100) throw new Error('Empty Markdown: '+canonical);
        await writeFile(target,markdown);
        const link='<link rel="alternate" type="text/markdown" href="'+origin+mdPath+'">';
        const discovery='<link rel="describedby" type="text/plain" href="'+origin+'/llms.txt">';
        const labels=en
          ? ['AI reading','Site content index','Full-text collection','This page (Markdown)','Read or share the Markdown with an AI assistant.']
          : ['AI 阅读','全站内容索引','全文知识合集','当前页面 Markdown','可直接阅读 Markdown，或将链接分享给 AI。'];
        const aiLinks='<a href="/llms.txt">'+labels[1]+'</a><a href="/llms-full.txt">'+labels[2]+'</a><a href="'+mdPath+'">'+labels[3]+'</a>';
        const footerColumn='<div data-ai-reading><strong>'+labels[0]+'</strong>'+aiLinks+'<small>'+labels[4]+'</small></div>';
        let output=html.replace(/<\/head>/i,link+discovery+'</head>');
        if(/<div data-ai-reading><\/div>/.test(output)) {
          output=output.replace(/<div data-ai-reading><\/div>/,footerColumn);
        } else {
          // Independent project pages retain their existing footer styling.
          const footerLinks='<p data-ai-reading><strong>'+labels[0]+'</strong> · <a href="/llms.txt">'+labels[1]+'</a> · <a href="/llms-full.txt">'+labels[2]+'</a> · <a href="'+mdPath+'">'+labels[3]+'</a><br><small>'+labels[4]+'</small></p>';
          const footerEnd=output.lastIndexOf('</footer>');
          output=footerEnd>=0 ? output.slice(0,footerEnd)+footerLinks+output.slice(footerEnd) : output.replace(/<\/body>/i,'<footer>'+footerLinks+'</footer></body>');
        }
        await writeFile(file,output);
        records.push({canonical,mdPath,title,description,markdown,lang,section,slug});
      }
      const groups=[['Main sections',r=>!r.section||(!r.slug&&sections.has(r.section))],['Projects and pages',r=>r.section&&!sections.has(r.section)],['Blog',r=>r.section==='blog'&&r.slug],['Prompts',r=>r.section==='prompts'&&r.slug],['Agent Skills',r=>r.section==='skills'&&r.slug],['Tools',r=>r.section==='tools'&&r.slug]];
      const used=new Set();
      const index=['# Licat','> Practical AI systems, software projects, Agent Skills, prompts, developer tools, resources and tutorials. Chinese and English.'];
      for(const [label,test] of groups) {
        const items=records.filter(r=>test(r)&&!used.has(r.canonical));
        if(!items.length)continue;
        index.push('## '+label,items.map(r=>{
          used.add(r.canonical);
          return '- ['+r.title.replace(/[\[\]\r\n]/g,' ')+' ('+r.lang+')]('+origin+r.mdPath+')'+(r.description?': '+r.description.replace(/\s+/g,' '):'');
        }).join('\n'));
      }
      const remaining=records.filter(r=>!used.has(r.canonical));
      if(remaining.length)index.push('## Other pages',remaining.map(r=>'- ['+r.title.replace(/[\[\]\r\n]/g,' ')+']('+origin+r.mdPath+')').join('\n'));
      index.push('## Optional','- [Full knowledge content]('+origin+'/llms-full.txt): Complete public articles, prompts, skills, project and tool documentation.');
      await writeFile(path.join(dist,'llms.txt'),index.join('\n\n')+'\n');
      const full=records.filter(r=>!r.section||r.slug||!sections.has(r.section)||['resources','topics'].includes(r.section));
      await writeFile(path.join(dist,'llms-full.txt'),['# Licat — Published Knowledge Full Text','> Automatically generated from the public website. Canonical HTML pages remain authoritative.',...full.map(r=>'Canonical: '+r.canonical+'\n\n'+r.markdown)].join('\n\n---\n\n')+'\n');
      logger.info('Generated '+records.length+' Markdown pages and '+full.length+' full-text entries');
    }}
  };
}

