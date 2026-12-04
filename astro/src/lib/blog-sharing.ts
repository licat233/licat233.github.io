import { getPostUrl, type BlogPost } from './blog';
import { blogSlug, origin } from './site';

export type ArticleActionProps = { post: BlogPost; canonical?: string };
export function articleSharing(post: BlogPost, canonical?: string) {
  const lang = post.data.lang;
  const slug = blogSlug(post.id);
  const url = new URL(canonical ?? getPostUrl(post), origin);
  url.search = '';
  url.hash = '';
  const markdownPath = getPostUrl(post).replace(/\/$/, '') + '.md';
  const markdownUrl = new URL(markdownPath, origin).href;
  const formatDate = (value: Date) => new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Taipei' }).format(value);
  const date = formatDate(post.data.date);
  const updated = post.data.updated ? formatDate(post.data.updated) : undefined;
  const title = post.data.title;
  const author = 'Licat';
  const en = lang === 'en';
  const source = 'astro/src/content/blog/' + post.id + '.md';
  const repo = 'https://github.com/licat233/licat233.github.io';
  const citation = `${author}. (${date}). ${title}. ${url.href}`;
  const prompt = en
    ? `Read the complete article “${title}” at ${markdownUrl} (original: ${url.href}). Explain its key ideas, examples and practical applications in plain language. Distinguish the author's claims from your own analysis. If you cannot access the article, ask me to paste or upload the Markdown rather than guessing.`
    : `请完整阅读《${title}》：${markdownUrl}（原文：${url.href}）。用通俗语言讲解核心知识、案例及实际应用，区分原文观点和你的分析。如果无法访问文章，请让我粘贴或上传 Markdown，不要猜测文章内容。`;
  return { lang, en, slug, title, author, date, updated, url: url.href, markdownPath, markdownUrl, source, repo, citation, prompt };
}

export function articleMarkdown(post: BlogPost): string {
  const a = articleSharing(post);
  const body = post.body;
  if (body == null) throw new Error('Missing Markdown body: ' + post.id);
  return [
    '# ' + a.title,
    (a.en ? 'Author: ' : '作者：') + a.author,
    (a.en ? 'Published: ' : '发布日期：') + a.date,
    a.updated && a.updated !== a.date ? (a.en ? 'Updated: ' : '更新日期：') + a.updated : '',
    (a.en ? 'Original: ' : '原文：') + a.url,
    '---',
    body.trim(),
  ].filter(Boolean).join('\n\n') + '\n';
}
