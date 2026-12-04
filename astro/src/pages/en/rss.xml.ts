import type { APIRoute } from 'astro';
import { blogRss } from '../../lib/blog-rss';

export const GET: APIRoute = ({ site }) => blogRss('en', site);
