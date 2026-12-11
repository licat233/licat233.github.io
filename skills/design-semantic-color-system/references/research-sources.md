# Research sources and adopted principles / 研究来源与采用原则

Research checked: 2026-12-11. Prefer official design-system and W3C documentation. This file records the principles adopted by this Skill; it does not copy another system's palette or token values. / 研究日期：2026-12-11。优先采用官方设计系统和 W3C 文档。本文件记录本 Skill 采用的原则，不复制其他设计系统的色板或变量值。

## Apple Human Interface Guidelines — Color

https://developer.apple.com/design/human-interface-guidelines/color

Adopted:
- Use color to communicate brand, continuity, status, feedback, and relationships.
- Use semantic/dynamic roles rather than treating colors as fixed hex values.
- Do not rely on color alone; pair it with labels or glyphs.
- Consider cultural interpretation. Red may mean danger in some contexts and positive movement in others.
- Keep Liquid Glass largely neutral; reserve colored glass fills for meaningful emphasis such as a primary action or status indicator.
- When a colored fill is used, choose readable symbols/text and test the content behind the glass.

Licat application: keep the existing Crystal Clear material intact. Use semantic foreground and stroke roles by default; recolor a dedicated semantic fill only when that specific scope is authorized. Never change glass tint, alpha/opacity, blur, refraction, or optical edges. Keep the structural interface neutral-led, but do not mistake this for a small fixed palette: purposeful category and data colors can be varied while glass controls and ordinary structure remain restrained. Apple's advice to apply color sparingly to Liquid Glass is guidance about the material/control layer, not a universal four-color limit for all content.

## Apple Human Interface Guidelines — Dark Mode

https://developer.apple.com/design/human-interface-guidelines/dark-mode

Adopted:
- Dark-mode colors are not simply inverted light-mode colors.
- Foreground and background roles should adapt to the appearance.
- Use theme-aware semantic colors.

## Apple Human Interface Guidelines — Materials

https://developer.apple.com/design/human-interface-guidelines/materials

Adopted:
- Materials establish hierarchy between foreground controls and the content/background behind them.
- Liquid Glass is a distinct functional layer; standard materials serve other kinds of visual grouping in Apple's platform guidance.
- Materials let environmental color pass through, so the surrounding content affects the final appearance and legibility.
- Use Liquid Glass effects with intention rather than applying them indiscriminately.

Licat application: this is Apple platform guidance, not a requirement to copy Apple's native layer model into the website. Licat's approved Crystal Clear Liquid Glass system remains the implementation authority. The transferable lesson is to preserve material identity and hierarchy while allowing meaningful content color to remain visible.

## Apple Human Interface Guidelines — Design Principles

https://developer.apple.com/design/human-interface-guidelines/design-principles/

Adopted:
- Keep visual and interaction patterns consistent after establishing them.
- Simplicity is not the same as minimalism; include what the experience needs while maintaining clear hierarchy.
- Treat craft as an ongoing practice of deliberate decisions and iteration.

Licat application: brand recognition should come from a coherent visual grammar—material, geometry, corner-radius family, component proportions, typography, spacing, iconography, and interaction—not from restricting the interface to a tiny set of hues.

## Apple Human Interface Guidelines — Layout

https://developer.apple.com/design/human-interface-guidelines/layout

Adopted:
- Establish hierarchy through order, alignment, grouping, and deliberate use of space.
- Keep layout relationships familiar and consistent as the interface adapts to different sizes and contexts.

Licat application: color is one layer of hierarchy, not a substitute for layout, spacing, component geometry, or typography.

## Atlassian Design System — Color

https://atlassian.design/guidelines/product/foundations/color/

Adopted:
- Distinguish neutral, brand, information, success, warning, danger, discovery, accent, inverse, and input roles.
- Neutral colors handle most text, backgrounds, and shapes; saturated colors are used intentionally.
- Accent colors are for categorization without inherent semantic meaning.
- Separate role, emphasis, and interaction state.
- Use different emphasis levels for subtle and strong treatments.

## Atlassian Design System — Design Tokens

https://atlassian.design/foundations/tokens/design-tokens/

