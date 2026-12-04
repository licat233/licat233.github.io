export function initBlogIndex() {
  const root = document.querySelector<HTMLElement>('[data-blog-index]');
  if (!root) return;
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
    };
  });
  let index: Promise<Map<string, string>> | undefined;
  let generation = 0;
  let page = 1;
  let visible = rows;
  const pageSize = pagination ? 12 : Math.max(rows.length, 1);
  const params = new URLSearchParams(location.search);
  search.value = params.get('q') ?? '';
  for (const [control, key] of [[category,'category'], [tag,'tag'], [sort,'sort']] as const) {
    const value = params.get(key);
    if (value && Array.from(control.options).some(option => option.value === value)) control.value = value;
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
    const matches = rows.filter(row => (!category.value || row.category === category.value) && (!tag.value || row.tags.includes(tag.value)))
      .map(row => {
        const body = bodies.get(row.url) ?? '';
        const fields = [row.titleText, row.tagTexts.join(' ') + ' ' + row.tags.join(' '), row.categoryText + ' ' + row.category, row.descriptionText, body].map(text => text.toLowerCase());
        const weights = [16, 8, 4, 2, 1];
        const scores = terms.map(term => fields.reduce((score, field, i) => score + (field.includes(term) ? weights[i] : 0), 0));
        const score = scores.every(Boolean) ? scores.reduce((a,b) => a+b,0) : -1;
        const bodyAt = terms.map(term => fields[4].indexOf(term)).filter(at => at >= 0).sort((a,b) => a-b)[0];
        return { row, score, body, bodyAt };
      }).filter(item => item.score >= 0);
    matches.sort((a,b) => sort.value === 'updated' ? b.row.updated-a.row.updated || b.row.published-a.row.published
      : (sort.value === 'relevance' ? b.score-a.score : 0) || b.row.published-a.row.published);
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
      for (const [key,value] of [['q',search.value.trim()],['category',category.value],['tag',tag.value],['sort',sort.value === 'relevance' ? '' : sort.value]]) {
        if (value) url.searchParams.set(key,value); else url.searchParams.delete(key);
      }
      history.replaceState(history.state,'',url);
    }
  }
  let timer: ReturnType<typeof setTimeout>;
  search.addEventListener('input', () => { clearTimeout(timer); generation++; timer = setTimeout(() => void apply(), 150); });
  [category,tag,sort].forEach(control => control.addEventListener('change', () => { clearTimeout(timer); void apply(); }));
  list.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLElement>('[data-tag-link]');
    if (!link) return;
    event.preventDefault(); tag.value = link.dataset.tagLink!; void apply();
  });
  root.querySelector('[data-clear]')!.addEventListener('click', () => { search.value = category.value = tag.value = ''; sort.value = 'relevance'; void apply(); search.focus(); });
  random.addEventListener('click', () => { if (visible.length) location.href = visible[Math.floor(Math.random() * visible.length)].url; });
  pagination?.querySelector('[data-prev]')?.addEventListener('click', () => { page--; renderPage(); root.scrollIntoView({block:'start'}); });
  pagination?.querySelector('[data-next]')?.addEventListener('click', () => { page++; renderPage(); root.scrollIntoView({block:'start'}); });
  document.addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); search.select(); } });
  root.querySelector<HTMLElement>('.blog-index-tools')!.hidden = false;
  void apply(false);
}
