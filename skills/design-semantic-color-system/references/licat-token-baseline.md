# Licat existing color-token baseline / Licat 现有颜色变量基线

This is a reference for future Licat work. It records existing token names and boundaries; it does not authorize changing them. Always re-read the current repository before implementation because values and consumers may evolve. / 本文件供未来 Licat 任务参考，记录现有变量名称与保护边界，不代表授权修改。实际实施前必须重新读取仓库，确认变量及使用位置没有变化。

## Current source of truth

The portfolio-wide color and material variables are defined in `assets/portfolio-liquid-glass.css`. The shared component aliases are in `astro/src/styles/ui.css`. The project guide is `astro/UI-GUIDE.md`.

## Existing semantic foreground and state roles

The following roles already exist in the portfolio theme:

| Existing token / 现有变量 | Current role / 当前语义 |
| --- | --- |
| `--color-ink-primary` | Primary text / 主文字 |
| `--color-ink-secondary` | Secondary/body text / 次级正文 |
| `--color-ink-muted` | Muted metadata / 辅助文字 |
| `--color-accent` | Brand accent / 品牌强调色 |
| `--color-accent-strong` | Strong brand/interaction accent / 强品牌与交互强调色 |
| `--color-on-accent` | Foreground on the action/accent fill / 强调色前景文字 |
| `--color-selected-ink` | Selected/active foreground paired with action fill / 与操作填充配对的选中前景 |
| `--color-control-border` | Control boundary / 控件边界 |
| `--color-disabled` | Disabled foreground / 禁用前景 |
| `--color-success` | Success state / 成功状态 |
| `--color-warning` | Warning state / 警告状态 |
| `--color-danger` | Danger/error state / 危险与错误状态 |
| `--color-information` | Informational status foreground / 信息状态前景 |
| `--color-focus` | Focus indicator / 焦点指示 |
| `--ui-ink`, `--ui-body`, `--ui-muted`, `--ui-accent`, `--ui-on-accent` | Shared component aliases / 公共组件别名 |
| `--ui-control-line` | Shared control-line alias / 公共控件线条别名 |
| `--ui-line` | General UI line alias / 通用 UI 线条别名 |

The portfolio root tokens currently have light and dark theme mappings. Do not assume a token is suitable for a new role merely because its hue looks close. Inspect its meaning and actual consumers. / Portfolio 根变量目前包含浅色、深色主题映射。不要仅因颜色相近就把变量挪作新用途，必须检查其语义和实际使用位置。

## Dedicated semantic fill tokens / 独立语义填充变量

These existing tokens represent semantic color fills rather than the general Liquid Glass material:

| Token / 变量 | Role / 语义 | Rule / 规则 |
| --- | --- | --- |
| `--color-action-fill` | Primary-action and active-control fill / 主要操作与激活控件填充色 | Used by primary buttons, active switch tracks and progress accents. Preserve by default; recolor only when that action/active-state fill is explicitly in scope. |
| `--color-status-fill` | Shared subtle blue accent tint / 通用淡蓝强调底色 | Currently used for pressed controls, accent badges and notice icons. Despite its name, it is not a complete success/warning/danger surface palette. Preserve by default; do not reuse it for a different status meaning without an explicit role decision. |

When explicitly authorized, change only the dedicated token's color value. Preserve alpha/opacity, dimensions, layer structure, glass optics, and the paired foreground contrast. Shared aliases such as `--ui-primary-bg` and `--ui-action-tint` should continue to reference the source token, not become a second source of truth.

**Current mapping:** the theme provides information, success, warning, and danger foreground tokens. Toast status icons use these shared values in both themes; the generic Notice icon uses the information foreground while retaining the existing blue tint. There is no current shared component requiring per-status surface fills or paired `on-*` foreground tokens, so these are intentionally not added. The existing blue `--color-status-fill` remains a shared accent tint, not a complete status palette. Add a dedicated surface or paired foreground only when a real component requires it, and map/test both themes.

## Tokens outside color-only scope / 不属于纯颜色修改范围的变量

