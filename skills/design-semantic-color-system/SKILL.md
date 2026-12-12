---
name: design-semantic-color-system
description: Define, audit, document, and apply semantic UI color roles across a broad, role-based palette with deliberate color placement and visual hierarchy while preserving a consistent brand visual language. Use when reviewing interface colors, building design tokens, or checking light/dark themes and contrast. For Licat, preserve Crystal Clear Liquid Glass and established component geometry; change color properties only.
metadata:
  author: Licat
  version: "1.4.0"
---

# Semantic Color System / 语义化颜色系统

Color is an interface language, not decoration. Choose the meaning first, then choose the value. A semantic color system gives each recurring color a stable role across pages, components, interaction states, and themes.

颜色是一种界面语言，不是装饰。先确定颜色要表达的含义，再决定具体颜色值。语义化颜色系统要求同一种颜色角色在不同页面、组件、交互状态和主题中保持一致。

## 1. Core principles / 核心原则

1. **Role before hue / 先定语义，再定色相。** A color token describes what a color does, not merely what it looks like. / 颜色变量应表达用途，而不只是记录一个色值。
2. **One meaning, consistent treatment / 同一语义保持一致。** Do not let the same color imply conflicting states or actions in the same product. / 不要让同一种颜色在同一产品中表达互相冲突的状态或操作。
3. **Separate brand, status, and category / 区分品牌色、状态色和分类色。** Brand color expresses identity and primary interaction; status colors communicate outcomes; category accents distinguish content groups. They are not interchangeable. / 品牌色表达品牌与主要交互，状态色表达结果，分类色区分内容类别，三者不能随意混用。
4. **Neutrals carry most of the interface / 中性色承担主要信息。** Use neutral ink for most text, icons, lines, and borders. Reserve saturated colors for meaningful emphasis. / 大部分文字、图标、线条和边框应使用中性色，鲜明颜色留给真正需要强调的信息。
5. **Themes change values, not meanings / 主题改变色值，不改变语义。** Light and dark themes need separate, tested values for the same semantic role. Do not blindly invert colors. / 浅色和深色主题应为同一语义角色提供各自合适的色值，不能简单反色。
6. **Color is never the only signal / 颜色不能成为唯一提示。** Pair color with text, icon shape, underline, border style, or another visible cue. / 颜色应与文字、图标形状、下划线、边框样式等其他提示配合使用。
7. **Use the smallest useful role system, not an arbitrary color-count cap / 管理语义角色，不限制颜色数量。** Add a role or hue only when it serves a real need, but do not impose a fixed maximum such as four colors. Palette breadth is not the measure of consistency; stable role mapping, hierarchy, distribution, and a shared visual language are. / 只为真实需求增加语义角色或色彩，不设置“四种颜色以内”之类的人为上限。颜色数量不决定设计是否统一；真正决定一致性的是稳定的语义映射、视觉层级、颜色分布和统一的设计语言。
8. **Neutral-led, not neutral-only / 中性色主导，而非中性色垄断。** Neutrals organize the structural foundation—ordinary surfaces, text, default icons, separators, and quiet controls. Use expressive hues for meaningful brand, status, category, discovery, and data roles when they help people understand content. The foundation adapts by theme: light themes use light neutrals; dark themes use dark neutrals. / 中性色负责组织界面基础层，包括普通表面、文字、默认图标、分隔线和低干扰控件；品牌、状态、分类、新发现和数据等角色可以按需使用丰富色彩。浅色主题以浅中性色为基础，深色主题以深中性色为基础。
9. **Color may vary; the visual grammar stays consistent / 颜色可以变化，视觉语法保持统一。** A recognizable product is defined by its complete design language—not by limiting itself to a tiny palette. Keep material, geometry, corner-radius family, proportions, typography, spacing, iconography, and interaction patterns coherent while colors express different meanings. / 产品识别依靠完整的设计语言，而不是依靠少数几种颜色。材质、几何形态、圆角体系、比例、字体、间距、图标和交互方式保持统一，颜色负责表达不同含义。
10. **Control visual weight, not color count / 管理视觉权重，而不是颜色数量。** Use placement, area, saturation, lightness, contrast, and repetition to establish emphasis. A vivid accent can be effective; a large colored surface can also be appropriate when it has a clear purpose. Avoid random per-component colors, competing accents, and coloring every card or glass surface. / 通过位置、面积、饱和度、明度、对比度和重复频率建立视觉主次。鲜明点缀可以大胆使用；有明确目的时，也可以使用较大面积的颜色。避免组件各自随意选色、强调色互相竞争，以及给每张卡片或每块玻璃都染色。

Semantic meaning is a product convention, not a universal psychological law. Common hue associations are useful starting points, but culture, industry, data conventions, and audience can change interpretation. Confirm context before assigning meaning. / 颜色语义是产品约定，不是普遍适用的心理学定律。常见色彩联想可以作为起点，但文化、行业、数据习惯和受众都可能改变理解方式，确定语义前必须考虑具体场景。

### Broad palette, consistent visual language / 丰富色彩，统一视觉语言

Licat's guiding principle is **Colors are Free. Design Language is Consistent. / 颜色可以自由，视觉语言必须统一。**

