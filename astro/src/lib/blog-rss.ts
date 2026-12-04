import rss from '@astrojs/rss';
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';
import { origin, type Lang } from './site';
import { getBlogPosts, getPostUrl, getCategoryLabel, getTagLabel } from './blog';
import { blogRssPath } from './blog-seo';

const parser = new MarkdownIt({ html: true });

function fullContent(body: string, url: string) {
  const absolute = (value: string) => new URL(value, url).href;
  return sanitizeHtml(parser.render(body), {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'del', 'details', 'summary'],
    allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, img: ['src', 'alt', 'title', 'width', 'height'], a: ['href', 'title'], code: ['class'] },
    transformTags: {
      a: (tagName, attribs) => ({ tagName, attribs: { ...attribs, ...(attribs.href ? { href: absolute(attribs.href) } : {}) } }),
      img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, ...(attribs.src ? { src: absolute(attribs.src) } : {}) } }),
    },
  });
}

export async function blogRss(lang: Lang, site: URL = new URL(origin)) {
  const en = lang === 'en';
  const posts = await getBlogPosts(lang);
  return rss({
    title: en ? 'Licat Blog' : 'Licat 博客',
    description: en ? 'Practical digital marketing, operations and SEO/GEO guides.' : '数字营销、运营与 SEO/GEO 实战指南。',
    site,
    xmlns: { dc: 'http://purl.org/dc/elements/1.1/', atom: 'http://www.w3.org/2005/Atom' },
    customData: '<language>' + (en ? 'en' : 'zh-CN') + '</language><atom:link href="' + new URL(blogRssPath(lang), site).href + '" rel="self" type="application/rss+xml"/>',
    items: posts.map(post => {
      const link = new URL(getPostUrl(post), site).href;
      return {
        title: post.data.title,
        description: post.data.description || post.data.seo_description || post.data.title,
        pubDate: post.data.date,
        link,
        content: fullContent(post.body ?? '', link),
        categories: [getCategoryLabel(post.data.category, lang), ...post.data.tags.map(tag => getTagLabel(tag, lang))],
        customData: '<dc:creator>Licat</dc:creator>',
      };
    }),
  });
}
