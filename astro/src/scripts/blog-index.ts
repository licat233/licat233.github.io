import { articleKey, getFavorites, getRecentReading, subscribeReadingState, toggleFavorite } from '../lib/blog-reading';

export function initBlogIndex() {
  const root = document.querySelector<HTMLElement>('[data-blog-index]');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = "true";
  const search = root.querySelector<HTMLInputElement>('[data-search]')!;
  const category = root.querySelector<HTMLSelectElement>('[data-category]')!;
  const tag = root.querySelector<HTMLSelectElement>('[data-tag]')!;
  const sort = root.querySelector<HTMLSelectElement>('[data-sort]')!;
  const list = root.querySelector<HTMLElement>('[data-post-list]')!;
  const count = root.querySelector<HTMLElement>('[data-count]')!;
  const empty = root.querySelector<HTMLElement>('[data-empty]')!;
  const error = root.querySelector<HTMLElement>('[data-search-error]')!;
  const pagination = root.querySelector<HTMLElement>('[data-pagination]');
  const random = root.querySelector<HTMLButtonElement>('[data-random]')!;
  const categoryTabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-category-tab]'));
  const views = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-view]'));
  let view = 'all';
  let favorites = new Map<string, number>();
  let recent = new Map<string, number>();
  const rows = Array.from(list.querySelectorAll<HTMLElement>('[data-post]')).map(node => {
    const title = node.querySelector<HTMLElement>('[data-title]')!;
    const description = node.querySelector<HTMLElement>('[data-description]');
    const tagLinks = Array.from(node.querySelectorAll<HTMLElement>('[data-tag-link]'));
    const catLabel = node.querySelector<HTMLElement>('[data-category-label]')!;
    return {
      node, title, description, tagLinks, catLabel,
      titleText: title.textContent ?? '', descriptionText: description?.textContent ?? '',
      tagTexts: tagLinks.map(link => link.textContent ?? ''), categoryText: catLabel.textContent ?? '',
      url: node.dataset.url!, category: node.dataset.category!, tags: (node.dataset.tags ?? '').split(' '),
      published: Number(node.dataset.published), updated: Number(node.dataset.updated),
      snippet: node.querySelector<HTMLElement>('[data-snippet]')!,
      bookmark: node.querySelector<HTMLButtonElement>('[data-bookmark]')!,
      read: node.querySelector<HTMLElement>('[data-read]')!,
      key: articleKey(node.dataset.url!),
    };
  });
  let index: Promise<Map<string, string>> | undefined;
  let generation = 0;
  let page = 1;
  let visible = rows;
  const pageSize = pagination ? 12 : Math.max(rows.length, 1);
  const params = new URLSearchParams(location.search);
  search.value = params.get('q') ?? '';
  const requestedView = params.get('view');
  if (views.some(button => button.dataset.view === requestedView)) view = requestedView!;
  for (const [control, key] of [[category,'category'], [tag,'tag'], [sort,'sort']] as const) {
    const value = params.get(key);
    if (value && Array.from(control.options).some(option => option.value === value)) control.value = value;
  }
  function updateReadingState() {
    favorites = new Map(getFavorites().map(item => [articleKey(item.url), item.savedAt]));
    const records = getRecentReading();
    recent = new Map(records.map(item => [articleKey(item.url), item.visitedAt]));
    const read = new Set(records.filter(item => item.read).map(item => articleKey(item.url)));
    for (const row of rows) {
      const saved = favorites.has(row.key);
      row.bookmark.hidden = false;
      row.bookmark.setAttribute('aria-pressed', String(saved));
      row.bookmark.setAttribute('aria-label', saved ? root!.dataset.unsave! : root!.dataset.save!);
      row.bookmark.title = row.bookmark.getAttribute('aria-label')!;
      row.read.hidden = !read.has(row.key);
    }
    root!.querySelector('[data-favorite-count]')!.textContent = String(rows.filter(row => favorites.has(row.key)).length);
    root!.querySelector('[data-recent-count]')!.textContent = String(rows.filter(row => recent.has(row.key)).length);
  }
  function loadIndex() {
    return index ??= fetch(root!.dataset.indexUrl!).then(response => {
      if (!response.ok) throw new Error('Search index unavailable');
      return response.json() as Promise<{url:string; body:string}[]>;
    }).then(entries => new Map(entries.map(entry => [entry.url, entry.body]))).catch(err => {
      index = undefined;
      throw err;
    });
  }
  function highlight(node: HTMLElement | null, text: string, terms: string[]) {
    if (!node) return;
    node.textContent = '';
    if (!terms.length) { node.textContent = text; return; }
    const lower = text.toLowerCase();
    let from = 0;
    while (from < text.length) {
      let at = -1, length = 0;
      for (const term of terms) {
        const next = lower.indexOf(term, from);
        if (next >= 0 && (at < 0 || next < at || next === at && term.length > length)) { at = next; length = term.length; }
      }
      if (at < 0) { node.append(text.slice(from)); break; }
      node.append(text.slice(from, at));
      const mark = document.createElement('mark');
      mark.textContent = text.slice(at, at + length);
      node.append(mark);
      from = at + length;
    }
  }
  function renderPage() {
    const pages = Math.max(1, Math.ceil(visible.length / pageSize));
    page = Math.min(pages, Math.max(1, page));
    rows.forEach(row => row.node.hidden = true);
    visible.forEach((row, i) => {
      list!.append(row.node);
      row.node.hidden = i < (page - 1) * pageSize || i >= page * pageSize;
    });
    count.textContent = visible.length + ' ' + root!.dataset.unit;
    empty.hidden = visible.length !== 0;
    const noRecords = (view === 'favorites' && !rows.some(row => favorites.has(row.key))) || (view === 'recent' && !rows.some(row => recent.has(row.key)));
    empty.querySelector<HTMLElement>('[data-empty-message]')!.hidden = noRecords;
    empty.querySelector<HTMLElement>('[data-empty-favorites]')!.hidden = !noRecords || view !== 'favorites';
    empty.querySelector<HTMLElement>('[data-empty-recent]')!.hidden = !noRecords || view !== 'recent';
    empty.querySelector<HTMLButtonElement>('[data-clear]')!.hidden = noRecords;
    categoryTabs.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.categoryTab === category.value)));
    views.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
    random.disabled = visible.length === 0;
    if (pagination) {
      pagination.hidden = pages <= 1;
      pagination.querySelector<HTMLElement>('[data-page]')!.textContent = page + ' / ' + pages;
      pagination.querySelector<HTMLButtonElement>('[data-prev]')!.disabled = page === 1;
      pagination.querySelector<HTMLButtonElement>('[data-next]')!.disabled = page === pages;
    }
  }
  async function apply(syncUrl = true) {
    const run = ++generation;
    const terms = [...new Set(search.value.toLowerCase().trim().split(/\s+/).filter(Boolean))];
    page = 1;
    error.hidden = true;
    let bodies = new Map<string,string>();
    if (terms.length) {
      count.textContent = root!.dataset.loading!;
      try { bodies = await loadIndex(); }
      catch { if (run === generation) error.hidden = false; }
    }
    if (run !== generation) return;
    const matches = rows.filter(row => (view === 'all' || (view === 'favorites' ? favorites : recent).has(row.key)) && (!category.value || row.category === category.value) && (!tag.value || row.tags.includes(tag.value)))
      .map(row => {
        const body = bodies.get(row.url) ?? '';
        const fields = [row.titleText, row.tagTexts.join(' ') + ' ' + row.tags.join(' '), row.categoryText + ' ' + row.category, row.descriptionText, body].map(text => text.toLowerCase());
        const weights = [16, 8, 4, 2, 1];
        const scores = terms.map(term => fields.reduce((score, field, i) => score + (field.includes(term) ? weights[i] : 0), 0));
        const score = scores.every(Boolean) ? scores.reduce((a,b) => a+b,0) : -1;
        const bodyAt = terms.map(term => fields[4].indexOf(term)).filter(at => at >= 0).sort((a,b) => a-b)[0];
        return { row, score, body, bodyAt };
      }).filter(item => item.score >= 0);
    const readingOrder = view === 'favorites' ? favorites : view === 'recent' ? recent : null;
    matches.sort((a,b) => sort.value === 'updated' ? b.row.updated-a.row.updated || b.row.published-a.row.published
      : (sort.value === 'relevance' ? b.score-a.score || (readingOrder ? (readingOrder.get(b.row.key) ?? 0)-(readingOrder.get(a.row.key) ?? 0) : 0) : 0) || b.row.published-a.row.published);
    visible = matches.map(({row,body,bodyAt}) => {
      highlight(row.title, row.titleText, terms);
      highlight(row.description, row.descriptionText, terms);
      highlight(row.catLabel, row.categoryText, terms);
      row.tagLinks.forEach((link,i) => highlight(link,row.tagTexts[i],terms));
      row.snippet.hidden = bodyAt === undefined || !terms.some(term => ![row.titleText,row.descriptionText,row.categoryText,...row.tagTexts].some(text => text.toLowerCase().includes(term)));
      if (!row.snippet.hidden) {
        const start = Math.max(0, bodyAt - 35);
        highlight(row.snippet, (start ? '…' : '') + body.slice(start, bodyAt + 120) + (bodyAt + 120 < body.length ? '…' : ''), terms);
      }
      return row;
    });
    renderPage();
    if (syncUrl) {
      const url = new URL(location.href);
      for (const [key,value] of [['view',view === 'all' ? '' : view],['q',search.value.trim()],['category',category.value],['tag',tag.value],['sort',sort.value === 'relevance' ? '' : sort.value]]) {
        if (value) url.searchParams.set(key,value); else url.searchParams.delete(key);
      }
      history.replaceState(history.state,'',url);
    }
  }
  let timer: ReturnType<typeof setTimeout>;
  search.addEventListener('input', () => { clearTimeout(timer); generation++; timer = setTimeout(() => void apply(), 150); });
  categoryTabs.forEach(button => button.addEventListener("click", () => { category.value = button.dataset.categoryTab ?? ""; void apply(); }));
  [category,tag,sort].forEach(control => control.addEventListener('change', () => { clearTimeout(timer); void apply(); }));
  list.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLElement>('[data-tag-link]');
    if (!link) return;
    event.preventDefault(); tag.value = link.dataset.tagLink!; void apply();
  });
  for (const button of views) button.addEventListener('click', () => { view = button.dataset.view!; void apply(); });
  for (const row of rows) row.bookmark.addEventListener('click', () => toggleFavorite(row.url, row.titleText));
  const refreshReading = () => { updateReadingState(); if (view !== 'all') void apply(false); };
  const unsubscribe = subscribeReadingState(refreshReading);
  window.addEventListener('pageshow', refreshReading);
  document.addEventListener('astro:before-swap', () => { unsubscribe(); window.removeEventListener('pageshow', refreshReading); }, {once:true});
  updateReadingState();
  root.querySelector<HTMLElement>('.blog-index-views')!.hidden = false;
  root.querySelector('[data-clear]')!.addEventListener('click', () => { search.value = category.value = tag.value = ''; sort.value = 'relevance'; void apply(); search.focus(); });
  random.addEventListener('click', () => { if (visible.length) location.href = visible[Math.floor(Math.random() * visible.length)].url; });
  pagination?.querySelector('[data-prev]')?.addEventListener('click', () => { page--; renderPage(); root.scrollIntoView({block:'start'}); });
  pagination?.querySelector('[data-next]')?.addEventListener('click', () => { page++; renderPage(); root.scrollIntoView({block:'start'}); });
  document.addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); search.select(); } });
  root.querySelector<HTMLElement>('.blog-index-tools')!.hidden = false;
  void apply(false);
}