- **Foundation / 基础层：** Let neutral colors organize the page, ordinary content surfaces, primary and secondary text, default icons, separators, and quiet controls. This is a neutral foundation, not a ban on color.
- **Expression / 表达层：** Use a broad range of hues when brand identity, status, category, discovery, illustrations, or data genuinely benefit from them. No fixed four-color or other arbitrary palette limit applies.
- **Visual weight / 视觉权重：** Decide how prominent a color should be through its area, saturation, lightness, contrast, position, and repetition—not by counting how many hues appear.
- **Consistency / 一致性：** Keep the same semantic role mapped consistently. Keep the established material, geometry, corner-radius family, component proportions, typography, spacing, icon style, and interaction language coherent.
- **Restraint / 克制：** A rich palette does not mean every card, control, or glass surface needs its own fill color. Use color where it adds meaning or focus; let neutral structure and the existing material remain visible.

This is Licat's design synthesis inspired by observing Apple's interfaces, not a quotation or a claim that Apple prescribes a universal palette rule. Apple HIG guidance should be read in context: it discusses semantic color, contrast, and restrained color on Liquid Glass; it does not replace Licat's own approved web design system. / 这是 Licat 从 Apple 界面设计中提炼的自身原则，不是 Apple 的原文，也不代表 Apple 规定了统一的色彩数量。Apple HIG 应结合具体场景理解：它强调颜色语义、对比度以及在 Liquid Glass 材质上的克制使用；Licat 仍以自身已批准的网站设计体系为准。

### Color placement and visual hierarchy / 色彩位置与视觉层级

A valid semantic mapping is necessary but not sufficient for good visual design. Decide whether an element needs color, where that color should appear, and how much visual weight it should carry in the complete page. / 语义映射正确不代表配色设计优秀。还应判断元素是否需要颜色、颜色应该出现在哪里，以及它在整张页面中应占据怎样的视觉权重。

- **Separate functional chrome from content expression.** Navigation, toolbars and ordinary controls should be quiet by default; reserve interaction color for meaningful actions and states. Content imagery, diagrams, illustrations, category identifiers and deliberate focal points may be expressive. / 区分功能界面与内容表达：导航、工具栏和普通控件默认克制；交互色服务于真实操作与状态。图片、图解、插画、分类标识和有意设置的焦点可以大胆用色。
- **Protect the reading hierarchy without suppressing expressive typography.** Ordinary navigation, repeated card titles, article-reading titles and descriptions normally use the appropriate neutral ink. Hero headlines, page and section display headings, promotional copy, genuine category headings and key results can carry deliberate color when they are the natural visual focus. A heading's H1/H2/H3 rank does not determine whether it may be colored. / 保护阅读层级，但不要压制标题的色彩表现力。普通导航、重复排列的卡片标题、文章阅读标题及描述通常使用相应中性色；Hero 标题、页面及板块展示标题、宣传文案、真实分类标题和关键成果，若是自然视觉焦点，则可以主动使用色彩。H1/H2/H3 层级本身不决定标题能否着色。
- **Choose the carrier before applying the hue.** Consider the headline itself alongside category icons, explicit labels, diagrams and markers. A large, bold headline can carry emphasis more effectively than many tiny colorful elements. Select the natural carrier for the message rather than automatically moving all color into icons or tags. Do not propagate a category token to unrelated descendants. / 先选载体再用色：将标题本身与分类图标、明确标签、图解和标识一起纳入考虑。大字号、粗字重标题可能比许多细小彩色元素更有效地表达重点。根据内容选择自然载体，不自动把所有颜色转移到图标或标签，也不将分类色扩散到无关子元素。
- **Avoid redundant emphasis, not useful repetition.** A dominant category icon may be accompanied by a quiet matching label if it helps recognition. Repetition across a legend and its data, or a state icon and its message, can be necessary. Do not color the title, every tag, rim and control merely because they share a card. / 避免无效重复强调，而非禁止有意义的重复。分类图标可搭配低权重的分类标签；图例与数据、状态图标与提示文字的重复可能是必要的。不要只因元素同属一张卡片，就给标题、所有标签、边缘及控件统一染色。
- **Compose the whole viewport and scrolling sequence.** Give each region a recognizable focal point; balance chromatic area, saturation, lightness, frequency and spacing of accents. Allow quiet reading regions between expressive regions. No fixed number of accents, palette-size cap, or mandatory 60/30/10 ratio. / 以完整视口和连续滚动页面为单位组织色彩：让各区域有明确焦点，平衡彩色面积、饱和度、明度、出现频率和分布间隔，在富有表现力的区域之间保留安静的阅读空间。不强制强调色数量、色板上限或 60/30/10 比例。
- **Respect the existing visual environment.** Images, videos, logos and the colors seen through glass already contribute to the composition. Evaluate their combined effect. Choose the foreground for the actual surface, not the theme name: a light icon plate may require a dark accent in both themes. / 尊重既有视觉环境：图片、视频、标志及透过玻璃看到的色彩都是构图的一部分，应综合判断。按实际承载表面选择前景色，而不是只按主题名称决定；深色主题中的浅色图标底板仍可能需要深色前景。

