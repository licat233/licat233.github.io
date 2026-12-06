import { articleKey, clearReadingHistory, getReadingPreferences, getReadingRecord, isFavorite, recordVisit, resetReadingPreferences, setReadingPreferences, subscribeReadingState, toggleFavorite, updateReadingPosition } from '../lib/blog-reading';
import {toast} from '../lib/toast';
import type { ReadingPreferences } from '../lib/blog-reading';

export function initBlogReadingTools() {
  const root = document.querySelector<HTMLElement>('[data-blog-reading-tools]');
  if (!root || root.dataset.ready) return;
  const prose = document.querySelector<HTMLElement>(root.dataset.prose || '.blog-prose');
  if (!prose) return;
  root.dataset.ready = 'true';
  root.hidden = false;
  const en = root.dataset.lang === 'en';
  const t = en ? {
    save: 'Save article', saved: 'Remove bookmark', copy: 'Copy', copied: 'Copied', failed: 'Copy failed',
    wrap: 'Wrap lines', unwrap: 'Unwrap lines', anchor: 'Copy section link', image: 'Enlarge image',
    clear: 'Clear reading history?', cleared: 'Reading history cleared', footnote: 'Footnote',
    preview: 'Preview link', unavailable: 'Reading aloud is unavailable', resume: 'Resume',
  } : {
    save: '收藏文章', saved: '取消收藏', copy: '复制', copied: '已复制', failed: '复制失败',
    wrap: '自动换行', unwrap: '取消换行', anchor: '复制章节链接', image: '放大图片',
    clear: '清除本地阅读记录？', cleared: '阅读记录已清除', footnote: '脚注',
    preview: '链接预览', unavailable: '当前无法朗读', resume: '继续播放',
  };
  const url = root.dataset.url || location.pathname;
  const title = root.dataset.title || document.title;
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const action = (name: string) => find<HTMLButtonElement>('[data-brt="' + name + '"]');
  const panel = find('.brt-panel');
  const resume = find('.brt-resume');
  const progress = find<HTMLProgressElement>('.brt-progress');
  const dialog = find<HTMLDialogElement>('.brt-dialog');
  const preview = find('.brt-preview');
  const prefs = () => getReadingPreferences();
  const previous = getReadingRecord(url);
  let pendingResume = !!(previous && previous.position > 150 && previous.progress < .98 && !location.hash);
  let resumePosition = previous?.position || 0;
  let lastScroll = window.scrollY;
  let frame = 0, saveTimer = 0, lastSaved = 0, dirty = false, historyCleared = false;
  const announce = (message: string) => { (message===t.failed||message===t.unavailable?toast.error:toast.success)(message); };
  recordVisit(url, title);
  resume.hidden = !pendingResume;
  function renderFavorite() {
    const saved = isFavorite(url);
    const btn = action('favorite');
    btn.setAttribute('aria-pressed', String(saved));
    btn.setAttribute('aria-label', t.save);
    btn.dataset.tooltip = saved ? t.saved : t.save;
  }
  function applyPreferences() {
    const p = prefs();
    prose.classList.add('brt-prose');
    prose.style.setProperty('--brt-size', (p.fontSize / 100 * 1.05) + 'rem');
    prose.style.setProperty('--brt-line', String(p.lineHeight));
    document.documentElement.classList.toggle('brt-focus', p.focus);
    root.querySelectorAll<HTMLInputElement>('[data-brt-setting]').forEach(input => {
      const value = p[input.dataset.brtSetting as keyof ReadingPreferences];
      if (input.type === 'checkbox') input.checked = Boolean(value);
      else input.value = String(value);
    });
    root.querySelectorAll<HTMLInputElement>('.licat-range').forEach(el=>el.style.setProperty('--ui-range-position',((el.valueAsNumber-Number(el.min))/(Number(el.max)-Number(el.min)||1)*100)+'%'));
    find('[data-brt-value="font"]').textContent = p.fontSize + '%';
    find('[data-brt-value="spacing"]').textContent = p.lineHeight.toFixed(1);
    find('[data-brt-value="rate"]').textContent = p.rate.toFixed(1) + '×';
  }
  renderFavorite();
  applyPreferences();
  const unsubscribe = subscribeReadingState(renderFavorite);
  action('favorite').onclick = () => {
    const saved = toggleFavorite(url, title);
    announce(saved ? (en ? 'Article saved' : '已收藏文章') : (en ? 'Bookmark removed' : '已取消收藏'));
  };
  function setPanel(open: boolean) {
    panel.hidden = !open;
    action('settings').setAttribute('aria-expanded', String(open));
    if(!open)root.classList.remove('brt-from-utility');
  }
  action('settings').onclick = () => setPanel(panel.hidden);
  action('exit-focus').onclick = () => {
    setReadingPreferences({focus:false});
    applyPreferences();
    setPanel(false);
  };
  const closeSettings = () => {
    const shared=root.classList.contains('brt-from-utility')||root.classList.contains('brt-scrolled');
    setPanel(false);
    if(shared)requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const dock=document.querySelector<HTMLElement>('[data-site-utilities]');
      if(dock&&!dock.hidden)dock.querySelector<HTMLButtonElement>('[data-utility-toggle]')?.focus({preventScroll:true});
    }));else action('settings').focus();
  };
  action('close').onclick = closeSettings;
  action('reset').onclick = () => { resetReadingPreferences(); applyPreferences(); };
  action('clear').onclick = () => {
    if (!window.confirm(t.clear)) return;
    clearReadingHistory();
    historyCleared = true;
    window.clearTimeout(saveTimer);
    dirty = false;
    pendingResume = false;
    resume.hidden = true;
    announce(t.cleared);
  };
  root.querySelectorAll<HTMLInputElement>('[data-brt-setting]').forEach(input => {
    input.addEventListener('input', () => {
      const key = input.dataset.brtSetting!;
      setReadingPreferences({ [key]: input.type === 'checkbox' ? input.checked : Number(input.value) });
      applyPreferences();
    });
  });
  const scrollBehavior = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  action('top').onclick = () => window.scrollTo({ top: 0, behavior: scrollBehavior() });
  function dismissResume() { pendingResume = false; resume.hidden = true; }
  action('dismiss').onclick = dismissResume;
  action('resume').onclick = () => {
    dismissResume();
    window.scrollTo({ top: window.scrollY + prose.getBoundingClientRect().top + resumePosition - Math.min(112, window.innerHeight / 4), behavior: 'instant' });
  };
  // One geometry read per animation frame; storage writes are throttled separately.
  function measure() {
    const rect = prose.getBoundingClientRect();
    const readingLine = Math.min(112, window.innerHeight / 4);
    const visibleBottom = Math.max(0, window.innerHeight - rect.top);
    const ratio = Math.max(0, Math.min(1, visibleBottom / Math.max(1, rect.height)));
    return { ratio, position: Math.max(0, readingLine - rect.top) };
  }
  function persist(force = false, measured?: ReturnType<typeof measure>) {
    if (pendingResume || historyCleared || !dirty) return;
    const remaining = 1000 - (Date.now() - lastSaved);
    if (!force && remaining > 0) {
      if (!saveTimer) saveTimer = window.setTimeout(() => { saveTimer = 0; persist(); }, remaining);
      return;
    }
    window.clearTimeout(saveTimer);
    saveTimer = 0;
    const { ratio, position } = measured || measure();
    updateReadingPosition(url, position, ratio);
    lastSaved = Date.now();
    dirty = false;
  }
  function renderProgress() {
    frame = 0;
    const measured = measure();
    const value = Math.round(measured.ratio * 100);
    if (progress.value !== value) progress.value = value;
    const top = action('top');
    const hideTop = window.scrollY < 320;
    if (top.hidden !== hideTop) top.hidden = hideTop;
    root.classList.toggle('brt-scrolled', !hideTop);
    persist(false, measured);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(renderProgress); }
  function onScroll() {
    const distance = Math.abs(window.scrollY - lastScroll);
    if (distance > 1) {
      if (pendingResume && distance > 8) dismissResume();
      if (!historyCleared && !pendingResume) dirty = true;
      lastScroll = window.scrollY;
    }
    schedule();
  }
  const flush = () => persist(true);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', flush);
  const resize = new ResizeObserver(schedule);
  resize.observe(prose);
  if (!pendingResume && !location.hash) {
    // Short articles that already fit within the viewport may be fully visible.
    dirty = true;
  }
  schedule();

  function button(label: string, callback: () => void) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = 'brt-inline licat-button licat-button--ghost licat-button--small';
    element.textContent = label;
    element.addEventListener('click', callback);
    return element;
  }
  async function copyText(value: string) {
    try { await navigator.clipboard.writeText(value); announce(t.copied); return true; }
    catch { announce(t.failed); return false; }
  }
  prose.querySelectorAll<HTMLPreElement>('pre').forEach(pre => {
    const controls = document.createElement('div');
    controls.className = 'brt-code-controls';
    const copy = button(t.copy, async () => {
      if (await copyText(pre.querySelector('code')?.textContent ?? pre.textContent ?? '')) {
        copy.textContent = t.copied;
        window.setTimeout(() => { copy.textContent = t.copy; }, 1400);
      }
    });
    const wrap = button(t.wrap, () => {
      const active = pre.classList.toggle('brt-wrap');
      wrap.setAttribute('aria-pressed', String(active));
      wrap.textContent = active ? t.unwrap : t.wrap;
      wrap.dataset.tooltip=active?t.unwrap:t.wrap;
    });
    wrap.setAttribute('aria-pressed', 'false');
    wrap.setAttribute('aria-label',t.wrap);
    controls.append(wrap, copy);
    pre.before(controls);
  });
  prose.querySelectorAll<HTMLElement>('h2[id],h3[id],h4[id],h5[id],h6[id]').forEach(heading => {
    const anchor = button('#', () => {
      const target = new URL(url, location.origin);
      target.hash = heading.id;
      copyText(target.href);
    });
    anchor.classList.add('brt-heading-anchor');
    anchor.dataset.tooltip = t.anchor;
    anchor.setAttribute('aria-label', t.anchor);
    heading.append(anchor);
  });
  prose.querySelectorAll<HTMLImageElement>('img').forEach(img => {
    if (img.closest('a,button')) return;
    const open = () => {
      const large = dialog.querySelector('img')!;
      large.src = img.currentSrc || img.src;
      large.alt = img.alt;
      dialog.showModal();
    };
    img.classList.add('brt-zoom');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', [t.image, img.alt].filter(Boolean).join(': '));
    img.addEventListener('click', open);
    img.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
    });
  });
  action('image-close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  prose.querySelectorAll('table').forEach(table => {
    const wrap = document.createElement('div');
    wrap.className = 'brt-table';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', en ? 'Scrollable table' : '可横向滚动的表格');
    table.before(wrap);
    wrap.append(table);
  });
  const metadata: Record<string, { title: string; description: string }> = JSON.parse(find('[data-brt-previews]').textContent || '{}');
  function showPreview(anchor: HTMLElement, heading: string, description: string) {
    preview.replaceChildren();
    const strong = document.createElement('strong');
    strong.textContent = heading;
    const body = document.createElement('p');
    body.textContent = description;
    preview.append(strong, body);
    preview.hidden = false;
    const r = anchor.getBoundingClientRect();
    preview.style.left = Math.max(12, Math.min(r.left, innerWidth - preview.offsetWidth - 12)) + 'px';
    preview.style.top = Math.max(12, r.bottom + preview.offsetHeight + 12 < innerHeight ? r.bottom + 8 : r.top - preview.offsetHeight - 8) + 'px';
  }
  function hidePreview() { preview.hidden = true; }
  prose.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(anchor => {
    const href = new URL(anchor.href, location.href);
    if (href.origin !== location.origin) return;
    let heading = '', description = '';
    if (anchor.hasAttribute('data-footnote-ref') || anchor.getAttribute('href')?.startsWith('#fn')) {
      const note = document.getElementById(decodeURIComponent(href.hash.slice(1)));
      if (note) {
        const clone = note.cloneNode(true) as HTMLElement;
        clone.querySelectorAll('[data-footnote-backref],.data-footnote-backref').forEach(item => item.remove());
        heading = t.footnote;
        description = clone.textContent?.trim() || '';
      }
    } else if (articleKey(href.pathname) !== articleKey(url)) {
      const post = metadata[articleKey(href.pathname)];
      if (post) { heading = post.title; description = post.description; }
    }
    if (!heading) return;
    const show = () => showPreview(anchor, heading, description);
    anchor.addEventListener('mouseenter', show);
    anchor.addEventListener('focus', show);
    anchor.addEventListener('mouseleave', hidePreview);
    anchor.addEventListener('blur', hidePreview);
    // Touch users can preview without blocking the original link.
    const trigger = button('ⓘ', () => { if (preview.hidden) show(); else hidePreview(); });
    trigger.classList.add('brt-link-preview');
    trigger.setAttribute('aria-label', t.preview + ': ' + heading);
    anchor.after(trigger);
  });

  // Native speech synthesis: read paragraph-sized chunks, with no external service.
  const voicePanel = find('.brt-voice');
  const canSpeak = root.dataset.speech === 'true' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let speaking = false, paused = false, index = 0, utterance: SpeechSynthesisUtterance | null = null;
  let chunks: string[] = [];
  function syncSpeech() {
    action('play').disabled = speaking && !paused;
    action('pause').disabled = !speaking || paused;
    action('stop').disabled = !speaking;
    action('play').querySelector('.licat-button-content')!.textContent = paused ? t.resume : (en ? 'Play' : '播放');
  }
  function stopSpeech() {
    speaking = false;
    paused = false;
    utterance = null;
    if (canSpeak) window.speechSynthesis.cancel();
    syncSpeech();
  }
  function speakNext() {
    if (!speaking || index >= chunks.length) { stopSpeech(); return; }
    const next = new SpeechSynthesisUtterance(chunks[index]);
    utterance = next;
    next.lang = en ? 'en-US' : 'zh-CN';
    next.rate = prefs().rate;
    const voices = speechSynthesis.getVoices();
    const language = en ? 'en' : 'zh';
    const voice = voices.find(v => v.localService && v.lang.toLowerCase().startsWith(language));
    if (voice) next.voice = voice;
    next.onend = () => { if (utterance === next && speaking) { index++; speakNext(); } };
    next.onerror = () => { if (utterance === next) { stopSpeech(); announce(t.unavailable); } };
    speechSynthesis.speak(next);
  }
  if (canSpeak) {
    voicePanel.hidden = false;
    syncSpeech();
    action('play').onclick = () => {
      if (paused) { paused = false; speechSynthesis.resume(); syncSpeech(); return; }
      const clone = prose.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('button,pre,[data-footnote-backref]').forEach(el => el.remove());
      chunks = Array.from(clone.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li')).filter(el => !el.querySelector('p,li')).flatMap(el => {
        const text = el.textContent?.trim() || '';
        return text.match(/[^。！？.!?]+[。！？.!?]*|[。！？.!?]+/g) || [];
      }).filter(Boolean);
      if (!chunks.length) return;
      index = 0; speaking = true; paused = false; syncSpeech(); speakNext();
    };
    action('pause').onclick = () => { if (speaking) { paused = true; speechSynthesis.pause(); syncSpeech(); } };
    action('stop').onclick = stopSpeech;
  }
  function onKey(event: KeyboardEvent) {
    if (event.key !== 'Escape') return;
    if (!preview.hidden) hidePreview();
    if (!panel.hidden) { closeSettings(); }
    else if (prefs().focus && !dialog.open) { setReadingPreferences({ focus: false }); applyPreferences(); }
  }
  function onOutside(event: PointerEvent) {
    if (!(event.target instanceof Node)) return;
    if (!panel.hidden && !root.contains(event.target)) setPanel(false);
    if (!preview.hidden && !(event.target instanceof Element && event.target.closest('.brt-link-preview, .brt-preview, a'))) hidePreview();
  }
  document.addEventListener('keydown', onKey);
  document.addEventListener('pointerdown', onOutside);
  window.addEventListener('scroll', hidePreview, { passive: true });
  document.addEventListener('astro:before-swap', () => {
    flush(); window.clearTimeout(saveTimer); unsubscribe(); resize.disconnect(); stopSpeech();
    if (frame) cancelAnimationFrame(frame);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('scroll', hidePreview);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('pagehide', flush);
    document.removeEventListener('visibilitychange', flush);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('pointerdown', onOutside);
    document.documentElement.classList.remove('brt-focus');
  }, { once: true });
}
