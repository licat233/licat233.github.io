---
name: design-liquid-glass-ui
description: Design, prototype, implement, and visually validate restrained Liquid Glass interfaces for websites and web apps. Use when asked for glassmorphism, frosted/translucent navigation, glass cards, glass buttons, optical edge highlights, brand-based color palettes, or improving an existing glass UI. Guides crystal-clear optical layering, role-based minimal blur, pinned scenic backgrounds, text contrast, brand palettes, single-surface geometry, nested corner radii, responsive QA, visual approval, and safe deployment; does not grant code or deployment permissions. Includes native glass infographic reconstruction, quiet neutral carriers, and responsive SVG-to-DOM auditing, contrast-first text repairs without whitening glass, and one shared page background.
version: 1.8.0
author: Enterprise AI Office
metadata:
  hermes:
    tags: [design, frontend, ui, glass]
---

# Liquid Glass UI — Evidence → Visual Approval → Implementation → Browser QA

Use this Skill for **glass material and visual systems**, not as permission to redesign a site.
Be bilingual (中文 / English) as requested. Respect existing design tokens, page structure,
brand assets, permissions, and tooling. The procedure is portable across agents; tool names
and repo paths below are illustrative.

## Crystal Clear material — Licat approved direction

For Licat, the required material is **Crystal Clear Liquid Glass (晶莹剔透)**, inspired by iOS 27 clear glass, **not frosted glass or milky Glassmorphism**. This requirement supersedes earlier Licat case-study frost settings where they conflict. For other projects, honor their approved material direction.

- Preserve environmental color, scenery detail and texture through the glass body. Use minimal role-based blur; do not imitate glass by whitening the entire face.
- Create optical depth with localized directional specular reflection, a bright upper-left bevel, subtle opposite edge darkness/reflection and restrained state-dependent light spill. Avoid hard dark outlines, neon halos, uniform white gradients and unnecessary continuous animation.
- Use existing shared materials and one coherent lighting direction. Light theme emphasizes clarity and reflection; dark theme emphasizes optical depth. Preserve readable text, control contrast and accessibility fallbacks.
- Licat starts with light tint 12/20/32%, dark 14/24/36%, blur 2/4/7px for thin/regular/thick; calibrate against actual rendered scenery. These are website settings, not Apple specifications. The approved switch is the state-lighting reference.
- **Visual rejection:** milky whitening, opaque plastic appearance or substantial backdrop-detail loss fails the material requirement even if functionality passes. Verify real rendered examples in both themes; do not equate code tests with visual approval.

### Licat semantic color

Follow Apple HIG color roles rather than copying OS color values: use readable neutral ink, reserve vivid accent for primary actions and active marks, keep selected navigation optically clear, and distinguish disabled by subdued color and absent glow. Reuse --color-* tokens in the shared theme. Preserve the four-state switch inversion and approved optical lighting. Evaluate 4.5:1 ordinary text, 3:1 large text and essential control marks on the rendered background; do not whiten the entire glass surface to correct contrast.

### Single-edge input focus / 输入控件单层焦点

For text, search, password, number, textarea and select, express interaction through the existing contour: neutral 1px at rest, a continuous 2px accent edge on pointer and keyboard focus, and semantic danger color for confirmed invalid values. Keep the same size, radius and clear recessed glass. Use a 1px border plus a flush 1px inset of the same color (or an equivalent single-edge implementation); never combine a colored border with an offset outline, detached ring or glow. Keep transitions short (150–200ms), respect reduced motion, and use a visible inset system Highlight outline in forced colors. Generic focus styles must defer to specialized fields. Inspect the actual rendered contour, not merely whether focus is technically present.

文本、搜索、密码、数字、多行输入及下拉框只保留一圈连续边缘：默认中性细边，鼠标或键盘聚焦时原位加粗，确认错误时使用语义化危险色。保持尺寸、圆角和晶莹剔透的内凹材质不变。禁止间隔式双层描边、外扩光环、发光或缩放。焦点必须清晰可辨，支持高对比模式及减少动态效果。全局焦点规则不得覆盖公共输入控件的专用样式。

### Nested corner radii / 相邻嵌套圆角

When two visible rounded contours are visually nested, preserve the layout, colors,
border widths, padding and component dimensions. Adjust only the inner radius.
Use the actual rendered outer radius `R > 0`, outer border thickness `S`,
clear inset/padding `P` between that border and the inner element's outer edge,
and `d = S + P`. Include any intervening spacing in P. Let `B` be the
inner component's established standalone radius, not its previously corrected
nested radius. Measure in consistent CSS pixel units.