These tokens affect materials or optical appearance. Preserve them during all semantic color work:

- `--color-active-glow`
- `--crystal-thin`, `--crystal-regular`, `--crystal-thick`, `--crystal-reflection`, `--crystal-selection`, `--crystal-selected-shadow`
- `--ui-surface-thin`, `--ui-surface-regular`, `--ui-surface-thick`, `--ui-control-bg`, `--ui-dialog-tint`
- `--apple-glass-border`, `--apple-glass-shadow`, and the glass filter, overlay, specular, lens, and reflection tokens.

Some tokens whose names include "border" or "line" can be optical material edges. Inspect their consumers before changing them. The glass rim and specular edge are protected even though they render as borders. / 部分名称含 border 或 line 的变量可能属于玻璃光学边缘。修改前必须检查实际使用者；即使渲染为边框，玻璃边缘和高光仍受保护。

## Implementation rules / 实施规则

1. Reuse the existing semantic tokens and theme mapping first. / 优先复用现有语义变量和主题映射。
2. Add a missing role only when a real interface need exists and the current tokens cannot represent it clearly. / 只有真实界面需求无法由现有变量表达时才新增角色。
3. Do not rename the current token system or create a second palette. / 不重命名现有变量体系，也不创建第二套色板。
4. In ordinary color-only work, change text, links, icon foregrounds, ordinary separators, component boundaries, and focus colors; change a dedicated semantic fill only when that specific fill change is authorized. / 普通纯颜色任务只修改文字、链接、图标前景、普通分隔线、组件边界和焦点颜色；只有明确授权时才修改独立语义填充色。
5. Never change the general Liquid Glass material, optical rim, glass surface tint, opacity, blur, saturation, reflection, page background, or layout to solve a color issue. / 绝不通过修改通用 Liquid Glass 材质、光学边缘、玻璃表面色调、透明度、模糊、饱和度、反射、页面背景或布局来解决颜色问题。

## Stable visual-language invariants / 稳定的视觉语言约束

Color freedom does not mean visual inconsistency. Licat's identity is carried by the approved Crystal Clear Liquid Glass material, shared corner-radius family, component proportions, typography, spacing, iconography, and interaction language. These remain stable while semantic, category, and data colors can vary as needed. / 色彩自由不等于视觉风格可以随意变化。Licat 的识别特征由已批准的 Crystal Clear Liquid Glass 材质、统一圆角体系、组件比例、字体、间距、图标和交互语言共同建立；语义色、分类色和数据色可以按需变化，但这些基础特征保持稳定。

This color-token baseline does not define geometry. Reuse existing shared radius and component tokens; do not introduce or change radius values during a color-only task. See [Design Liquid Glass UI](../../design-liquid-glass-ui/SKILL.md) for material rules and [Design Button UI](../../design-button-ui/SKILL.md) for control geometry. / 本文件只记录颜色变量，不定义几何规范。纯颜色任务应复用现有圆角和组件变量，不得新增或修改圆角值。材质规则参见 Liquid Glass UI Skill，控件几何参见 Button UI Skill。

## Existing content accent palette / 现有内容分类色板

The shared content palette is defined in `astro/src/styles/content-colors.css`, imported by BaseLayout. It extends the existing semantic system, not the glass material. Current roles: development, automation, ai, design, knowledge, marketing, utilities, maintenance and writing. `--content-tone` is mapped from stable content categories; `--content-tone-on-light` pairs category icons with fixed light plates. These are existing color values, not a requirement to color every element of a card. Select the appropriate carrier according to [the placement guide](color-placement.md); keep ordinary reading titles neutral by default, while considering expressive display headings as intentional color carriers; preserve independent action/status roles. / 公共内容色板位于上述 CSS，由 BaseLayout 引入，是现有语义体系的扩展，不是新增玻璃材质。现有九类内容色已具备浅深主题映射；固定浅色底板使用配对前景。拥有分类变量不意味着整张卡片都要着色，应根据色彩位置指南选择载体，普通阅读标题默认中性，表现性展示标题可主动承担色彩焦点，操作与状态保留独立语义。
