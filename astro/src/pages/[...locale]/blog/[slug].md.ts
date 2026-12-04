import { getBlogPosts, type BlogPost } from '../../../lib/blog';
import type { APIRoute } from 'astro';
import { blogSlug } from '../../../lib/site';
import { localePaths } from '../../../lib/locale-routes';
import { articleMarkdown } from '../../../lib/blog-sharing';

export const prerender = true;
export async function getStaticPaths() {
  const locales = localePaths();
  const posts = (await Promise.all(locales.map(route => getBlogPosts(route.props.lang)))).flat();
  return posts.map(post => {
    const route = locales.find(item => item.props.lang === post.data.lang);
    if (!route) throw new Error('Unsupported blog language: ' + post.data.lang);
    return { params: { ...route.params, slug: blogSlug(post.id) }, props: { post } };
  });
}

export const GET: APIRoute = ({ props }) => new Response(
  articleMarkdown(props.post as BlogPost),
  { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } },
);