**Expressive typography / 表现性文字用色：** For display and editorial headings, actively consider four treatments: a solid colored headline, colored key words within a neutral headline, a deliberate text gradient, or neutral main/secondary phrase contrast. Choose according to the message, surrounding media and visual hierarchy, not a quota of colored elements. A text gradient is an optional foreground treatment, not a glass or panel gradient; keep semantic heading markup and readable text, provide a solid readable fallback, and check every part of the text against representative backgrounds in both themes. Do not change type scale, weight, layout or material just to introduce color. / 对展示型、编辑型标题，主动考虑四种处理：整句纯色、在中性标题中突出关键词、有明确表达目的的文字渐变、主次语句的中性明度对比。依据内容、周边媒体和视觉层级选择，不规定彩色元素数量。文字渐变是可选的前景表达，不是玻璃或面板渐变；保留标题语义和真实可读文字，提供可读纯色回退，并检查浅深主题代表性背景中各段文字的对比度。不得为增加色彩擅自改变字体大小、字重、布局或材质。

Before changing code, identify the intended focal point, the element that carries each color role, the elements that should remain neutral, and any meaningful exceptions. Review the result at both card and page scale; passing a contrast calculation or confirming a CSS variable does not establish good composition. / 修改前明确视觉焦点、每种颜色的承载元素、应保持中性的元素及合理例外。验收时同时检查组件与整页，不能把对比度通过或 CSS 变量生效等同于色彩构图合格。

See the [placement guide and examples](references/color-placement.md) for practical element-by-element defaults and review guidance. / 具体元素的用色默认策略与案例见配套色彩位置指南。

### Gradient color design / 渐变色设计

A gradient is a continuous color composition, not a mandatory decoration or a separate semantic role. Choose the intended expression first: light and depth, a coherent theme, a relationship, or a deliberate editorial focal point. A single hue with controlled lightness and chroma variation may be more refined than a multicolor gradient. Solid colors remain equally valid when clarity or stable recognition matters. / 渐变是一种连续的色彩构图，不是必加装饰，也不是独立的语义角色。先明确表达目的：光感与层次、统一主题、内容关系或编辑视觉焦点。同一色相的明度与彩度变化可能比多色渐变更精致；强调清晰度与稳定识别时，单色同样有效。

- **Design the transition / 设计过渡：** Choose coherent hues, lightness and chroma; inspect intermediate colors, stop placement and direction. Use an intentional perceptual interpolation method when it improves the result. Avoid muddy midpoints, unintended abrupt bands, and default blue-purple gradients with no content purpose. / 选择协调的色相、明度和彩度；检查中间色、色标位置和方向。需要时选择更合适的感知插值方式。避免浑浊中间色、无意的突变色带及缺乏内容目的的万能蓝紫渐变。
- **Choose the right carrier / 选择适当载体：** Consider display headlines, selected words, expressive content icons, key figures, illustrations and meaningful diagram paths. Ordinary reading text and functional navigation usually benefit from solid colors; warning, error and success signals should preserve unambiguous state recognition. / 优先考虑展示标题、重点词语、表现性内容图标、关键数字、插画及有信息意义的图解路径。普通阅读文字与功能导航通常采用单色；警告、错误及成功信号应保持明确的状态辨识度。
- **Compose at page scale / 整页构图：** Balance the gradient's area, contrast, number of stops, frequency and nearby accents. No fixed gradient count, stop count or hue limit applies. Use a gradient where it does more expressive work than a solid color, not everywhere a gradient is technically possible. / 平衡渐变面积、对比度、色标数量、出现频率与附近色彩。不限渐变数量、色标数量或色相数量；渐变应带来比单色更有价值的表达，而不是所有能做渐变的地方都做渐变。
- **Pair with the actual background / 根据实际背景配对：** Design separate light/dark foregrounds when needed, checking intermediate colors and representative video frames, not merely the endpoints. For a fixed light icon plate, use its light-surface pairing in both themes. / 按需分别设计浅深主题前景，检查中间色及代表性视频帧，而非只检查首尾色。固定浅色图标底板在两种主题中均使用适合浅底的前景。
- **Preserve Crystal Clear Liquid Glass / 保护玻璃材质：** Text-clipped gradients and SVG content fills or strokes are foreground expressions. They must not recolor the glass, optical edges, overlays or material gradients. Ordinary button/status fills remain outside the default foreground-only scope. / 裁剪至文字的渐变、SVG 内容图形填充与描边属于前景表达，不得改变玻璃、光学边缘、遮罩或材质渐变。普通按钮及状态填充仍不属于默认纯前景修改范围。

See [Gradient color design](references/gradient-color-design.md) for practical families, placement, implementation and review examples. / 渐变类型、应用位置、实现及审阅案例见配套渐变色设计指南。

## 2. Scope and preservation rules / 工作范围与保护规则

### General scope

This skill focuses on semantic color decisions and, when authorized, color-only implementation:

- Text color and text hierarchy / 文字颜色与层级
- Link color and link states / 链接颜色及状态
- Icon foreground color (SVG fill/stroke or icon color) / 图标前景色
- Separator and line color / 分割线与线条颜色
- Border color / 边框颜色
- Focus-indicator color / 焦点指示器颜色
- Semantic status and category accents / 状态色与内容分类强调色
- Semantic surface/fill colors and their paired foreground colors / 语义表面色、填充色及其配对前景色
- Light/dark theme values for these roles / 上述颜色角色在浅色、深色主题中的对应值

Do not assume permission to change page backgrounds, general surface fills, layout, typography, component structure, or materials. A semantic fill is a role-based color (for example, a success-state tint), not a general glass-material adjustment. Clarify scope if a request does not specify what may change. / 不要默认获得修改页面背景、通用表面填充、布局、字体、组件结构或材质的授权。语义填充色是具有明确用途的颜色（例如成功状态的淡色底），不等于修改玻璃材质。任务没有明确范围时，先确认允许修改的内容。

