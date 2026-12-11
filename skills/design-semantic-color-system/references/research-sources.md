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

Licat application: keep the existing Crystal Clear material intact. Use semantic foreground and stroke roles by default; recolor a dedicated semantic fill only when that specific scope is authorized. Never change glass tint, alpha/opacity, blur, refraction, or optical edges.

## Apple Human Interface Guidelines — Dark Mode

https://developer.apple.com/design/human-interface-guidelines/dark-mode

Adopted:
- Dark-mode colors are not simply inverted light-mode colors.
- Foreground and background roles should adapt to the appearance.
- Use theme-aware semantic colors.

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
4. Keep most of the interface neutral; use saturated color for deliberate meaning. / 大部分界面保持中性，鲜艳颜色只用于明确语义。
5. Verify real contrast and never rely on color alone. / 检查实际对比度，不依赖颜色单独传达信息。
6. Adapt conventions to the product, industry, culture, and audience instead of copying a universal palette. / 根据产品、行业、文化和受众调整惯例，不照搬所谓通用色板。

The sources agree on the role-based approach, but they do not define one universal color-to-meaning mapping for every product. The final palette must be based on the project's own semantics and users. / 各来源认同按角色管理颜色的方法，但并没有为所有产品规定一套普遍适用的“颜色—含义”映射。最终色板必须根据项目自身语义和用户确定。
