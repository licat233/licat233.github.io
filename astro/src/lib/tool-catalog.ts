export const tools = [
  { slug: 'json-formatter', category: 'dev', zh: { title: 'JSON 格式化与校验', description: '格式化、压缩和检查 JSON 数据。' }, en: { title: 'JSON Formatter & Validator', description: 'Format, minify and validate JSON data.' } },
  { slug: 'text-tools', category: 'office', zh: { title: '文本统计与整理', description: '统计字符、字数和行数，整理重复行、排序和空行。' }, en: { title: 'Text Counter & Cleaner', description: 'Count characters, words and lines, remove duplicates and sort text.' } },
  { slug: 'seo-preview', category: 'seo', zh: { title: 'SEO 标题与描述检测', description: '检测中英文字符长度，并预览搜索结果。' }, en: { title: 'SEO Title & Description Preview', description: 'Check Chinese and English character lengths and preview search snippets.' } },
  { slug: 'utm-builder', category: 'seo', zh: { title: 'UTM 链接生成器', description: '为营销链接添加来源、媒介和广告活动等追踪参数。' }, en: { title: 'UTM Link Builder', description: 'Create campaign URLs with source, medium and other UTM parameters.' } },
  { slug: "prompt-template", category: "ai", zh: {"title":"提示词变量填充","description":"使用双花括号定义变量，填写实际内容并生成可直接使用的提示词。"}, en: {"title":"Prompt Template Builder","description":"Fill named variables in a reusable prompt template and copy the completed prompt."} },
  { slug: "instructions-counter", category: "ai", zh: {"title":"自定义指令字符检测","description":"统计指令字符数并对照可设置的长度上限。"}, en: {"title":"Custom Instructions Counter","description":"Count instruction characters against a configurable limit."} },
  { slug: "skill-checker", category: "ai", zh: {"title":"SKILL.md 基础检测","description":"检查 YAML 元数据、技能名称和说明等基础格式。"}, en: {"title":"Agent Skill Checker","description":"Check basic SKILL.md front matter, skill name and description."} },
  { slug: "slug-generator", category: "seo", zh: {"title":"URL Slug 生成器","description":"将文本转换为简洁的 URL 路径片段，支持 Unicode。"}, en: {"title":"URL Slug Generator","description":"Turn text into readable URL slugs with optional Unicode support."} },
  { slug: "encoding", category: "dev", zh: {"title":"Base64 与 URL 编解码","description":"在本地编码与解码 UTF-8 文本、URL 参数。"}, en: {"title":"Base64 & URL Encoder","description":"Encode and decode UTF-8 text and URL components locally."} },
  { slug: "hash-uuid", category: "dev", zh: {"title":"哈希与 UUID 生成","description":"计算 SHA-256、SHA-384、SHA-512，生成随机 UUID。"}, en: {"title":"Hash & UUID Generator","description":"Calculate SHA hashes and generate random UUIDs in your browser."} },
  { slug: "regex-tester", category: "dev", zh: {"title":"正则表达式测试","description":"输入正则表达式及测试文本，查看匹配内容与位置。"}, en: {"title":"Regular Expression Tester","description":"Test regular expressions and inspect matches and their positions."} },
  { slug: "json-yaml", category: "dev", zh: {"title":"JSON 与 YAML 转换","description":"在两种常见结构化数据格式之间转换。"}, en: {"title":"JSON & YAML Converter","description":"Convert structured data between JSON and YAML."} },
  { slug: "glass-designer", category: "design", zh: {"title":"玻璃质感 CSS 生成器","description":"实时调整背景颜色、透明度、模糊、圆角和边框。"}, en: {"title":"Glassmorphism CSS Generator","description":"Adjust glass color, opacity, blur, radius and border with a live CSS preview."} },
  { slug: "image-tools", category: "image", zh: {"title":"图片压缩与格式转换","description":"批量调整图片尺寸、质量，转换 PNG、JPEG 和 WebP。"}, en: {"title":"Image Compressor & Converter","description":"Resize and convert multiple images to PNG, JPEG or WebP with quality controls."} },
  { slug: "pdf-tools", category: "pdf", zh: {"title":"PDF 合并与页面整理","description":"按文件顺序合并 PDF，指定页码提取、排序、删除及旋转。"}, en: {"title":"PDF Merge & Page Organizer","description":"Merge PDFs, select or reorder pages, omit unwanted pages and rotate pages locally."} },
  { slug: "qr-generator", category: "office", zh: {"title":"二维码生成器","description":"将文本或链接生成二维码并保存为 PNG 图片。"}, en: {"title":"QR Code Generator","description":"Create a QR code from text or a URL and save it as a PNG."} },
  { slug: "profit-calculator", category: "business", zh: {"title":"报价与利润计算器","description":"根据成本、售价、目标利润率或加价率计算报价与利润。"}, en: {"title":"Price & Profit Calculator","description":"Calculate selling prices, profit, margin and markup from cost and target values."} },
  { slug: "marketing-calculator", category: "business", zh: {"title":"广告投入回报计算器","description":"根据广告支出、收入、获客数及毛利率计算 ROAS、ROI 和获客成本。"}, en: {"title":"Marketing Return Calculator","description":"Calculate ROAS, estimated ROI, acquisition cost and break-even ROAS."} },
  { slug: "cbm-calculator", category: "business", zh: {"title":"货物体积与体积重量","description":"根据包装尺寸、箱数及计费系数估算体积和物流体积重量。"}, en: {"title":"CBM & Volumetric Weight","description":"Estimate shipment volume and volumetric weight from carton dimensions and quantity."} },
] as const;
export type Tool = (typeof tools)[number];

