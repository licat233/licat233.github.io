import {toast} from '../lib/toast';
export function initExtraTool() {
  const root = document.querySelector<HTMLElement>('[data-extra-tool]');
  if (!root) return;
  const slug = root.dataset.extraTool!;
  const en = root.dataset.extraLang === 'en';
  const t = JSON.parse(root.dataset.extraLabels!) as Record<string,string>;
  const field = (name: string) => root.querySelector<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>('[data-extra="'+name+'"]');
  const get = (name: string) => field(name)?.value ?? '';
  const put = (name: string,value: string) => { const node=field(name); if(node) node.value=value; };
  const num = (name: string) => get(name).trim() === '' ? NaN : Number(get(name));
  const status = root.querySelector<HTMLElement>('[data-extra-status]')!;
  const output = field('output') as HTMLTextAreaElement|null;
  const keyResult = root.querySelector<HTMLElement>('[data-key-result]');
  const setOutput = (text: string) => { if(output) output.value=text; if(keyResult) keyResult.hidden=true; };
  function highlightResult(label:string,value:string,tone:string){
    if(!keyResult)return;
    keyResult.querySelector('[data-key-result-label]')!.textContent=label;
    keyResult.querySelector('[data-key-result-value]')!.textContent=value;
    keyResult.dataset.resultTone=tone;
    keyResult.hidden=false;
  }
  const downloads = root.querySelector<HTMLElement>('[data-extra-downloads]');
  const filesNode = root.querySelector<HTMLElement>('[data-extra-files]');
  const fileInput = field('files') as HTMLInputElement|null;
  const variables = root.querySelector<HTMLElement>('[data-extra-variables]');
  const qrCanvas = root.querySelector<HTMLCanvasElement>('[data-extra-qr]');
  const promptId = new URLSearchParams(location.search).get('prompt') || '';
  const draftKey = 'licat.prompt-draft.' + (en?'en':'zh') + '.' + promptId;
  let originalPrompt = '';
  const draftActions = root.querySelector<HTMLElement>('[data-prompt-draft-actions]');
  const runButton = root.querySelector<HTMLButtonElement>('[data-extra-action="run"]');
  const settingsKey='licat.tool-settings.'+slug;
  const settingFields=[...root.querySelectorAll<HTMLInputElement|HTMLSelectElement>('select[data-extra],input[type="number"][data-extra],input[type="range"][data-extra],input[type="color"][data-extra]')];
  let files: File[] = [];
  let urls: string[] = [];
  let busy = false;
  const fail = (message=t.invalid) => { throw new Error(message); };
  const number = (n: number, decimals=2) => Number.isFinite(n) ? n.toLocaleString(en?'en':'zh-CN',{maximumFractionDigits:decimals}) : '—';
  const percent = (n: number) => Number.isFinite(n) ? number(n*100)+'%' : '—';
  function clearDownloads(){
    urls.forEach(url=>URL.revokeObjectURL(url)); urls=[];
    downloads?.replaceChildren();
  }
  function addDownload(blob: Blob,name: string,detail=''){
    const url=URL.createObjectURL(blob);urls.push(url);
    const a=document.createElement('a');a.href=url;a.download=name;a.textContent=t.download+' '+name+(detail?' · '+detail:'');
    downloads?.append(a);
  }
  function download(blob: Blob,name: string){
    const url=URL.createObjectURL(blob); const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function renderFiles(){
    if(!filesNode)return;
    filesNode.replaceChildren();
    files.forEach((file,i)=>{
      const row=document.createElement('div');row.className='extra-file-row';
      const name=document.createElement('span');name.textContent=(i+1)+'. '+file.name+' · '+number(file.size/1024,1)+' KB';row.append(name);
      for(const [label,offset] of [[t.up,-1],[t.down,1],[t.remove,0]] as const){
        const button=document.createElement('button');button.type='button';button.className='licat-button licat-button--ghost licat-button--small';button.textContent=label;button.disabled=offset===-1&&i===0||offset===1&&i===files.length-1;
        button.addEventListener('click',()=>{
          if(busy)return;
          if(offset===0)files.splice(i,1);else [files[i],files[i+offset]]=[files[i+offset],files[i]];
          clearDownloads();renderFiles();
        });row.append(button);
      }
      filesNode.append(row);
    });
  }
  function addFiles(list: File[]){
    if(busy)return;files.push(...list);clearDownloads();renderFiles();
  }
  fileInput?.addEventListener('change',()=>{addFiles([...fileInput.files??[]]);fileInput.value='';});
  if(fileInput){
    const drop=fileInput.closest('label')!;
    drop.addEventListener('dragover',event=>{event.preventDefault();});
    drop.addEventListener('drop',event=>{event.preventDefault();addFiles([...event.dataTransfer?.files??[]]);});
  }
  function syncVariables(){
    if(!variables)return;
    const saved=new Map([...variables.querySelectorAll<HTMLInputElement>('input')].map(el=>[el.dataset.variable!,el.value]));
    const names=[...new Set([...get('input').matchAll(/\{\{([A-Za-z_][\w.-]*)\}\}/g)].map(m=>m[1]))];
    variables.replaceChildren();
    for(const name of names){
      const label=document.createElement('label');label.textContent=name;
      const input=document.createElement('input');input.dataset.variable=name;input.value=saved.get(name)??'';input.addEventListener('input',renderPrompt);label.append(input);variables.append(label);
    }
    renderPrompt();
  }
  function renderPrompt(){
    const values=new Map([...variables?.querySelectorAll<HTMLInputElement>('input')??[]].map(el=>[el.dataset.variable!,el.value]));
    setOutput(get('input').replace(/\{\{([A-Za-z_][\w.-]*)\}\}/g,(full,name)=>values.get(name)||full));
  }
  function countInstructions(){
    const count=Array.from(get('input')).length,limit=num('limit');
    if(!Number.isInteger(limit)||limit<=0)fail();
    setOutput(t.characters+': '+count+'\n'+t.limit+': '+limit+'\n'+(count<=limit?t.remaining+': '+(limit-count):t.exceeded+': '+(count-limit)));
  }
  function glass(){
    const color=get('color');const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)).join(', ');
    const css='background: rgba('+rgb+', '+num('opacity')/100+');\nbackdrop-filter: blur('+num('blur')+'px);\n-webkit-backdrop-filter: blur('+num('blur')+'px);\nborder: 1px solid rgba(255,255,255,'+num('border')/100+');\nborder-radius: '+num('radius')+'px;';
    const preview=root.querySelector<HTMLElement>('[data-extra-glass]')!;
    preview.style.cssText=css;setOutput(css);
  }
  function calculate(){
    const positive=(...values:number[])=>values.every(v=>Number.isFinite(v)&&v>0);
    const nonnegative=(...values:number[])=>values.every(v=>Number.isFinite(v)&&v>=0);
    if(slug==='profit-calculator'){
      const cost=num('cost'),mode=get('mode'),target=num('target');
      root.querySelector<HTMLElement>('[data-price-field]')!.hidden=mode!=='price';
      root.querySelector<HTMLElement>('[data-target-field]')!.hidden=mode==='price';
      if(!nonnegative(cost))fail();
      let price=num('price');
      if(mode==='margin'){if(!nonnegative(target)||target>=100||cost===0)fail();price=cost/(1-target/100);}
      if(mode==='markup'){if(!nonnegative(target))fail();price=cost*(1+target/100);}
      if(!positive(price))fail();
      const profit=price-cost;
      setOutput(t.quote+': '+number(price)+'\n'+t.profit+': '+number(profit)+'\n'+t.margin+': '+percent(profit/price)+'\n'+t.markup+': '+percent(cost>0?profit/cost:NaN));
      highlightResult(t.margin,percent(profit/price),profit<0?'negative':profit>0?'positive':'neutral');
    }else if(slug==='marketing-calculator'){
      const ad=num('ad'),revenue=num('revenue'),customers=num('customers'),gross=num('gross')/100;
      if(!positive(ad)||!nonnegative(revenue,customers,gross)||gross>1||!Number.isInteger(customers))fail();
      setOutput(t.roas+': '+number(revenue/ad)+'×\n'+t.roi+': '+percent((revenue*gross-ad)/ad)+'\n'+t.cac+': '+number(customers>0?ad/customers:NaN)+'\n'+t.breakeven+': '+(gross>0?number(1/gross)+'×':'—'));
      highlightResult(t.roas,number(revenue/ad)+'×','neutral');
    }else{
      const l=num('length'),w=num('width'),h=num('height'),count=num('count'),divisor=num('divisor');
      if(!positive(l,w,h,count,divisor)||!Number.isInteger(count))fail();
      const cm3=l*w*h;
      setOutput(t.perCarton+': '+number(cm3/1e6,6)+'\n'+t.volume+': '+number(cm3*count/1e6,6)+'\n'+t.weight+': '+number(cm3*count/divisor,3));
      highlightResult(t.volume,number(cm3*count/1e6,6),'volume');
    }
  }
  async function processImage(){
    if(!files.length)fail(en?'Select an image first.':'请先选择图片。');
    clearDownloads();
    const type=get('format'),quality=num('quality')/100;
    const requestedW=get('width')?num('width'):0,requestedH=get('height')?num('height'):0;
    if(!Number.isFinite(quality)||quality<.01||quality>1||[requestedW,requestedH].some(x=>!Number.isInteger(x)||x<0||x>8192))fail();
    for(const file of files){
      const objectUrl=URL.createObjectURL(file);
      try{
        const image=new Image();image.src=objectUrl;await image.decode();
        const width=requestedW||Math.max(1,Math.round(requestedH?image.naturalWidth*requestedH/image.naturalHeight:image.naturalWidth));
        const height=requestedH||Math.max(1,Math.round(requestedW?image.naturalHeight*requestedW/image.naturalWidth:image.naturalHeight));
        if(width>8192||height>8192)fail(en?'Limit the output to 8192 px per side.':'请将输出尺寸限制在每边 8192 像素内。');
        const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
        const ctx=canvas.getContext('2d')!;
        if(type==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height);}
        ctx.drawImage(image,0,0,width,height);
        const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,type,quality));
        if(!blob||blob.type!==type)fail(en?'This format is not supported by your browser.':'当前浏览器不支持该输出格式。');
        const ext=type==='image/jpeg'?'jpg':type.split('/')[1];
        addDownload(blob!,file.name.replace(/\.[^.]+$/,'')+'.'+ext,width+' × '+height+' · '+number(blob!.size/1024,1)+' KB');
      }finally{URL.revokeObjectURL(objectUrl);}
    }
  }
  async function processPDF(){
    if(!files.length)fail(en?'Select at least one PDF.':'请至少选择一份 PDF。');
    clearDownloads();
    const {PDFDocument,degrees}=await import('pdf-lib');
    const combined=await PDFDocument.create();
    for(const file of files){
      const pdf=await PDFDocument.load(await file.arrayBuffer());
      const pages=await combined.copyPages(pdf,pdf.getPageIndices());pages.forEach(page=>combined.addPage(page));
    }
    const n=combined.getPageCount(),raw=get('pages').trim(),indices:number[]=[];
    if(!n)fail();
    if(raw){
      for(const part of raw.split(/[,，]/)){
        const m=part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
        if(!m)fail(en?'Invalid page range.':'页码格式不正确。');
        const first=Number(m![1]),last=Number(m![2]??m![1]);
        if(first<1||last<first||last>n)fail((en?'Page range must be within 1–':'页码必须在 1–')+n);
        for(let i=first;i<=last;i++)indices.push(i-1);
      }
    }else indices.push(...combined.getPageIndices());
    const result=await PDFDocument.create();
    for(const page of await result.copyPages(combined,indices)){
      page.setRotation(degrees((page.getRotation().angle+num('rotation'))%360));result.addPage(page);
    }
    const bytes=await result.save();addDownload(new Blob([new Uint8Array(bytes)],{type:'application/pdf'}),'licat-pages.pdf',result.getPageCount()+' '+(en?'pages':'页'));
  }
  async function qr(){
    if(!qrCanvas)return;
    const text=get('input');
    if(!text.trim())fail();
    const {default:qrcode}=await import('qrcode-generator');
    qrcode.stringToBytes = (value: string) => Array.from(new TextEncoder().encode(value));
    const code=qrcode(0,'M');code.addData(text,'Byte');code.make();
    const modules=code.getModuleCount(),scale=Math.max(4,Math.floor(320/(modules+8))),size=(modules+8)*scale;
    qrCanvas.width=size;qrCanvas.height=size;
    const ctx=qrCanvas.getContext('2d')!;ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);ctx.fillStyle='#000';
    for(let row=0;row<modules;row++)for(let col=0;col<modules;col++)if(code.isDark(row,col))ctx.fillRect((col+4)*scale,(row+4)*scale,scale,scale);
    qrCanvas.hidden=false;setOutput(text);
  }
  async function run(){
    if(busy)return;busy=true;if(runButton){runButton.disabled=true;runButton.setAttribute('aria-busy','true');}status.textContent=t.working;delete status.dataset.resultTone;
    try{
      const input=get('input'),mode=get('mode');
      if(slug==='prompt-template')renderPrompt();
      else if(slug==='instructions-counter')countInstructions();
      else if(slug==='skill-checker'){
        const match=input.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
        if(!match)fail(en?'Missing YAML front matter.':'缺少 YAML front matter。');
        const {parse}=await import('yaml');
        const metadata=parse(match![1]) as Record<string,unknown>|null;
        const name=typeof metadata?.name==='string'?metadata.name:'',desc=typeof metadata?.description==='string'?metadata.description:'';
        const errors:string[]=[];
        if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)||name.length>64)errors.push(en?'Name must contain 1–64 lowercase letters, digits or single hyphens.':'名称须为 1–64 位小写字母、数字及单连字符，不得首尾为连字符。');
        if(!desc.trim()||Array.from(desc).length>1024)errors.push(en?'Description must contain 1–1024 characters.':'描述须为 1–1024 字符。');
        if(!input.slice(match![0].length).trim())errors.push(en?'Missing instruction body.':'缺少技能正文。');
        setOutput(errors.length?errors.join('\n'):t.valid+'\n'+t.name+': '+name+'\n'+t.description+': '+desc);
        if(errors.length){status.textContent=t.invalid;status.dataset.resultTone='error';return;}
      }else if(slug==='slug-generator'){
        let value=input.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
        value=(mode==='unicode'?value.replace(/[^\p{L}\p{N}]+/gu,'-'):value.replace(/[^a-z0-9]+/g,'-')).replace(/^-+|-+$/g,'');
        setOutput(value);
      }else if(slug==='encoding'){
        let result='';
        if(mode==='b64-encode'){const bytes=new TextEncoder().encode(input);let binary='';for(const byte of bytes)binary+=String.fromCharCode(byte);result=btoa(binary);}
        if(mode==='b64-decode')result=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(input.trim()),c=>c.charCodeAt(0)));
        if(mode==='url-encode')result=encodeURIComponent(input);
        if(mode==='url-decode')result=decodeURIComponent(input);
        setOutput(result);
      }else if(slug==='hash-uuid'){
        if(mode==='UUID')setOutput(crypto.randomUUID());
        else setOutput([...new Uint8Array(await crypto.subtle.digest(mode,new TextEncoder().encode(input)))].map(x=>x.toString(16).padStart(2,'0')).join(''));
      }else if(slug==='regex-tester'){
        if(input.length>20000)fail(en?'Use at most 20,000 test characters.':'测试文本最多 20,000 字符。');
        const flags=get('flags'),pattern=get('pattern');
        if(!pattern)fail();
        const expression=new RegExp(pattern,flags.includes('g')?flags:flags+'g');
        const matches=[];
        for(const m of input.matchAll(expression)){matches.push({match:m[0],index:m.index,groups:m.slice(1)});if(matches.length>=500)break;}
        setOutput(JSON.stringify(matches,null,2));
      }else if(slug==='json-yaml'){
        const {parse,stringify}=await import('yaml');
        setOutput(mode==='json-yaml'?stringify(JSON.parse(input)):JSON.stringify(parse(input),null,2));
      }else if(slug==='glass-designer')glass();
      else if(slug==='image-tools')await processImage();
      else if(slug==='pdf-tools')await processPDF();
      else if(slug==='qr-generator')await qr();
      else calculate();
      status.textContent=slug==='skill-checker'?t.valid:'';status.dataset.resultTone='success';toast.success(t.success);
    }catch(error){setOutput('');status.textContent=t.failed+': '+(error instanceof Error?error.message:String(error));status.dataset.resultTone='error';toast.error(t.failed);}
    finally{busy=false;if(runButton){runButton.disabled=false;runButton.removeAttribute('aria-busy');}}
  }
  function live(){
    try{
      if(slug==='prompt-template')syncVariables();
      else if(slug==='instructions-counter')countInstructions();
      else if(slug==='glass-designer')glass();
      else if(['profit-calculator','marketing-calculator','cbm-calculator'].includes(slug))calculate();
      else if(qrCanvas)qrCanvas.hidden=true;
      status.textContent='';delete status.dataset.resultTone;
    }catch{setOutput('');status.textContent=t.invalid;status.dataset.resultTone='error';}
  }
  function example(){
    const samples:Record<string,string>={
      'prompt-template':en?'Write a {{tone}} introduction about {{topic}}.':'以 {{tone}} 的风格撰写一段关于 {{topic}} 的介绍。',
      'instructions-counter':en?'Use existing solutions. Keep answers clear and practical.':'优先复用成熟方案，保持回答清晰、实用。',
      'skill-checker':'---\nname: example-skill\ndescription: A simple example skill.\n---\n\n# Example\n\nFollow the user’s request.',
      'slug-generator':'Website SEO & GEO Basics','encoding':'Hello, 世界','hash-uuid':'Licat',
      'regex-tester':'Order 123; order 456','json-yaml':'{"name":"Licat","tools":["JSON","YAML"]}','qr-generator':'https://licat.xyz/',
    };
    if(slug in samples)put('input',samples[slug]);
    if(slug==='regex-tester'){put('pattern','\\d+');put('flags','g');}
    if(slug==='json-yaml')put('mode','json-yaml');
    if(slug==='profit-calculator'){put('mode','price');put('cost','100');put('price','150');put('target','30');}
    if(slug==='marketing-calculator'){put('ad','1000');put('revenue','4000');put('customers','20');put('gross','40');}
    if(slug==='cbm-calculator'){put('length','60');put('width','40');put('height','30');put('count','10');put('divisor','6000');}
    if(slug==='instructions-counter')put('limit','1500');
    if(slug==='glass-designer'){put('color','#ffffff');put('opacity','25');put('blur','12');put('radius','24');put('border','40');}
    live();void run();
  }
  root.querySelectorAll<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>('[data-extra]:not([readonly])').forEach(el=>{if(el!==fileInput)el.addEventListener('input',live);});
  root.querySelectorAll<HTMLButtonElement>('[data-extra-action]').forEach(button=>button.addEventListener('click',async()=>{
    if(busy)return;
    switch(button.dataset.extraAction){
      case 'save-draft':
        try { localStorage.setItem(draftKey,JSON.stringify({template:get('input'),values:Object.fromEntries([...variables?.querySelectorAll<HTMLInputElement>('input')??[]].map(el=>[el.dataset.variable!,el.value]))}));toast.success(en?'Draft saved in this browser.':'草稿已保存在当前浏览器。'); } catch { toast.error(t.failed); }break;
      case 'restore-original':
        put('input',originalPrompt);variables?.replaceChildren();syncVariables();try{localStorage.removeItem(draftKey)}catch{};toast.success(en?'Original restored.':'已恢复原文。');break;
      case 'save-settings':
        try{localStorage.setItem(settingsKey,JSON.stringify(Object.fromEntries(settingFields.map(el=>[el.dataset.extra!,el.value]))));toast.success(en?'Settings saved in this browser.':'参数已保存在当前浏览器。');}catch{toast.error(t.failed);}break;
      case 'load-settings':
        try{
          const raw=localStorage.getItem(settingsKey);
          if(!raw){toast.info(en?'No saved settings yet.':'尚未保存参数。');break;}
          const settings=JSON.parse(raw);
          for(const el of settingFields){const value=settings[el.dataset.extra!];if(typeof value==='string')el.value=value;}
          live();toast.success(en?'Settings restored.':'已恢复参数。');
        }catch{toast.error(t.failed);}break;
      case 'run': await run();break;
      case 'example': example();break;
      case 'clear':
        root.querySelectorAll<HTMLInputElement|HTMLTextAreaElement>('[data-extra]:not([readonly])').forEach(el=>{
          if(el.type==='range'||el.type==='color'||el.dataset.extra==='limit'||el.dataset.extra==='quality'||el.dataset.extra==='divisor')el.value=el.defaultValue;else el.value='';
        });
        files=[];renderFiles();clearDownloads();setOutput('');if(qrCanvas)qrCanvas.hidden=true;live();break;
      case 'copy': if(output?.value){try{await navigator.clipboard.writeText(output.value);toast.success(t.copied);}catch{toast.error(t.failed);}}break;
      case 'download':
        if(qrCanvas&&!qrCanvas.hidden){qrCanvas.toBlob(blob=>{if(blob)download(blob,'licat-qrcode.png');},'image/png');}
        else if(output?.value&&!qrCanvas)download(new Blob([output.value],{type:'text/plain;charset=utf-8'}),slug+(slug==='glass-designer'?'.css':slug==='json-yaml'?(get('mode')==='json-yaml'?'.yaml':'.json'):'.txt'));
        break;
    }
  }));
  window.addEventListener('pagehide',clearDownloads);
  live();
  if(slug==='prompt-template' && /^[a-z0-9][a-z0-9.-]{0,100}$/.test(promptId)){
    const source=(en?'/en':'')+'/prompts/content/'+encodeURIComponent(promptId)+'.md';
    fetch(source).then(async response=>{if(!response.ok)throw Error('HTTP '+response.status);return response.text()}).then(markdown=>{
      const start='<!-- prompt:begin -->',end='<!-- prompt:end -->';
      const a=markdown.indexOf(start),b=markdown.indexOf(end);
      if(a<0||b<=a)throw Error('Missing prompt boundaries');
      originalPrompt=markdown.slice(a+start.length,b).trim();
      let draft:{template?:string;values?:Record<string,string>}={};
      try{draft=JSON.parse(localStorage.getItem(draftKey)||'{}')}catch{}
      put('input',typeof draft.template==='string'?draft.template:originalPrompt);syncVariables();
      for(const el of variables?.querySelectorAll<HTMLInputElement>('input')??[]){const value=draft.values?.[el.dataset.variable!];if(typeof value==='string')el.value=value;}
      renderPrompt();if(draftActions)draftActions.hidden=false;
    }).catch(()=>{status.textContent=en?'Unable to load the source prompt. You can still paste a template.':'无法加载原提示词，仍可手动粘贴模板。';});
  }
}