相邻可见圆角形成嵌套关系时，保持布局、颜色、描边、内间距和组件尺寸，
只调整需要匹配的内圆角。R 为实际外圆角，S 为外描边厚度，P 为外描边
内侧至内组件外缘的实际净间距（含中间间隔），d = S + P；B 为内组件独立
使用时的基础圆角，不得用已经修正过的嵌套圆角反复计算。统一使用 CSS 像素。

Apply the following project design rule / 执行以下项目设计规则：

| Distance / 距离 | Inner radius / 内圆角 r |
|---|---|
| `0 <= d <= 0.5R` | `R - d` |
| `0.5R < d <= 1.25R` | `0.5R` |
| `1.25R < d < 2R` | `0.5R + (B - 0.5R) * (d - 1.25R) / (0.75R)` |
| `d >= 2R` | `B` |

Examples / 示例（px）: R=16, S=1, P=6 gives r=9; R=16, S=1, P=16
gives r=8; R=16, S=1, P=24, B=15 gives r≈10.92; at d=32,
r returns to B=15.

- Apply to genuinely adjacent nested contours, not every descendant of a card.
  Preserve deliberate standalone pills, circles, badges, switch/slider parts
  and passive optical layers of the same surface. For an asymmetric inset,
  inspect the relevant adjacent corner; do not average unrelated gaps or
  invent a concentric relationship. For pills, use the rendered effective
  radius rather than a CSS sentinel such as 999px when measuring.
- Reuse existing radius tokens and scoped CSS; use responsive values where
  actual inset changes. Do not add runtime measurement scripts just to
  calculate known static geometry.
- Compare rendered before/after values for R, S, P and r at relevant desktop
  and mobile widths and both themes. Check that layout, dimensions, colors
  and borders are unchanged; label screenshots or clearly identified
  geometric diagrams with the measurements. Do not claim untested states pass.

- 只处理视觉上真正相邻的嵌套轮廓，不对卡片内所有后代元素机械套用。
  保留独立胶囊、圆形、徽章、开关与滑块部件，以及同一玻璃表面的被动光学层。
  非对称间距按实际相邻角判断，不平均无关间距；测量胶囊时使用实际有效圆角，
  不直接使用 CSS 中的 999px 等占位值。
- 优先复用既有圆角变量和局部 CSS，响应式间距变化时对应调整内圆角。
  已知的静态尺寸无需额外引入运行时测量脚本。
- 对比相关桌面端、移动端和浅深色主题的实际渲染参数，标注修改前后
  R、描边 S、内间距 P 与 r，确保布局、尺寸、颜色、描边不变。
  使用实拍网页截图或明确标为示意图的几何对比；未测试状态不得声称通过。

This is the Licat project convention, not an official Apple HIG formula.
这是 Licat 项目的设计规范，不是 Apple 官方圆角计算公式。

## Entry conditions

- The request explicitly concerns glass, translucent surfaces, material aesthetics,
  or a design system intended to produce such effects.
- If this is an existing site: collect the URL/source, authorized workspace, active
  branch, existing visual baselines, current color tokens, supported browsers, and
  explicit scope. Check for concurrent changes before any write.
- If this is a new design: collect logo/brand identity, audience, page hierarchy,
  interaction needs, accessibility target, and output medium (mockup or working UI).
- Confirm whether the user authorized **color redesign**, **layout/content changes**,
  and **production deployment** independently. Permission for one does not imply others.
- Missing browser, repository, or publishing access is a blocker for those claims;
  never simulate a successful test or release.

## Non-negotiable design lessons

1. **Backdrop makes the material**: provide coherent light, colour, and depth *behind*
   glass before increasing surface blur. Over-white backgrounds erase translucency.
2. **Brand hue is an accent, not a compulsory full-page wash**: distinguish logo colour,
   environment/background colours, semantic UI states, glass material, and readable text.
   Do not anchor on an agent's favorite hue.
3. **Show colours to humans**: provide visible swatches, preferably a real-page preview,
   with role labels and HEX values. Seek user approval before implementing a major
   palette change when the workflow calls for approval.
4. **Use a material hierarchy without sacrificing transparency**: clearer glass
   for navigation/selected controls; quieter transparent materials for dense
   content, with legibility primarily supplied by foreground ink. Keep images
   sharp. Do not apply blur to every section, image, paragraph, or card.