### Licat hard boundary

For Licat website work, preserve the approved **Crystal Clear Liquid Glass** visual style exactly. A normal color-only task may change foreground and ordinary stroke colors only. A semantic fill—such as a primary-action fill or a status tint—may be recolored only when the user explicitly authorizes that scope or the request clearly requires it. In that case, change only the dedicated semantic fill token's color value; preserve its alpha/opacity, geometry, layering, gradients, reflections, blur/refraction, optical rim, material hierarchy, and behavior.

**Allowed by default in color-only work:** text `color`, text-only clipped gradient foregrounds, content/icon `fill` / `stroke` (including scoped SVG gradients), link decoration color, semantic `border-color`, separator color, and focus `outline-color`—only where the target is not part of the optical glass rim. A clipped foreground gradient is permitted only when it remains within the existing content geometry and never paints the general component surface.

**Allowed only with explicit semantic-fill authorization:** the color value of a dedicated semantic fill token (for example, a primary-action fill or status tint), paired with a suitable foreground token. Do not alter the fill's alpha/opacity or turn a subtle tint into a new opaque panel.

**Protected — do not change:**

- Glass material, three-layer structure, refraction, specular highlights, reflection, optical rim, and glass edge treatment.
- Page backgrounds, general glass-surface fills/tints, image overlays, glass gradients, transparency, opacity, or alpha values. Dedicated semantic fills are the narrow exception above; never recolor a general material token.
- `backdrop-filter`, blur, saturation, filters, compositing, and blend modes.
- Glass shadows, lens effects, glow, and optical lighting.
- Border width, border style, radius, dimensions, spacing, layout, typography, component structure, animation, or interaction behavior.
- Existing `--crystal-*`, `--apple-glass-*`, `--ui-surface-*`, and other material tokens.

In particular, do not change the glass rim token merely because its CSS property is a border. Optical glass edges are part of the material, not ordinary semantic component borders. If a requested border is ambiguous, inspect its role before editing. Likewise, do not recolor a general glass tint when changing a semantic status fill. / 特别注意：不能因为某个玻璃边缘使用了 CSS border，就把它当成普通语义边框修改。玻璃光学边缘属于材质；只有普通控件边界、分隔线或明确授权的语义边框才属于本 Skill 的颜色范围。同样，修改状态填充色时，也不能顺手改变通用玻璃色调。

### Licat visual-language invariants / Licat 视觉语言保护规则

For Licat, color is an expressive layer within a stable brand grammar. The recognizable signatures include **Crystal Clear Liquid Glass**, its established optical treatment, the shared corner-radius family, component proportions, typography, spacing, iconography, and interaction patterns. These characteristics must remain coherent even when the palette becomes more expressive. / 对 Licat 而言，颜色是稳定品牌视觉语法中的表达层。品牌识别特征包括 **Crystal Clear Liquid Glass**、既有光学效果、统一圆角体系、组件比例、字体、间距、图标和交互方式。即使色彩更加丰富，这些特征也必须保持一致。

This Skill governs color only. It does not define new radii, shapes, component sizes, spacing, typography, motion, or materials. Reuse the established shared geometry; consult [Design Liquid Glass UI](../design-liquid-glass-ui/SKILL.md) for material rules and [Design Button UI](../design-button-ui/SKILL.md) for button/control geometry. / 本 Skill 只管理颜色，不负责重新定义圆角、形状、组件尺寸、间距、字体、动效或材质。必须复用现有统一几何规范；材质规则参见 Liquid Glass UI Skill，按钮和控件几何规范参见 Button UI Skill。

This scope rule takes precedence over generic color recommendations. Do not redesign or "improve" Liquid Glass while performing color work. / 本范围约束优先于通用配色建议。执行颜色工作时，不得顺便重新设计或“优化”Liquid Glass。

## 3. Semantic role families / 语义角色分类

Use these role families as a vocabulary. A project does not need every role.

### Surface and foreground pairing / 表面色与前景色配对

A complete semantic system defines both the color of a meaningful surface and the foreground that sits on it. Never choose a fill and its text/icon colors independently.

- **Neutral surfaces:** page/canvas, content, raised/container, overlay, inverse, and selected surfaces. These describe hierarchy and placement, not status.
- **Semantic surfaces:** brand, information, success, warning, and danger fills. Use subtle tints for low-emphasis status containers; reserve bold fills for deliberate high-emphasis actions or states.
- **Paired foregrounds:** define `on-brand`, `on-information`, `on-success`, `on-warning`, and `on-danger` roles for text/icons on their corresponding fills. A generic `text.inverse` is not automatically suitable for every colored surface.
- **Material is separate:** a glass surface's transparency, blur, refraction, reflection, and optical rim belong to material tokens. Semantic surface color tokens describe meaning; they must not become a second glass-material system.

A useful pairing vocabulary is `surface.success.subtle` + `foreground.on-success`, or `surface.brand.bold` + `foreground.on-brand`. Verify each actual pair against WCAG requirements. / 完整的语义化颜色体系必须同时定义有意义的表面填充色，以及其上方文字和图标的前景色。不能独立挑选填充色与文字色。中性表面描述页面层级；语义表面表达品牌或状态；`on-*` 前景变量必须与对应表面配对。玻璃透明度、模糊、折射、反射和光学边缘仍属于独立的材质变量，不得混为一谈。