Adopted:
- Tokens are named, reusable decisions that map to theme-specific values.
- Token names describe purpose, property, role, emphasis, and sometimes state.
- Select tokens by meaning, not merely by visual similarity.
- A theme changes token values without changing their semantic role.

## IBM Carbon Design System — Color

https://www.carbondesignsystem.com/building-blocks/foundations/color/overview

Adopted:
- Neutral colors dominate the interface and organize information hierarchy.
- A core brand color can consistently identify primary actions.
- Tokens define roles; themes supply the values for those roles.
- Interaction states such as hover, selected, and focus should be designed deliberately.
- Light and dark themes use different neutral layering and values.

## Adobe Spectrum — Design Tokens

https://spectrum.adobe.com/page/design-tokens/

Adopted:
- Encode meaning in tokens such as positive, negative, informative, and accent.
- Separate semantic intent from the raw color value.
- Use role-based names to improve reuse and reduce ambiguity.

## Material Design 3 — Color Roles

https://m3.material.io/styles/color/roles

Adopted:
- Use paired roles such as primary/on-primary and surface/on-surface.
- Keep accent, surface, error, and outline roles distinct.
- Tokenize roles and pair foreground/background values intentionally.

## Radix Colors — Palette Composition and Scale

https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale
https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette

Adopted:
- A color scale should support distinct use cases for subtle surfaces, hover/selected states, borders, solid accents, and readable text.
- Separate semantic scales from brand scales.
- Use neutral ramps for text and interface structure.
- Common error/success/warning/info hue pairings are useful conventions, but context still matters.

## W3C — WCAG 2.2

https://www.w3.org/TR/WCAG22/
https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

Adopted normative criteria:
- SC 1.4.1 Use of Color: color is not the only visual means of communicating information, action, response, or distinction.
- SC 1.4.3 Contrast (Minimum): ordinary text requires 4.5:1; large text requires 3:1.
- SC 1.4.11 Non-text Contrast: visual information needed to identify UI components, states, or meaningful graphics requires 3:1 against adjacent colors, where the criterion applies.

## Apple Human Interface Guidelines — Branding; WWDC26 brand identity

https://developer.apple.com/design/human-interface-guidelines/branding
https://developer.apple.com/videos/play/wwdc2026/251/

Adopted: distinguish the interface chrome from expressive content; place brand-color moments where they support content, action, status or feedback; account for the content visible through glass. Apple's platform-specific material implementation is not a prescription to change Licat's web materials.

## IBM Carbon Design System — Typography and color placement

https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview
https://www.carbondesignsystem.com/building-blocks/foundations/color/overview
https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines

Adopted: rely on typography and neutral text for reading hierarchy; reserve chromatic accents for useful emphasis and distinguish functional icon roles from expressive content identifiers.

## Surface and foreground pairing / 表面色与前景配对

Apple, Atlassian, Material 3, Radix, and Adobe all describe color roles that apply to surfaces/fills as well as foreground content. A robust semantic system therefore needs both:
- A surface role that says what a filled area means (brand, information, success, warning, danger, selected, inverse).
- A paired foreground role that says which text/icon color is readable on that surface (for example, on-brand or on-success).

This does not mean recoloring every panel. Use neutral surfaces for ordinary content, subtle semantic fills for state containers, and strong colored fills only for deliberate emphasis. On Licat, semantic fills are a separately authorized color decision; the existing glass material remains protected.

## Research synthesis / 研究结论

Across these systems, the common pattern is consistent:

