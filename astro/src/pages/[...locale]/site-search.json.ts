import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { localePaths } from '../../lib/locale-routes';
import { localeUrl, localizedPath, type Lang } from '../../lib/site';
import { getBlogPosts, getPostUrl, getCategoryLabel, getTagLabel } from '../../lib/blog';
import { getProjects, getSkills } from '../../lib/catalog';
import { getPublishedResources } from '../../lib/resources';
import prompts from '../../data/prompts.json';
import { tools } from '../../lib/tool-catalog';

export const getStaticPaths = localePaths;
const clean = (value: string) => value.replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/!?\[([^\]\n]*)\]\([^\n]*?\)/g, '$1')
  .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async ({ props }) => {
  const lang = props.lang as Lang;
  const en = lang === 'en';
  const locale = en ? 'en' : 'zh-CN';
  const [posts, projects, skills] = await Promise.all([getBlogPosts(lang), getProjects(), getSkills()]);
  const promptEntries = await Promise.all(prompts.map(async prompt => {
    const meta = prompt[lang];
    const body = await readFile(path.resolve(process.cwd(), '..', en ? 'en/prompts/content' : 'prompts/content', prompt.id + '.md'), 'utf8');
    return { type: 'prompt', title: meta.title, description: meta.summary,
      url: localizedPath(lang, 'prompts', prompt.slug), body: clean(meta.tags.join(' ') + ' ' + body) };
  }));
  const entries = [
    ...posts.map(post => ({
      type: 'blog', title: post.data.title, description: post.data.description ?? '',
      url: getPostUrl(post), body: clean([getCategoryLabel(post.data.category, lang), ...post.data.tags.map(tag => getTagLabel(tag, lang)), post.body ?? ''].join(' ')),
    })),
    ...promptEntries,
    ...tools.map(tool => ({ type: 'tool', title: tool[lang].title, description: tool[lang].description,
      url: localizedPath(lang, 'tools', tool.slug), body: tool.category })),
    ...projects.map(project => ({
      type: 'project', title: project.name, description: en ? project.en_description : project.zh_description,
      url: en ? project.en_url : project.zh_url, body: (project.featured_tags ?? []).join(' '),
    })),
    ...skills.map(skill => ({
      type: 'skill', title: skill.name, description: en ? skill.en_description : skill.zh_description,
      url: localizedPath(lang, 'skills', skill.name), body: '',
    })),
    ...getPublishedResources().map(resource => ({
      type: 'resource', title: resource.name[locale], description: resource.description[locale],
      url: resource.url, body: [...resource.aliases, ...resource.tags].join(' '),
    })),
    { type: 'page', title: en ? 'AI tools and resources' : 'AI 工具与资源', description: '', url: localeUrl(lang, 'ai'), body: '' },
    { type: 'page', title: en ? 'Learning topics' : '学习专题', description: en?'Article series, tutorials and related tools':'系列文章、教程和关联工具',url:localizedPath(lang,'topics'),body:'' },
    { type: 'page', title: en ? 'Latest updates' : '最新动态', description: en?'Recent articles, prompts and resources':'近期文章、提示词及资源更新',url:localizedPath(lang,'updates'),body:'' },
  ];
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
