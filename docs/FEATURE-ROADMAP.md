# Licat 网站功能完善路线图

功能的名称、状态、代码位置统一见 [FEATURES.md](FEATURES.md)。本文件只维护建设顺序及专项范围，不重复维护功能状态。以下为两轮调研去重后的候选开发范围，已有功能优先优化和复用；不是要求一次性上线所有工具。

| 专项 | 优先级 | 建设范围（对应功能编号） |
| --- | --- | --- |
| SITE-00 | P0 | 建立并维护功能清单、路线图及开发规则 |
| SITE-01 | P0 | 全站公共交互：NAV-002、UI-002～007、FEEDBACK-001；优先复用博客菜单和阅读组件 |
| SITE-02 | P0 | 全站搜索与快捷命令：SEARCH-001～003；评估 Pagefind 或现有静态索引 |
| SITE-03 | P0 | 个人空间、收藏、访问历史、设置：USER-001～005；兼容现有博客和资源数据 |
| SITE-04 | P0 | 工具目录、工具页面布局及通用操作：TOOL-001～003 |
| SITE-05 | P1 | AI 与 SEO 工具：TOOL-AI、TOOL-SEO；与 PROMPT-003、AGENT-003 共用 |
| SITE-06 | P1 | 开发及 UI 设计工具：TOOL-DEV、TOOL-DESIGN |
| SITE-07 | P1 | 图片、PDF、文件工具：TOOL-IMAGE、TOOL-PDF、TOOL-FILE |
| SITE-08 | P1 | 文本、办公、外贸商业工具：TOOL-TEXT、TOOL-OFFICE、TOOL-BUSINESS |
| SITE-09 | P1 | 提示词工作台：PROMPT-003～005 |
| SITE-10 | P1 | Agent Skills 资源库：SKILL-002～004 |
| SITE-11 | P1 | 资源导航与个人书签：RESOURCE-005～007 |
| SITE-12 | P1 | 项目展示、文档、演示、发行入口：PROJECT-004～005 |
| SITE-13 | P1 | AI Agent 公开内容访问：AGENT-002～004；保留 AGENT-001 |
| SITE-14 | P2 | 知识关联、学习、笔记、模板：KNOWLEDGE-001～005、BLOG-017 |
| SITE-15 | P2 | 最新动态、RSS、辅助栏目：SUBSCRIBE-001～003、CORE-002～004 |
| SITE-16 | P2 | 首页功能整合、PWA：HOME-004、PWA-001；PWA-002 后续按需评估 |

P0：共享基础；P1：主要功能；P2：进一步完善。SITE-01～04 先提供必要公共接口，其他专项可按实际依赖并行。不要为了分工而制造框架或空壳功能。

## 首批建议

先做全站搜索、收藏与最近访问、统一操作体验以及工具中心。工具优先选择高频、可在浏览器完成的 JSON 格式化、SEO 页面优化、字符统计、图片处理、二维码、PDF 合并拆分、UTM、报价利润计算等。之后结合实际用途增加其他候选工具；每项工具完成后直接更新功能清单。

## 参考项目

| 参考 | 借鉴内容 |
| --- | --- |
| [Simon Willison's Tools](https://tools.simonwillison.net/) | 轻量工具目录与更新发现 |
| [Pagefind](https://pagefind.app/) | 静态全文检索 |
| [Quartz](https://quartz.jzhao.xyz/) | 内容关联与链接预览 |
| [IT Tools](https://github.com/CorentinTh/it-tools) | 开发工具集合 |
| [CyberChef](https://github.com/gchq/CyberChef) | 本地转换、预设和配置分享 |
| [OneNav](https://github.com/helloxz/onenav) | 资源收藏与导航 |
| [Squoosh](https://github.com/GoogleChromeLabs/squoosh) | 图片本地处理 |
| [pdf-lib](https://github.com/Hopding/pdf-lib)、[PDF.js](https://github.com/mozilla/pdf.js) | PDF 修改、渲染与预览 |
| [Stirling-PDF](https://github.com/Stirling-Tools/Stirling-PDF) | PDF 工具设计参考 |
| [Mermaid](https://github.com/mermaid-js/mermaid) | 流程图与架构图 |
| [Excalidraw](https://github.com/excalidraw/excalidraw) | 白板体验参考 |
| [Astro Starlight](https://starlight.astro.build/) | 文档导航与阅读体验 |
| [Agent Skills](https://agentskills.io/) | 技能目录与规范 |
| [MDN Playground](https://developer.mozilla.org/en-US/play) | 文档结合交互示例 |

参考功能设计不等于引入整个项目。采用现成代码或依赖前核对兼容性及许可证。

## 建设边界

继续使用现有 Astro 静态架构与发布流程；中英文同步，URL 稳定，重依赖按工具页面加载。优先浏览器本地处理、现有组件和数据源。暂不建设用户注册/登录、自建 AI 聊天、云盘、积分签到、复杂社区、知识图谱数据库、独立搜索服务器、统一工具后端、复杂工作流、独立 App；评论、推送、跨设备同步等有明确需求再评估。

清单维护只使用 Markdown；无需额外数据库、管理页面、同步程序或定期审计。功能代码完成时同步更新对应记录即可。

## 当前执行进度

- SITE-00～04：首批已合并至 main（#158～162），现有检查通过，自动部署成功；线上访问环境未核验。
- SITE-05～08：新增 15 款工具（共 19 款），PR #163 检查通过并合并；部署状态待核对。剩余工具见功能清单。
- SITE-09、10、13：提示词工作台接入、草稿保存、Skills 站内详情、文件获取及公开索引入口已编写，待验收。
- SITE-11～12：资源收藏 HTML 书签导入导出、独立项目代码复制已编写；其余功能保留规划。
- SITE-14～16：学习专题、已读进度、更新页/RSS/OPML、首页快捷入口、工具区基础 PWA 已编写，待验收；其他候选功能仍在功能清单中。
- 最新整合检查发现博客移动目录锚点跳转失败；已针对点击行为补充明确的锚点定位，不扩大修改范围。
- 下一步：统一验收并发布首轮成果，核对实际上线状态。后续按清单优先完善未完成的高频功能。