1. Assign a semantic role before choosing a hue. / 先确定语义角色，再选择色相。
2. Keep brand, neutral, status, category, and data-visualization colors separate. / 区分品牌、中性、状态、分类和数据可视化颜色。
3. Name reusable tokens by purpose and map them to light/dark values. / 按用途命名可复用变量，并分别映射浅色、深色值。
4. Keep the structural interface neutral-led without treating neutrality as a ban on color. / 以中性色组织界面，但不把中性主导误解为禁止彩色表达。
5. Allow a broad palette when real content roles need it; control hierarchy through area, saturation, lightness, contrast, and placement rather than an arbitrary hue count. / 真实内容需要时允许丰富色彩；通过面积、饱和度、明度、对比度和位置管理层级，而不是人为限制色相数量。
6. Keep material, geometry, corner-radius family, typography, spacing, iconography, and interaction patterns consistent as colors vary. / 颜色变化时，材质、几何形态、圆角体系、字体、间距、图标和交互方式保持统一。
7. Verify real contrast and never rely on color alone. / 检查实际对比度，不依赖颜色单独传达信息。
8. Adapt conventions to the product, industry, culture, and audience instead of copying a universal palette. / 根据产品、行业、文化和受众调整惯例，不照搬所谓通用色板。

The sources agree on the role-based approach, but they do not define one universal color-to-meaning mapping for every product. The final palette must be based on the project's own semantics and users. / 各来源认同按角色管理颜色的方法，但并没有为所有产品规定一套普遍适用的“颜色—含义”映射。最终色板必须根据项目自身语义和用户确定。

### Placement synthesis / 用色位置结论

Licat's application of these sources is a design synthesis, not a claim that Apple or IBM mandates the same placement for every web interface. Separate functional chrome from expressive content, choose an appropriate color carrier, keep normal reading titles neutral by default, and assess the combined visual emphasis of the full page. Allow exceptions for actual editorial focus, meaning, and data relationships. / Licat 将这些来源提炼为自身设计方法，并不声称 Apple 或 IBM 对所有网页规定统一的着色位置。区分功能界面与内容表达，选定合适的色彩载体，普通阅读标题默认中性，并审视整页的综合色彩权重；允许实际编辑焦点、内容语义和数据关系所需的例外。

### Expressive typography / 表现性文字

Apple's [Color HIG](https://developer.apple.com/design/human-interface-guidelines/color) includes visionOS guidance favoring color on bold text and larger areas. Its [Typography HIG](https://developer.apple.com/design/human-interface-guidelines/typography) emphasizes legibility and appropriate typographic hierarchy. These are platform-specific guidelines, not a universal instruction to color headings on websites. Licat's transferable lesson is to consider large, bold text as a natural color carrier rather than limiting expression to tiny accents. The four headline treatments in the placement guide are Licat design options, not claims that Apple mandates them. / Apple 的颜色指南在 visionOS 场景中建议优先将颜色用于粗体文字和较大区域，字体指南强调可读性与恰当的文字层级。这些是具体平台的设计建议，并非网站标题必须着色的通用命令。Licat 借鉴的原则是：把大字号、粗字重文字视作自然的色彩载体，不将色彩表达限制在细小点缀上。色彩位置指南中的四种标题处理为 Licat 自身设计选项，不是 Apple 的强制规定。

### Gradient color design / 渐变色设计

- Apple [SF Symbols HIG](https://developer.apple.com/design/human-interface-guidelines/sf-symbols/) and [What's new in SF Symbols 7 (WWDC25)](https://developer.apple.com/videos/play/wwdc2025/337/): gradient rendering can derive smooth transitions from one source color. Licat adopts the principle of using controlled tonal changes for dimension, rather than requiring multiple hues. / Apple SF Symbols 7 支持从单一源色生成平滑渐变。Licat 借鉴的是通过受控色调变化增加层次，而非必须组合多个色相。
- MDN [Using CSS gradients](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Images/Using_gradients) and [linear-gradient()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/linear-gradient): use stops, interpolation hints, direction and optional interpolation color spaces to control the transition. / 通过色标、插值提示、方向及可选颜色空间控制过渡。
- MDN [background-clip](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background-clip) and existing WCAG 2.2 references: evaluate actual text contrast and maintain legible fallback for clipped text. / 检查实际文字对比度，为裁剪渐变文字保留可读回退。

The gradient families and placement recommendations in [Gradient color design](gradient-color-design.md) are Licat's own design synthesis. They do not represent universal Apple mandates or permission to alter the approved glass material. / 渐变色设计指南中的类型及位置建议属于 Licat 自身设计方法，不代表 Apple 的通用强制规定，也不授权修改既有玻璃材质。