5. **Light must be coherent**: use one dominant highlight direction, thin rim/reflection,
   restrained bottom edge, soft shadow, and modest hover/pressed states.
   Neither cyan neon nor full-page blue/purple glow is a synonym for Apple-like glass.
6. **Evidence beats adjectives**: compare before/after screenshots at real viewports,
   both languages and themes where applicable. Fix overlap, unreadable text,
   unexpected card transforms, image loading, and layout bugs before delivery.
7. **Material hierarchy includes quiet carriers**: a large infographic
   canvas may be near-colourless while inner cards own the clear glass rim.
   Do not add a competing second optical stack around them.
8. **Diagnose opaque images before glassifying**: a painted SVG shown as an
   image cannot become separate backdrop-sampling cards through outer blur.
   Edit the SVG for transparency; convert semantic nodes to HTML/CSS only
   when independent lenses, themes, responsive text or motion need them.
9. **Inventory all interactive controls when full-site glass is requested**:
   buttons, CTA, icon controls, selection, language/theme switch, FAQ
   toggles, menu triggers, dialog close, hover/focus/pressed/disabled.
   Design ONE family with distinct contrast-oriented material roles;
   do not paint every button with the same transparent alpha.
10. **A scrollbar is not a normal DOM glass element**: native
    scrollbar colour and thumb styling may be glass-inspired, but
    true optical refraction is not guaranteed, especially with
    platform overlay scrollbars. Never replace native scrolling
    merely to create a glass decoration.
11. **Do not mistake polish for completion**: Git commit, Pages deployment and
   actual asset loading are separate checks. Invalidate versioned CSS/JS URL on
   static sites after a change; do not disable all browser caching.
12. **Readability never authorizes whitening the glass**: when copy is hard to
   read, repair the real computed text colour, muted ink, typography and
   composite contrast FIRST. Do not raise card fill opacity or add opaque white
   panels as an agent shortcut. Preserve approved blur, transparent surface,
   edge light, rim and spatial hierarchy; user-requested accessibility
   fallbacks are a separate, explicitly scoped exception.
13. **One page, one environment when requested**: body (or one global layer)
   owns the ambient scene and sections become transparent layout regions.
   Never clear card materials or meaningful optical pseudo-elements while
   removing chapter-specific painted gradients.

## Reproducing the approved optical look (start here for a Demo recreation)

For a request to **match the user's clear Apple-like glass Demo**, read
`references/optical-implementation.md` *before* choosing CSS opacity or blur.
That reference is the portable **one-positioned-surface / three-passive-layers**
recipe, with optional SVG, moderate frost and tiny theme-aware text edge
shadow. Numeric settings are case-tuned starting points, not universal rules.

1. Establish a *real* environment behind glass. Smooth gradients alone did
   **not** reproduce the source Demo's optical character. Reuse existing
   optimized, appropriately licensed photography when that suits the site.
2. Material order: **backdrop sampling** (`z=0`) → **neutral tint**
   (`z=1`) → **thin specular rim** (`z=2`) → **semantic content** (`z>=3`).
   The *single visible glass card* must own the border, radius,
   `position:relative` and clipping. All optics are non-interactive.
3. Calibrate against a *real* browser screenshot in this order: too-white
   fog → too-clear material → moderate frost → contrast → edge refinement.
   A 22% white wash looked foggy; reducing to ~6.5% went too far. The
   accepted *case-specific* range was ~12%/2.35px (light), ~11%/2.1px
   (dark) and a simplified ~1.8px mobile path.
4. Small white or dark text-edge shadows can separate glyphs from scenic
   detail, but **do not count as contrast compliance**. Verify foreground
   contrast on bright/dark composites; change text ink before considering any
   environmental or material adjustment. Only explicit accessibility modes
   or approved redesigns may introduce opaque content fallbacks.
5. SVG edge filters (the case used large-card displacement scale 32) are
   *optional*. CSS filter ≠ universal physical backdrop refraction. Check
   actual browser output and turn expensive SVG off on repeated mobile cards.
6. For a fixed full-page scene, consider a `body::before` fixed layer with
   `100svh` and one reused image (rather than unreliable mobile
   `background-attachment:fixed`). Test its pixels across scroll while
   hiding moving content *without collapsing scroll height*.
