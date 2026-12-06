// One delegated tooltip for existing and dynamically inserted controls.
const selector = 'button[aria-label], a[aria-label], [role=button][aria-label], .brt-zoom[aria-label], [data-tooltip]';
const tip = document.createElement('div');
tip.className = 'licat-tooltip';
tip.id = 'licat-action-tooltip';
tip.setAttribute('role', 'tooltip');
tip.setAttribute('popover', 'manual');
tip.hidden = true;
document.body.append(tip);
let active: HTMLElement | null = null;
let timer = 0;
let closing = 0;
const observer = new MutationObserver(()=>{if(active&&(!active.isConnected||!active.getClientRects().length||blocked(active)))hide();else if(active&&!tip.hidden){const next=label(active);if(tip.textContent!==next){tip.textContent=next;position();}}});
const target = (node: EventTarget | null) => node instanceof Element ? node.closest<HTMLElement>(selector) : null;
const label = (el: HTMLElement) => el.dataset.tooltip || el.getAttribute('aria-label') || '';
// Expansion is not a disabled state. Suppress only the header menu triggers
// whose open menus occupy the tooltip's space; a dock still needs its Close label.
const blocked = (el: HTMLElement) => !!el.closest('[inert]') ||
  el.matches(':disabled,[aria-disabled=true],.nav-submenu-trigger[aria-expanded=true],.nav-language-trigger[aria-expanded=true]');
function hide() {
  clearTimeout(timer); clearTimeout(closing); observer.disconnect();
  if (active) {
    const ids = (active.getAttribute('aria-describedby') || '').split(/\s+/).filter(id => id && id !== tip.id);
    if (ids.length) active.setAttribute('aria-describedby', ids.join(' '));
    else active.removeAttribute('aria-describedby');
  }
  if (tip.matches(':popover-open')) tip.hidePopover();
  tip.hidden = true; active = null;
}
function position() {
  if (!active || tip.hidden) return;
  const a = active.getBoundingClientRect(), b = tip.getBoundingClientRect();
  const w = document.documentElement.clientWidth, h = document.documentElement.clientHeight;
  const clamp = (v: number, max: number) => Math.max(8, Math.min(v, max - 8));
  let left = a.left + (a.width - b.width) / 2;
  let top = a.bottom + 6;
  if (active.closest('[data-floating-dock]')) {
    left = a.left - b.width - 6;
    if (left < 8) left = a.right + 6;
    top = a.top + (a.height - b.height) / 2;
  } else if (top + b.height > h - 8) top = a.top - b.height - 6;
  tip.style.left = clamp(left, w - b.width) + 'px';
  tip.style.top = clamp(top, h - b.height) + 'px';
}
function show(el: HTMLElement, delay: number) {
  if (!label(el) || blocked(el)) return;
  el.removeAttribute('title');
  if (active === el && (!tip.hidden || delay > 0)) {clearTimeout(closing); return;}
  hide(); active = el;
  observer.observe(el,{attributes:true,attributeFilter:['aria-label','aria-expanded','data-tooltip','hidden','disabled','aria-pressed']});
  timer = window.setTimeout(() => {
    if (active !== el || !el.isConnected || !el.getClientRects().length || blocked(el)) {hide();return;}
    tip.textContent = label(el);
    (el.closest('dialog[open]') || document.body).append(tip);
    tip.hidden = false;
    if (typeof tip.showPopover === 'function') tip.showPopover();
    const ids = new Set((el.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
    ids.add(tip.id); el.setAttribute('aria-describedby', [...ids].join(' '));
    position();
  }, delay);
}
function leave() {clearTimeout(closing); closing = window.setTimeout(hide, 160);}
document.addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse') return;
  const el = target(e.target);
  if (el && !el.contains(e.relatedTarget as Node | null)) show(el, 300);
});
document.addEventListener('pointerout', e => {
  if (e.pointerType !== 'mouse') return;
  const el = target(e.target);
  if (el === active && el && !el.contains(e.relatedTarget as Node | null) && !el.matches(':focus-visible')) leave();
});
tip.addEventListener('pointerenter', () => clearTimeout(closing));
tip.addEventListener('pointerleave', e => {if (!active?.contains(e.relatedTarget as Node | null) && !active?.matches(':focus-visible')) leave();});
document.addEventListener('focusin', e => {const el = target(e.target); if (el?.matches(':focus-visible')) show(el, 0);});
document.addEventListener('focusout', e => {if (target(e.target) === active) hide();});
document.addEventListener('keydown', e => {if (e.key === 'Escape' && active) hide();}, true);
document.addEventListener('click', () => hide(), true);

window.addEventListener('resize', hide);
document.addEventListener('scroll', () => {if (active && (active.matches(':hover,:focus-visible') || tip.matches(':hover'))) position(); else hide();}, {capture:true, passive:true});
