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
| `--color-focus` | Focus indicator / 焦点指示 |
| `--ui-ink`, `--ui-body`, `--ui-muted`, `--ui-accent` | Shared component aliases / 公共组件别名 |
| `--ui-control-line` | Shared control-line alias / 公共控件线条别名 |
| `--ui-line` | General UI line alias / 通用 UI 线条别名 |

The portfolio root tokens currently have light and dark theme mappings. Do not assume a token is suitable for a new role merely because its hue looks close. Inspect its meaning and actual consumers. / Portfolio 根变量目前包含浅色、深色主题映射。不要仅因颜色相近就把变量挪作新用途，必须检查其语义和实际使用位置。

## Tokens outside color-only scope / 不属于纯颜色修改范围的变量

These tokens affect fills, materials, or optical appearance. Preserve them during semantic foreground/stroke work:

- `--color-action-fill`, `--color-status-fill`, `--color-active-glow`
- `--crystal-thin`, `--crystal-regular`, `--crystal-thick`, `--crystal-reflection`, `--crystal-selection`, `--crystal-selected-shadow`
- `--ui-surface-thin`, `--ui-surface-regular`, `--ui-surface-thick`, `--ui-control-bg`, `--ui-dialog-tint`
- `--apple-glass-border`, `--apple-glass-shadow`, and the glass filter, overlay, specular, lens, and reflection tokens.

Some tokens whose names include "border" or "line" can be optical material edges. Inspect their consumers before changing them. The glass rim and specular edge are protected even though they render as borders. / 部分名称含 border 或 line 的变量可能属于玻璃光学边缘。修改前必须检查实际使用者；即使渲染为边框，玻璃边缘和高光仍受保护。

## Implementation rules / 实施规则

1. Reuse the existing semantic tokens and theme mapping first. / 优先复用现有语义变量和主题映射。
2. Add a missing role only when a real interface need exists and the current tokens cannot represent it clearly. / 只有真实界面需求无法由现有变量表达时才新增角色。
3. Do not rename the current token system or create a second palette. / 不重命名现有变量体系，也不创建第二套色板。
4. Keep changes to text, links, icon foregrounds, ordinary separators, component boundaries, and focus colors only when the task authorizes color-only work. / 纯颜色任务只在授权范围内修改文字、链接、图标前景、普通分隔线、组件边界和焦点颜色。
5. Never change the Liquid Glass material, optical rim, surface tint, opacity, blur, saturation, reflection, or background to solve a color issue. / 绝不通过修改 Liquid Glass 材质、光学边缘、表面色调、透明度、模糊、饱和度、反射或背景来解决颜色问题。