| Family / 角色组 | Meaning / 含义 | Typical use / 常见用途 |
| --- | --- | --- |
| Brand / 品牌 | Identity and primary product emphasis / 品牌识别与主要强调 | Primary links, primary actions, selected navigation / 主要链接、核心操作、选中导航 |
| Neutral / 中性 | Information hierarchy without status meaning / 不带状态含义的信息层级 | Main text, secondary text, muted metadata, default icons and lines / 主文字、次级文字、辅助信息、默认图标与线条 |
| Surface / 表面 | Background role and visual hierarchy of an area / 区域背景角色与视觉层级 | Page, content, raised, overlay, inverse and selected surfaces / 页面、内容、抬升、浮层、反色及选中表面 |
| Information / 信息 | Helpful information or an in-progress state / 信息提示或进行中的状态 | Informational text, icon, border, progress label and—when needed—subtle status fill / 信息文字、图标、边框、进度标签，以及必要时的淡色状态底 |
| Success / 成功 | A favorable completed or validated outcome / 正向完成或验证成功 | Success message, valid field, completed status / 成功提示、有效字段、完成状态 |
| Warning / 警告 | Caution that deserves attention before a harmful outcome / 可能导致问题、需要留意的情况 | Warning text, icon, validation border / 警告文字、图标、校验边框 |
| Danger / 危险 | Error, failure, destructive action, or serious risk / 错误、失败、破坏性操作或严重风险 | Error message, destructive action, invalid field / 错误提示、危险操作、无效字段 |
| Discovery / 新发现（可选） | New capability, onboarding, or something worth discovering / 新功能、引导或值得探索的内容 | What's new, onboarding, newly added feature / 新功能提示、引导、新增功能 |
| Category accent / 分类强调 | Distinguishes a content group without implying success or failure / 区分内容类别，不代表好坏状态 | Project types, topic labels, product groups / 项目类型、主题标签、产品分组 |
| Input / 输入控件 | Form-control role and validation / 表单控件与校验语义 | Field text, placeholder, boundaries and validation states / 输入文字、占位符、控件边界与校验状态 |
| Data visualization / 数据可视化 | Encodes data relationships / 表达数据关系 | Categorical, sequential, diverging charts / 分类、顺序、发散型图表 |

### Common status conventions / 常见状态色约定

These are conventional starting points, not fixed rules:

- Information: often blue or cyan. / 信息：常见蓝色或青色。
- Success: often green or teal. / 成功：常见绿色或蓝绿色。
- Warning: often amber, yellow, or orange. / 警告：常见琥珀色、黄色或橙色。
- Danger: often red. / 危险：常见红色。
- Discovery: may use purple or another distinctive accent when the product needs this role. / 新发现：产品确有需要时可使用紫色或其他有辨识度的强调色。
- Neutral, pending, disabled, and secondary information usually use the neutral scale unless the product has a clearly defined state model. / 中性、待处理、禁用及次级信息通常使用中性色，除非产品已有明确的状态模型。

Never assign a hue solely because it is fashionable. For example, do not use green for a client-project category simply because the project was successful; category color and success state communicate different things. / 不要因为某个颜色流行就赋予它语义。例如，不能因为客户项目取得成功，就把绿色作为客户项目分类色；项目类别和成功状态表达的是不同信息。

See [Color Role Matrix](references/color-role-matrix.md) for the full role-to-property matrix. / 完整的角色与属性对应关系见参考文件。

## 4. Text, links, icons, lines, and borders / 文字、链接、图标、线条与边框

### Text hierarchy / 文字层级

Use a small, consistent hierarchy:

- **Primary text:** titles, key values, and essential content. / **主文字：** 标题、关键数值、核心内容。
- **Secondary text:** descriptions and supporting explanations. / **次级文字：** 描述、补充说明。
- **Tertiary or muted text:** metadata, timestamps, hints, and low-priority labels. Keep it readable; "muted" does not mean faint. / **辅助文字：** 元数据、时间、提示及低优先级标签。辅助不等于模糊难读。
- **Disabled text:** unavailable controls only. Do not use disabled color for ordinary secondary content. / **禁用文字：** 仅用于不可操作的控件，不要把普通辅助文字做成禁用状态。
- **Inverse text:** text placed on a deliberately strong colored foreground. Pair it with that specific foreground token. / **反白文字：** 用于明确的高强调色前景，并与对应前景颜色配对。
- **Brand/link text:** use for actual interactive or brand-significant content, not arbitrary decorative headings. / **品牌/链接文字：** 用于真实交互入口或需要品牌强调的内容，不要随意装饰普通标题。

### Links and interaction / 链接与交互

