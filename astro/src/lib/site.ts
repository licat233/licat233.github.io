import entries from '../data/navigation.json';
import { getRelativeLocaleUrl } from 'astro:i18n';
import { dictionaries, type Lang } from './translation';
export type { Lang } from './translation';

export type NavKey = 'home' | 'projects' | 'services' | 'ai' | 'skills' | 'blog' | 'resources' | 'prompts' | 'me' | 'tools';
export const origin = 'https://licat.xyz';

// Astro's configured i18n router owns all Astro page paths. Keep this
// catalogue limited to labels + keys: no hardcoded duplicate localized URLs.
export const localizedPath = (lang: Lang, ...parts: string[]): string =>
  getRelativeLocaleUrl(lang, parts.filter(Boolean).join('/'));

export const localeUrl = (lang: Lang, key: NavKey): string =>
  localizedPath(lang, key === 'home' ? '' : key);

type Entry = { key: NavKey; parent?: NavKey };
export const nav = (entries as Entry[]).map(item => ({
  ...item,
  zh:dictionaries.zh.navigation[item.key],
  en:dictionaries.en.navigation[item.key],
  zhUrl: localeUrl('zh', item.key),
  enUrl: localeUrl('en', item.key),
}));

// Parentage is content navigation only: old stable URLs stay unchanged.
export const primaryNav = nav.filter(item => !item.parent);
export const aiChildren = nav.filter(item => item.parent === 'ai');

export const blogSlug = (id: string) =>
  id.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/-en$/, '');
