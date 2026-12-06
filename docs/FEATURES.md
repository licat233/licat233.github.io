# Licat 网站功能清单

本文件是网站功能的唯一查询与维护入口。新增功能前先查找名称、同义功能及对应代码；优先复用已有实现。开发顺序见 [功能路线图](FEATURE-ROADMAP.md)。

初次盘点基线：`main@acb1909`，2026-12-05。根据仓库源代码盘点，非逐项线上运行验收；独立项目内部功能不在本清单范围内。未能确定的事项标为待核实，不据此重复开发。

状态：**已实现**（有现有代码支持）、**部分实现**（已具备部分范围）、**开发中**（已有实际开发）、**未实现**（规划候选，当前基线未发现实现）、**已废弃**（已移除）、**待核实**（尚不能确认）。已实现不等同于已部署或已通过运行验证。以后按实际开发、验证和发布情况更新，不需要逐行维护日期或单独的变更日志。

下表中的 `src/`、`scripts/` 均相对于 `astro/`；`assets/`、`skills/` 等为仓库根目录路径。中文为默认路由，英文通常使用 `/en/` 前缀。功能编号保持稳定；同类小功能可合并一行，后续按实际需要拆分。

## 全站公共能力、首页及 SEO

| 编号 | 功能 | 状态 | 实现位置或说明 |
| --- | --- | --- | --- |
| CORE-001 | 中英文语言路由、语言切换、共享模板及界面字典 | 已实现 | `astro/astro.config.mjs`、`src/lib/locale-routes.ts`、`src/i18n/`、`src/components/SiteHeader.astro` |
| NAV-001 | 公共导航、AI 子菜单、页脚链接（在线工具一级入口） | 已实现 | `src/components/SiteHeader.astro`、`SiteFooter.astro`、`assets/site-nav.js` |
| NAV-002 | 面包屑、所属栏目及返回入口 | 部分实现 | `src/layouts/BaseLayout.astro`、`src/layouts/Category.astro`；公共布局及部分项目已有，扩展前检查特殊页面 |
| UI-001 | 浅色/深色模式、默认跟随系统、主题记忆 | 已实现 | `src/layouts/BaseLayout.astro`、`assets/site-nav.js` |
| UI-002 | 回到顶部、阅读字号、行距、专注模式 | 部分实现 | 博客 `src/components/BlogReadingTools.astro`；公共非文章页面新增 `src/components/SiteUtilities.astro` 回到顶部，待验收 |
| UI-003 | 统一操作菜单、复制/分享及操作反馈 | 部分实现 | 博客、提示词已有；公共页面新增 `src/components/SiteUtilities.astro` 复制链接和支持设备上的原生分享，待验收；统一右下角悬浮工具窗，收藏、复制、分享、打印、背景及回顶部；按页面提供阅读、正文复制、下载、检索入口 |
| UI-008 | 公共按钮尺寸、视觉层级和图标操作提示 | 已实现 | `src/components/ui/Button.astro`、`src/styles/ui.css`、`src/scripts/tooltip.ts`；旧接口兼容，双语组件展示页同步。 |
| UI-004 | 图片放大、链接预览、标题锚点复制、打印友好 | 部分实现 | 博客 `src/scripts/blog-reading.ts`、`src/components/blog/ArticleFeedback.astro` |
| UI-005 | 移动端快捷工具栏、公共返回操作、撤销、无结果建议 | 未实现 | 部分栏目有对应局部操作；按需扩展 |
| UI-006 | 视频背景开关、减少动态效果、全站无障碍阅读偏好 | 部分实现 | `src/layouts/BaseLayout.astro` 已尊重减少动态效果等系统设置；`src/components/SiteUtilities.astro` 新增动态背景开关及本地记忆，待验收；全站阅读偏好未完成 |
| UI-007 | 图片下载、页面内搜索、全屏阅读 | 部分实现 | 博客已有专注模式；其他能力待核实、按需扩展 |
| HOME-001 | 个人介绍、精选项目、Skills、提示词、博客、开发轨迹 | 已实现 | `src/components/home/`、`src/components/HomeSections.astro` |
| HOME-002 | 图片优先、延迟加载背景视频及循环过渡 | 已实现 | `src/layouts/BaseLayout.astro` |
| HOME-003 | 联系入口、联系表单及 Turnstile | 已实现 | `src/components/home/Home.astro`；未测试实际提交 |
| HOME-004 | 首页工具入口、常用工具、继续上次使用、最新动态 | 部分实现 | `src/components/home/HomeUseful.astro` 新增首页工具快捷入口、专题、更新、个人空间、最近访问与近期更新；首页导览直接进入工具中心，保留原有首页设计 |
| SEO-001 | Title、description、canonical、hreflang、OG、Twitter 标签 | 已实现 | `src/layouts/BaseLayout.astro`；独立页面覆盖情况另查 |
| SEO-002 | 结构化数据（主页、内容、面包屑、博客、资源） | 已实现 | `src/layouts/BaseLayout.astro`、`src/lib/blog-seo.ts`、`src/components/resources/ResourcesPage.astro` |
| SEO-003 | XML Sitemap、robots.txt、非 canonical/noindex 排除 | 已实现 | `astro/astro.config.mjs`、`scripts/prepare-public.mjs` |
| SEO-004 | IndexNow、SEO 审计、构建输出检查 | 已实现 | `scripts/generate-indexnow-urls.mjs`、`scripts/submit-indexnow.mjs`、`scripts/audit-seo.mjs`、`scripts/check-output.mjs`；外部服务状态未验证 |
| SEO-005 | 旧路径兼容及稳定 URL | 已实现 | `scripts/prepare-public.mjs`、`scripts/check-legacy-routes.mjs`；不将客户端跳转视为 HTTP 301 |
| CORE-002 | 人类可读站点地图、帮助与快捷键说明 | 未实现 | 候选辅助栏目 |
| CORE-003 | 智能 404 推荐 | 待核实 | 检查现有 404/错误页面后再决定 |
| FEEDBACK-001 | 内容纠错、GitHub 源文件和编辑建议 | 部分实现 | 博客 `src/components/blog/ArticleFeedback.astro`；统一反馈入口尚待建设 |
| PWA-001 | 安装、独立窗口、应用快捷入口、常用工具离线 | 部分实现 | 工具区 manifest、支持浏览器的安装入口、已访问工具的有限离线缓存；`tools-sw.js`；初次访问及未缓存依赖仍需联网，待验收 |
| PWA-002 | 系统分享接收、离线收藏、文件关联 | 未实现 | 按浏览器支持情况后续评估 |

