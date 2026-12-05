import { articleKey, getFavorites, getRecentReading, isFavorite, toggleFavorite, clearReadingHistory } from './blog-reading';

export type SavedPage = { url: string; title: string; savedAt: number };
export type Visit = { url: string; title: string; visitedAt: number };
export const PERSONAL_CHANGE_EVENT = 'licat:personal-change';
const key = 'licat.site.personal.v1';
const resourceKey = 'licat-resources-favorites-v1';
type State = { saved: SavedPage[]; visits: Visit[] };
let fallback: State = { saved: [], visits: [] };
const pathOf = (url: string) => articleKey(url);
const blogArticle = (url: string) => /^\/(?:en\/)?blog\/[^/]+\/$/.test(pathOf(url));
const isPersonal = (url: string) => /^\/(?:en\/)?me\/$/.test(pathOf(url));
function read(): State {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    if (value && Array.isArray(value.saved) && Array.isArray(value.visits)) fallback = value;
  } catch {}
  return fallback;
}
function write(value: State) {
  fallback = value;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  window.dispatchEvent(new Event(PERSONAL_CHANGE_EVENT));
}
export function savedPages(): SavedPage[] {
  return [...read().saved, ...getFavorites()].sort((a,b) => b.savedAt - a.savedAt);
}
export function savedPage(url: string) {
  return blogArticle(url) ? isFavorite(url) : read().saved.some(item => item.url === pathOf(url));
}
export function toggleSavedPage(url: string, title: string): boolean {
  if (blogArticle(url)) return toggleFavorite(url, title);
  const state = read(), pathname = pathOf(url);
  const exists = state.saved.some(item => item.url === pathname);
  state.saved = exists ? state.saved.filter(item => item.url !== pathname)
    : [{ url: pathname, title, savedAt: Date.now() }, ...state.saved];
  write(state);
  return !exists;
}
export function recordPage(url: string, title: string) {
  if (blogArticle(url) || isPersonal(url)) return;
  const state = read(), pathname = pathOf(url);
  state.visits = [{ url: pathname, title, visitedAt: Date.now() }, ...state.visits.filter(item => item.url !== pathname)].slice(0, 60);
  write(state);
}
export function recentPages(): Visit[] {
  return [...read().visits, ...getRecentReading()].sort((a,b) => b.visitedAt - a.visitedAt);
}
export function clearVisits() {
  const state = read();
  state.visits = [];
  write(state);
  clearReadingHistory();
}
export function resourceFavoriteIds(): string[] {
  try { const value = JSON.parse(localStorage.getItem(resourceKey) || '[]'); return Array.isArray(value) ? value.filter(id => typeof id === 'string') : []; }
  catch { return []; }
}
export function removeResourceFavorite(id: string) {
  try { localStorage.setItem(resourceKey, JSON.stringify(resourceFavoriteIds().filter(item => item !== id))); } catch {}
}