- Links must be recognizable as links. Use a consistent link color and retain an additional cue such as underline, clear hover treatment, or established link styling. / 链接必须容易识别；统一链接颜色，并保留下划线、明确悬停效果或既有链接样式等辅助提示。
- Keep brand, link, selected, and focus roles distinct even when they share a base hue. Their meaning comes from the role and state, not hue alone. / 即使品牌、链接、选中和焦点使用相近色相，也要保留不同角色；含义来自角色与状态，而不只是色相。
- Focus indicators must be visibly distinct from ordinary borders and hover. Preserve their geometry; color-only tasks may change only the focus color. / 焦点指示器必须区别于普通边框和悬停状态；保留原有形状，只在颜色任务中调整其颜色。
- Disabled is a state, not a decorative gray style. It must remain distinguishable from enabled, selected, and focused states. / 禁用是一种状态，不是装饰性的灰色风格；必须与启用、选中和焦点状态区分。
- Do not use brand color for every icon. Default icons should normally follow the text hierarchy; semantic icons inherit the relevant status role. / 不要让所有图标都使用品牌色；普通图标通常跟随文字层级，状态图标使用对应语义色。

### Lines and borders / 线条与边框

Separate the purpose of each stroke:

- **Subtle separator:** divides adjacent content without suggesting an interactive boundary. / **弱分割线：** 分隔内容，不暗示可交互边界。
- **Default component border:** helps identify a field, control, or bounded component. / **普通组件边框：** 帮助识别输入框、控件或组件边界。
- **Strong boundary:** emphasizes an important grouping or selected region when needed. / **强调边界：** 必要时突出重要分组或选中区域。
- **Focus border/outline:** identifies keyboard focus; use the dedicated focus role. / **焦点边框：** 标识键盘焦点，使用独立焦点语义。
- **Semantic border:** supports a warning, error, success, or information state and must match its text/icon role. / **状态边框：** 辅助表达警告、错误、成功或信息状态，并与文字和图标保持一致。

Do not make every border vivid. Most separators and ordinary boundaries should remain neutral; reserve semantic border colors for cases where the state genuinely matters. / 不要把所有边框都做成鲜艳颜色。大多数分割线和普通边界应保持中性，只有真正需要表达状态时才使用语义边框色。

## 5. Category color is not status color / 分类色不等于状态色

Category accents distinguish types of content; they do not tell users whether something is good, bad, complete, or dangerous.

- Choose category colors for clear visual separation and harmony with the brand. / 分类色应有辨识度，并与品牌色协调。
- Keep the same category mapped to the same color wherever that category is intentionally expressed through color. Neutral presentations of the same category are allowed. / 同一类别在使用颜色表达时保持映射一致，也允许在合适场景使用中性呈现。
- Keep category colors separate from success, warning, danger, and information roles. / 分类色与成功、警告、危险、信息状态色分开。
- Do not add category colors when neutral labels already distinguish the content adequately. / 中性标签已经足够区分内容时，不要额外增加分类色。
- Check the palette in light and dark themes and in common color-vision deficiencies. / 检查分类色在浅色、深色主题及常见色觉差异下的辨识度。
- Do not impose a fixed maximum number of category colors. The number follows the real content taxonomy; every category accent must have a stable mapping and remain distinguishable in context. / 不设置分类色数量上限，数量由真实内容分类决定；每种分类色都必须有稳定映射，并在实际界面中容易区分。
- When many categories exist, retain labels or icons as additional cues. If colors become difficult to distinguish, refine the palette or use another visual cue instead of forcing more saturated fills. / 分类较多时，保留文字标签或图标作为辅助提示；如果颜色难以区分，应调整色板或增加其他视觉提示，而不是一味提高饱和度。

For example, a website may distinguish "client work" and "original projects" with two stable category accents. A separate green success indicator can still mean that a performance or validation target was achieved. / 例如，网站可以用两种固定分类色区分“客户项目”和“自有项目”；另一个绿色成功标识仍然只表达性能或验证目标达成。

## 6. Data visualization / 数据可视化

Do not reuse a UI status palette as a chart palette without checking its meaning.

- **Categorical:** unrelated series or groups; choose distinct, balanced colors. / **分类型：** 区分互不连续的数据组，使用容易辨识且协调的颜色。
- **Sequential:** one ordered quantity from low to high; use a perceptually ordered lightness or intensity scale. / **顺序型：** 表达由低到高的连续数值，使用感知顺序明确的明暗或强度梯度。
- **Diverging:** values around a meaningful midpoint; use two contrasting directions with a neutral midpoint. / **发散型：** 表达围绕有意义中点的两种方向，使用两端对比色和中性中点。
- Do not rely on red/green alone for positive/negative data. Check the conventions of the domain and audience. / 不要仅靠红绿区分正负数据，先确认行业和受众的数据习惯。
- Provide labels, legends, patterns, or direct values where needed. / 必要时提供标签、图例、纹理或直接数值。

## 7. Light and dark themes / 浅色与深色主题

A semantic role remains stable while its color value adapts to the theme.

- Define a light and dark value for every used foreground, link, icon, line, border, focus, and status token. / 每个实际使用的文字、链接、图标、线条、边框、焦点和状态变量都应有浅色、深色对应值。
- Do not simply invert hex values or reuse the same color in both themes. / 不要简单反转 HEX，也不要不加检查地在两种主题中复用同一色值。
- Maintain hierarchy: primary text remains strongest; secondary and muted text remain readable but subordinate. / 保持层级：主文字最突出，次级和辅助文字可读但弱化。
- Keep the structural foundation neutral in both themes. Light mode may use white or near-white neutrals; dark mode should use its established dark-neutral hierarchy rather than a white palette simply inverted. / 两种主题都应保持中性色基础层。浅色模式可使用白色或近白中性色；深色模式应使用既有的深中性色层级，而不是简单反转浅色主题。
- Check status colors against the actual surface and neighboring text in each theme. / 在两种主题中检查状态色与实际表面及相邻文字的对比。
- Test selected, hover, focus, disabled, and validation states in both themes. / 两种主题都要检查选中、悬停、焦点、禁用和校验状态。