## 搜索及个人空间

| 编号 | 功能 | 状态 | 实现位置或说明 |
| --- | --- | --- | --- |
| SEARCH-001 | 全站全文搜索、分类结果、快捷命令面板（Ctrl/⌘+K） | 部分实现 | `src/components/SiteSearch.astro`、`src/scripts/site-search.ts`、`src/pages/[...locale]/site-search.json.ts`：公共导航入口、博客/提示词正文、项目/Skills/资源/在线工具元数据；尚待构建及浏览器验收，独立项目局部导航未接入 |
| SEARCH-002 | 搜索历史、关键词高亮、无结果推荐 | 部分实现 | `src/scripts/site-search.ts` 已有本地历史、搜索高亮和空状态建议；尚待验收 |
| SEARCH-003 | 键盘快捷操作 | 部分实现 | `src/scripts/site-search.ts` 新增 Ctrl/⌘+K、方向键、Enter、Esc；资源目录局部搜索改用 /，避免快捷键冲突，尚待验收 |
| USER-001 | 全站收藏及统一收藏入口 | 部分实现 | `src/lib/site-personal.ts`、`src/components/PersonalMenu.astro`、`SiteUtilities.astro`：个人空间图标直接跳转，普通页面收藏移至悬浮工具窗，复用博客收藏；个人空间聚合已有资源收藏，待验收； 工具、提示词、Skills 详情一键收藏，工具目录卡片收藏与个人空间使用同一记录；无新增数据系统。 |
| USER-002 | 最近访问、阅读历史及继续阅读 | 部分实现 | `src/lib/site-personal.ts` 聚合普通页面访问及现有博客阅读历史，待验收；博客续读仍复用原组件 |
| USER-003 | 我的空间、常用工具、阅读清单及偏好设置 | 部分实现 | `src/pages/[...locale]/me/index.astro` 新增双语收藏、资源、历史集中入口，待验收；其他偏好和工具清单后续完善； 个人空间新增常用工具分组，工具目录提供收藏与最近使用筛选。 |
| USER-004 | 个人数据导入、导出、清除 | 部分实现 | 资源已有 JSON 导入导出；个人空间新增汇总导出和历史清除，待验收；统一导入未完成 |
| USER-005 | 语言及布局偏好记忆 | 部分实现 | 主题和阅读偏好已有；语言路由与布局记忆待核实 |

