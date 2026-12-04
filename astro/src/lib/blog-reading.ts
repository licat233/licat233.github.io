// Shared browser-only reading data. Use the localized article URL as the key.
export const READING_STORAGE_KEY = 'licat.blog.reading.v1';
export const READING_CHANGE_EVENT = 'licat:blog-reading-change';
export type ReadingPreferences = { fontSize: number; lineHeight: number; focus: boolean; rate: number };
export type ReadingRecord = { url: string; title: string; visitedAt: number; position: number; progress: number; read: boolean };
export type Favorite = { url: string; title: string; savedAt: number };
type State = { preferences: ReadingPreferences; favorites: Record<string, Favorite>; history: Record<string, ReadingRecord> };
export const defaultReadingPreferences: ReadingPreferences = { fontSize: 100, lineHeight: 1.9, focus: false, rate: 1 };
const empty = (): State => ({ preferences: { ...defaultReadingPreferences }, favorites: {}, history: {} });
let memory = empty();
let storageFailed = false;
export function articleKey(url: string): string {
  const path = new URL(url, 'https://licat.xyz').pathname;
  return path.replace(/\/+$/, '') + '/';
}
function load(): State {
  if (typeof window === 'undefined') return empty();
  if (storageFailed) return memory;
  try {
    const raw = window.localStorage.getItem(READING_STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      memory = { preferences: { ...defaultReadingPreferences, ...saved.preferences }, favorites: saved.favorites || {}, history: saved.history || {} };
    } else memory = empty();
  } catch { storageFailed = true; }
  return memory;
}
function save(state: State): void {
  memory = state;
  if (typeof window === 'undefined') return;
  try { window.localStorage.setItem(READING_STORAGE_KEY, JSON.stringify(state)); } catch { storageFailed = true; }
  window.dispatchEvent(new Event(READING_CHANGE_EVENT));
}
export function getReadingPreferences(): ReadingPreferences { return { ...load().preferences }; }
export function setReadingPreferences(patch: Partial<ReadingPreferences>): void {
  const state = load();
  state.preferences = { ...state.preferences, ...patch };
  save(state);
}
export function resetReadingPreferences(): void { setReadingPreferences(defaultReadingPreferences); }
export function getFavorites(): Favorite[] { return Object.values(load().favorites).sort((a, b) => b.savedAt - a.savedAt); }
export function isFavorite(url: string): boolean { return !!load().favorites[articleKey(url)]; }
export function toggleFavorite(url: string, title: string): boolean {
  const state = load(), key = articleKey(url);
  if (state.favorites[key]) delete state.favorites[key];
  else state.favorites[key] = { url: key, title, savedAt: Date.now() };
  save(state);
  return !!state.favorites[key];
}
export function getReadingRecord(url: string): ReadingRecord | undefined { return load().history[articleKey(url)]; }
export function getRecentReading(): ReadingRecord[] { return Object.values(load().history).sort((a, b) => b.visitedAt - a.visitedAt); }
export function isRead(url: string): boolean { return !!getReadingRecord(url)?.read; }
export function recordVisit(url: string, title: string): void {
  const state = load(), key = articleKey(url), prior = state.history[key];
  state.history[key] = { url: key, title, visitedAt: Date.now(), position: prior?.position ?? 0, progress: prior?.progress ?? 0, read: prior?.read ?? false };
  save(state);
}
export function updateReadingPosition(url: string, position: number, progress: number): void {
  const state = load(), key = articleKey(url), prior = state.history[key];
  if (!prior) return;
  state.history[key] = { ...prior, position, progress, read: prior.read || progress >= 0.98 };
  save(state);
}
// Clear history, read markers and resume positions, not favorites or preferences.
export function clearReadingHistory(): void { const state = load(); state.history = {}; save(state); }
export function subscribeReadingState(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (event: StorageEvent) => { if (event.key === READING_STORAGE_KEY || event.key === null) listener(); };
  window.addEventListener(READING_CHANGE_EVENT, listener);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(READING_CHANGE_EVENT, listener);
    window.removeEventListener('storage', onStorage);
  };
}