## 8. Contrast and inclusive color / 对比度与包容性设计

Use WCAG 2.2 AA as the default reference for web text and meaningful controls:

- Normal text: contrast ratio at least **4.5:1**. / 普通文字：对比度至少 **4.5:1**。
- Large text: at least **3:1**. / 大号文字：至少 **3:1**。
- Meaningful UI component boundaries and graphical indicators: at least **3:1** against adjacent colors where WCAG 1.4.11 applies. / 适用 WCAG 1.4.11 的重要控件边界和图形指示：与相邻颜色的对比度至少 **3:1**。
- Color must not be the only way to communicate status, required fields, errors, selection, or link affordance. / 状态、必填、错误、选中和链接提示不能只靠颜色传达。

For translucent or glass interfaces, test the **actual composited foreground/background pair** in the rendered page, not the hex value in isolation. Test representative bright and dark content behind the glass, both themes, and relevant interaction states. Do not claim WCAG compliance from a token pair alone. / 对透明或玻璃界面，必须检查页面实际渲染后的前景与背景合成结果，不能只检查孤立的 HEX 色值；要覆盖玻璃背后的明暗内容、两种主题和相关交互状态。不能仅凭变量配对就宣称符合 WCAG。

If contrast fails in a color-only task, first adjust the permitted text, icon, line, or border color. Do not silently change the material or surface to force a pass. If the protected material prevents a viable result, report the exact conflict and ask for a separate scope decision. / 如果颜色任务中对比度不合格，先调整允许修改的文字、图标、线条或边框颜色。不得擅自改变材质或表面来强行通过；若受保护材质导致无法解决，应明确说明具体冲突，等待单独的范围决定。

## 9. Design-token rules / 设计变量规则

Choose tokens by semantic intent, not by visually matching a hex value.

A useful naming model is:

`color.<property>.<role>.<emphasis>.<state>`

Examples:

- `color.text.primary`
- `color.text.secondary`
- `color.text.success`
- `color.icon.warning`
- `color.link.default`
- `color.border.subtle`
- `color.border.focus`
- `color.separator.default`
- `color.surface.success.subtle`
- `color.surface.brand.bold`
- `color.foreground.on-success`
- `color.foreground.on-brand`

Use emphasis levels only where the interface needs them; do not create every possible combination. Pair each colored surface with an explicit foreground role.

CSS projects may use names such as `--color-text-primary` or their established naming convention. Do not force a naming migration when the project already has a clear token system.

- Inspect existing tokens and their actual consumers before adding anything. / 新增变量前先检查现有变量及其实际使用位置。
- Reuse or extend the existing source of truth; do not create parallel palettes or duplicate aliases without need. / 复用并扩展现有单一数据源，不要无故建立平行色板或重复别名。
- Keep semantic tokens separate from raw palette primitives. Components should reference role tokens, not scattered hex literals. / 语义变量与基础色板分离；组件使用语义变量，不要到处散落 HEX 色值。
- Add a new role only when an actual UI need cannot be represented clearly by an existing role. / 只有现有角色无法清晰表达真实需求时才增加新角色。
- Document the role, intended use, theme values, and allowed foreground/background pairing. / 记录角色含义、使用场景、主题色值和允许的前景/背景配对。

## 10. Workflow / 工作流程

- **Local recolor / 局部改色：** Reuse an existing semantic token. Verify the actual changed foreground/background pair in light and dark where applicable. Check only affected states, plus interactions if their colors changed. Report the change and anything that blocks acceptance. / 优先复用已有语义变量，在实际浅深主题背景检查受影响的色彩组合和状态。只汇报改动与会阻断验收的问题。
- **Shared tokens or page-wide color direction / 共享变量或整页配色：** Inspect affected consumers; use the workflow and applicable checklist below. / 盘点受影响的使用处，再按下方流程验证相关项。

Keep Licat’s approved glass, optical rim, geometry and layout unchanged in both cases. / 两种范围均保留 Licat 已批准的玻璃材质、光学边缘、几何和布局。

### Shared or page-wide workflow / 共享或整页流程