## 博客 /blog/

| 编号 | 功能 | 状态 | 实现位置或说明 |
| --- | --- | --- | --- |
| BLOG-001 | 双语内容模型、分类、标签、封面、系列顺序 | 已实现 | `src/content.config.ts`、`src/lib/blog.ts`、`src/lib/blog-taxonomy.ts` |
| BLOG-002 | 列表搜索、索引、关键词高亮、分类标签筛选、排序 | 已实现 | `src/layouts/BlogIndex.astro`、`src/scripts/blog-index.ts`、`src/pages/[...locale]/blog/search-index.json.ts` |
| BLOG-003 | 列表分页、随机文章、空状态、结果数量 | 已实现 | `src/layouts/BlogIndex.astro`、`src/scripts/blog-index.ts` |
| BLOG-004 | 阅读时长、字数计算、发布日期、作者及文章标签 | 已实现 | `src/lib/blog.ts`、`src/layouts/BlogArticle.astro` |
| BLOG-005 | 桌面/移动目录、章节展开收起、当前章节定位 | 已实现 | `src/layouts/BlogArticle.astro` |
| BLOG-006 | 上下篇、相关文章、系列文章导航 | 已实现 | `src/lib/blog.ts`、`src/layouts/BlogArticle.astro` |
| BLOG-007 | 文章收藏、近期阅读、已读标记 | 已实现 | `src/lib/blog-reading.ts`、`src/scripts/blog-index.ts` |
| BLOG-008 | 阅读进度、断点续读、字号行距、专注模式、回到顶部 | 已实现 | `src/components/BlogReadingTools.astro`、`src/scripts/blog-reading.ts` |
| BLOG-009 | 浏览器语音朗读及语速调整 | 已实现 | `src/components/BlogReadingTools.astro`、`src/scripts/blog-reading.ts`；按设备支持启用 |
| BLOG-010 | 代码/标题锚点复制、图片预览、链接预览、宽表格滚动 | 已实现 | `src/scripts/blog-reading.ts` |
| BLOG-011 | 分享链接、社交平台、系统分享、邮件、二维码 | 已实现 | `src/components/blog/ArticleShare.astro` |
| BLOG-012 | 选文复制、分享、文本定位链接 | 已实现 | `src/components/blog/ArticleShare.astro`、`article-actions.ts` |
| BLOG-013 | Markdown 原文查看、复制及下载 | 已实现 | `src/components/blog/ArticleAI.astro`、`src/pages/[...locale]/blog/[slug].md.ts` |
| BLOG-014 | AI 阅读（ChatGPT、Claude、Gemini）及学习指令复制 | 已实现 | `src/components/blog/ArticleAI.astro`；平台支持与行为可能变化 |
| BLOG-015 | 打印/PDF、引用复制、源代码、编辑建议、纠错、Git 历史 | 已实现 | `src/components/blog/ArticleFeedback.astro` |
| BLOG-016 | 中英文 RSS、Article SEO 及 RSS 发现标签 | 已实现 | `src/lib/blog-rss.ts`、`src/lib/blog-seo.ts`、`src/pages/[...locale]/rss.xml.ts` |
| BLOG-017 | 个人笔记、章节完成记录、练习与实操检查清单 | 未实现 | 与知识学习专项统一建设 |

