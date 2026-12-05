type Entry = { type: string; title: string; description: string; url: string; body: string };

export function initSiteSearch() {
  const root = document.querySelector<HTMLElement>('[data-site-search]');
  if (!root) return;
  const dialog = root.querySelector<HTMLDialogElement>('dialog')!;
  const input = root.querySelector<HTMLInputElement>('[data-search-query]')!;
  const results = root.querySelector<HTMLUListElement>('[data-search-results]')!;
  const status = root.querySelector<HTMLElement>('[data-search-status]')!;
  const defaults = root.querySelector<HTMLElement>('[data-search-default]')!;
  const historySection = root.querySelector<HTMLElement>('[data-search-history]')!;
  const historyItems = root.querySelector<HTMLElement>('[data-search-history-items]')!;
  const filters = [...root.querySelectorAll<HTMLButtonElement>('[data-search-type]')];
  const t = JSON.parse(root.dataset.labels!) as Record<string, string>;
  const key = 'licat-site-search-history';
  let type = 'all';
  let index: Promise<Entry[]> | undefined;
  let generation = 0;
  const normalize = (value: string) => value.toLocaleLowerCase();
  const getHistory = (): string[] => {
    try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value.filter(x => typeof x === 'string').slice(0, 8) : []; }
    catch { return []; }
  };
  function storeHistory(value: string) {
    const query = value.trim();
    if (!query) return;
    try { localStorage.setItem(key, JSON.stringify([query, ...getHistory().filter(x => x !== query)].slice(0, 8))); } catch {}
  }
  function renderHistory() {
    historyItems.replaceChildren();
    for (const query of getHistory()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = query;
      button.addEventListener('click', () => { input.value = query; input.focus(); void render(); });
      historyItems.append(button);
    }
    historySection.hidden = !historyItems.children.length;
  }
  function loadIndex() {
    index ??= fetch(root.dataset.index!).then(response => {
      if (!response.ok) throw new Error('Search index unavailable');
      return response.json() as Promise<Entry[]>;
    }).catch(error => { index = undefined; throw error; });
    return index;
  }
  function highlighted(node: HTMLElement, value: string, terms: string[]) {
    const escaped = terms.map(term => term.replace(/[.*+?^\${}()|[\]\\]/g, '\\$&')).join('|');
    if (!escaped) { node.textContent = value; return; }
    const pattern = new RegExp('(' + escaped + ')', 'gi');
    for (const [i, part] of value.split(pattern).entries()) {
      if (i % 2) { const mark = document.createElement('mark'); mark.textContent = part; node.append(mark); }
      else node.append(document.createTextNode(part));
    }
  }
  function score(entry: Entry, terms: string[]) {
    const title = normalize(entry.title), description = normalize(entry.description), body = normalize(entry.body);
    return terms.reduce((total, term) => {
      if (total < 0) return -1;
      const weight = title.includes(term) ? 12 : description.includes(term) ? 5 : body.includes(term) ? 1 : -1;
      return weight < 0 ? -1 : total + weight;
    }, 0);
  }
  async function render() {
    const current = ++generation;
    const query = input.value.trim().slice(0, 200);
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    results.replaceChildren();
    defaults.hidden = !!query;
    results.hidden = !query;
    status.hidden = !query;
    if (!query) { renderHistory(); return; }
    status.textContent = t.loading;
    let entries: Entry[];
    try { entries = await loadIndex(); }
    catch { if (current === generation) status.textContent = t.error; return; }
    if (current !== generation) return;
    const matches = entries.filter(entry => type === 'all' || entry.type === type)
      .map(entry => ({ entry, rank: score(entry, terms) })).filter(item => item.rank >= 0)
      .sort((a,b) => b.rank - a.rank);
    status.textContent = matches.length ? matches.length + ' ' + t.count : t.empty;
    for (const { entry } of matches.slice(0, 40)) {
      const li = document.createElement('li'), link = document.createElement('a');
      const url = new URL(entry.url, location.origin);
      if (!['http:', 'https:'].includes(url.protocol)) continue;
      link.href = url.href;
      link.addEventListener('click', () => storeHistory(query));
      const category = document.createElement('small');
      category.textContent = t[entry.type] ?? entry.type;
      const title = document.createElement('strong');
      highlighted(title, entry.title, terms);
      const summary = document.createElement('p');
      const description = entry.description;
      const match = normalize(entry.body).indexOf(terms[0]);
      const snippet = terms.some(term => normalize(description).includes(term)) || match < 0
        ? description : (match > 45 ? '…' : '') + entry.body.slice(Math.max(0, match - 45), match + 105) + '…';
      highlighted(summary, snippet, terms);
      link.append(category, title, summary);
      li.append(link);
      results.append(li);
    }
  }
  function open() {
    if (dialog.open) return;
    renderHistory();
    dialog.showModal();
    input.focus();
  }
  root.querySelector('[data-search-open]')!.addEventListener('click', open);
  root.querySelector('[data-search-close]')!.addEventListener('click', () => dialog.close());
  root.querySelector('[data-search-clear]')!.addEventListener('click', () => {
    try { localStorage.removeItem(key); } catch {}
    renderHistory();
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  input.addEventListener('input', () => void render());
  filters.forEach(button => button.addEventListener('click', () => {
    type = button.dataset.searchType!;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    void render();
  }));
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault(); dialog.open ? dialog.close() : open();
    }
  });
  dialog.addEventListener('keydown', event => {
    if (event.isComposing || !['ArrowDown', 'ArrowUp', 'Enter'].includes(event.key)) return;
    const links = [...results.querySelectorAll<HTMLAnchorElement>('a')];
    if (!links.length || (document.activeElement !== input && !links.includes(document.activeElement as HTMLAnchorElement))) return;
    const position = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (event.key === 'Enter') {
      if (position === -1) { event.preventDefault(); links[0].click(); }
      return;
    }
    event.preventDefault();
    if (event.key === 'ArrowUp' && position <= 0) { input.focus(); return; }
    links[Math.min(links.length - 1, position + (event.key === 'ArrowDown' ? 1 : -1))].focus();
  });
}
