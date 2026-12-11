# Licat UI 规范 / UI guidelines

常规栏目与详情页继承 `BaseLayout.astro`，使用 `site-standard-page` 和 `assets/site-layout.css`。
首页与独立项目保留自己的内容布局；网站公共导航、页脚仍复用现有组件。
Normal sections and detail pages inherit BaseLayout and the shared layout stylesheet. Keep the homepage and independent project layouts intact.

- 不在栏目 CSS 里重新设置导航安全间距、面包屑或页脚；公共页脚由 BaseLayout 输出，首页与独立项目已有的 SiteFooter 实例保留。 / One shared navigation clearance, breadcrumb and footer; no duplicate section overrides.
- 页头使用 `site-page-heading`、`site-page-lead`；同级 H1、边距、内容宽度与移动端规则一致。长文章可保留舒适的正文阅读宽度。 / Use the shared heading and lead classes. Reading columns may be narrower.
- 浅底深字、深底浅字，正文与辅助文字在实际合成背景上的对比度至少 4.5:1（大字 3:1）；不要依赖文字阴影弥补低对比度。动态背景下优先使用高对比度文字与局部材质，禁止用大面积白色遮罩掩盖背景。 / Text contrast ≥4.5:1 (large text ≥3:1) against the composited background; prefer readable ink and local material treatment, never a broad milky wash.
- 优先复用现有 GlassSurface、主题变量、控件、焦点与交互状态；禁止为同类功能另造组件。 / Reuse existing components, theme tokens and interaction states.
- 网格使用等宽列、min-width:0，文本可换行；封面按比例填充，Logo 与技术图完整显示。 / Equal grid columns, wrap text, cover photos without distortion; contain logos and diagrams.
- 检查桌面和手机、中文和英文、浅色和深色，包含长标题、搜索、操作反馈、悬浮元素遮挡和键盘焦点。 / Check desktop/mobile, both languages and themes, long text, feedback, overlay collisions and keyboard focus.
- 不增加不必要的动画、运行时依赖或阻塞 LCP 的资源；仅修改任务所需部分。 / No unnecessary animation, dependencies or render-blocking assets.

## Shared component library / 公共组件库

- `src/components/ui/` is the shared Astro component source; `src/styles/ui.css` reuses the Open Props scale and existing theme with semantic component ink and material tokens. Use Card (GlassSurface), Button, Badge, Field, Choice, Accordion, Dialog, Notice, Progress, Grid and MotionScene before writing new equivalents.
- 实际组件示例 / Live components: `/design-system/`, `/en/design-system/`. The footer links to the catalogue. It renders the production components, not mock copies.
- Card: use regular/ultra-thin/thick according to hierarchy; disable live blur for dense repeated cards. Use semantic links or articles; do not nest links or glass surfaces unnecessarily. Button: use existing variants mapped to the action-control roles below; icon-only buttons require localized tooltips and accessible labels. Native controls retain their keyboard behavior.
- Animation: use the CSS interaction states for functional feedback. `assets/ui-motion.js` uses the existing vendored GSAP + ScrollTrigger and opts in via data-ui-motion. Assemble, unfold, path are reusable spatial recipes; choose motion by content meaning, leave ordinary reading static, and preserve custom narrative scenes. Load GSAP only on pages that actually use these recipes. Honor reduced motion.
- New UI changes follow both skills in the repository. Extend shared components rather than copying selectors into each section. Keep content-specific geometry separate from material and state styles.

- Dialogs use the same three-layer GlassSurface as cards and buttons, not a solid background panel. Raised buttons reuse the shared optical structure; primary actions use clear accent emphasis. Ordinary quiet actions may be transparent at rest, as specified below. Native inputs remain legible recessed controls. Preserve the shared material for floating dialogs.

