import { getBlogPosts, getPostUrl } from './blog';
import { localizedPath, type Lang } from './site';
import prompts from '../data/prompts.json';
import { getPublishedResources } from './resources';

export async function getSiteUpdates(lang: Lang) {
  const locale = lang === 'en' ? 'en' : 'zh-CN';
  const items = [
    ...(await getBlogPosts(lang)).map(post => ({
      type: 'blog', title: post.data.title, description: post.data.description ?? post.data.seo_description ?? '',
      url: getPostUrl(post), date: (post.data.updated ?? post.data.date).toISOString(),
    })),
    ...prompts.flatMap(prompt => {
      const meta = prompt[lang];
      const date = 'dateModified' in meta ? meta.dateModified : 'datePublished' in meta ? meta.datePublished : undefined;
      if (!date || Number.isNaN(Date.parse(date))) return [];
      return [{type:'prompt',title:meta.title,description:meta.summary,url:localizedPath(lang,'prompts',prompt.slug),date:new Date(date).toISOString()}];
    }),
    ...getPublishedResources().map(resource => ({
      type:'resource',title:resource.name[locale],description:resource.description[locale],
      url:resource.url,date:new Date(resource.updatedAt || resource.createdAt).toISOString(),
    })),
  ];
  return items.sort((a,b)=>b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}
