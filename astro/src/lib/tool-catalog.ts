export const tools = [
  { slug: 'json-formatter', category: 'dev', zh: { title: 'JSON 格式化与校验', description: '格式化、压缩和检查 JSON 数据。' }, en: { title: 'JSON Formatter & Validator', description: 'Format, minify and validate JSON data.' } },
  { slug: 'text-tools', category: 'office', zh: { title: '文本统计与整理', description: '统计字符、字数和行数，整理重复行、排序和空行。' }, en: { title: 'Text Counter & Cleaner', description: 'Count characters, words and lines, remove duplicates and sort text.' } },
  { slug: 'seo-preview', category: 'seo', zh: { title: 'SEO 标题与描述检测', description: '检测中英文字符长度，并预览搜索结果。' }, en: { title: 'SEO Title & Description Preview', description: 'Check Chinese and English character lengths and preview search snippets.' } },
  { slug: 'utm-builder', category: 'seo', zh: { title: 'UTM 链接生成器', description: '为营销链接添加来源、媒介和广告活动等追踪参数。' }, en: { title: 'UTM Link Builder', description: 'Create campaign URLs with source, medium and other UTM parameters.' } },
] as const;
export type Tool = (typeof tools)[number];