export const toolSeo: Partial<Record<Tool['slug'], Record<'zh'|'en', {title:string;description:string}>>> = {
  "prompt-template": {
    "zh": {
      "title": "在线提示词模板变量填充与实时预览工具",
      "description": "编辑带有变量的提示词模板，自动识别双花括号中的变量名称，逐项填写实际内容并实时预览生成结果，支持复制与下载，在浏览器本地完成。"
    },
    "en": {
      "title": "Online Prompt Template Builder & Variable Filler",
      "description": "Create reusable prompts with named variables, fill in their values, preview the completed text, and copy or download it locally in your browser."
    }
  },
  "instructions-counter": {
    "zh": {
      "title": "AI 自定义指令字符统计与长度限制检测工具",
      "description": "粘贴需要检查的 AI 自定义指令，设置允许的字符长度上限，实时统计字符数量、剩余空间及超出长度，帮助你调整指令内容并复制统计结果。"
    },
    "en": {
      "title": "Custom Instructions Character Counter & Limit Check",
      "description": "Count the characters in your custom AI instructions, set a custom length limit, and see how much space remains or how far your text exceeds it."
    }
  },
  "skill-checker": {
    "zh": {
      "title": "Skills 文件元数据与基础格式检测工具",
      "description": "粘贴 SKILL.md 文件内容，检查 YAML 元数据、技能名称、描述长度及正文是否符合基础格式要求。此工具仅检查格式，不执行技能。"
    },
    "en": {
      "title": "Agent Skill SKILL.md Metadata & Format Checker",
      "description": "Check SKILL.md front matter, skill name, description length and instruction body. The checker runs locally and does not execute or assess the skill."
    }
  },
  "slug-generator": {
    "zh": {
      "title": "网页 URL 路径片段生成与文本规范化工具",
      "description": "将网页标题或普通文本转换为清晰的 URL 路径片段，统一小写字母与连字符，按需要保留 Unicode 字符或仅使用 ASCII 字符。"
    },
    "en": {
      "title": "Online URL Slug Generator for Clean Page Paths",
      "description": "Turn titles and text into clean URL slugs with lowercase letters and hyphens. Choose ASCII-only output or preserve Unicode letters and numbers."
    }
  },
  "encoding": {
    "zh": {
      "title": "Base64 与 URL 文本双向编解码工具",
      "description": "在浏览器内对普通文本进行 Base64 编码和解码，支持 UTF-8 文本以及 URL 参数的百分号编解码，处理结果可直接复制下载。"
    },
    "en": {
      "title": "Online Base64 & URL Encoder and Decoder for Text",
      "description": "Encode and decode UTF-8 text with Base64 or escape and unescape URL components. Process your text locally and copy or download the resulting value."
    }
  },
  "hash-uuid": {
    "zh": {
      "title": "SHA 哈希计算与随机 UUID 生成工具",
      "description": "使用浏览器原生加密能力计算文本的 SHA-256、SHA-384 和 SHA-512 哈希值，或生成随机 UUID，结果可复制和下载。"
    },
    "en": {
      "title": "Online SHA Hash Calculator & Random UUID Generator",
      "description": "Generate SHA-256, SHA-384 or SHA-512 hashes from text, or create random UUIDs using browser cryptography. Copy or download the result locally."
    }
  },
  "regex-tester": {
    "zh": {
      "title": "JavaScript 正则表达式匹配测试工具",
      "description": "输入 JavaScript 正则表达式、匹配标志及测试文本，查看匹配到的内容、字符位置和捕获分组，方便调试文本提取与匹配规则。"
    },
    "en": {
      "title": "Online JavaScript Regular Expression Match Tester",
      "description": "Test JavaScript regular expressions against sample text, configure flags, and inspect matched strings, character positions and capture groups."
    }
  },
  "json-yaml": {
    "zh": {
      "title": "JSON 与 YAML 格式双向转换工具",
      "description": "将结构化数据在 JSON 和 YAML 两种格式之间双向转换，帮助开发者整理配置文件和接口数据，在浏览器中查看并复制或下载结果。"
    },
    "en": {
      "title": "Online JSON to YAML & YAML to JSON Converter",
      "description": "Convert JSON to YAML or YAML to JSON in your browser. Review the converted structured data and copy or download it for use in configuration files."
    }
  },
  "glass-designer": {
    "zh": {
      "title": "玻璃质感 CSS 样式实时预览与代码生成工具",
      "description": "可视化调整玻璃质感组件的颜色、透明度、背景模糊、圆角和边框，实时查看效果，并复制生成的 CSS 代码到网页或设计项目中使用。"
    },
    "en": {
      "title": "Glassmorphism CSS Generator with Live Style Preview",
      "description": "Design a glassmorphism surface with live controls for color, opacity, background blur, radius and border. Copy the generated CSS into your project."
    }
  },
  "image-tools": {
    "zh": {
      "title": "在线批量图片压缩、尺寸调整与格式转换工具",
      "description": "在浏览器内批量处理图片，调整宽度、高度与压缩质量，在 PNG、JPEG 和 WebP 之间转换格式并下载结果，无需上传原始文件。"
    },
    "en": {
      "title": "Online Batch Image Compressor & Format Converter",
      "description": "Resize and convert images in batches to PNG, JPEG or WebP. Adjust output dimensions and quality, then download each result without uploading files."
    }
  },
  "pdf-tools": {
    "zh": {
      "title": "在线 PDF 合并、提取、排序与旋转页面工具",
      "description": "选择多份 PDF 并调整文件顺序，使用页码或范围提取、排序、删除及旋转页面，生成新的 PDF 文件，全程在浏览器本地处理。"
    },
    "en": {
      "title": "Online PDF Merge, Extract, Reorder & Rotate Pages",
      "description": "Merge PDF files, select page ranges, reorder or omit pages, and rotate selected pages. Create a new PDF locally without uploading your documents."
    }
  },
  "qr-generator": {
    "zh": {
      "title": "在线文本与网址二维码生成及图片下载工具",
      "description": "输入文本或网站地址，立即生成二维码并在浏览器中预览，支持将生成结果保存为 PNG 图片，方便用于资料、网页或其他分享场景。"
    },
    "en": {
      "title": "Online QR Code Generator for Text and Website Links",
      "description": "Create a QR code from a website link or text, preview it in your browser, and download a PNG image for use in documents, pages and shared materials."
    }
  },
  "profit-calculator": {
    "zh": {
      "title": "产品报价、毛利率与成本加价率在线计算工具",
      "description": "输入产品单位成本和售价，计算实际利润、毛利率及成本加价率，也可根据目标毛利率或加价率反算建议销售价格，辅助日常报价，结果可复制。"
    },
    "en": {
      "title": "Product Price, Gross Margin & Profit Calculator",
      "description": "Calculate unit profit, gross margin and markup from product cost and selling price, or determine a suggested price from a target margin or markup."
    }
  },
  "marketing-calculator": {
    "zh": {
      "title": "广告投入回报率与获客成本在线计算工具",
      "description": "输入广告支出、归因收入、获客数量及扣除广告成本前的毛利率，估算广告回报、投入回报率、获客成本和盈亏平衡所需的回报率，结果可复制。"
    },
    "en": {
      "title": "Advertising ROAS, ROI & Acquisition Cost Calculator",
      "description": "Estimate ROAS, contribution-based ROI, customer acquisition cost and break-even ROAS using ad spend, attributed revenue, customers and gross margin."
    }
  },
  "cbm-calculator": {
    "zh": {
      "title": "外贸货物包装体积与物流体积重量计算工具",
      "description": "输入纸箱的长度、宽度、高度、箱数和承运商体积重量计费系数，计算单箱体积、货物总体积与估算体积重量，辅助外贸物流报价，结果可复制。"
    },
    "en": {
      "title": "Shipping CBM & Volumetric Weight Calculator",
      "description": "Calculate volume per carton, total shipment CBM and estimated volumetric weight using carton dimensions, quantity and the carrier's volume divisor."
    }
  }
};
