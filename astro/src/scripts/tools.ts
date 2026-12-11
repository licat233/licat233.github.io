import {toast} from '../lib/toast';
export function initTool() {
  const root = document.querySelector<HTMLElement>('[data-tool]');
  if (!root) return;
  const mode = root.dataset.tool;
  const t = JSON.parse(root.dataset.labels!) as Record<string,string>;
  const field = (selector: string) => root.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(selector)!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const output = root.querySelector<HTMLTextAreaElement>('[data-output]');
  const value = (selector: string) => field(selector).value;
  const put = (selector: string, text: string) => { field(selector).value = text; };
  function json(action = 'format') {
    if (!output) return;
    const input = value('[data-input]');
    if (!input.trim()) { output.value = ''; status.textContent = ''; delete status.dataset.resultTone; return; }
    try { output.value = JSON.stringify(JSON.parse(input), null, action === 'minify' ? undefined : 2); status.textContent = t.valid; status.dataset.resultTone='success'; }
    catch(error) { output.value = ''; status.textContent = t.invalid + ': ' + (error instanceof Error ? error.message : String(error)); status.dataset.resultTone='error'; }
  }
  function textStats() {
    const text = value('[data-input]');
    const han = (text.match(/\p{Script=Han}/gu) ?? []).length;
    const words = (text.replace(/\p{Script=Han}/gu,' ').match(/[\p{L}\p{N}]+/gu) ?? []).length;
    status.textContent = Array.from(text).length + ' ' + t.chars + ' · ' + han + ' ' + t.han + ' · ' + words + ' ' + t.words + ' · ' + (text ? text.split(/\r?\n/).length : 0) + ' ' + t.lines;
  }
  function utm() {
    if (!output) return;
    const url = value('[data-url]').trim();
    const required = ['source','medium','campaign'];
    if (!url || required.some(key=>!value('[data-utm="' + key + '"]').trim())) { output.value = ''; status.textContent = t.required; return; }
    try {
      const parsed = new URL(url);
      if (!['http:','https:'].includes(parsed.protocol)) throw Error();
      for (const key of [...required,'term','content']) {
        const text = value('[data-utm="' + key + '"]').trim();
        if (text) parsed.searchParams.set('utm_' + key,text); else parsed.searchParams.delete('utm_' + key);
      }
      output.value = parsed.toString();status.textContent = '';
    } catch { output.value = '';status.textContent = t.invalid; }
  }
  function seo() {
    const zh = value('[data-content-lang]') === 'zh';
    const title = value('[data-title]'), description = value('[data-description]');
    const range = (text: string, min: number, max: number) => {
      const count = Array.from(text).length;
      return count + ' ' + t.chars + ' · ' + min + '–' + max + ' · ' + (count < min ? t.short : count > max ? t.long : t.good);
    };
    const canvas = document.createElement('canvas'), context = canvas.getContext('2d');
    if(context) context.font = '20px Arial, sans-serif';
    const width = context ? ' · ' + t.pixels + ': ' + Math.round(context.measureText(title).width) + 'px' : '';
    const showCount=(selector:string,text:string,min:number,max:number,suffix='')=>{
      const node=root!.querySelector<HTMLElement>(selector)!;
      const count=Array.from(text).length;
      node.textContent=range(text,min,max)+suffix;
      node.dataset.resultTone=!count?'neutral':count<min||count>max?'warning':'success';
    };
    showCount('[data-title-count]',title,zh?25:50,zh?30:60,width);
    showCount('[data-description-count]',description,zh?60:120,zh?80:155);
    root!.querySelector('[data-serp-url]')!.textContent = value('[data-preview-url]') || 'https://example.com/';
    root!.querySelector('[data-serp-title]')!.textContent = title || t.title;
    root!.querySelector('[data-serp-description]')!.textContent = description || t.description;
  }
  const update = () => {
    if (mode === 'json-formatter') json();
    else if (mode === 'text-tools') { textStats(); if(output) output.value = value('[data-input]'); }
    else if (mode === 'utm-builder') utm();
    else if (mode === 'seo-preview') seo();
  };
  root.querySelectorAll('input,textarea:not([readonly]),select').forEach(element => element.addEventListener('input',update));
  root.querySelectorAll<HTMLButtonElement>('[data-action]').forEach(button => button.addEventListener('click', async () => {
    const action = button.dataset.action;
    if (action === 'clear') {
      root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input,textarea').forEach(element=>{element.value=''});
      update();return;
    }
    if (action === 'example') {
      if (mode === 'json-formatter') put('[data-input]','{"name":"Licat","tools":["JSON","SEO"],"local":true}');
      if (mode === 'text-tools') put('[data-input]','Licat\nAstro\nLicat\n\nCloudflare');
      if (mode === 'utm-builder') { put('[data-url]','https://example.com/');put('[data-utm="source"]','newsletter');put('[data-utm="medium"]','email');put('[data-utm="campaign"]','winter_sale'); }
      if (mode === 'seo-preview') {
        put('[data-preview-url]','https://example.com/guide/');
        const zh = value('[data-content-lang]') === 'zh';
        put('[data-title]',zh ? '静态网站部署教程：从仓库配置到域名绑定与常见故障排查' : 'Deploy a Static Website: Repository, Domain and Setup');
        put('[data-description]',zh ? '学习如何部署静态网站，从创建代码仓库、配置发布流程到域名绑定，并了解常见错误的排查方法，帮助初学者顺利完成网站上线。' : 'Learn how to deploy a static website, configure its repository and publishing workflow, connect a custom domain, and troubleshoot common setup errors.');
      }
      update();return;
    }
    if(action === 'format' || action === 'minify') { json(action); return; }
    if(output && ['dedupe','sort','blanks'].includes(action || '')) {
      const lines = output.value.split(/\r?\n/);
      output.value = (action === 'dedupe' ? [...new Set(lines)] : action === 'sort' ? lines.sort((a,b)=>a.localeCompare(b)) : lines.filter(line=>line.trim())).join('\n');
      return;
    }
    if(!output?.value) return;
    if(action === 'copy') {
      try { await navigator.clipboard.writeText(output.value);toast.success(t.copied); }
      catch { toast.error(t.failed); }
    }
    if(action === 'download') {
      const jsonFile = mode === 'json-formatter';
      const url=URL.createObjectURL(new Blob([output.value],{type:jsonFile?'application/json':'text/plain'}));
      const a=document.createElement('a');a.href=url;a.download=jsonFile?'formatted.json':'licat-result.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
  }));
  update();
}