- 背景视频保留可辨识的景物与运动细节：常规页面浅色遮罩 30%、深色遮罩 50%，首帧和视频使用同一遮罩。优先通过前景文字和局部材质保证可读性，不以高不透明度全屏遮罩掩盖场景；系统辅助功能模式保留原有回退。 / Keep the scenic video visible; use foreground ink and local materials rather than an opaque full-page wash. Match poster and video tint. Preserve accessibility fallbacks.

- UI library contrast: use its semantic ink/body/muted/accent tokens, not independent weak gray or browser-default placeholder colors. Normal/secondary/placeholder text ≥4.5:1; large text ≥3:1; meaningful control boundaries and state indicators ≥3:1. Check the composited result over bright and dark video frames and interactive states. Preserve the existing page video tint; use local material hierarchy where foreground ink alone is insufficient. Disabled controls remain distinguishable. Moving glass actors use the thicker translucent material without live backdrop sampling to keep transformed surfaces stable.

- 交互控件不得仅保留 HTML 默认外观或使用 accent-color 作为设计。Choice 使用原生输入与独立玻璃视觉层；Field 使用内凹表面；Range、Progress 使用定制轨道及透镜；Tabs、Menu、Accordion 使用同一光学材质及状态。浏览器不支持自定义 select picker 时保留原生选项菜单，关闭状态仍为定制外观。展示页按组件展示可操作示例与禁用、选中状态，不将未实现的状态当作完成。 / Keep native semantics with custom optical controls, role-based materials and real interactive examples. Customizable select is progressive enhancement with a native picker fallback.

- Design system showcase must itself use shared Card/GlassSurface for visible panel carriers (index, intro, section headings, token samples and motion captions). Local page CSS owns layout and navigation state only; do not create flat translucent panel backgrounds in place of the shared optical stack.

- Tabs selection reuses the header navigation convex glass indicator (same material, rim, reflection, ink and sliding easing), not a separate blue-filled or dark-bordered selected button.

- Four material roles: raised glass (raised button variants, slider and switch thumbs), container glass (cards, dialogs, menus and notices), recessed glass (fields and tracks with readable boundaries), and selected glass (reuse the navigation selection lens). Never use a recessed-control outline for a floating surface. Quiet controls in tool groups follow the transparent-at-rest action-control rule below; avoid unnecessary independent optical layers and live backdrop sampling. Native check/radio marks keep solid-enough contrast; disabled controls keep the same rim.

- Select: native form semantics, fixed single-line trigger (44px), one custom right-aligned chevron with a fixed center; opening only rotates it. Suppress the built-in picker icon when using customizable select. Match picker surfaces to floating glass menus, use navigation-style selection and an explicit checkmark; preserve native picker fallback where customization is unsupported.

- Text, search, password, number, textarea and select fields use one continuous contour: a neutral 1px border at rest, a contiguous 2px accent edge on pointer or keyboard focus (1px border + 1px flush inset), and the danger color for explicit or user-validated errors. No offset outline, detached ring, halo, scaling or layout shift. Retain clear recessed glass, shared radii, a short 160ms color transition and reduced-motion support. In forced colors, use a visible inset system Highlight outline. Generic focus rules must not override specialized field styles. / 输入控件只保留一圈连续轮廓：默认中性细边，聚焦原位加粗，错误使用危险色；禁止外扩双层描边和发光。保留内凹玻璃、统一圆角及可辨认的键盘焦点。

- The design-system index uses the same convex selection material as header navigation, tabs and pressed buttons. Selected text and icons inherit the shared active ink; hover must not introduce a dark control outline.

- Choice: checkbox and radio retain a neutral convex glass lens when selected. Use a separate high-contrast check or luminous center gem instead of a solid accent-filled outer ring. Switch retains the same rim and reverses track/thumb lightness with state: light off (light/dark), light on (dark/light), dark off (dark/light), dark on (light/dark). Use separate switch colors; maintain contrast and animate the thumb position and both colors together. Focus strengthens one inset edge; disabled controls preserve shape and legible labels.

