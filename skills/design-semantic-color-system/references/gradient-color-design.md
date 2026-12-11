# Gradient color design / 渐变色设计

Solid colors establish order; gradients add expressive depth when useful. Both belong to the same design language. / 单色建立秩序，渐变按需创造表现力，两者属于同一套设计语言。

## 1. Choose a gradient family / 选择渐变类型

The following palettes are illustrative starting points, not global tokens or verified text-on-background pairs. Adjust them to the actual content and theme. / 以下色板仅是设计起点，不是全站固定变量或已经验证的文字前景背景配对。应根据实际内容和主题调整。

| Family / 类型 | Example stops / 示例色标 | Expression / 表达目的 |
| --- | --- | --- |
| Single-hue tonal / 同色系明度 | `#17447D → #2869B5 → #5C9BDD` | Light, dimension, refinement / 光感、层次、精致 |
| Analogous / 邻近色 | `#006B91 → #007C87 → #178064` | Continuity and related ideas / 连贯性与相关主题 |
| Cross-hue / 跨色相 | `#1455A5 → #7742A8 → #B43C79` | Creativity or a distinctive editorial moment / 创造力或独立编辑焦点 |
| Warm / 暖色 | `#A83E24 → #BC601C → #D19638` | Energy and warmth / 活力与温度 |
| Muted / 低饱和度 | `#66819D → #8D84A6 → #A77D98` | Softness and understated expression / 柔和、含蓄 |
| Neutral tonal / 中性色明度 | `#343941 → #69717E → #B8BFC8` | Depth without chromatic emphasis / 不增加彩色强调的层次 |

Use the content's meaning and surrounding media to choose the family. Hue associations are contextual, not universal emotional laws. No mandatory hue family or number of stops applies. / 根据内容意义和周边媒体选择类型；色彩联想依赖具体情境，并非普遍心理定律。不强制使用某个色系，也不限制色标数量。

## 2. Build the transition / 设计色彩过渡

- **Hue, lightness and chroma / 色相、明度与彩度：** Start with a coherent source color or a purposeful set of colors. A one-hue gradient may require only tonal variation; a cross-hue gradient may benefit from a carefully selected intermediate color. Inspect the entire ramp rather than judging the two ends. / 从协调的源色或有明确目的的颜色组合开始。同色系渐变可能只需要明度变化；跨色相渐变可能需要精心选择中间色。检查完整色带，不只看两端。
- **Stops and balance / 色标与平衡：** Start with the simplest transition that expresses the intention. Adjust stop positions to place emphasis where it belongs, and add intermediate stops only when they improve continuity or meaning. Avoid accidental muddy or overly bright midpoints, abrupt bands and uncontrolled rainbow effects. / 从最简单且能表达目的的过渡开始，调整色标位置以确定重点，仅在有助于连贯或表达时增加中间色。避免无意的浑浊或过亮中间色、突变色带与失控的彩虹效果。
- **Direction / 方向：** Horizontal transitions can connect phrases; vertical or diagonal transitions can suggest lighting or dimensionality; radial or conic gradients may suit a genuine content illustration. Choose direction in relation to reading flow, icon geometry and nearby visuals, not a fixed angle. / 水平过渡可连接语句，垂直或斜向过渡可表现光感与层次，径向或角向渐变可服务真实内容插画。根据阅读动线、图标形态与附近视觉元素选择方向，不固定角度。
- **Interpolation / 插值：** Standard CSS gradients are sufficient in many cases. If the midpoint becomes muddy or the visual transition uneven, compare explicit Oklab interpolation or carefully chosen Oklch hue paths where supported. Perceptual interpolation is a useful option, not an automatic guarantee of contrast, gamut or beauty. Retain a conventional fallback when needed. / 常规 CSS 渐变通常已足够。若中间色浑浊或过渡不均，可比较支持情况下的显式 Oklab 插值或合适的 Oklch 色相路径。感知插值是一种可选工具，并不自动保证对比度、色域或美感；需要时保留常规回退。

## 3. Place gradients deliberately / 选择渐变位置

| Carrier / 载体 | Guidance / 使用策略 |
| --- | --- |
| Hero and promotional headline / Hero 与宣传标题 | Strong candidate if the message merits an expressive focus. Consider the whole headline or just the key phrase. / 内容值得强调时优先考虑整句或重点词语渐变。 |
| Page and section display headings / 页面及板块展示标题 | Use selectively where a gradient helps establish a theme or visual anchor. / 在有助于建立主题或视觉焦点时选择性使用。 |
| Content/category icon / 内容及分类图标 | Subtle single-hue gradients can add dimension; maintain shape recognition and actual plate pairing. / 微妙的同色系渐变可以增加层次，保留图形辨识度和实际底板配对。 |
| Key figures and content graphics / 关键数字与内容图形 | Appropriate if the color supports a focal metric, illustration or meaningful relationship. / 有助于关键成果、插画或信息关系时适用。 |
| Repeated cards and ordinary reading text / 重复卡片与普通阅读文字 | Solid neutral or semantic foregrounds are often clearer; avoid repetition for its own sake. / 单色中性或语义前景通常更清晰，避免无意义重复。 |
| Navigation and utility controls / 导航与功能控件 | Prefer stable solid interaction and state colors. / 优先稳定的单色交互及状态颜色。 |
| Progress and charts / 进度与图表 | Use a gradient when it encodes a meaningful continuous scale or deliberate content expression; do not imply a scale where none exists. Preserve legends and non-color cues. / 有真实连续尺度或明确内容表达时使用，不虚构连续尺度，保留图例和非颜色提示。 |
| Primary button or status surface / 主按钮或状态表面 | Not a default foreground change. A separately authorized semantic-fill change must preserve existing material and approved geometry; a new fill gradient requires explicit scope and must not weaken state recognition. / 不属于默认前景修改。另行授权的语义填充必须保留材质与既有几何；新增填充渐变须明确授权，且不能削弱状态辨识。 |
| General glass surface, rim and page background / 通用玻璃表面、光学边缘与页面背景 | Protected in Licat color-only work. / Licat 纯颜色任务中受保护。 |