## 提示词、Skills、AI Agent

| 编号 | 功能 | 状态 | 实现位置或说明 |
| --- | --- | --- | --- |
| PROMPT-001 | 双语提示词目录、独立详情页、分类、搜索及重置 | 已实现 | `src/components/prompts/PromptLibrary.astro`、`src/client/prompt-library.js`、`src/data/prompts.json` |
| PROMPT-002 | Markdown 阅读、原文复制、分享链接、源文件、配套提示词 | 已实现 | 同上；原始文件 `prompts/content/`、`en/prompts/content/` |
| PROMPT-003 | 变量填充、实时预览、在线编辑、恢复原文及字符统计 | 部分实现 | 提示词详情页进入 `/tools/prompt-template/?prompt=…`，载入原文、编辑、变量替换、实时预览及恢复；待验收 |
| PROMPT-004 | 我的提示词、收藏、最近使用、多个提示词组合 | 部分实现 | 工作台支持每个提示词和语言的本地草稿及变量保存；普通页面收藏与访问历史复用 SITE-03；草稿集中管理和组合待开发； 提示词详情增加可见的收藏按钮。 |
| PROMPT-005 | Markdown 下载、AI 平台快捷入口、案例、更新记录 | 部分实现 | 详情提供原始 Markdown 下载及工作台入口；AI 平台入口、示例与更新记录待补充 |
| SKILL-001 | 双语技能目录、描述、GitHub 源文件入口 | 已实现 | `src/layouts/Category.astro`、`src/lib/catalog.ts`、`src/content/skills/`、`skills/` |
| SKILL-002 | 站内详情、Markdown/原文切换、目录树及一键复制 | 部分实现 | 双语 `/skills/{slug}/` 详情、正文渲染、原文切换、复制和文件清单；源文件语言保留，待验收； 技能文件列表增加文件名检索和直接收藏。 |
| SKILL-003 | SKILL.md 下载、完整 ZIP 下载、安装命令 | 部分实现 | 站内 SKILL.md 与各文件下载；已存在的 ZIP 提供直接下载，其他技能的完整 ZIP 和安装指令待补 |
| SKILL-004 | 分类搜索、兼容平台、案例、版本、关联 Skills/教程 | 部分实现 | 详情复用技能适用场景与其他 Skills 链接；分类搜索、版本、平台兼容性和教程待完善 |
| AGENT-001 | llms.txt、llms-full.txt、博客 Markdown 入口 | 已实现 | llms.txt、llms-full.txt、博客 Markdown 及公开搜索索引入口；复用现有构建流程 |
| AGENT-002 | 公开机器可读资源、Skills、提示词索引 | 部分实现 | 双语 `/site-search.json`、`/en/site-search.json` 已包含公开文章、提示词、Skills、项目、工具和资源的检索数据；llms.txt 增加入口；独立资源专用索引后续按需增加 |
| AGENT-003 | Skill 规范检测、编辑及打包工具 | 部分实现 | `/tools/skill-checker/` 基础检查已编写；完整规范验证、编辑与打包待开发 |
| AGENT-004 | AI 阅读入口、内容引用信息跨栏目共享 | 已实现 | 博客、Skills、提示词详情提供统一「复制给 AI」按钮与悬浮工具入口；中英文按内容类型生成学习及应用指令，包含规范链接与 Markdown 原文地址。`src/components/CopyForAI.astro`、`src/lib/ai-learning-prompt.ts` |

## 项目与资源导航