- 普通内容卡片统一使用 Card，包括首页入口、文章推荐及资源合集。栏目 CSS 只负责网格、内容和间距；不得覆盖 Card 的背景、三层光学材质、边框、阴影或选中/悬浮反馈。密集资源目录沿用近视口模糊策略，独立叙事场景保留专属运动设计。 / Use Card for ordinary content cards, including home shortcuts, article recommendations and collections. Section CSS owns layout only; card optics and interaction states belong to the shared component.

- Switch optical lighting: directional upper-left specular reflection, subtle opposite-edge caustic and local light spill on activation. The dark-theme light on-track gets a stronger soft ice-blue halo; off/disabled remain quiet. Preserve the approved four-state palette and thumb contrast. No perpetual glow animation or extra backdrop filters. Suppress decorative spill in high-contrast/reduced-transparency modes.


## Crystal Clear Liquid Glass / 晶莹剔透型液态玻璃

本站采用 iOS 27 通透型 Liquid Glass 为视觉参考，而非磨砂玻璃或传统 Glassmorphism。玻璃主体保留环境色与背景纹理，光集中在上左边缘与对侧反射处。禁止以大面积白色、灰色遮罩或强模糊代替光学质感。浅色突出晶莹与反射，深色突出光学层次；激活态适度散射光，禁用态克制。既有开关的四态配色与光效保持不变。

Use the shared crystal tokens in portfolio-liquid-glass.css: thin, regular, thick tints and selection/reflection/shadow. Default light tint 12/20/32%, dark 14/24/36%; blur 2/4/7px. These are Licat starting values, not Apple implementation parameters. Keep actual composited contrast and system accessibility fallbacks. Ordinary card and control material changes belong in shared CSS, not local page overrides. If the rendered material looks milky or loses scenic texture, it fails visual acceptance even when functional checks pass.

### Crystal Clear semantic color
Use the --color-* roles in portfolio-liquid-glass.css as the single source for page ink, component ink, links/focus, selected labels, action fill/on-accent, disabled and feedback colors. Neutral glass stays clear. Reserve saturated blue for primary actions, active switches and selected marks; selected navigation retains its shared lens. Switch keeps the approved light/dark inversion and local optical glow, with a brighter active blue. Keep text at 4.5:1 (large text 3:1), essential control marks at 3:1, based on composited backgrounds. These are Licat colors inspired by Apple HIG, not Apple system values.

## Button and action controls / 按钮与操作控件

**本节为 Licat 专用长期规范（V1.1），适用于所有新增和维护的公共网站 UI。** 内容优先、操作分级、控件最小化；不要求所有页面有主按钮，不照搬商业网站的转化布局。独立演示项目保留自身合理设计，公共导航等仍遵循本站规范。 / This is the ongoing Licat-specific standard. Prioritize content, action hierarchy and minimal visual burden. Independent demos retain their own appropriate design.

### Action hierarchy / 操作层级

| Level | Visual role / 视觉角色 | Usage / 用途 |
| --- | --- | --- |
| L1 Primary | 主题强调色、清晰可读 / accent emphasis | 核心操作：复制完整提示词、下载 Skill、运行工具、提交表单 / copy full prompt, download Skill, run tool, submit |
| L2 Secondary | 统一轻量填充或描边 / shared subtle fill or outline | 重要辅助操作：复制给 AI、查看源码、使用模板 / copy for AI, source, template |
| L3 Ghost | 默认透明、无独立边框或阴影 / transparent at rest | 收藏、分享、局部复制、打印、设置等 / favorite, share, local copy, print, settings |
| L4 Text | 文字链接或轻量文字操作 / text | 返回、查看全部、上下篇 / back, view all, previous/next |
| Destructive | 独立警示语义 / destructive semantic color | 删除、清除历史等，按实际后果确认 / delete or clear, confirm when warranted |

