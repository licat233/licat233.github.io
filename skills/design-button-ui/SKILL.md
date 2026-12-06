---
name: design-button-ui
description: Design, implement, and review consistent website buttons, icon buttons, action hierarchies, toolbars, and related controls. Use when adding features, reducing button clutter, standardizing a design system, improving toolbars or responsive layouts, or auditing tooltips, accessibility, and interaction states. Prioritize content, clear actions, existing components, and compact layouts; adapt the Licat baseline to the target project.
metadata:
  author: Licat
  version: "1.1.0"
---

# Design Button UI / 按钮与操作控件设计

Design for the user's task, not the number of available features. A function does not automatically deserve a bordered rectangular button. Keep the content prominent, important actions clear, ordinary controls lightweight, and navigation simple.

以用户实际任务为出发点，而不是按功能数量堆叠按钮。新增功能不等于新增矩形按钮。内容优先，操作分级，控件最小化。统一设计语言，不强制所有页面采用同一布局。

## 1. Start with the existing site / 先了解现有网站

Inspect the relevant page, design tokens, shared controls, icon library, localization, and existing behavior. Determine the primary user task and the relative importance of each action. Reuse mature components; extend only missing reusable capabilities. Preserve authorized scope, business logic, and existing work. Do not introduce a framework, decorative motion, or a parallel design system.

先检查相关页面、设计变量、公共组件、图标库、多语言与现有功能。明确用户主要任务及每项操作的重要程度。优先复用成熟组件，只补齐确实缺失的公共能力；不得扩大授权范围、改变业务逻辑或重复造轮子。

## 2. Action hierarchy / 操作层级

| Role / 层级 | Appearance / 外观 | Examples / 示例 |
| --- | --- | --- |
| L1 Primary / 核心 | Accent emphasis / 主题色强调 | Download a Skill, copy full prompt, run or submit / 下载 Skill、复制完整提示词、运行、提交 |
| L2 Secondary / 重要辅助 | Shared subtle fill or outline / 统一轻量填充或描边 | Copy for AI, source, template / 复制给 AI、源码、模板 |
| L3 Ghost / 通用 | Transparent at rest / 默认透明 | Favorite, share, local copy, print, settings / 收藏、分享、局部复制、打印、设置 |
| L4 Text / 导航 | Text link or lightweight text control / 文字链接或轻量文字操作 | Back, view all, previous/next / 返回、查看全部、上下篇 |
| Destructive / 危险操作 | Clear warning semantics / 明确警示语义 | Delete or clear data / 删除、清除数据 |

Normally use no more than one primary action per action group; reading pages may have none. Destructive is a semantic variant, not another mandatory level. Use project accent and state tokens rather than copying colors from another site. Choose a single shared Secondary treatment; do not let each page invent its own.

同组原则上最多一个 Primary，阅读页面可以没有。危险操作是独立语义变体，不是第五个必设层级。使用项目主题色及状态变量，Secondary 的具体样式由公共组件统一决定。

## 3. Size and spacing / 尺寸与间距

The following is the Licat reference scale, not an industry mandate. Preserve an established project scale where it works; do not force a commercial, mobile, or desktop design to copy Licat.

下表为 Licat 的设计基准，并非行业强制标准。用于其他项目时，应结合现有设计体系、目标用户及交互环境调整。

| Token / 属性 | Small | Default | Large |
| --- | --- | --- | --- |
| Height / 高度 | 32px | 36px | 44px |
| Font / 字号 | 13px | 14px | 15px |
| Weight / 字重 | 500 | 500 | 500 |
| Icon / 图标 | 16px | 18px | 20px |
| Horizontal padding / 水平内边距 | 10px | 12px | 16px |
| Icon-label gap / 图文间距 | 6px | 6px | 8px |

- Icon-only controls use the corresponding square size. Licat independent mobile controls have at least 44×44 CSS px actual hit targets; never overlap neighboring targets. Compact code-copy or anchor exceptions must still meet applicable WCAG target-size requirements. / 纯图标按钮复用正方形尺寸；Licat 移动端独立控件实际触控区域至少 44×44 CSS px，不与相邻控件重叠；局部紧凑例外仍需满足适用的 WCAG 目标尺寸要求。
- Reuse shared radii, fonts, and tokens. Dense icon gap 4px, ordinary button gap 8px, group gap 16px, toolbar padding 4–8px. Same-level controls in a group align and share height. / 复用圆角及字体变量；紧凑图标间距 4px，普通按钮组 8px，不同组 16px，工具栏内边距 4–8px；同组同级等高对齐。
- Prefer single-line labels and intrinsic width. If space runs out, regroup, wrap groups responsively, or move low-frequency actions into a labeled menu. Never squeeze text or truncate essential labels. / 文字优先单行，宽度自适应；空间不足时调整分组、响应式换行或收纳低频操作，不压缩字体或截断必要文案。