| 编号 | 功能 | 状态 | 实现位置或说明 |
| --- | --- | --- | --- |
| PROJECT-001 | 项目目录、精选项目、双语项目详情、GitHub 入口 | 已实现 | `src/lib/catalog.ts`、`src/content/projects/`、`src/components/projects/`、`src/pages/[...locale]/projects/` |
| PROJECT-002 | EAF、EAO、ToolScout、armor-memory、AI Writing Audit、GreenRAM、OpenCore H81、macOS 自动更新等项目页面 | 已实现 | `src/pages/[...locale]/`、`src/components/projects/` |
| PROJECT-003 | 独立演示与彩票资金分配/赔率计算器 | 已实现 | `public-sites/demo/`、`public-sites/lottery-calculate/`、`src/pages/[...locale]/lottery-calculate/`；计算器仅中文路由，内部算法未核验 |
| PROJECT-004 | 在线演示、快速开始、命令复制、Release 下载、版本更新 | 部分实现 | 现有项目页面提供文档和演示，ToolScout 已有安装及 Releases；独立项目的 pre.code 增加快捷复制；其他项目逐项补齐 |
| PROJECT-005 | 项目文档导航、截图视频、兼容性、维护状态、许可证、FAQ、GitHub Star/Fork、问题反馈 | 部分实现 | 项目详情已有部分说明；逐项目核实，不为展示制造数据 |
| RESOURCE-001 | 双语资源目录、分类/子分类、合集、快速入口 | 已实现 | `src/components/resources/ResourcesPage.astro`、`src/lib/resources.ts`、`src/data/resource*.json` |
| RESOURCE-002 | 本地模糊搜索、标签/价格/平台筛选、排序 | 已实现 | `src/client/resources.js` |
| RESOURCE-003 | 收藏、收藏筛选、JSON 导入导出 | 已实现 | `src/client/resources.js`；浏览器本地存储 |
| RESOURCE-004 | 管理者浏览器书签导入和候选审核 | 已实现 | `scripts/import-bookmarks.mjs`；仅后台整理，不是访客 HTML 书签导入 |
| RESOURCE-005 | 用户自定义书签、分组、置顶、拖拽、最近访问 | 未实现 | 扩展 RESOURCE-003，不建新系统 |
| RESOURCE-006 | 网格/列表切换、HTML 书签导入导出、开源筛选 | 部分实现 | 收藏 HTML 浏览器书签导出与导入（仅匹配现有资源，合并收藏）；保留 JSON 格式；网格/列表切换待开发，价格筛选已有开源选项； 资源目录新增卡片/列表切换，记忆浏览器布局偏好。 |
| RESOURCE-007 | 同类工具对比、替代推荐、新资源、失效链接反馈、搜索引擎入口 | 未实现 | 按实际资源数据补充 |

## 在线工具中心（候选）

当前已有独立彩票计算器（PROJECT-003），但未发现统一 `/tools/` 入口。以下均为待开发候选，不能标记为已上线；若发现独立项目具备同类能力则先复用。