7. Never ship double glass borders: inspect each optical child's
   `getBoundingClientRect()` against the **actual bordered surface's padding
   box**. A missing `position:relative` on a milestone inner card created
   a visible second frame, later fixed without rewriting the HTML.

Review `references/portfolio-case-study.md` for the rejection/acceptance
history, reusable debugging decisions, and documented local/live QA.
This workflow is **inspired by** Apple, not a claim of pixel-identical native
Liquid Glass or universal Safari/GPU support.

Apple's Liquid Glass guidance prioritizes a distinct *control/navigation* layer.
Website content panels may use subtler glass-inspired standard materials if readable.
See `references/material-and-color.md` before setting opacity or choosing a palette.

## Mandatory contrast-first repair for existing glass

Read [contrast-first glass and unified page backgrounds](references/contrast-first-glass.md)
BEFORE changing opacity, blur or card background in response to complaints
about text readability. The default rule is **change the text colour, not the
glass background** (优先修改文字颜色，禁止把玻璃改成白底). Recheck
normal/composited light/dark contrast and preserve glass tokens, borders
and edge layers. If a shared full-page background is requested, replace
section-painted backgrounds without clearing the independent glass cards.
Accessibility preferences may use explicit scoped opaque fallbacks.

## EAO information-diagram material case (read when applicable)

See [native glass diagrams](references/eao-native-diagrams.md) for the
observed rejected blue-grey board, almost-colourless outer carrier,
independently layered inner nodes, SVG-versus-DOM decision, bilingual
text parity, mobile infographic-hide rules and visual approval gates.
These are site-specific observations, not reusable brand values.
A passing browser test does not constitute the user's aesthetic approval.

## Whole-site glass controls and native scrollbar

For a request to turn EVERY button into glass, read
[glass controls and native scrollbars](references/glass-controls-scrollbars.md).
Inventory all actual interactive elements (not just Hero/nav), apply one
consistent tokenized material family with role-based opacity/contrast,
and preserve keyboard/focus/selected/destructive semantics. Do not
misrepresent the native scrollbar as a true backdrop-filter glass
surface: use a tested glass-inspired thumb and browser-native fallbacks.

## Choose the scope first / 先确认改动范围

- **Local fix:** Use the approved material and existing tokens. Change the affected component and check the actual result in representative affected contexts. For a single input edge or nested corner, do not create palette variants, an approval round, or a full-site screenshot matrix.
- **Shared material or new visual direction:** Use the full workflow below. Expand QA to the pages, themes, viewports, or locales affected by the shared change. Pause for visual approval only when requested or required by the project.

局部修复沿用已批准材质，只在有代表性的实际页面检查改动。新视觉方向或共享材质变更才进入下方完整流程；是否暂停审阅按用户和项目的实际要求执行。

## Full workflow — shared material or new design

**A. Audit & reference study (read only)**
- Inspect live design and markup/CSS/JS, component inventory, colour roles, images,
  motion library, Grid/Flex transforms, dark theme, media rules, cache versions.
- Save baseline desktop/tablet/mobile screenshots. When screenshots use lazy loading,
  scroll to trigger images and wait for loading before capturing.
- Review reputable colour/material guidance and inspect upstream open-source demos;
  check license and browser/CPU/GPU costs. Do **not** copy external code blindly.
- Decide whether glass is needed at all. Too much glass can harm comprehension.

**B. Colour direction & visual approval**
- Extract logo colour from supplied assets when allowed. Mark sampled colours as
  *observed from the provided asset*, not an unverified official brand standard.
- Develop 2–3 *distinct* environmental directions, with role-labelled real swatches,
  page excerpts in at least one realistic viewport, and plausible dark-mode variants.
- Pick the direction based on brand coherence, contrast, legibility and visual rhythm.
  If user asks for approval, stop at this gate; do not patch production.
- Treat generated images as moodboards, not proof of existing UI functionality or
  a source of replacement marketing copy, product imagery or screenshots.

**C. Design system**
- Specify **environment** (background, coloured light, neutral), **material** (subtle,
  regular, emphasized), **semantic UI** (primary, hover, selected, focus, error),
  **content** (text, separator) separately. Use semantic variables, not raw one-off
  rgba in every component. Aim for the smallest viable token set.
- Use an almost neutral glass tint against purposeful background colours. Distinguish
  light and dark themes. Prefer a single direction of rim light.
- Treat transparent surface + actual backdrop = composited final colour. Validate
  foreground contrast against *worst-case composite*, not bare HEX swatches.
  For unreadable text, change foreground ink first; do NOT solve it by turning
  an existing glass panel into a solid white container.
