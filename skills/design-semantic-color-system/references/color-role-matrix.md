# Semantic color role matrix / 语义化颜色角色矩阵

This matrix is a practical vocabulary, not a requirement to implement every token. Map each role to the existing project's naming system. / 本表是实用语义词汇，不要求每个项目都实现全部变量。应映射到项目已有的命名体系。

## 1. Surface roles / 表面角色

Surface roles describe the meaning and hierarchy of a colored area. Keep semantic fills separate from translucent glass materials.

| Token role / 角色 | Meaning / 含义 | Use / 使用位置 | Notes / 注意 |
| --- | --- | --- | --- |
| surface.canvas | Main page/canvas area / 页面或画布底层 | App/page background / 应用或页面背景 | Theme-aware neutral / 随主题变化的中性色 |
| surface.content | Default content area / 普通内容区域 | Content groups, tables / 内容分组、表格 | Keep low emphasis / 保持低强调 |
| surface.brand | Brand-colored surface / 品牌色表面 | Primary action or brand emphasis / 主要操作或品牌强调 | Use only for intentional emphasis / 仅用于明确强调 |
| surface.raised | Visually elevated area / 抬升区域 | Menus, popovers, dialogs / 菜单、弹出层、对话框 | Do not confuse with a specific glass material / 不等于某种玻璃材质 |
| surface.overlay | Temporary overlay area / 临时浮层 | Dialog or overlay content / 对话框或浮层内容 | Pair with the relevant foreground / 与对应前景配对 |
| surface.inverse | High-contrast inverse area / 反色区域 | Inverse controls or emphasis areas / 反色控件或强调区域 | Requires an on-inverse foreground / 需要配对 on-inverse 前景 |
| surface.selected | Selected area / 选中区域 | Selected item or tab / 选中项或标签 | Keep distinct from focus / 与键盘焦点区分 |
| surface.information | Informational surface / 信息表面 | Info notice or status container / 信息通知或状态容器 | Usually subtle / 通常采用淡色 |
| surface.success | Success surface / 成功表面 | Success notice or valid state / 成功通知或有效状态 | Usually subtle / 通常采用淡色 |
| surface.warning | Warning surface / 警告表面 | Warning notice or caution / 警告通知或注意事项 | Preserve readable foreground / 保证前景可读 |
| surface.danger | Danger surface / 危险表面 | Error notice or destructive warning / 错误通知或危险操作提示 | Use strong treatment only when warranted / 仅在确有必要时使用强强调 |

## 2. Text and foreground roles / 文字与前景角色

| Token role / 角色 | Meaning / 含义 | Use / 使用位置 | Avoid / 避免 |
| --- | --- | --- | --- |
| text.primary | Highest-priority readable content / 最高优先级内容 | Page titles, section titles, primary values / 页面标题、区块标题、核心数值 | Decorative emphasis everywhere / 到处强调 |
| text.secondary | Supporting body content / 次级正文 | Descriptions, explanations / 描述、说明 | Essential instructions / 关键操作说明 |
| text.tertiary | Low-priority metadata / 低优先级元数据 | Dates, metadata, hints / 日期、元数据、辅助提示 | Long-form body copy / 长篇正文 |
| text.disabled | Unavailable control text / 不可用控件文字 | Disabled controls / 禁用控件 | Ordinary secondary text / 普通次级文字 |
| text.inverse | Foreground on a bold colored surface / 强色表面上的文字 | Text on an explicitly authorized solid accent / 获准使用的强调色实底上的文字 | Arbitrary light/dark sections / 任意浅深背景 |
| text.brand | Brand-specific emphasis / 品牌强调 | Brand signature or selected emphasis / 品牌标识、选中强调 | All headings or every link / 所有标题或所有链接 |
| text.link | Navigational/actionable text / 可导航或可操作文字 | Inline links, text actions / 行内链接、文字操作 | Noninteractive copy styled as links / 非交互文字 |

## 3. Foreground-on-surface roles / 表面配对前景角色

| Token role / 角色 | Meaning / 含义 | Pair with / 配对表面 |
| --- | --- | --- |
| foreground.on-brand | Readable text/icon on brand fill / 品牌填充上的可读前景 | surface.brand |
| foreground.on-information | Readable text/icon on information fill / 信息填充上的可读前景 | surface.information |
| foreground.on-success | Readable text/icon on success fill / 成功填充上的可读前景 | surface.success |
| foreground.on-warning | Readable text/icon on warning fill / 警告填充上的可读前景 | surface.warning |
| foreground.on-danger | Readable text/icon on danger fill / 危险填充上的可读前景 | surface.danger |
| foreground.on-inverse | Readable text/icon on inverse surface / 反色表面上的可读前景 | surface.inverse |