1. **Inspect / 检查：** Review the page, computed styles, existing tokens, component usage, light/dark themes, and actual rendered background. Identify which colors are ambiguous or inconsistent. / 检查页面、计算样式、现有变量、组件使用、浅深主题及实际背景，找出语义模糊或不一致的颜色。
2. **Inventory / 盘点：** List each current color and where it is used. Separate brand, neutral, status, category, and decorative/material colors. / 列出现有颜色及使用位置，区分品牌、中性、状态、分类和装饰/材质颜色。
3. **Assign roles and compose / 分配语义与构图：** Identify the page's focal points, choose the carrier for each accent, specify neutral elements and justified exceptions. Review the combined color weight of adjacent cards and sections before mapping tokens. / 明确页面焦点、每种强调色的载体、中性元素与合理例外。在映射变量之前，检查相邻卡片和板块的综合色彩权重。
4. **Map tokens / 映射变量：** Map roles to existing tokens first. Add only missing tokens and keep one source of truth. / 优先映射到现有变量，只补充真正缺失的变量。
5. **Check values / 检查色值：** Calculate contrast ratios programmatically or with a reliable contrast tool. Never estimate character counts or contrast by eye. / 使用程序或可靠工具计算对比度，不凭感觉估算。
6. **Check visual grammar / 检查视觉语法：** Confirm that color changes preserve the established material, corner-radius family, component proportions, typography, spacing, iconography, and interaction patterns. / 确认颜色调整没有破坏既有材质、统一圆角、组件比例、字体、间距、图标和交互方式。
7. **Review context / 场景验收：** Inspect real page rendering in both themes, on desktop and mobile, over representative backgrounds and states. Check the distribution and visual weight of accents, not just the number of hues. / 在真实页面中检查两种主题、桌面与移动端、代表性背景和交互状态；检查强调色的分布和视觉权重，而不是统计色相数量。
8. **Implement authorized colors only / 仅实施授权颜色：** Change only the allowed color properties. Preserve all protected visual and behavioral properties. / 只修改授权的颜色属性，完整保留受保护的视觉和交互属性。
9. **Report / 汇报：** Deliver the role map, token changes, contrast results, and any unresolved conflict. Do not include unrelated redesign proposals. / 交付语义映射、变量变更、对比度结果和未解决问题，不夹带无关改版建议。

## 11. Shared and page-wide acceptance checklist / 共享与整页验收清单

- [ ] Every recurring color has a defined role; there is no arbitrary fixed maximum palette size. / 每种重复使用的颜色都有明确语义，不设置人为的色彩数量上限。
- [ ] A neutral foundation organizes the interface without banning expressive colors. / 中性色负责组织界面，但不排斥丰富的色彩表达。
- [ ] Color emphasis is controlled by visual weight, area, placement, saturation, and contrast—not by a fixed hue count. / 通过视觉权重、面积、位置、饱和度和对比度控制颜色强调，而不是限制色相数量。
- [ ] Licat's Crystal Clear material, shared corner-radius family, component proportions, typography, spacing, iconography, and interaction language remain consistent. / Licat 的 Crystal Clear 材质、统一圆角体系、组件比例、字体、间距、图标和交互语言保持一致。
- [ ] Ordinary reading text remains clear; display headings are considered as possible color focal points. Neither neutralizing all headings nor coloring all headings is a valid automatic rule. / 普通阅读文字清晰；展示标题纳入色彩焦点选择。不得机械地将所有标题恢复中性，也不得机械地给所有标题着色。
- [ ] Category color is carried by meaningful identifiers, not automatically by every heading, tag, number, link or border in the container. / 分类色由有意义的标识承载，不自动扩散至容器内所有标题、标签、序号、链接和边框。
- [ ] Functional controls retain their interaction meaning; color does not compete unnecessarily with imagery or repeat the same emphasis across adjacent elements. / 功能控件保留交互语义；颜色不与图像无谓竞争，也不在相邻元素中重复强调。
- [ ] Review actual rendered components and complete page compositions in light and dark themes, including narrow layouts and representative dynamic backgrounds; verify meaningful foregrounds against their actual surfaces. / 检查浅深主题的实际组件及完整页面构图，包括窄屏及代表性动态背景，并根据实际表面检查重要前景色。
- [ ] Brand, status, and category colors are not confused. / 品牌色、状态色和分类色没有混用。
- [ ] Same semantic roles remain consistent across pages and components. / 同一语义在全站保持一致。
- [ ] Text, links, icons, lines, borders, and focus states have clear hierarchy. / 文字、链接、图标、线条、边框和焦点状态层级清晰。
- [ ] Semantic fills have an explicit authorization scope and a tested paired foreground color. / 语义填充色有明确授权范围，并与配对前景色完成对比度检查。
- [ ] Light and dark values are mapped and tested separately. / 浅色和深色变量分别映射并完成检查。
- [ ] Text and meaningful non-text contrast meet the selected WCAG target. / 文字和重要非文字元素达到选定的 WCAG 对比度要求。
- [ ] Meaning is not conveyed by color alone. / 语义没有仅依赖颜色表达。
- [ ] Category colors do not imply success or failure. / 分类色不会被误解为成功或失败。
- [ ] For Licat, Liquid Glass material, optical edges, transparency, general page backgrounds, and layout remain unchanged; only specifically authorized semantic fills may change. / 对 Licat，Liquid Glass 材质、光学边缘、透明度、通用页面背景和布局均保持不变；只有明确授权的语义填充色可以调整。
- [ ] No unrelated components, content, or interactions were changed. / 没有修改无关组件、内容或交互。

- [ ] Gradients have a specific expressive purpose, coherent intermediate colors and an appropriate visual weight. Their entire visible range is readable on representative actual backgrounds; text stays semantic and has a solid fallback, including forced-colors mode. No protected material gradients are changed. / 渐变具有明确表达目的，中间色协调，视觉权重合适；整个可见范围在代表性真实背景上可读，文字保持语义并具有纯色回退，包括强制颜色模式；不修改受保护的材质渐变。

## References / 参考资料

See [research sources and adopted principles](references/research-sources.md), [the role matrix](references/color-role-matrix.md), [the placement guide](references/color-placement.md), [the gradient design guide](references/gradient-color-design.md), and [Licat's existing color-token baseline](references/licat-token-baseline.md). / 研究来源、角色矩阵、色彩位置指南、渐变色设计指南及 Licat 现有颜色变量基线见配套参考文件。