| 编号 | 功能 | 状态 | 实现位置或说明 |
| --- | --- | --- | --- |
| TOOL-001 | 工具目录、分类、搜索、统一工具页面、相关工具 | 部分实现 | 双语 `/tools/` 目录、分类搜索、工具详情及相关工具；当前 19 款工具，`src/lib/tool-catalog.ts`；首批发布成功，本批待验收； 工具目录增加收藏、最近使用、匹配数量、重置和 / 快捷搜索。 |
| TOOL-002 | 公共工具操作：粘贴、文件导入/拖拽、批量、示例、实时预览、复制下载、清空重置 | 部分实现 | 工具共用示例、清空、复制、下载；图片/PDF 文件选择、拖拽、批处理与排序；`src/scripts/tools.ts`、`src/scripts/extra-tools.ts` |
| TOOL-003 | 参数记忆、预设、非敏感配置分享、交换输入输出、统计、关联结果传递、本地处理标识 | 部分实现 | 本地处理提示、输入统计、玻璃样式与部分计算实时预览已有；参数预设、跨工具结果传递等未完成； 部分工具支持主动保存/恢复数字、下拉、颜色及滑块参数，不保存文件和文本内容。 |
| TOOL-AI-001 | Prompt Builder、变量填充、提示词对比 | 部分实现 | `/tools/prompt-template/` 变量识别、填写、实时预览与复制下载；提示词对比待开发，待验收 |
| TOOL-AI-002 | Token 计算、Custom Instructions 字符检测、上下文编辑 | 部分实现 | `/tools/instructions-counter/` Unicode 字符计数、可调整上限；Token 计算及上下文编辑待开发 |
| TOOL-AI-003 | JSON Schema 编辑、任务指令模板、Skill 编辑/检测/打包 | 部分实现 | `/tools/skill-checker/` SKILL.md 基础元数据检查；编辑打包及 JSON Schema 待开发 |
| TOOL-SEO-001 | SEO Title、Description 长度及像素估算、SERP 预览 | 部分实现 | `/tools/seo-preview/` 已随首批发布；中英文字符区间、标题像素估算及摘要预览 |
| TOOL-SEO-002 | Slug、UTM 链接生成 | 部分实现 | `/tools/utm-builder/` 已随首批发布；`/tools/slug-generator/` ASCII/Unicode 路径生成待验收 |
| TOOL-SEO-003 | robots.txt、Sitemap、JSON-LD、OG、hreflang 生成 | 未实现 | 面向用户的工具；不重复 SEO-003 网站自身功能 |
| TOOL-SEO-004 | 关键词去重/分类、产品 SEO 命名 | 未实现 | |
| TOOL-DEV-001 | JSON 格式化/校验、JSON/YAML、JSON/CSV 转换 | 部分实现 | `/tools/json-formatter/` 已随首批发布；`/tools/json-yaml/` 双向转换待验收；CSV 待开发 |
| TOOL-DEV-002 | Base64、URL 编解码、JWT 解析、Hash、UUID | 部分实现 | `/tools/encoding/` UTF-8 Base64/URL 双向转换、`/tools/hash-uuid/` SHA-256/384/512 与 UUID；JWT 待开发 |
| TOOL-DEV-003 | 正则、Cron、Unix 时间戳、文本/代码差异 | 部分实现 | `/tools/regex-tester/` 正则匹配、位置及捕获组；Cron、时间戳和差异待开发 |
| TOOL-DEV-004 | HTML/CSS/JS 实时预览、Mermaid、SVG 编辑预览与压缩 | 未实现 | |
| TOOL-DESIGN-001 | 取色、HEX/RGB/HSL、渐变、对比度、配色生成 | 未实现 | |
| TOOL-DESIGN-002 | CSS 阴影、Glassmorphism/Liquid Glass、圆角及高光 | 部分实现 | `/tools/glass-designer/` 玻璃质感预览及 CSS 生成；其他阴影、高光工具待开发 |
| TOOL-DESIGN-003 | Flexbox、Grid、Clamp、CSS 单位、宽高比 | 未实现 | |
| TOOL-DESIGN-004 | CSS 动画、Cubic Bézier、响应式尺寸预览 | 未实现 | |
| TOOL-DESIGN-005 | SVG 转 CSS、Favicon、在线白板 | 未实现 | |
| TOOL-IMAGE-001 | 图片压缩、格式转换、尺寸调整、裁剪及批量处理 | 部分实现 | `/tools/image-tools/` 批量压缩、PNG/JPEG/WebP 转换、尺寸调整；裁剪待开发 |
| TOOL-IMAGE-002 | EXIF 查看/清除、OCR | 未实现 | 重依赖按需加载 |
| TOOL-PDF-001 | PDF 合并、拆分、页面提取、排序、删除、旋转 | 部分实现 | `/tools/pdf-tools/` 合并、提取、重排、删除（排除页码）、旋转；拆为多个文件待开发 |
| TOOL-PDF-002 | PDF 转图片、图片转 PDF、页码、水印 | 未实现 | |
| TOOL-PDF-003 | PDF 压缩、文本提取 | 未实现 | 按实际能力评估 |
| TOOL-FILE-001 | ZIP 打包/解压、文件重命名、文件大小计算 | 未实现 | |
| TOOL-FILE-002 | Excel/CSV 转换与 CSV 预览 | 未实现 | |
| TOOL-TEXT-001 | 字数统计、去重、排序、批量替换 | 部分实现 | `/tools/text-tools/` 字符/字数/行数统计、去重、排序、去空行；批量替换待开发 |
| TOOL-TEXT-002 | Markdown 编辑预览、表格生成 | 未实现 | |
| TOOL-OFFICE-001 | 二维码生成及识别 | 部分实现 | `/tools/qr-generator/` 本地生成与 PNG 下载；二维码识别待开发 |
| TOOL-OFFICE-002 | 日期/工作日、单位换算、百分比、随机选择 | 未实现 | |
| TOOL-BUSINESS-001 | 利润、报价、毛利率与成本加价率 | 部分实现 | `/tools/profit-calculator/` 报价、利润、毛利率、加价率；待验收 |
| TOOL-BUSINESS-002 | ROI/ROAS、转化率、广告盈亏平衡及获客成本 | 部分实现 | `/tools/marketing-calculator/` ROAS、贡献利润口径 ROI、获客成本及盈亏平衡 ROAS；转化率待开发 |
| TOOL-BUSINESS-003 | CBM、体积重量、装箱数量、集装箱装载估算 | 部分实现 | `/tools/cbm-calculator/` CBM 和体积重量；装箱估算待开发 |
| TOOL-BUSINESS-004 | 国际时区/会议规划、电话区号、汇率、英制公制 | 未实现 | 汇率须注明来源及时间；单位换算复用 TOOL-OFFICE-002 |

