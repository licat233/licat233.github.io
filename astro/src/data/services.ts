export type ServiceFaq = { question: string; answer: string };
export type ServiceCopy = {
  title: string;
  seoTitle: string;
  description: string;
  lead: string;
  bestFor: string;
  scenarios: string[];
  deliverables: string[];
  included: string[];
  excluded: string[];
  process: string[];
  pricing: string;
  faqs: ServiceFaq[];
};
export type Service = {
  slug: string;
  series: "website-development" | "website-growth" | "enterprise-ai";
  relatedProjectNames: string[];
  zh: ServiceCopy;
  en: ServiceCopy;
};

export const serviceSeries = [
  {
    id: "website-development",
    zhTitle: "网站开发",
    enTitle: "Website Development",
    zhDescription: "从企业官网到定制业务功能，让网站成为真正可用的业务工具。",
    enDescription: "From business websites to custom workflows, build a site that supports real work."
  },
  {
    id: "website-growth",
    zhTitle: "网站运营与增长",
    enTitle: "Website Growth & Marketing",
    zhDescription: "持续维护网站内容、改善搜索可见性，并让访问者更容易采取行动。",
    enDescription: "Keep your site useful, improve search visibility and make the next step easier."
  },
  {
    id: "enterprise-ai",
    zhTitle: "企业 AI 解决方案",
    enTitle: "Enterprise AI Solutions",
    zhDescription: "把企业知识、文件、权限和 AI 工作流程连接起来，而不只是增加一个聊天窗口。",
    enDescription: "Connect business knowledge, files, permissions and AI workflows—not just another chatbot."
  }
] as const;

