/** Stable content roles; independent of card order and locale. */
const projectTopics: Record<string,string> = {
  'Enterprise AI Office': 'ai',
  'Enterprise AI Foundation': 'ai',
  'OpenCore · Haswell H81': 'development',
  'ToolScout': 'utilities',
  'ai-writing-audit': 'writing',
  'armor-memory': 'knowledge',
  'lottery-calculate': 'utilities',
  'GreenRAM': 'maintenance',
  'disable-macos-auto-updates': 'maintenance',
};
export const projectTopic = (name: string) => projectTopics[name] ?? 'development';
export function skillTopic(name: string) {
  if (name.startsWith('design-')) return 'design';
  if (name === 'reversible-scroll-motion') return 'development';
  if (name.startsWith('marketing-')) return 'marketing';
  return 'knowledge';
}