同一区域原则上最多一个 Primary；阅读页可以没有 Primary。Secondary 的填充或描边由公共组件统一确定，不由页面自行选择新样式。现有 glass/primary/quiet API 可兼容映射到语义角色，不为名称另建组件。 / At most one primary per action group by default; reading pages need none. Map existing variants to these roles rather than duplicate components.

### Sizes / 尺寸

| Token | Small | Default | Large |
| --- | --- | --- | --- |
| Height / 高度 | 32px | 36px | 44px |
| Font / 字号 | 13px | 14px | 15px |
| Font weight / 字重 | 500 | 500 | 500 |
| Icon / 图标 | 16px | 18px | 20px |
| Horizontal padding / 水平内边距 | 10px | 12px | 16px |
| Icon-label gap / 图文间距 | 6px | 6px | 8px |

图标按钮复用对应正方形尺寸；移动端独立控件实际触控区域至少 44×44 CSS px，避免触控区域重叠。代码块复制、标题锚点等局部紧凑控件允许更小，但仍满足适用的 WCAG 2.2 目标尺寸要求。圆角复用现有统一设计变量，不按页面另定。 / Square icon buttons reuse these sizes; independent mobile targets are at least 44×44 CSS px. Compact local exceptions must still satisfy applicable WCAG 2.2 target size requirements. Reuse shared radii.
 
紧凑图标组间距 4px，普通按钮组 8px，不同组 16px，工具栏内边距 4–8px；同组同级等高，文字优先单行，宽度随内容。空间不足时调整分组、响应式换行或收纳低频操作，不截断必要文字，不缩小字号硬塞。 / Dense icon gap 4px, normal gap 8px, group gap 16px, toolbar padding 4–8px. Prefer single-line labels; regroup or wrap groups responsively rather than squeeze or truncate.

### Control choice and placement / 控件选择与位置

- 执行操作用 button，导航或直接文件链接用 a；即时偏好用 Switch，互斥视图用 Tabs/Choice 或分段控件，排序用 Select，多选筛选用 Checkbox。保留原生语义与键盘操作。 / Use semantic buttons and links, existing switches, tabs/choices, selects and checkboxes as appropriate.
- 收藏、分享、搜索入口、局部复制、复制链接、打印、放大、关闭、回顶部、主题切换、更多操作优先使用统一图标库中的紧凑图标；网格/列表用分段控件。复制给 AI、复制完整提示词、下载完整 Skill、运行/转换、危险批量删除等保留明确文字。筛选、朗读、设置、Markdown 等根据场景使用图文或文字菜单。 / Common recognizable actions can be icon-only; unfamiliar, core and destructive actions retain clear labels.
- 操作就近：代码复制在代码块、文件下载在文件行、粘贴/清空在输入区、复制/导出在输出区、收藏在卡片或内容工具区、筛选在列表工具区。标题或卡片已有导航入口时避免重复矩形按钮；不嵌套交互元素。 / Place actions next to their target and avoid duplicate or nested interactive controls.
- 博客以阅读为主，操作区与正文分离；Prompts 优先复制原文并区分复制给 AI；Skills 按实际可用下载/使用入口排序；项目及资源卡片突出内容；实时工具不额外添加无意义的运行按钮；悬浮工具栏保留既有位置和显隐策略，不遮挡 Hero、正文和其他控件。 / Reading-first articles, distinct prompt actions, real Skill downloads, content-first cards, no redundant run button for live tools, preserve dock visibility and placement rules.

### Tooltip, states and feedback / 提示、状态与反馈