## 知识、订阅及辅助栏目

| 编号 | 功能 | 状态 | 实现位置或说明 |
| --- | --- | --- | --- |
| KNOWLEDGE-001 | 跨栏目统一主题、关联文章/工具/提示词/Skills/资源 | 部分实现 | `/topics/` 按现有博客分类关联工具、AI 提示词与 Skills；更细粒度统一标签尚未完成 |
| KNOWLEDGE-002 | 反向链接、跨栏目链接预览、专题索引及学习路径 | 部分实现 | `/topics/` 系列学习路径及分类索引，复用 BLOG-006；反向链接、跨栏目链接预览待开发 |
| KNOWLEDGE-003 | 知识笔记、术语库、术语解释 | 未实现 | 可先复用 Content Collections |
| KNOWLEDGE-004 | 学习进度、阅读清单、交互案例、练习答案、实操检查清单及个人笔记 | 部分实现 | 专题学习页复用 BLOG-007 已读记录，显示系列完成进度；练习、笔记、检查清单待开发 |
| KNOWLEDGE-005 | 模板及公开下载中心 | 未实现 | 与现有公开资源共享索引 |
| SUBSCRIBE-001 | 全站最新动态、新内容标识、更新筛选 | 部分实现 | 双语 `/updates/` 依据内容真实记录日期汇总博客、提示词、资源更新及分类筛选；工具/项目版本记录未纳入 |
| SUBSCRIBE-002 | 全站 RSS、分类 RSS、OPML | 部分实现 | BLOG-016 双语博客 RSS；新增 `/updates/rss.xml` 双语综合 RSS 及 subscriptions.opml；细分类 RSS 待开发 |
| SUBSCRIBE-003 | 网站功能更新日志、项目版本日志 | 部分实现 | 项目已有开发轨迹或历史内容；统一展示待建设 |
| CORE-004 | 实验室、Now、Uses 等辅助栏目 | 未实现 | 内容有实际价值再建设 |

## 维护规则

- 新增、修改或移除功能前查阅本清单，并核对相关代码；已有能力优先复用。
- 同一功能只保留一个主要记录；跨栏目使用时引用其编号。
- 功能完成时，在同一提交或 PR 更新对应记录的状态、范围和代码位置。只标记实际完成的范围；必要时注明限制。
- 未能确定状态时标为待核实，不凭功能名称或 UI 截图判断完整实现。
- 路线图仅记录建设顺序和依赖，不复制本清单。不需要额外系统、脚本、数据库、逐项签字或重复验证。