Always test the actual foreground/background pair. Do not assume white text works on every saturated hue, or dark text works on every pale tint. / 必须检查实际前景与背景配对；不能假设白字适用于所有鲜艳色，也不能假设深色文字适用于所有浅色底。

## 4. Icon roles / 图标角色

| Token role / 角色 | Meaning / 含义 | Use / 使用位置 |
| --- | --- | --- |
| icon.default | Ordinary interface icon / 普通界面图标 | Navigation, utility, neutral controls / 导航、工具、普通控件 |
| icon.subtle | Secondary icon / 次级图标 | Metadata and supporting details / 元数据、辅助信息 |
| icon.brand | Brand or primary-action icon / 品牌或主要操作图标 | Primary action and brand identity / 主要操作、品牌识别 |
| icon.information | Informational or in-progress / 信息或进行中 | Info and progress states / 信息、进度状态 |
| icon.success | Favorable completed state / 成功完成 | Valid, completed, successful / 有效、完成、成功 |
| icon.warning | Caution / 警告 | Cautionary state / 需注意状态 |
| icon.danger | Error or destructive / 错误或危险 | Invalid, failed, destructive / 无效、失败、危险操作 |
| icon.disabled | Unavailable control / 不可用控件 | Disabled controls / 禁用控件 |

## 5. Lines and borders / 线条与边框

| Token role / 角色 | Meaning / 含义 | Use / 使用位置 |
| --- | --- | --- |
| separator.subtle | Quiet content separation / 轻量内容分隔 | Section dividers, table row separators / 区块分割、表格行线 |
| border.default | Ordinary component boundary / 普通组件边界 | Inputs and bounded controls / 输入框、控件 |
| border.strong | Important boundary / 强调边界 | Important grouping or selected region / 重要分组、选中区域 |
| border.focus | Keyboard focus / 键盘焦点 | Focus-visible indicator / 键盘焦点指示 |
| border.information | Informational state / 信息状态 | Informational validation or progress / 信息校验、进度 |
| border.success | Successful validation / 成功校验 | Validated fields or completion state / 有效字段、完成状态 |
| border.warning | Caution state / 警告状态 | Warning validation / 警告校验 |
| border.danger | Error or invalid state / 错误或无效状态 | Invalid fields, destructive warning / 无效字段、危险提示 |

Do not substitute a semantic border for an optical glass rim. Glass rims and specular edges belong to material tokens. / 不得用语义边框替代玻璃光学边缘；玻璃边缘和高光属于材质变量。

## 6. Status roles / 状态角色

| Role / 角色 | User interpretation / 用户理解 | Common hue convention / 常见色彩惯例 | Typical copy / 典型文案 |
| --- | --- | --- | --- |
| information | Useful information, active, or in progress / 信息、进行中 | Blue or cyan / 蓝色、青色 | In progress, note, information / 进行中、说明、信息 |
| success | Completed, valid, or favorable / 已完成、有效、正向 | Green or teal / 绿色、蓝绿色 | Saved, completed, verified / 已保存、已完成、已验证 |
| warning | Caution; review before proceeding / 注意，继续前应检查 | Amber, yellow, or orange / 琥珀色、黄色、橙色 | Review required, expiring / 需要检查、即将过期 |
| danger | Error, failure, destructive, or serious risk / 错误、失败、危险操作或严重风险 | Red / 红色 | Failed, invalid, delete / 失败、无效、删除 |
| discovery (optional) | New feature or onboarding / 新功能或引导 | Often purple or a distinctive accent / 常见紫色或独特强调色 | New, explore, introduced / 新增、探索、上线 |

These hue associations are conventions, not universal rules. Confirm the audience and domain. A stock chart, for example, may use a different positive/negative convention in different markets. / 这些色彩联想是惯例，不是普遍规则；必须结合受众和行业确认。例如不同市场的股票图表可能采用不同的涨跌颜色约定。

## 7. Category accents / 内容分类色

Category accents distinguish *what kind* of content something is, not *what state* it is in.

| Example category / 示例类别 | Possible approach / 可选方式 |
| --- | --- |
| Client project / 客户项目 | One stable category accent / 固定分类色 |
| Original project / 自有项目 | A different stable category accent / 另一种固定分类色 |
| Article topic / 文章主题 | Neutral labels first; limited accent set if needed / 优先中性标签，必要时使用有限强调色 |
| Product family / 产品系列 | Stable mapping by family / 按系列固定映射 |

