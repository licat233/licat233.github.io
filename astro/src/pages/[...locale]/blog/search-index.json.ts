import type { APIRoute } from 'astro';
import { localePaths } from '../../../lib/locale-routes';
import { getBlogPosts, getPostUrl } from '../../../lib/blog';
import type { Lang } from '../../../lib/site';

export const getStaticPaths = localePaths;
export const GET: APIRoute = async ({ props }) => {
  const posts = await getBlogPosts(props.lang as Lang);
  return new Response(JSON.stringify(posts.map(post => ({
    url: getPostUrl(post),
    body: (post.body ?? '')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/!?\[([^\]\n]*)\]\([^\n]*?\)/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ').trim(),
  }))), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
