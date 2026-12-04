import type { Lang } from './translation';

export const BLOG_CATEGORIES = {
  'digital-marketing': { zh: '数字营销', en: 'Digital Marketing' },
  'seo-geo': { zh: 'SEO/GEO', en: 'SEO/GEO' },
  'artificial-intelligence': { zh: '人工智能', en: 'Artificial Intelligence' },
  'web-development': { zh: '网站开发', en: 'Web Development' },
  'technical-guides': { zh: '技术教程', en: 'Technical Guides' },
  'business-operations': { zh: '商业运营', en: 'Business Operations' },
} as const;

export const BLOG_TAGS = {
  seo: { zh: '搜索引擎优化', en: 'SEO' },
  geo: { zh: '生成式搜索优化', en: 'GEO' },
  'keyword-research': { zh: '关键词研究', en: 'Keyword Research' },
  'search-intent': { zh: '搜索意图', en: 'Search Intent' },
  'technical-seo': { zh: '技术 SEO', en: 'Technical SEO' },
  'content-strategy': { zh: '内容策略', en: 'Content Strategy' },
  'product-pages': { zh: '产品详情页', en: 'Product Pages' },
  'product-marketing': { zh: '产品营销', en: 'Product Marketing' },
  'customer-needs': { zh: '客户需求', en: 'Customer Needs' },
  'product-naming': { zh: '产品命名', en: 'Product Naming' },
  'b2b-marketing': { zh: 'B2B 营销', en: 'B2B Marketing' },
  'lead-generation': { zh: '询盘获客', en: 'Lead Generation' },
  analytics: { zh: '数据分析', en: 'Analytics' },
  'conversion-tracking': { zh: '转化追踪', en: 'Conversion Tracking' },
  ga4: { zh: 'GA4', en: 'GA4' },
  gtm: { zh: 'GTM', en: 'GTM' },
  'paid-advertising': { zh: '付费广告', en: 'Paid Advertising' },
  'google-ads': { zh: 'Google Ads', en: 'Google Ads' },
  'social-media': { zh: '社交媒体', en: 'Social Media' },
  'video-marketing': { zh: '视频营销', en: 'Video Marketing' },
  'account-management': { zh: '账号管理', en: 'Account Management' },
  'marketing-infrastructure': { zh: '营销基础设施', en: 'Marketing Infrastructure' },
  'directory-submission': { zh: '网站目录提交', en: 'Directory Submission' },
  backlinks: { zh: '外部链接', en: 'Backlinks' },
  'website-growth': { zh: '独立站增长', en: 'Website Growth' },
  'made-in-china': { zh: '中国制造网', en: 'Made-in-China.com' },
  macos: { zh: 'macOS', en: 'macOS' },
  smb: { zh: 'SMB', en: 'SMB' },
  nas: { zh: 'NAS', en: 'NAS' },
  launchdaemon: { zh: 'LaunchDaemon', en: 'LaunchDaemon' },
  automation: { zh: '自动化', en: 'Automation' },
} as const;

export const BLOG_SERIES = {
  'website-seo-geo': { zh: '网站 SEO/GEO 学习指南', en: 'Website SEO/GEO Guide' },
} as const;

export type BlogCategory = keyof typeof BLOG_CATEGORIES;
export type BlogTag = keyof typeof BLOG_TAGS;
export type BlogSeries = keyof typeof BLOG_SERIES;

export const getCategoryLabel = (category: BlogCategory, lang: Lang) => BLOG_CATEGORIES[category][lang];
export const getTagLabel = (tag: BlogTag, lang: Lang) => BLOG_TAGS[tag][lang];
export const getSeriesLabel = (series: BlogSeries, lang: Lang) => BLOG_SERIES[series][lang];