A gradient may be the main colored area of a section. A strong gradient headline often needs fewer surrounding accents. Preserve quiet reading areas and evaluate the scrolling sequence, including the background imagery. Do not impose a numerical quota or force every section to have one gradient. / 渐变可以成为板块的主要彩色区域，鲜明渐变标题周围往往不需要更多强调色。保留安静阅读区域，并结合背景图像审视连续滚动构图。不要设置数量配额，也不强制每个板块使用一个渐变。

## 4. Implement within the existing system / 在现有系统内实现

Use native CSS for live heading text and SVG gradient fills or strokes for existing content graphics. Do not add a dependency, canvas renderer, animated gradient or new design-token hierarchy merely to implement a static gradient. Reuse an existing semantic accent as a solid fallback; introduce named gradient variables only when there is a genuine recurring role. / 标题使用原生 CSS 保留真实文字，现有内容图形使用 SVG 渐变填充或描边。不为静态渐变引入依赖、Canvas 渲染器、渐变动画或新的复杂 Token 层级。复用既有语义强调色作为纯色回退，只有确有重复用途时才增加命名渐变变量。

Illustrative CSS for a dedicated existing text-only heading or span, not a glass container. The variables are example values, not an instruction to install them sitewide. / 以下 CSS 仅用于既有纯文字标题或 span，不用于玻璃容器。变量为示例值，不要求全站安装。

```css
.expressive-heading {
  --headline-solid: #17447d;
  --headline-start: #17447d;
  --headline-end: #6534a8;
  color: var(--headline-solid);
}
:root[data-theme="dark"] .expressive-heading {
  --headline-solid: #a8d0ff;
  --headline-start: #a8d0ff;
  --headline-end: #e1bcff;
}
@supports ((background-clip: text) or (-webkit-background-clip: text)) {
  .expressive-heading {
    background-color: var(--headline-solid);
    background-image: linear-gradient(110deg,
      var(--headline-start), var(--headline-end));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
}
@media (forced-colors: active) {
  .expressive-heading {
    background: none;
    color: CanvasText;
  }
}
@media print {
  .expressive-heading {
    background: none;
    color: var(--color-ink-primary, #111);
  }
}
```

Use this pattern only on an element whose background is exclusively the clipped foreground; do not replace a component's actual background. Preserve native heading semantics, text selection, wrapping, existing fonts and geometry. Check selection and printing if affected. For SVG, use scoped unique gradient IDs and keep the original shape, stroke width and accessibility label. / 该模式仅适用于背景专用于前景裁剪的元素，不替换组件真实背景。保留原生标题语义、文本选择、换行、字体及几何。若受影响则检查选中文字与打印表现。SVG 使用作用域内唯一渐变 ID，保留原有形状、描边宽度和无障碍标签。

## 5. Review the whole gradient / 验收完整渐变

- Check endpoints **and intermediate colors** against actual local backgrounds. WCAG AA calls for 4.5:1 for ordinary text and 3:1 for qualifying large text; meaningful graphical objects and controls generally need 3:1 against adjacent colors where applicable. Color alone must not convey necessary information. / 检查首尾及中间色与真实局部背景。普通文字 WCAG AA 对比度至少 4.5:1，符合大字号条件的文字至少 3:1；有意义的图形与控件在适用情形下与相邻颜色至少 3:1。不能只依靠颜色传递必要信息。
- Review light/dark themes, fixed light icon plates, mobile wrapping, representative video frames and adjacent media. If a portion fails contrast, adjust that gradient or use a readable solid foreground rather than changing glass opacity. / 审阅浅深主题、固定浅色图标底板、移动端换行、代表性视频帧及周边媒体。如果部分渐变不满足对比度，调整该渐变或使用可读单色，不改变玻璃透明度。
- Compare the result with the solid-color alternative at normal reading size. Keep the gradient if it adds useful hierarchy or expression; otherwise use the solid. / 以正常阅读尺寸对比纯色方案。有助于层级或表达时保留渐变，否则使用单色。
- Verify fallback/forced colors and preserve the existing visual grammar. Static foreground gradients need no animation and no new rendering infrastructure. / 检查回退及强制颜色模式，保留既有视觉语法。静态前景渐变不需要动画或新渲染架构。

See [color placement](color-placement.md) and [research sources](research-sources.md). / 参见色彩位置指南及研究来源。