## 4. Choose the right control / 选择正确的控件

| Task / 任务 | Control / 控件 |
| --- | --- |
| Execute an action / 执行操作 | Native button / 原生按钮 |
| Navigate or link directly to a file / 页面导航或直接文件链接 | Semantic link / 语义链接 |
| Toggle an immediate preference / 即时偏好开关 | Switch / 开关 |
| Choose an exclusive view / 互斥视图切换 | Tabs, radio or segmented control / 选项卡、单选或分段控件 |
| Select a value or sort order / 值与排序 | Select / 下拉选择 |
| Select multiple filters / 多项筛选 | Checkbox / 复选框 |

Keep native keyboard behavior and appropriate semantics. Existing tabs, chips, pagination, form fields, and other specialized controls do not need to mimic ordinary button dimensions. / 保留原生键盘操作及正确语义；专用控件不强制套用普通按钮规格。

Use a consistent icon for each familiar operation: favorite, share, search, copy link, local copy, print, expand, close, scroll to top, theme, and more. Retain visible labels for unfamiliar or consequential actions: Copy for AI, Copy full prompt, Download full Skill, Run, Convert, Delete all. Filters, settings, Markdown, and read-aloud may be icon-plus-text or menu items depending on context.

收藏、分享、搜索、复制链接、局部复制、打印、放大、关闭、回到顶部、主题切换及更多操作优先使用统一图标库。复制给 AI、复制完整提示词、下载完整 Skill、运行、转换、批量删除等保留明确文字。筛选、设置、Markdown、朗读根据场景选用图文或文字菜单。不要为了节省空间而强制图标化。

## 5. Put actions next to their targets / 操作就近

| Context / 场景 | Preferred placement / 推荐位置 |
| --- | --- |
| Code or file / 代码、文件 | Copy at code block edge; download on file row / 代码块边缘复制、文件行下载 |
| Tool input/output / 工具输入输出 | Paste/clear beside input; copy/export beside output / 输入旁粘贴清空、输出旁复制导出 |
| Content card / 内容卡片 | Favorite at card corner; avoid redundant detail button if title already links / 收藏放卡片边角，标题已可跳转则避免重复详情按钮 |
| Listing / 列表 | Search, filtering, sorting and view switch grouped together / 搜索、筛选、排序、视图集中 |
| Form/dialog / 表单、弹窗 | Submit at form end; close at top; confirm/cancel at bottom / 表单末尾提交、顶部关闭、底部确认取消 |
| Reading / 阅读 | Separate compact reading actions from the article body / 紧凑阅读工具与正文分离 |

Do not nest interactive controls. Keep frequent actions visible; move only low-frequency functions to menus. Remove duplicate entrances only when the remaining entrance preserves discoverability and usability.

不嵌套交互元素；高频操作直接可见，低频操作可放入更多菜单。只在保留的入口仍然易发现、易使用时删除重复入口。

## 6. Tooltip and accessibility / 提示与无障碍

Every icon-only button MUST have a shared localized tooltip and an independent accurate accessible name, including keyboard focus. Never rely only on the native title attribute.

所有纯图标按钮必须具备统一的多语言 Tooltip 及准确的独立无障碍名称，不能只依赖原生 title。

- Hover delay around 300ms; show on keyboard focus, dismiss on Escape or when pointer/focus leaves the relevant area. Keep the tooltip hoverable and persistent while appropriate; avoid covering controls and prevent viewport collisions. Tooltip content is noninteractive. / 悬停延迟约 300ms，键盘聚焦时可见，Esc 或移出、失焦时关闭；提示可悬停并在适当时保持显示，避免遮挡与超出屏幕，不放交互元素。
- Never require a mobile user to long-press to understand an unfamiliar action; show a label or a labeled menu instead. / 移动端陌生操作提供可见文字或文字菜单，不要求长按才能理解。
- Toggle buttons use stable accessible names plus aria-pressed or appropriate native state semantics. Tooltip may describe the next action, such as Favorite / Remove favorite. / 切换按钮保持稳定无障碍名称，用 aria-pressed 等传达状态，提示可随当前可执行动作变化。
- Use localized labels, tooltips, and accessible names in all supported languages. / 所有支持语言同步维护按钮文字、提示和无障碍名称。

## 7. States, materials and feedback / 状态、材质与反馈

Distinguish default, hover, pressed, selected, keyboard focus, disabled and loading. Keep geometry stable; a disabled action must not respond, and a loading action must prevent duplicate execution. Use visible keyboard focus, including forced-colors support; short functional transitions around 120–180ms respect reduced-motion settings.

明确区分默认、悬停、按压、选中、键盘焦点、禁用、加载状态。状态变化不改变布局；禁用不可操作，加载防止重复执行。键盘焦点清晰，支持 forced-colors；功能性过渡约 120–180ms，尊重减少动态效果。