Do not use success green to mean "client project" or danger red to mean "urgent topic" unless the product's explicit state semantics also match. A category accent should be replaceable by another accent without changing the meaning of the content. / 不要用成功绿表示“客户项目”，也不要用危险红表示“紧急主题”，除非内容本身确实表达对应状态。分类色可以替换为另一种强调色而不改变类别本身的含义。

## 8. Color breadth and visual weight / 色彩丰富度与视觉权重

There is no universal or Licat-wide maximum number of hues. Do not apply an arbitrary four-color limit. Distinguish the number of **semantic roles** from the number of **actual color values**: keep roles purposeful and reusable, while allowing each role to use theme-appropriate values and allowing a broad categorical or data palette when the content needs it. / 不存在适用于所有界面或 Licat 全站的统一色彩数量上限，不采用“四种颜色以内”之类的人为限制。应区分**语义角色数量**与**实际色值数量**：语义角色要有明确用途并可复用；每个角色可以在不同主题中使用不同色值，内容确有需要时也可以使用丰富的分类色或数据色板。

| Dimension / 维度 | Rule / 规则 |
| --- | --- |
| Neutral foundation / 中性基础 | Keep ordinary page structure, text, default icons, separators, and quiet controls neutral. In dark mode, use dark neutrals rather than reversing the light palette mechanically. / 页面结构、普通文字、默认图标、分隔线和低干扰控件保持中性；深色模式使用深中性色，不机械反转浅色色板。 |
| Color expression / 色彩表达 | Use different hues for real brand, status, category, discovery, and data needs. A hue must have a role; do not invent a different color for every component. / 根据真实的品牌、状态、分类、新发现和数据需求使用不同色相。每种颜色都必须有角色，不要为每个组件随意造色。 |
| Visual weight / 视觉权重 | Use area, saturation, lightness, contrast, position, and repetition to establish emphasis. A small vivid accent can be strong; a larger colored region is appropriate only when its purpose is clear. / 通过面积、饱和度、明度、对比度、位置和重复频率建立主次。小面积鲜艳点缀也可以很突出；较大彩色区域必须有明确目的。 |
| Material boundary / 材质边界 | Do not confuse colorful content or semantic accents with permission to tint every glass surface. Keep Licat's Crystal Clear material and optical treatment unchanged. / 内容色彩和语义强调不代表可以给所有玻璃表面染色；Licat 的 Crystal Clear 材质及光学效果保持不变。 |
| Brand consistency / 品牌一致性 | Keep material, geometry, corner radii, component proportions, typography, spacing, iconography, and interaction patterns consistent while the palette varies. / 色彩可以变化，但材质、几何形态、圆角、组件比例、字体、间距、图标和交互方式必须统一。 |

The practical rule is **neutral-led, not neutral-only**: let neutrals organize the interface and let purposeful colors carry meaning. / 实践原则是**中性色主导，而非中性色垄断**：由中性色组织界面，由有明确用途的颜色表达含义。

## 9. Data visualization / 数据可视化

| Scale / 色彩体系 | Encodes / 表达内容 | Design rule / 设计规则 |
| --- | --- | --- |
| Categorical / 分类 | Discrete groups / 离散类别 | Distinct hues with balanced visual weight / 色相有区别、视觉权重均衡 |
| Sequential / 顺序 | Low-to-high magnitude / 数值从低到高 | Ordered lightness/chroma progression / 明度或色度按顺序变化 |
| Diverging / 发散 | Values around a meaningful midpoint / 围绕中点的正负变化 | Two directions plus a neutral midpoint / 两个方向色加中性中点 |

Use labels, legends, markers, and direct values so data is not encoded by hue alone. / 使用标签、图例、标记和直接数值，避免只依赖色相表达数据。

## 10. Placement is a separate decision / 用色位置是独立的设计决策

A token's meaning does not authorize its use on every eligible property. Choose a meaningful carrier and review its visual weight in the full composition. Headings, particularly expressive display headings, can be effective color carriers alongside icons, labels and diagrams. Ordinary reading titles may stay neutral; technical tags, dates, ordinal numbers and action arrows retain their own roles. See [Color placement and visual hierarchy](color-placement.md) for element defaults and headline examples. / 变量含义不意味着可以在所有属性上使用该颜色。选择有意义的载体并检查其整页视觉权重。标题，尤其是表现性展示标题，与图标、标签和图解一样，都可以成为有效的色彩载体。普通阅读标题可保持中性，技术标签、日期、序号和操作箭头保留自身语义。具体策略及标题案例见色彩位置指南。
