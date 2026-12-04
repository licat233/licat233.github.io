import type { APIRoute } from 'astro';
import { blogRss } from '../../lib/blog-rss';
import { localePaths } from '../../lib/locale-routes';
import type { Lang } from '../../lib/site';

export const prerender = true;
export function getStaticPaths() { return localePaths(); }
export const GET: APIRoute = ({ site, props }) => blogRss(props.lang as Lang, site);
