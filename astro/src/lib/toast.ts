export type ToastType = 'success' | 'info' | 'warning' | 'error';
const icons: Record<ToastType,string> = {
  success:'M8 12l3 3 5-6', info:'M12 11v5m0-8h.01',
  warning:'M12 8v5m0 3h.01', error:'M9 9l6 6m0-6-6 6'
};
const titles={success:['操作成功','Success'],info:['消息通知','Notice'],warning:['操作警告','Warning'],error:['操作失败','Error']};
type Entry={element:HTMLElement;key:string;timer:number;duration:number;start:()=>void};
const entries:Entry[]=[];
function dismiss(entry:Entry,immediate=false){
  const index=entries.indexOf(entry);
  if(index===-1)return;
  entries.splice(index,1);window.clearTimeout(entry.timer);
  if(immediate||matchMedia('(prefers-reduced-motion: reduce)').matches){entry.element.remove();return;}
  entry.element.dataset.closing='';
  window.setTimeout(()=>entry.element.remove(),180);
}
function show(type:ToastType,message:string,duration=type==='warning'||type==='error'?5000:3000){
  const stack=document.querySelector<HTMLElement>('[data-toast-stack]');
  const template=document.querySelector<HTMLTemplateElement>('#licat-toast-template');
  if(!stack||!template||!message)return;
  const key=type+':'+message;
  const existing=entries.find(entry=>entry.key===key);
  if(existing){existing.duration=duration;existing.start();return;}
  if(entries.length>=3)dismiss(entries[0],true);
  const element=template.content.firstElementChild!.cloneNode(true) as HTMLElement;
  const en=document.documentElement.lang.startsWith('en');
  element.dataset.type=type;
  const content=element.querySelector<HTMLElement>('.licat-toast-copy')!;
  content.setAttribute('role',type==='error'||type==='warning'?'alert':'status');
  element.querySelector('[data-toast-title]')!.textContent=titles[type][en?1:0];
  element.querySelector('[data-toast-message]')!.textContent=message;
  const symbol=type==='warning'?'<path d="M12 3 22 20H2L12 3Z"/>':'<circle cx="12" cy="12" r="9"/>';
  element.querySelector('.licat-toast-icon')!.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+symbol+'<path d="'+icons[type]+'"/></svg>';
  const previousFocus=document.activeElement;
  const entry:Entry={element,key,timer:0,duration,start:()=>{}};
  const pause=()=>window.clearTimeout(entry.timer);
  entry.start=()=>{pause();if(entry.duration>0&&!element.matches(':hover')&&!element.contains(document.activeElement))entry.timer=window.setTimeout(()=>dismiss(entry),entry.duration);};
  element.addEventListener('mouseenter',pause);
  element.addEventListener('mouseleave',entry.start);
  element.addEventListener('focusin',pause);
  element.addEventListener('focusout',()=>queueMicrotask(entry.start));
  const close=()=>{if(element.contains(document.activeElement)&&previousFocus instanceof HTMLElement&&previousFocus.isConnected)previousFocus.focus({preventScroll:true});dismiss(entry);};
  element.querySelector('[data-toast-close]')!.addEventListener('click',close);
  element.addEventListener('keydown',event=>{if(event.key==='Escape'){event.stopPropagation();close();}});
  stack.append(element);entries.push(entry);entry.start();
}
export const toast={
  success:(message:string,duration?:number)=>show('success',message,duration),
  info:(message:string,duration?:number)=>show('info',message,duration),
  warning:(message:string,duration?:number)=>show('warning',message,duration),
  error:(message:string,duration?:number)=>show('error',message,duration)
};
