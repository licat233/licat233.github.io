import type { CollectionEntry } from 'astro:content';
import { origin, type Lang } from './site';
import { getCategoryLabel, getTagLabel } from './blog-taxonomy';

export const blogRssPath = (lang: Lang) => lang === 'en' ? '/en/rss.xml' : '/rss.xml';

export interface BlogSocialImage {
  url: string;
  alt?: string;
  type?: string;
  width?: number;
  height?: number;
}

export const defaultBlogSocialImage = (lang: Lang): BlogSocialImage => ({
  url: origin + '/assets/licat-social.jpg',
  alt: lang === 'en' ? 'Licat: a cat overlooking a mountain lake' : 'Licat 网站形象：猫咪眺望山间湖泊',
  type: 'image/jpeg',
  width: 1200,
  height: 630,
});

export function buildBlogSeo(post: CollectionEntry<'blog'>, canonical: string, cover?: BlogSocialImage) {
  const { data } = post;
  const lang = data.lang;
  const url = new URL(canonical, origin).href;
  cover ??= data.cover ? { url: data.cover } : undefined;
  const image = cover ? { ...cover, url: new URL(cover.url, url).href, alt: cover.alt || data.title } : defaultBlogSocialImage(lang);
  const author = { '@type': 'Person', '@id': origin + '/#person', name: 'Licat', url: origin + '/' };
  const datePublished = data.date.toISOString();
  const dateModified = (data.updated ?? data.date).toISOString();
  return {
    image,
    datePublished,
    dateModified,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': url + '#article',
      url,
      headline: data.title,
      description: data.description || data.seo_description || data.title,
      image: image.url,
      inLanguage: lang === 'en' ? 'en' : 'zh-CN',
      articleSection: getCategoryLabel(data.category, lang),
      ...(data.tags.length ? { keywords: data.tags.map(tag => getTagLabel(tag, lang)) } : {}),
      datePublished,
      dateModified,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author,
      publisher: author,
      isPartOf: { '@type': 'Blog', '@id': origin + (lang === 'en' ? '/en/blog/' : '/blog/') + '#blog' },
    },
  };
}

export type BlogSeo = ReturnType<typeof buildBlogSeo>;
