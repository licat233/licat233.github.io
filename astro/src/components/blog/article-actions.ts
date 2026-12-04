function setupActions() {
  const menus = [...document.querySelectorAll<HTMLDetailsElement>('.article-action-menu')];
  const en = document.documentElement.lang.startsWith('en');
  let statusTimer: ReturnType<typeof setTimeout>;
  function status(message: string) {
    const roots = document.querySelectorAll<HTMLElement>('[data-action-status]');
    roots.forEach(root => { root.textContent = message; });
    clearTimeout(statusTimer); statusTimer = setTimeout(() => { roots.forEach(root => { root.textContent = ''; }); }, 5000);
  }
  const copied = en ? 'Copied' : '已复制';
  const failed = en ? 'Copy failed. Please select and copy manually.' : '复制失败，请手动选择并复制。';
  async function copy(value: string) {
    try { await navigator.clipboard.writeText(value); status(copied); return true; }
    catch {
      const field = document.createElement('textarea'); field.value = value;
      field.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.append(field); field.select();
      const ok = document.execCommand('copy'); field.remove();
      if (!ok) window.prompt(en ? 'Copy this text:' : '请复制以下内容：', value);
      status(ok ? copied : failed); return ok;
    }
  }
  menus.forEach(menu => menu.addEventListener('toggle', () => {
    if (menu.open) menus.forEach(other => { if (other !== menu) other.open = false; });
  }));
  document.addEventListener('click', event => {
    const target = event.target;
    if (target instanceof Node) menus.forEach(menu => { if (!menu.contains(target)) menu.open = false; });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') menus.forEach(menu => { if (menu.open) { menu.open = false; menu.querySelector('summary')?.focus(); } });
  });
  document.querySelectorAll<HTMLElement>('[data-print]').forEach(button => button.addEventListener('click', () => window.print()));
  document.querySelectorAll<HTMLElement>('[data-copy]').forEach(button => {
    button.addEventListener('click', () => { void copy(button.dataset.copy ?? ''); });
  });
  document.querySelectorAll<HTMLAnchorElement>('[data-copy-open]').forEach(link => {
    link.addEventListener('click', () => { void copy(link.dataset.copyOpen ?? ''); });
  });
  document.querySelectorAll<HTMLButtonElement>('[data-copy-markdown]').forEach(button => {
    button.addEventListener('click', async () => {
      button.disabled = true;
      try {
        const pending = fetch(button.dataset.copyMarkdown! , {credentials:'same-origin'}).then(response => {
          if (!response.ok) throw new Error('Markdown unavailable');
          return response.text();
        });
        if (navigator.clipboard?.write && typeof ClipboardItem !== 'undefined') {
          try {
            await navigator.clipboard.write([new ClipboardItem({'text/plain': pending.then(text => new Blob([text], {type:'text/plain'}))})]);
            status(copied);
          } catch { await copy(await pending); }
        } else await copy(await pending);
      } catch { status(en ? 'Markdown unavailable. Try opening the source.' : '暂时无法读取 Markdown，请打开原文。'); }
      finally { button.disabled = false; }
    });
  });
  document.querySelectorAll<HTMLElement>('[data-article-share]').forEach(share => {
  const url = share.dataset.url!;
  const title = share.dataset.title!;
  const native = share.querySelector<HTMLButtonElement>('[data-native-share]');
  if (native && typeof navigator.share === 'function') {
    native.hidden = false;
    native.addEventListener('click', async () => {
      try { await navigator.share({title,url}); }
      catch(error) { if (!(error instanceof DOMException && error.name === 'AbortError')) await copy(url); }
    });
  }
  const qr = share.querySelector<HTMLButtonElement>('[data-qr]');
  const qrBox = share.querySelector<HTMLElement>('[data-qr-box]');
  qr?.addEventListener('click', async () => {
    if (!qrBox) return;
    if (!qrBox.hidden) { qrBox.hidden = true; return; }
    const img = qrBox.querySelector('img')!;
    try {
      if (!img.getAttribute('src')) {
        const { default: qrcode } = await import('qrcode-generator');
        const code = qrcode(0, 'M'); code.addData(url); code.make();
        img.src = code.createDataURL(5, 20);
      }
      qrBox.hidden = false;
    } catch { status(en ? 'Could not generate QR code.' : '无法生成二维码。'); }
  });
  const prose = document.querySelector('.blog-prose');
  const bar = share.querySelector<HTMLElement>('[data-article-selection]');
  if (!prose || !bar) return;
  if (!navigator.share) {
    const action = bar.querySelector('[data-selection-action="share"]');
    if (action) action.textContent = en ? 'Copy quote + link' : '复制选文及链接';
  }
  let selected = '';
  let selectionLink = '';
  let interacting = false;
  let selectionTimer: ReturnType<typeof setTimeout>;
  const encode = (text:string) => encodeURIComponent(text).replace(/-/g,'%2D');
  function textLink(text:string) {
    const chars = Array.from(text);
    const directive = chars.length > 160
      ? encode(chars.slice(0,65).join('')) + ',' + encode(chars.slice(-65).join(''))
      : encode(text);
    return url + '#:~:text=' + directive;
  }
  function updateSelection() {
    if (interacting) return;
    const s = window.getSelection();
    const value = s?.toString().trim() ?? '';
    if (!s || !value || !s.anchorNode || !s.focusNode || !prose!.contains(s.anchorNode) || !prose!.contains(s.focusNode)) {
      bar!.hidden = true; return;
    }
    selected = value;
    selectionLink = textLink(value.replace(/\s+/g,' '));
    bar!.hidden = false;
  }
  document.addEventListener('selectionchange', () => {
    clearTimeout(selectionTimer); selectionTimer = setTimeout(updateSelection, 120);
  });
  bar.addEventListener('pointerdown', () => { interacting = true; });
  bar.addEventListener('pointercancel', () => { interacting = false; });
  bar.addEventListener('click', async event => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-selection-action]');
    if (!button) return;
    const action = button.dataset.selectionAction;
    const text = selected, link = selectionLink;
    interacting = false;
    if (action === 'copy') await copy(text);
    if (action === 'link') await copy(link);
    if (action === 'share') {
      if (navigator.share) {
        try { await navigator.share({title, text, url:link}); }
        catch(error) { if (!(error instanceof DOMException && error.name === 'AbortError')) await copy(text + '\n' + link); }
      } else await copy(text + '\n' + link);
    }
    bar.hidden = true;
    window.getSelection()?.removeAllRanges();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { bar.hidden = true; interacting = false; } });
  });
}
setupActions();
