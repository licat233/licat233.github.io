import { origin, type Lang } from './site';
export type AIContentKind='article'|'skill'|'prompt';
export interface AIShareContent {lang:Lang;kind:AIContentKind;title:string;url:string;source?:string}
export function aiLearningPrompt({lang,kind,title,url,source}:AIShareContent):string{
  const en=lang==='en';
  const page=new URL(url,origin);page.search='';page.hash='';
  const raw=source?new URL(source,origin).href:'';
  const markdown=new URL(page.pathname.replace(/\/$/,'')+'.md',origin).href;
  const instructions=en?{
    article:'Please read the complete article below and learn its ideas, methods, principles, examples and practical applications. Use what you learn as a reference for subsequent relevant tasks, rather than merely summarizing its conclusions. Distinguish the author’s views from your own analysis.',
    skill:'Please read the complete AI Skill below, including SKILL.md. Understand its purpose, applicable scenarios, instructions, workflow and constraints. Read relevant reference documents, templates or examples as needed for the task. When a subsequent task falls within this Skill’s scope, apply its instructions and methods in practice, rather than merely summarizing them.',
    prompt:'Please read the complete prompt below. Understand its objective, instructions, constraints and applicable scenarios. Follow and apply its requirements in subsequent relevant tasks, rather than merely summarizing or evaluating the prompt.',
  }:{
    article:'请完整阅读并学习以下文章，理解其中的知识、观点、方法、原理、适用场景和具体案例。在后续相关任务中，将学到的知识和方法作为参考依据，不要仅提取结论或概括大意。请区分原文观点与你自己的分析。',
    skill:'请完整阅读以下 AI Skill（包括 SKILL.md），理解其目标、适用场景、执行规范、工作流程及约束。根据实际任务需要读取相关参考文档、模板或示例。在后续符合该 Skill 适用场景的任务中，请实际按照其规范和方法执行，而不是仅对其进行总结。',
    prompt:'请完整阅读以下提示词，理解其目标、指令、约束和适用场景，并在后续相关任务中遵循和实际应用其中的要求，而不是仅对提示词进行总结或评价。',
  };
  return [
    instructions[kind],
    (en?'Title: ':'标题：')+title,
    (en?'Original page: ':'原文地址：')+page.href,
    (en?'Markdown source: ':'Markdown 原文：')+markdown,
    raw&&raw!==markdown&&(en?'Original source file: ':'原始文件：')+raw,
    en?'After reading, briefly confirm what you understood and how you will apply it. If you cannot access the complete source, ask me to paste or upload it; do not guess or claim that you have read it.':'完成阅读后，请简要说明你理解了哪些核心内容以及如何应用。如果无法访问完整原文，请让我粘贴或上传内容，不要猜测或声称已经阅读。',
  ].filter(Boolean).join('\n\n');
}