Ordinary text contrast at least 4.5:1 (large text 3:1); meaningful control marks, essential boundaries and state indicators at least 3:1 where applicable. Check actual composited light/dark backgrounds, including images or video. Do not confuse active with disabled or rely on color alone for essential state information.

普通文字对比度至少 4.5:1（大字 3:1），适用的功能图标、必要边界及状态标识至少 3:1；检查实际合成背景。激活态与禁用态清楚区分，不仅依赖颜色传达必要状态。

Default auxiliary controls to transparent backgrounds; avoid redundant borders, shadows and optical layers. Glass is optional, not a universal design requirement. For Licat, preserve Crystal Clear Liquid Glass: a shared toolbar container may carry material while its ordinary child controls remain quiet; isolated controls use existing material only when justified by legibility. Never whiten the backdrop as a shortcut.

辅助按钮默认透明，减少不必要的边框、阴影及材质叠加。玻璃不是通用强制风格。Licat 保留通透玻璃设计，工具栏可用一个公共材质容器，内部控件保持轻量，独立控件按实际可读性使用共享材质，不以泛白代替光学质感。

Reflect state directly for favorites or view switches, use local success feedback for copying, and use the existing Toast when an additional notification is needed. Report errors clearly. Confirm genuinely destructive operations according to their consequences. Avoid duplicate feedback.

收藏及视图切换优先直接反映状态，复制使用局部反馈，需要额外通知时复用已有 Toast；失败明确提示。按实际后果确认危险操作，避免重复反馈。

## 8. Implement and review / 实施与验收

1. Inspect the affected components and actual rendered page; identify clutter, unclear hierarchy, ambiguous icons, duplicated actions and inaccessible controls. / 检查相关组件及真实页面，找出按钮堆叠、层级混乱、图标歧义、重复操作和无障碍问题。
2. Choose the correct control, role, placement and visible label for each action. Use the existing shared Button/IconButton/Tooltip capabilities, tokens and icons; no new component merely to rename a variant. Page CSS owns content layout, not generic button appearance. / 确定控件类型、层级、位置及文字；复用公共 Button/IconButton/Tooltip、变量和图标，不为命名另造组件。
3. Implement only the authorized changes; preserve behavior, routes, content, and existing workflows. Update the existing component catalogue when shared controls change. / 仅修改授权范围，保留功能、路径、内容及现有工作流程；公共控件改变时同步组件展示页。
4. Check relevant actual desktop/mobile layouts, supported languages and themes, long labels, keyboard focus, tooltips, selected/disabled/loading states, feedback, target sizes and overlap. Run the project's necessary build and checks once; do not equate a successful build with visual acceptance. / 检查受影响页面桌面与移动端、多语言、主题、长文字、焦点、提示、状态、反馈、触控尺寸及遮挡；进行必要构建与检查，不将构建成功等同视觉合格。
5. Report actual outcomes and any unverified items. No additional audit system, redundant UI framework or unnecessary approval gates. / 汇报真实结果及未验证事项，不另建审计系统，不引入多余框架或审批环节。

### Licat application / Licat 使用规则

- Blog: reading is the primary task; no obligatory primary button. Keep reading tools separate from the article body. / 博客以阅读为主，不强设主按钮，工具与正文分离。
- Prompts: prioritize copying the full prompt; distinguish it from Copy for AI, which produces learning or application instructions. / 提示词优先复制原文，区分生成学习或使用指令的“复制给 AI”。
- Skills: emphasize only real download/use actions; do not invent download packages. / Skills 优先真实可用的下载或使用入口，不虚构下载包。
- Projects/resources: content-first cards and lightweight auxiliary controls. / 项目、资源卡片突出内容，辅助操作轻量化。
- Live tools: no unnecessary Run button if the output already updates automatically. / 实时工具不额外添加无意义的运行按钮。
- Floating toolbar: preserve approved placement and visibility; do not cover Hero, content or other controls. / 悬浮工具栏保留现有位置与显隐规则，不遮挡 Hero、正文及其他控件。

For changes to Licat itself, [the repository UI guide](https://github.com/licat233/licat233.github.io/blob/main/astro/UI-GUIDE.md) is the authoritative project specification. For other projects, adapt the principles to their existing design system instead of copying Licat's style. / Licat 项目以仓库 UI 规范为准；其他项目借鉴方法，不照搬网站风格。

## References / 参考资料

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — contrast, focus and target size / 对比度、焦点及目标尺寸
- [WAI-ARIA button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/) and [tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) — semantics and keyboard interaction / 语义与键盘交互
- [NN/g: Icon Usability](https://www.nngroup.com/articles/icon-usability/) — icon recognition and labels / 图标识别与标签
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) — action hierarchy and interaction guidance / 操作层级与交互参考

Author / 作者: [Licat](https://licat.xyz/)
