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
- Card: use regular/ultra-thin/thick according to hierarchy; disable live blur for dense repeated cards. Use semantic links or articles; do not nest links or glass surfaces unnecessarily. Button: glass/primary/quiet; icon-only buttons need accessible labels. Native controls retain their keyboard behavior.
- Animation: use the CSS interaction states for functional feedback. `assets/ui-motion.js` uses the existing vendored GSAP + ScrollTrigger and opts in via data-ui-motion. Assemble, unfold, path are reusable spatial recipes; choose motion by content meaning, leave ordinary reading static, and preserve custom narrative scenes. Load GSAP only on pages that actually use these recipes. Honor reduced motion.
- New UI changes follow both skills in the repository. Extend shared components rather than copying selectors into each section. Keep content-specific geometry separate from material and state styles.

- Dialogs use the same three-layer GlassSurface as cards and buttons, not a solid background panel. All Button variants use the shared optical structure; the primary action uses accent-tinted glass and quiet controls use restrained optics. Native inputs remain legible recessed controls. Do not bypass the material for floating dialogs or action controls.

- 背景视频保留可辨识的景物与运动细节：常规页面浅色遮罩 30%、深色遮罩 50%，首帧和视频使用同一遮罩。优先通过前景文字和局部材质保证可读性，不以高不透明度全屏遮罩掩盖场景；系统辅助功能模式保留原有回退。 / Keep the scenic video visible; use foreground ink and local materials rather than an opaque full-page wash. Match poster and video tint. Preserve accessibility fallbacks.

- UI library contrast: use its semantic ink/body/muted/accent tokens, not independent weak gray or browser-default placeholder colors. Normal/secondary/placeholder text ≥4.5:1; large text ≥3:1; meaningful control boundaries and state indicators ≥3:1. Check the composited result over bright and dark video frames and interactive states. Preserve the existing page video tint; use local material hierarchy where foreground ink alone is insufficient. Disabled controls remain distinguishable. Moving glass actors use the thicker translucent material without live backdrop sampling to keep transformed surfaces stable.

- 交互控件不得仅保留 HTML 默认外观或使用 accent-color 作为设计。Choice 使用原生输入与独立玻璃视觉层；Field 使用内凹表面；Range、Progress 使用定制轨道及透镜；Tabs、Menu、Accordion 使用同一光学材质及状态。浏览器不支持自定义 select picker 时保留原生选项菜单，关闭状态仍为定制外观。展示页按组件展示可操作示例与禁用、选中状态，不将未实现的状态当作完成。 / Keep native semantics with custom optical controls, role-based materials and real interactive examples. Customizable select is progressive enhancement with a native picker fallback.

- Design system showcase must itself use shared Card/GlassSurface for visible panel carriers (index, intro, section headings, token samples and motion captions). Local page CSS owns layout and navigation state only; do not create flat translucent panel backgrounds in place of the shared optical stack.

- Tabs selection reuses the header navigation convex glass indicator (same material, rim, reflection, ink and sliding easing), not a separate blue-filled or dark-bordered selected button.

- Four material roles: raised glass (all button variants, slider and switch thumbs), container glass (cards, dialogs, menus and notices), recessed glass (fields and tracks with readable boundaries), and selected glass (reuse the navigation selection lens). Never use a recessed-control outline for a floating surface. Quiet buttons retain the optical layers; only explicitly requested dense/static surfaces may omit live backdrop sampling. Native check/radio marks keep solid-enough contrast; disabled controls keep the same rim.

- Select: native form semantics, fixed single-line trigger (44px), one custom right-aligned chevron with a fixed center; opening only rotates it. Suppress the built-in picker icon when using customizable select. Match picker surfaces to floating glass menus, use navigation-style selection and an explicit checkmark; preserve native picker fallback where customization is unsupported.

- Text fields, search, textarea and select focus illuminate one edge with a soft optical glow. Keyboard focus strengthens the same edge using an inset outline; do not stack an external focus outline and a colored border. Focus must not alter control geometry or container material. Retain forced-colors focus.

- The design-system index uses the same convex selection material as header navigation, tabs and pressed buttons. Selected text and icons inherit the shared active ink; hover must not introduce a dark control outline.

- Choice: checkbox and radio retain a neutral convex glass lens when selected. Use a separate high-contrast check or luminous center gem instead of a solid accent-filled outer ring. Switch retains the same rim and reverses track/thumb lightness with state: light off (light/dark), light on (dark/light), dark off (dark/light), dark on (light/dark). Use separate switch colors; maintain contrast and animate the thumb position and both colors together. Focus strengthens one inset edge; disabled controls preserve shape and legible labels.

- 普通内容卡片统一使用 Card，包括首页入口、文章推荐及资源合集。栏目 CSS 只负责网格、内容和间距；不得覆盖 Card 的背景、三层光学材质、边框、阴影或选中/悬浮反馈。密集资源目录沿用近视口模糊策略，独立叙事场景保留专属运动设计。 / Use Card for ordinary content cards, including home shortcuts, article recommendations and collections. Section CSS owns layout only; card optics and interaction states belong to the shared component.

- Switch optical lighting: directional upper-left specular reflection, subtle opposite-edge caustic and local light spill on activation. The dark-theme light on-track gets a stronger soft ice-blue halo; off/disabled remain quiet. Preserve the approved four-state palette and thumb contrast. No perpetual glow animation or extra backdrop filters. Suppress decorative spill in high-contrast/reduced-transparency modes.


## Crystal Clear Liquid Glass / 晶莹剔透型液态玻璃

本站采用 iOS 27 通透型 Liquid Glass 为视觉参考，而非磨砂玻璃或传统 Glassmorphism。玻璃主体保留环境色与背景纹理，光集中在上左边缘与对侧反射处。禁止以大面积白色、灰色遮罩或强模糊代替光学质感。浅色突出晶莹与反射，深色突出光学层次；激活态适度散射光，禁用态克制。既有开关的四态配色与光效保持不变。

Use the shared crystal tokens in portfolio-liquid-glass.css: thin, regular, thick tints and selection/reflection/shadow. Default light tint 12/20/32%, dark 14/24/36%; blur 2/4/7px. These are Licat starting values, not Apple implementation parameters. Keep actual composited contrast and system accessibility fallbacks. Ordinary card and control material changes belong in shared CSS, not local page overrides. If the rendered material looks milky or loses scenic texture, it fails visual acceptance even when functional checks pass.

### Crystal Clear semantic color
Use the --color-* roles in portfolio-liquid-glass.css as the single source for page ink, component ink, links/focus, selected labels, action fill/on-accent, disabled and feedback colors. Neutral glass stays clear. Reserve saturated blue for primary actions, active switches and selected marks; selected navigation retains its shared lens. Switch keeps the approved light/dark inversion and local optical glow, with a brighter active blue. Keep text at 4.5:1 (large text 3:1), essential control marks at 3:1, based on composited backgrounds. These are Licat colors inspired by Apple HIG, not Apple system values.