- See `references/material-and-color.md`.

**Diagram-specific scope guard**
- Preserve the original SVG text in every locale, icon meaning and
  connector order before replacing any painted infographic with live DOM.
- Never treat a faint, colourless organizing surface as another prominent
  glass card; check nested backdrop sampling in the browser.
- Check old mobile media rules that may still hide the converted diagram.

**D. Implement minimally**
- First reuse existing CSS architecture; do not add React, WebGL, a new framework,
  or another animation runtime merely for a marketing page.
- Prefer CSS gradients + semi-transparent fills, `backdrop-filter`, fine borders,
  top/inset highlights, restrained shadows and transitions. Edge refraction
  (SVG displacement or shader) is opt-in, rare, budgeted, and must not distort
  readable content or product screenshots. Consult the precise optical-layer
  pattern and fallback in `references/optical-implementation.md`.
- Keep component layout and animation transforms independent. In particular, never
  let reveal animations overwrite Grid-card transforms or hide untriggered sections.
- For language/theme segmented controls, **current state is the current page/state**,
  not the destination link. Use `aria-current="page"` for current language and keep
  the active option visible on mobile.
- Use `prefers-reduced-motion`, `prefers-reduced-transparency` (where supported),
  `prefers-contrast`, `forced-colors`, visible keyboard focus, and no-filter fallback.
- Reference starter patterns in `references/css-patterns.md`. Adapt to real selectors.

**Material QA additions**
- Distinguish the parent carrier from the independently positioned
  rim/filter/tint of every semantic child card.
- Compare SVG originals with new DOM text/structure, mobile reflow and
  arrow meaning for all supported languages.

**Control coverage & scrollbar QA**
- Audit every button role and focus/hover/pressed/current/disabled state
  across desktop/mobile and both themes. Improve CTA text ink first;
  separately approved solid action controls are not a justification for
  turning translucent glass information cards opaque.
- Scrollbar cosmetic styling is optional; check actual OS overlay and
  always-visible states, Firefox/Chrome/Safari differences, forced
  colours, keyboard scrolling and native touch. Never force custom
  scrolling to manufacture an optical scrollbar.

**E. QA & release gate**
- Check at least 1440, 1024, 768, 390, 360 px where site warrants it;
  all supported language routes, light/dark, hover, focus, FAQ/dialog, links,
  sticky nav, images, lazy loading, contrast, overflow and reduced motion.
- Compare positioned glass-layer rectangles with each component border/padding
  box; verify exactly one rim, timeline dots and icon/number geometry.
- For existing-glass readability fixes, compare optical materials before/after:
  card background alpha, filter, rim, pseudo-layers and screenshot pixels must
  not change merely to improve text colour. Test text ink on the full composite.
- For fixed scenes, isolate background pixels and compare scroll positions at
  stable viewport dimensions (not screenshots with moving cards).
- Test from a real local browser; capture *after* screenshots and review by eye.
  A successful CSS edit or generated visual does not count as UI acceptance.
- If authorized to deploy: fetch latest remote, protect concurrent work,
  commit isolated changes, run repo checks, push without force, wait for deploy,
  inspect live CSS URL and computed styles in a fresh browser.
  Preserve production canonical/hreflang and indexability when promoting from
  a noindex preview; do not leak Demo-only routes or theme storage keys.
- Do not state success for untested Safari, unsupported reduced-transparency flags,
  or unmeasured GPU performance. Report limits.
- Use `references/qa-and-case-study.md` for acceptance evidence and lessons.

## Output contract

For a local fix, state the change and the affected behavior checked. Mention a limitation only if it affects acceptance or release.

For concept work: swatch *visuals*, design rationale, realistic page preview, variants,
trade-offs, and an approval question. For implementation: changed components,
tokens/material strategy, untouched content/assets, screenshots/QA facts,
accessibility and performance limitations, commit, deployment status and rollback.
Always distinguish **CSS simulated edge depth** from **actual optical refraction**.

## Boundaries

A Skill is **instruction**, not filesystem/network/deploy authority. Respect Profile
tool constraints and existing company guards. Don't read secrets, change OAuth,
install dependencies, mutate unrelated components, or silently grant agent permissions.
Company-owned source editing must be explicitly authorized; autonomously learned
procedures must follow the existing Profile-local `learned-*` guard. External examples
are references, not company SOPs. Do not write process explanations into page content.
