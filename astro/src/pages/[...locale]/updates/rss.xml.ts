import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { localePaths } from '../../../lib/locale-routes';
import { getSiteUpdates } from '../../../lib/site-updates';
import { origin, type Lang } from '../../../lib/site';
export const getStaticPaths=localePaths;
export const GET: APIRoute=async ({props,site})=>{
 const lang=props.lang as Lang;
 return rss({title:lang==='en'?'Licat Updates':'Licat 最新动态',description:lang==='en'?'Recent articles, prompts and resources':'近期文章、提示词与资源更新',site:site??origin,items:(await getSiteUpdates(lang)).slice(0,60).map(item=>({title:item.title,link:item.url,description:item.description,pubDate:new Date(item.date)}))});
};