- 所有纯图标按钮必须具备统一 Tooltip 和准确的独立无障碍名称，支持中英文、Hover 与键盘 Focus；约 300ms 的悬停延迟，移出/失焦或 Esc 可关闭，提示本身可悬停且不遮挡其他操作，自动避免屏幕边缘。不能只依赖 title，Tooltip 不含交互元素；移动端不得依赖 Tooltip 才能理解陌生功能。 / Every icon-only button requires a localized shared tooltip and accessible name, hover and keyboard focus, about 300ms hover delay, dismiss on Escape/leave/blur, hoverable and collision-aware; no interactive tooltip content or title-only implementation.
- 收藏等切换按钮使用稳定的无障碍名称和 aria-pressed（或对应控件语义），可见提示随可执行动作变化；视图选择使用相应选中语义。 / Stable toggle accessible names and appropriate state semantics; visible tooltip may describe the next action.
- Default、Hover、Pressed、Selected、Focus、Disabled、Loading 清晰区分；Hover 轻量反馈，Selected 明确主题色/标记，Disabled 不可操作，Loading 保持原尺寸并防止重复提交。键盘焦点沿用公共可见焦点方案，支持 forced-colors；过渡约 120–180ms，尊重 reduced motion。 / Distinct interaction states, geometry stable, visible keyboard focus and reduced-motion support.
- 状态改变优先直接反映；复制等使用局部反馈；需要额外通知时统一使用现有 Toast，避免重复提示，失败给出明确反馈。 / Prefer direct state or local feedback; use shared Toast when needed, without duplication.
- 文字对比度至少 4.5:1（大字 3:1），必要图标、边界和状态标识 3:1，按实际合成背景检查。 / Check contrast on composited backgrounds.

### Material and maintenance / 材质与维护

普通辅助控件默认透明；工具组可由一个标准玻璃容器承载，不逐个叠加材质、阴影或 live blur。独立悬浮控件及复杂背景可使用适合的共享材质；Primary 使用清晰强调色，保留 Licat Crystal Clear 光学语言，禁止泛白。 / Use shared Crystal Clear material where appropriate, not on every control. Quiet actions within groups are visually transparent at rest; isolated controls may use shared optics for legibility.

复用 src/components/ui/、src/styles/ui.css、现有主题变量和图标库，优先完善 Button、IconButton 能力及 Tooltip，不强制新增组件文件。业务页面只管理内容、功能和布局，不另造按钮外观。现有 Tabs、Chip、分页、Switch 等专用控件不强制套用普通按钮规格。中英文标签和提示同步维护。 / Reuse existing shared components, tokens, icons and localization. Extend existing APIs only as needed; no new UI framework or redundant component system.

实现接口：Button 的 size 为 small/default/large，variant 为 primary/secondary/ghost/text/destructive；旧 glass/quiet 分别兼容映射为 secondary/ghost。图标按钮使用 iconOnly + aria-label；需要不同的操作提示时使用 tooltip 或动态更新 data-tooltip。loading 保留原操作名称。全站提示由 scripts/tooltip.ts 委托处理。 / Use these shared Button props and delegated tooltip; keep toggle names stable.
- 对主题切换等以图标变化表达状态的按钮，使用 `pressedVisual="icon"`，保留 `aria-pressed`，不增加持久选中背景、强调色或边框。默认 `pressedVisual="selection"` 保留收藏等按钮的选中样式。 / Use `pressedVisual="icon"` for icon-changing toggles with no persistent selected tint; keep `aria-pressed`. Other buttons retain the default selection treatment.

新增或修改 UI 时按本节执行；发现同类旧问题在当前任务范围内顺手修正，不无授权扩大整改。公共组件变更同步更新双语 /design-system/ 展示页。必要验收覆盖实际相关页面的桌面/移动端、浅色/深色、中英文、键盘焦点、Tooltip、选中与禁用状态、按钮换行及遮挡；不引入额外审计系统。 / Apply on every relevant change, fix affected existing issues within scope, update the bilingual live catalogue when shared components change, and perform only necessary visual/functional checks.

References / 参考：[WCAG 2.2](https://www.w3.org/TR/WCAG22/), [WAI-ARIA button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/), [NN/g icon usability](https://www.nngroup.com/articles/icon-usability/), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/).