export const services: Service[] = [
  {
    slug: "website-development",
    series: "website-development",
    relatedProjectNames: ["Licat.xyz"],
    zh: {
      title: "企业官网搭建与多语言网站开发",
      seoTitle: "企业官网与多语言网站开发 | Licat",
      description: "为企业搭建结构清晰、加载快速、便于维护的官网与多语言网站，让网站更好地介绍业务并承接客户咨询。",
      lead: "从访客要了解什么、如何找到信息、下一步要做什么开始规划网站，而不是先堆叠页面和视觉效果。",
      bestFor: "适合准备建立品牌官网、替换老旧网站，或需要面向不同国家和语言展示业务的企业。",
      scenarios: [
        "企业刚开始拓展线上业务，需要一个可信、清楚的官方网站。",
        "旧网站加载慢、手机体验差，内容结构也难以继续维护。",
        "业务面向多个国家，需要中英文或更多语言页面，并保持内容一致。",
        "产品、服务和项目资料越来越多，需要更容易扩展的内容结构。"
      ],
      deliverables: [
        "网站信息架构、导航结构和页面清单。",
        "适配桌面与手机的页面设计和前端实现。",
        "可维护的内容组织方式，以及约定范围内的内容迁移。",
        "基础 SEO、站点地图、语言版本和部署配置。",
        "上线检查、编辑说明和后续维护建议。"
      ],
      included: [
        "企业首页、关于我们、产品或服务、项目展示、资源和联系页面。",
        "响应式布局、基础无障碍处理和清晰的页面导航。",
        "按项目需要配置 Astro 等成熟技术、内容模型和部署平台。",
        "约定范围内的中英文页面及 SEO 元数据。"
      ],
      excluded: [
        "品牌命名、完整视觉识别系统、专业摄影和视频拍摄，除非单独约定。",
        "第三方平台、域名、付费字体及其他服务的订阅费用。",
        "上线后的持续内容运营和新增功能开发，除非纳入维护范围。"
      ],
      process: [
        "沟通业务、目标客户、内容资料和网站需要完成的任务。",
        "确认页面结构、功能边界、语言范围和交付清单。",
        "完成设计与开发，提供可审阅版本并根据约定反馈调整。",
        "部署上线，检查页面、表单、移动端和搜索基础配置。"
      ],
      pricing: "标准网站可按明确的页面与功能范围报价；多语言、复杂内容模型或定制功能按实际需求单独评估。",
      faqs: [
        { question: "网站上线后，我可以自己更新内容吗？", answer: "可以。会根据项目规模选择合适的内容维护方式，并提供必要的编辑说明；是否配置独立 CMS 会在需求阶段确定。" },
        { question: "可以在现有网站上改造，而不是全部重做吗？", answer: "可以。先检查现有技术、内容和部署方式，再判断哪些部分值得保留，避免为了重做而重做。" },
        { question: "是否支持英文和其他语言？", answer: "支持。会先确定语言版本、内容来源和维护方式，避免只翻译页面外壳，却遗漏正文、SEO 元数据或交互内容。" }
      ]
    },
    en: {
      title: "Business Website Development",
      seoTitle: "Business Website Development | Licat",
      description: "Build a clear, fast and maintainable business website that explains your offer and gives visitors a useful next step.",
      lead: "Start with what visitors need to understand, how they find it and what they should do next—not with a pile of pages or visual effects.",
      bestFor: "For businesses launching a website, replacing an outdated site or presenting their work across multiple languages and markets.",
      scenarios: [
        "Your business needs a credible website to support a new or growing online presence.",
        "The current site is slow, difficult to use on mobile or hard to maintain.",
        "You serve several markets and need consistent Chinese, English or additional language pages.",
        "Your products, services and resources are growing beyond the structure of the current site."
      ],
      deliverables: [
        "Information architecture, navigation and a page plan.",
        "Responsive page design and front-end implementation.",
        "A maintainable content structure and agreed content migration.",
        "Baseline SEO, sitemap, language routing and deployment configuration.",
        "Launch checks, editing notes and practical maintenance guidance."
      ],
      included: [
        "Agreed pages such as Home, About, Products or Services, Projects, Resources and Contact.",
        "Responsive layouts, clear navigation and baseline accessibility.",
        "A suitable, established stack such as Astro where it fits the project.",
        "Agreed Chinese and English content plus page metadata."
      ],
      excluded: [
        "Brand naming, a full identity system, professional photography or video production unless agreed separately.",
        "Subscriptions for domains, third-party platforms, paid fonts and other external services.",
        "Ongoing content operations or new feature work beyond the agreed launch scope."
      ],
      process: [
        "Discuss the business, target customers, available content and the jobs the website must do.",
        "Agree on structure, features, languages, boundaries and deliverables.",
        "Design and build the site, then review it against the agreed feedback rounds.",
        "Launch and check pages, forms, mobile layouts and baseline search setup."
      ],
      pricing: "A standard site is quoted against an agreed page and feature scope. Multilingual content models and custom functionality are estimated separately.",
      faqs: [
        { question: "Can I update the website myself after launch?", answer: "Yes. The content workflow is chosen to fit the project, with practical editing guidance. Whether a separate CMS is needed is decided during discovery." },
        { question: "Can you improve my current site instead of rebuilding it?", answer: "Yes. The existing stack, content and deployment are reviewed first so useful parts can be kept rather than replaced without a reason." },
        { question: "Do you support English and other languages?", answer: "Yes. Language routes, source content and maintenance are planned together so translations cover the actual page content, metadata and interactions." }
      ]
    }
  },
  {
    slug: "custom-website-development",
    series: "website-development",
    relatedProjectNames: ["Enterprise AI Foundation", "Enterprise AI Office", "ToolScout"],
    zh: {
      title: "独立站功能定制与业务系统开发",
      seoTitle: "网站功能定制与业务系统开发 | Licat",
      description: "为现有网站增加会员、数据接口、在线工具和业务流程，让网站从信息展示扩展为可实际使用的业务系统。",
      lead: "当现成插件无法准确匹配业务流程时，定制开发可以把关键步骤、数据和权限放进同一个连贯的使用体验。",
      bestFor: "适合已经有网站或明确业务流程，希望增加专属功能、连接第三方服务或减少人工重复操作的团队。",
      scenarios: [
        "需要会员登录、不同用户权限、私人内容或专属资料访问。",
        "希望把报价、计算、配置、查询或资料收集流程放到网站上。",
        "现有网站需要连接支付、邮件、内部系统或第三方 API。",
        "团队反复在多个工具之间复制数据，希望把关键步骤连接起来。"
      ],
      deliverables: [
        "需求梳理、用户流程和功能范围说明。",
        "前后端功能、数据模型和 API 集成。",
        "按需要实现身份验证、角色权限和受保护的数据访问。",
        "关键流程测试、部署配置和使用说明。"
      ],
      included: [
        "网站前端交互、表单、计算器、配置器和资料查询功能。",
        "服务端 API、数据存储和第三方系统集成。",
        "按项目范围实现账户、角色和资源访问控制。",
        "必要的错误提示、状态反馈和移动端交互。"
      ],
      excluded: [
        "未经评估就承诺接入任意第三方系统或使用其未开放的接口。",
        "第三方平台、支付渠道、模型 API 和云服务的使用费用。",
        "未列入需求范围的 ERP、CRM 或大型企业系统整体替换。"
      ],
      process: [
        "从实际使用场景出发，画清楚用户、数据和业务步骤。",
        "确定必须实现的功能、权限边界、外部依赖和验收方式。",
        "先完成核心流程，再补充必要的界面状态和异常处理。",
        "在真实环境中验证集成与权限，交付使用说明。"
      ],
      pricing: "按需求评估和功能范围报价。涉及外部 API、复杂权限或多系统集成时，会先确认依赖和边界。",
      faqs: [
        { question: "是否必须使用某一种技术栈？", answer: "不必。会先评估现有网站和维护条件，优先复用成熟技术与已有系统，不为了技术偏好增加迁移成本。" },
        { question: "可以只开发一个功能，而不改整个网站吗？", answer: "可以。只要现有架构允许，就会把功能限制在必要范围内，尽量不影响其他页面和已有流程。" },
        { question: "能否连接现有软件或 API？", answer: "可以先检查接口文档、授权方式和数据格式，再判断集成范围。无法验证的能力不会被当作已支持功能承诺。" }
      ]
    },
    en: {
      title: "Custom Website & Business System Development",
      seoTitle: "Custom Website Functionality | Licat",
      description: "Add membership, APIs, online tools and business workflows to your website so it can do more than display information.",
      lead: "When off-the-shelf plugins do not match the way your business works, custom development can connect the important steps, data and permissions.",
      bestFor: "For teams with an existing website or a clear workflow that need tailored features, third-party integrations or less repetitive manual work.",
      scenarios: [
        "You need member accounts, different access levels or private resources.",
        "You want quoting, calculation, configuration or data collection to happen on your site.",
        "Your website needs to connect with payment, email, internal software or third-party APIs.",
        "Staff repeatedly copy information between tools and want a more connected workflow."
      ],
      deliverables: [
        "Requirements, user flows and a clear feature scope.",
        "Front-end functionality, data models and API integrations.",
        "Authentication, roles and protected access where required.",
        "Key-flow tests, deployment configuration and usage notes."
      ],
      included: [
        "Interactive pages, forms, calculators, configurators and lookup tools.",
        "Server-side APIs, data storage and agreed third-party integrations.",
        "Account, role and resource permissions within the agreed scope.",
        "Useful validation, error states and mobile interactions."
      ],
      excluded: [
        "Unverified promises to connect any third-party system or undocumented interface.",
        "Usage charges for external platforms, payment providers, model APIs and cloud services.",
        "Replacing a full ERP, CRM or enterprise platform unless separately scoped."
      ],
      process: [
        "Map the real user scenario, data involved and business steps.",
        "Agree on required features, permission boundaries, dependencies and acceptance criteria.",
        "Build the core workflow first, then add the necessary interface and error states.",
        "Verify integrations and permissions in the target environment, then document usage."
      ],
      pricing: "Quoted after reviewing the requirements and feature scope. External APIs, complex permissions and multi-system integrations are assessed before commitment.",
      faqs: [
        { question: "Do we have to use a particular technology stack?", answer: "No. The existing site and maintenance needs are reviewed first. Established tools and current systems are reused where practical." },
        { question: "Can you build one feature without rebuilding the whole site?", answer: "Yes, when the current architecture allows it. The work stays focused on the required feature and avoids disturbing unrelated pages." },
        { question: "Can you integrate our existing software or API?", answer: "The API documentation, authorization and data formats are reviewed first. Capabilities that cannot be verified are not promised as supported." }
      ]
    }
  },
  {
    slug: "website-operations",
    series: "website-growth",
    relatedProjectNames: ["Licat.xyz"],
    zh: {
      title: "独立站运营与网站内容维护",
      seoTitle: "独立站运营与网站维护服务 | Licat",
      description: "持续维护网站页面、产品与内容，检查关键功能和访问数据，让网站保持准确、可用，并跟上业务变化。",
      lead: "网站上线不是运营的终点。产品、服务和客户问题会变化，网站也需要及时更新，才能持续帮助客户做判断。",
      bestFor: "适合已经有网站，但缺少稳定维护时间、内容更新流程或技术支持的企业和个人品牌。",
      scenarios: [
        "网站上线后长期没有更新，产品、服务或联系方式已经过时。",
        "团队有新内容，却不熟悉网站发布流程和技术细节。",
        "网站需要定期检查页面、链接、表单和基础运行状态。",
        "希望有人根据实际访问反馈，持续提出并落实小幅改进。"
      ],
      deliverables: [
        "约定范围内的页面、产品、服务和文章更新。",
        "内容排版、图片处理和基础页面检查。",
        "定期检查关键链接、表单和网站运行情况。",
        "简明的工作记录与阶段性改进建议。"
      ],
      included: [
        "日常内容发布、已有页面信息更新和小范围调整。",
        "按约定频率检查重要页面和联系入口。",
        "基于可用数据观察访问行为和内容表现。",
        "整理需要进一步开发或优化的问题。"
      ],
      excluded: [
        "大型网站重构、全新业务系统或大规模视觉改版。",
        "广告预算、第三方订阅费用及未约定的外包制作费用。",
        "没有数据或依据支持的流量、排名和销售额承诺。"
      ],
      process: [
        "了解现有网站、内容来源、更新频率和业务负责人。",
        "约定维护范围、响应方式、发布权限和沟通节奏。",
        "按计划更新内容并检查关键页面与功能。",
        "定期回顾已完成事项和下一阶段值得处理的问题。"
      ],
      pricing: "按月度维护范围和更新频率收取服务费。大型改版或独立开发任务单独评估。",
      faqs: [
        { question: "是否需要每个月发布固定数量的文章？", answer: "不需要为了数量而发布内容。更新节奏应由业务变化、客户问题和可用资料决定。" },
        { question: "可以只维护技术，不负责内容吗？", answer: "可以。技术维护、内容发布和持续优化可以按实际需要组合，不必购买不需要的服务。" },
        { question: "如果发现需要新增功能怎么办？", answer: "会先说明问题和影响，再作为单独任务评估范围与费用，不会把大型开发悄悄塞进日常维护。" }
      ]
    },
    en: {
      title: "Website Operations & Content Maintenance",
      seoTitle: "Website Operations & Maintenance | Licat",
      description: "Keep pages, products and content accurate, check key functions and review useful data as your business changes.",
      lead: "Launch is not the end of website work. Products, services and customer questions change, and the site needs to keep up to remain useful.",
      bestFor: "For businesses and independent brands that have a website but lack the time, publishing process or technical support to maintain it consistently.",
      scenarios: [
        "The site has not been updated and product, service or contact information is out of date.",
        "Your team has new content but does not have a reliable publishing workflow.",
        "Important pages, links, forms and basic site behavior need regular checks.",
        "You want practical improvements based on real visitor feedback."
      ],
      deliverables: [
        "Agreed updates to pages, products, services and articles.",
        "Content formatting, image preparation and basic page checks.",
        "Regular checks of key links, forms and site behavior.",
        "Concise work notes and prioritized improvement suggestions."
      ],
      included: [
        "Routine publishing, existing page updates and small adjustments.",
        "Checks of important pages and contact paths at an agreed cadence.",
        "Review of available traffic and content data.",
        "A clear list of issues that may need separate development or optimization."
      ],
      excluded: [
        "Large rebuilds, new business systems or a full visual redesign.",
        "Advertising spend, third-party subscriptions and unagreed production costs.",
        "Unsupported promises about traffic, rankings or revenue."
      ],
      process: [
        "Review the current site, content sources, update frequency and owners.",
        "Agree on maintenance scope, response expectations, publishing access and cadence.",
        "Publish planned updates and check important pages and functions.",
        "Review completed work and the next useful improvements."
      ],
      pricing: "A monthly service fee is based on the maintenance scope and update frequency. Larger redesigns or development tasks are estimated separately.",
      faqs: [
        { question: "Do we need to publish a fixed number of articles each month?", answer: "No. Content should follow business changes, customer questions and available evidence—not an arbitrary publishing quota." },
        { question: "Can you handle technical maintenance without content publishing?", answer: "Yes. Technical maintenance, publishing and ongoing optimization can be combined according to what you actually need." },
        { question: "What if the site needs a new feature?", answer: "The issue and its impact are explained first. Larger development work is scoped separately rather than hidden inside routine maintenance." }
      ]
    }
  },
  {
    slug: "website-optimization",
    series: "website-growth",
    relatedProjectNames: ["Licat.xyz"],
    zh: {
      title: "网站 SEO、GEO、性能与转化优化",
      seoTitle: "网站 SEO/GEO 与性能优化服务 | Licat",
      description: "从搜索意图、页面内容、技术 SEO、网站速度和用户体验入手，找出影响网站可见性与咨询转化的实际问题。",
      lead: "优化不是把关键词塞进页面，也不是只追求一个分数。真正要解决的是：合适的人能否找到页面、理解内容，并顺利采取下一步行动。",
      bestFor: "适合有网站基础，希望改善自然搜索表现、AI 搜索可见性、页面速度或访客咨询体验的企业。",
      scenarios: [
        "页面已经发布，但搜索引擎难以理解主题，或不同页面争抢同一搜索意图。",
        "网站有访问量，却很少有人继续浏览产品、服务或发起咨询。",
        "页面加载慢、移动端体验差，或重要内容被复杂布局和交互隐藏。",
        "希望让网站内容更容易被搜索引擎和 AI 助手读取、理解和引用。"
      ],
      deliverables: [
        "网站结构、关键词与搜索意图的页面归属检查。",
        "Title、Meta Description、标题层级、内部链接和结构化数据优化。",
        "技术 SEO、索引、站点地图、语言版本和页面性能改进。",
        "围绕客户场景、问题和决策过程调整内容与 CTA。",
        "修复清单、实施结果和后续观察建议。"
      ],
      included: [
        "检查现有页面的搜索意图、内容覆盖和重复主题。",
        "修复可确认的技术问题、失效链接和元数据问题。",
        "改善移动端布局、阅读体验和关键转化入口。",
        "根据实际业务目标确定优先级，而不是平均修改所有页面。"
      ],
      excluded: [
        "保证特定关键词排名、AI 引用次数或固定流量增长。",
        "没有证据支持的搜索量、转化率或竞争对手数据。",
        "超出约定范围的整站重构、长期内容生产或广告投放。"
      ],
      process: [
        "明确目标客户、业务目标和最需要改善的页面。",
        "结合网站现状与可用数据，找出影响最大的具体问题。",
        "优先实施有明确依据、影响范围可控的优化。",
        "检查上线结果，并根据后续数据决定下一步。"
      ],
      pricing: "可按单次审查与整改项目报价，也可按月度持续优化。具体范围取决于网站规模和需要处理的问题。",
      faqs: [
        { question: "SEO 和 GEO 有什么区别？", answer: "SEO 关注搜索引擎发现、理解和展示页面；GEO 更关注内容能否被生成式搜索系统理解并作为答案来源。两者都需要清晰、有依据且真正有用的内容。" },
        { question: "优化后多久能看到搜索结果变化？", answer: "取决于网站当前状态、搜索引擎抓取与索引节奏以及竞争环境。可以检查实施情况和后续趋势，但不能承诺固定见效日期。" },
        { question: "会不会只改标题和关键词？", answer: "不会。会先判断搜索意图和页面是否真正回答了客户问题，再决定需要调整内容、结构、技术还是用户体验。" }
      ]
    },
    en: {
      title: "Website SEO, GEO, Performance & Conversion Optimization",
      seoTitle: "Website SEO, GEO & Performance | Licat",
      description: "Improve search intent coverage, technical SEO, page speed and user experience to help the right visitors find and use your website.",
      lead: "Optimization is not keyword stuffing or chasing a single score. The real questions are whether the right people can find a page, understand it and take the next step.",
      bestFor: "For businesses that want to improve organic search, AI search visibility, page performance or the experience that leads to inquiries.",
      scenarios: [
        "Pages are published, but search engines struggle to understand their topics or several pages target the same intent.",
        "The site receives visits but few people explore services or submit an inquiry.",
        "Pages load slowly, mobile layouts are difficult to use or important content is buried.",
        "You want content that search engines and AI assistants can read, understand and reference more easily."
      ],
      deliverables: [
        "Review of site structure, keywords, search intent and page ownership.",
        "Title, meta description, heading, internal-link and structured-data improvements.",
        "Technical SEO, indexing, sitemap, language and performance fixes.",
        "Content and CTA improvements based on customer scenarios and decisions.",
        "A prioritized issue list, implementation notes and follow-up guidance."
      ],
      included: [
        "Review of search intent, content coverage and overlapping topics.",
        "Fixes for confirmed technical issues, broken links and metadata problems.",
        "Improvements to mobile layout, reading experience and key conversion paths.",
        "Prioritization around business goals instead of changing every page equally."
      ],
      excluded: [
        "Guaranteed rankings, AI citations or a fixed increase in traffic.",
        "Search volume, conversion or competitor figures without reliable evidence.",
        "A full rebuild, ongoing content production or advertising beyond the agreed scope."
      ],
      process: [
        "Clarify target customers, business goals and the pages that matter most.",
        "Review the current site and available data to identify the biggest practical issues.",
        "Implement evidence-based improvements with a clear and manageable scope.",
        "Check the published changes and use later data to choose the next step."
      ],
      pricing: "Available as a one-off review and implementation project or ongoing monthly optimization. Scope depends on site size and the issues involved.",
      faqs: [
        { question: "What is the difference between SEO and GEO?", answer: "SEO helps search engines discover, understand and present pages. GEO focuses on making content understandable and useful as a source for generative search systems. Both depend on clear, reliable and genuinely helpful information." },
        { question: "How soon will search results change?", answer: "It depends on the site's current state, crawling and indexing, and the competitive landscape. Implementation and trends can be reviewed, but a fixed result date cannot be promised." },
        { question: "Will you only change titles and keywords?", answer: "No. Search intent and whether the page actually answers customer questions are reviewed first. Changes may involve content, structure, technical setup or user experience." }
      ]
    }
  },
  {
    slug: "advertising-management",
    series: "website-growth",
    relatedProjectNames: [],
    zh: {
      title: "Google Ads 广告账户管理与代运营",
      seoTitle: "Google Ads 广告管理与代运营 | Licat",
      description: "围绕业务目标规划 Google Ads 账户、关键词、广告和落地页，持续检查投放数据并改善预算使用效率。",
      lead: "广告不是把预算交给平台自动消耗。先弄清楚要获得哪类客户、哪些搜索值得参与，以及如何判断一次点击是否有业务价值。",
      bestFor: "适合已经明确产品或服务、希望通过 Google 搜索广告获取潜在客户，并愿意提供必要业务信息与转化数据的企业。",
      scenarios: [
        "刚开始投放 Google Ads，需要建立清晰的账户结构和关键词范围。",
        "账户已经在花钱，但搜索词不相关、线索质量不稳定或转化追踪不完整。",
        "广告带来访问，却因为落地页信息不清楚而没有形成有效咨询。",
        "需要持续检查搜索词、预算分配、广告内容和转化数据。"
      ],
      deliverables: [
        "账户结构、广告系列和目标设置建议。",
        "关键词与搜索词研究、否定关键词和广告文案。",
        "转化追踪检查，以及与落地页的基本匹配。",
        "定期查看投放数据并提出可执行的调整。",
        "简明的投放记录与阶段性复盘。"
      ],
      included: [
        "Google Ads 搜索广告的规划、设置和日常管理。",
        "关键词、搜索词、否定关键词和广告素材维护。",
        "在约定范围内检查转化追踪和落地页。",
        "按业务目标观察线索数量、质量和成本变化。"
      ],
      excluded: [
        "客户支付给 Google 的广告预算；广告费与管理服务费分开。",
        "未经确认的销售额、线索数量或广告回报承诺。",
        "完整品牌策略、视频拍摄或复杂落地页开发，除非单独约定。"
      ],
      process: [
        "了解产品或服务、目标市场、客户价值和现有广告账户。",
        "确认投放目标、预算边界、转化定义和需要的访问权限。",
        "整理账户与关键词，建立广告并检查转化追踪。",
        "持续观察搜索词和结果，按数据调整并定期复盘。"
      ],
      pricing: "按月收取广告管理服务费；广告预算由客户直接支付给 Google，不计入管理费。",
      faqs: [
        { question: "广告预算需要交给你代付吗？", answer: "不需要。建议客户直接向 Google 支付广告费用，管理服务费单独结算，账户和预算透明可查。" },
        { question: "可以保证广告带来多少客户吗？", answer: "不能在不了解市场、产品、竞争和落地页的情况下保证线索数量或回报。会先建立可观察的目标，再根据真实数据调整。" },
        { question: "是否必须重新建立广告账户？", answer: "不一定。会先检查现有账户结构、历史数据和权限，能保留的资产会尽量保留。" }
      ]
    },
    en: {
      title: "Google Ads Management",
      seoTitle: "Google Ads Management | Licat",
      description: "Plan Google Ads campaigns, keywords and landing pages around business goals, then review performance and budget use over time.",
      lead: "Advertising is not about letting a platform spend a budget automatically. First define the customers you want, the searches worth entering and what makes a click valuable to the business.",
      bestFor: "For businesses with a defined offer that want qualified leads from Google Search and can provide the business context and conversion data needed to manage campaigns.",
      scenarios: [
        "You are starting Google Ads and need a clear account structure and keyword scope.",
        "The account spends money but attracts irrelevant searches or inconsistent lead quality.",
        "Ads bring visits, but unclear landing pages fail to turn them into useful inquiries.",
        "You need ongoing review of search terms, budgets, ad copy and conversion data."
      ],
      deliverables: [
        "Campaign structure and objective recommendations.",
        "Keyword and search-term research, negative keywords and ad copy.",
        "Conversion tracking review and basic landing-page alignment.",
        "Regular performance reviews and practical adjustments.",
        "Concise campaign notes and periodic reviews."
      ],
      included: [
        "Planning, setup and ongoing management of Google Search campaigns.",
        "Maintenance of keywords, search terms, negative keywords and ad assets.",
        "Conversion tracking and landing-page checks within the agreed scope.",
        "Review of lead volume, quality and cost against business goals."
      ],
      excluded: [
        "The advertising budget paid to Google; ad spend is separate from the management fee.",
        "Unverified promises about sales, lead volume or advertising returns.",
        "Full brand strategy, video production or complex landing-page development unless agreed separately."
      ],
      process: [
        "Review the offer, target market, customer value and existing ad account.",
        "Agree on objectives, budget boundaries, conversion definitions and access.",
        "Organize the account and keywords, launch ads and check conversion tracking.",
        "Review search terms and performance, make data-led changes and report back."
      ],
      pricing: "A monthly management fee applies. The client pays Google directly for advertising spend; it is not included in the service fee.",
      faqs: [
        { question: "Do I need to send the ad budget to you?", answer: "No. The client should pay Google directly. The management fee is separate, and account spending remains visible to the account owner." },
        { question: "Can you guarantee a number of leads or a return?", answer: "Not without understanding the market, offer, competition and landing page. We define measurable goals first, then adjust using actual data." },
        { question: "Do we have to create a new ad account?", answer: "Not necessarily. The current structure, history and access are reviewed first, and useful account assets are kept where possible." }
      ]
    }
  },
  {
    slug: "enterprise-ai-systems",
    series: "enterprise-ai",
    relatedProjectNames: ["Enterprise AI Foundation", "Enterprise AI Office", "Armor Memory"],
    zh: {
      title: "企业 AI 办公系统、知识库与 Agent 搭建",
      seoTitle: "企业 AI 系统与知识库搭建 | Licat",
      description: "把企业文件、业务知识、部门权限、RAG 和 AI Agent 连接起来，建立可管理、可持续维护的 AI 工作环境。",
      lead: "企业真正需要的通常不是另一个聊天机器人，而是让 AI 能在正确权限下找到可靠资料，并协助完成具体工作。",
      bestFor: "适合希望让团队更快查找内部知识、减少重复整理资料，并把 AI 接入日常业务流程的企业。",
      scenarios: [
        "企业资料分散在 NAS、云盘、文档和多个业务系统中，员工很难找到最新版本。",
        "团队重复回答相同问题、整理文件或编写相似的业务内容。",
        "不同部门和角色只能访问各自有权限的文件与知识。",
        "希望从知识检索逐步扩展到 Agent、自动化工作流和内部工具。"
      ],
      deliverables: [
        "企业 AI 工作场景、知识来源和权限边界梳理。",
        "知识库与 RAG 检索流程，包括资料整理、索引和检索质量检查。",
        "按角色划分的工作空间、访问权限和知识维护方式。",
        "内部 Agent、Skills、自动化工作流或业务系统集成。",
        "部署配置、使用培训和维护说明。"
      ],
      included: [
        "连接约定范围内的企业文件、知识和业务资料来源。",
        "设计身份、部门权限和知识访问边界。",
        "根据实际任务配置检索、Agent 和自动化流程。",
        "通过真实问题测试检索结果，并持续调整知识组织方式。"
      ],
      excluded: [
        "未经授权访问企业文件或绕过现有 NAS、系统和部门权限。",
        "第三方模型、云服务、硬件和软件订阅费用。",
        "承诺 AI 永远正确或在无人审核的情况下自动完成所有业务决策。"
      ],
      process: [
        "了解团队工作、资料分布、现有工具和最耗时的重复任务。",
        "确定数据来源、身份权限、知识边界和首批实际使用场景。",
        "先建设可用的知识检索，再按价值增加 Agent 和自动化。",
        "用真实问题验证结果，培训使用者并明确日常维护方式。"
      ],
      pricing: "先进行需求评估，再按系统范围和集成复杂度报价。上线后的模型、云资源和可选维护费用单独说明。",
      faqs: [
        { question: "企业 AI 系统是否等于部署一个本地大模型？", answer: "不等于。模型只是其中一部分。知识来源、权限、检索质量、工作流程和维护方式往往更直接地决定系统是否有用。" },
        { question: "能否连接企业 NAS 和现有业务系统？", answer: "可以在获得授权并确认接口与访问方式后评估集成。系统应遵守原有部门和文件权限，不通过 AI 绕过访问控制。" },
        { question: "应该先做 RAG，还是直接开发 Agent？", answer: "通常先确认资料是否可靠、检索是否准确，再决定哪些任务适合交给 Agent。没有稳定知识基础时，增加 Agent 不会自动解决问题。" }
      ]
    },
    en: {
      title: "Enterprise AI Systems, Knowledge Bases & Agents",
      seoTitle: "Enterprise AI Systems & Knowledge Bases | Licat",
      description: "Connect business files, knowledge, department permissions, RAG and AI agents in a manageable environment built for everyday work.",
      lead: "Most businesses do not need another chatbot. They need AI to find reliable information under the right permissions and help complete specific tasks.",
      bestFor: "For organizations that want faster access to internal knowledge, less repetitive document work and practical AI support in everyday workflows.",
      scenarios: [
        "Business information is spread across NAS storage, cloud drives, documents and separate systems.",
        "Teams repeatedly answer the same questions, organize files or write similar business content.",
        "Departments and roles should only access the files and knowledge they are authorized to use.",
        "You want to start with knowledge retrieval and expand into agents, workflows and internal tools where useful."
      ],
      deliverables: [
        "Review of business workflows, knowledge sources and permission boundaries.",
        "Knowledge base and RAG retrieval, including source preparation, indexing and quality checks.",
        "Workspaces, role-based access and a maintainable knowledge process.",
        "Internal agents, Skills, automated workflows or business-system integrations.",
        "Deployment configuration, user onboarding and maintenance notes."
      ],
      included: [
        "Connect agreed business files, knowledge and resource sources.",
        "Design identity, department roles and knowledge access boundaries.",
        "Configure retrieval, agents and workflows around real tasks.",
        "Test retrieval with real questions and improve how knowledge is organized."
      ],
      excluded: [
        "Accessing company files without authorization or bypassing existing NAS and department permissions.",
        "Subscriptions for third-party models, cloud services, hardware and software.",
        "Promises that AI is always correct or can make every business decision without review."
      ],
      process: [
        "Understand team workflows, information sources, current tools and repetitive tasks.",
        "Agree on data sources, identity, permissions, knowledge boundaries and first use cases.",
        "Build useful retrieval first, then add agents and automation where they provide value.",
        "Test with real questions, onboard users and define ongoing maintenance."
      ],
      pricing: "Work begins with a requirements assessment, then a project quote based on system scope and integration complexity. Model, cloud and optional maintenance costs are listed separately.",
      faqs: [
        { question: "Is an enterprise AI system just a locally hosted model?", answer: "No. The model is only one part. Knowledge sources, permissions, retrieval quality, workflows and maintenance often determine whether the system is useful." },
        { question: "Can it connect to company NAS storage and existing systems?", answer: "Integration can be assessed after access is authorized and the interfaces are understood. Existing department and file permissions must remain in force." },
        { question: "Should we start with RAG or build agents immediately?", answer: "Usually, confirm that source information is reliable and retrieval works first. Adding agents does not fix an unstable knowledge foundation." }
      ]
    }
  }
];

export const getService = (slug: string) => services.find(service => service.slug === slug);
export const getServiceSeries = (id: Service["series"]) => serviceSeries.find(series => series.id === id);
