// Original Jekyll blog cascade is preserved in the build-generated blog bundle.
export const blogStyles = ['/assets/bundle-blog.css?v=20261205-blog-ui-bgframe20261205'] as const;

import { getCollection, type CollectionEntry } from 'astro:content';
import { blogSlug, localizedPath, type Lang } from './site';
import type { BlogCategory, BlogTag, BlogSeries } from './blog-taxonomy';
export * from './blog-taxonomy';

export type BlogPost = CollectionEntry<'blog'>;

export const sortBlogPosts = (posts: readonly BlogPost[]): BlogPost[] =>
  [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));

export async function getBlogPosts(lang: Lang): Promise<BlogPost[]> {
  return sortBlogPosts(await getCollection('blog', ({ data }) => data.lang === lang));
}

export const getPostUrl = (post: BlogPost): string =>
  localizedPath(post.data.lang, 'blog', blogSlug(post.id));

export async function getPostsByCategory(lang: Lang, category: BlogCategory): Promise<BlogPost[]> {
  return (await getBlogPosts(lang)).filter(post => post.data.category === category);
}

export async function getPostsByTag(lang: Lang, tag: BlogTag): Promise<BlogPost[]> {
  return (await getBlogPosts(lang)).filter(post => post.data.tags.includes(tag));
}

// Count readable Markdown text, not code blocks, markup or link destinations.
// Chinese uses Han characters plus Latin words; English uses word tokens.
export function getReadingStats(post: BlogPost): { wordCount: number; readingMinutes: number } {
  const text = (post.body ?? '')
    .replace(/^[ \t]*(```+|~~~+)[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/^\s*\[[^\]\n]+\]:[^\n]*$/gm, ' ')
    .replace(/!?\[([^\]\n]*)\]\([^\n]*?\)/g, '$1')
    .replace(/!?\[([^\]\n]*)\]\[[^\]\n]*\]/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/https?:\/\/[^\s<>]+/g, ' ');
  const hanCount = (text.match(/\p{Script=Han}/gu) ?? []).length;
  const wordCount = (text.replace(/\p{Script=Han}/gu, ' ')
    .match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) ?? []).length;
  const count = wordCount + hanCount;
  const minutes = post.data.lang === 'zh'
    ? hanCount / 350 + wordCount / 220
    : count / 220;
  return { wordCount: count, readingMinutes: count ? Math.max(1, Math.ceil(minutes)) : 0 };
}

// Previous is older, next is newer; neither wraps across archive boundaries.
export async function getAdjacentPosts(post: BlogPost): Promise<{ previous: BlogPost | null; next: BlogPost | null }> {
  const posts = await getBlogPosts(post.data.lang);
  const index = posts.findIndex(candidate => candidate.id === post.id);
  if (index === -1) return { previous: null, next: null };
  return { previous: posts[index + 1] ?? null, next: posts[index - 1] ?? null };
}

// Rank by shared-tag count, then same category, then publication date.
// Never recommend an unrelated article just to fill three slots.
export async function getRelatedPosts(post: BlogPost): Promise<BlogPost[]> {
  const tags = new Set(post.data.tags);
  return (await getBlogPosts(post.data.lang))
    .filter(candidate => candidate.id !== post.id)
    .map(candidate => ({
      post: candidate,
      sharedTags: [...new Set(candidate.data.tags)].filter(tag => tags.has(tag)).length,
      sameCategory: candidate.data.category === post.data.category,
    }))
    .filter(candidate => candidate.sharedTags > 0 || candidate.sameCategory)
    .sort((a, b) => b.sharedTags - a.sharedTags || Number(b.sameCategory) - Number(a.sameCategory))
    .slice(0, 3)
    .map(candidate => candidate.post);
}

export async function getSeriesPosts(lang: Lang, series: BlogSeries): Promise<BlogPost[]> {
  return (await getBlogPosts(lang))
    .filter(post => post.data.series === series && post.data.series_order !== undefined)
    .sort((a, b) => a.data.series_order! - b.data.series_order!);
}
