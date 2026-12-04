---
title: "Website SEO/GEO Basics: Search and AI Visibility"
date: 2026-10-29 12:00:00 +0800
updated: "2026-12-01T00:47:30Z"
lang: en
description: "An introductory SEO/GEO guide for personal, content and business websites, starting with how search engines discover, crawl and understand pages, then explaining keywords, search intent, content quality, URL structure, internal links, structured data and AI search visibility."
seo_description: "Learn SEO and GEO fundamentals, including search intent, title and meta description length, URLs, internal links, structured data, and AI visibility."
translation_url: /blog/website-seo-geo-basics/
category: seo-geo
tags: [seo, geo, technical-seo, search-intent, keyword-research, content-strategy]
series: website-seo-geo
series_order: 1
---

SEO is not about getting a perfect technical score for your website, and GEO is not about adding a few paragraphs written specifically for AI. Both address the same problem: **helping the people or systems that need your information discover, understand and trust it.**

This guide introduces basic practices for SEO (Search Engine Optimization) and GEO (Generative Engine Optimization). It is intended for personal blogs, knowledge websites, corporate websites and product websites. Different websites have different business goals, but accessible content, clear topics and reliable evidence matter to all of them.

It distinguishes three things: rules explicitly documented by search engines, useful engineering practices, and GEO claims that currently lack reliable evidence.

## 1. Understand the goals of SEO and GEO

**SEO** focuses on whether search engines can easily discover, crawl, understand and index pages, and whether those pages have opportunities to appear for relevant queries.

**GEO** focuses on how easily content can be discovered, understood and cited in generative search and AI question-and-answer environments. Different AI search products may use different crawling, indexing and citation mechanisms. The rules of one platform should not be treated as industry-wide requirements.

A practical order of priorities is:

1. **Accessible:** The page opens and important content can be read.
2. **Understandable:** The page clearly explains what problem it solves and has a distinct role within the website.
3. **Trustworthy:** Information is accurate and supported by traceable sources, experience, experiments or examples.
4. **Useful:** Readers get an answer, make a decision or take their next step.
5. **Measurable:** Evaluate results using actual search performance, user behavior or business outcomes.

Rankings, click-through rates and AI citations are observations, not measures of content value in themselves. Improving any one metric does not automatically make a website successful.

## 2. Search engines need to read your content first

Search engines usually discover URLs, crawl pages, understand their content and build an index. **A crawlable website is not guaranteed to be indexed, and an indexed page is not guaranteed to rank.**

Before publishing, check at least the following:

| Item | What to verify |
| --- | --- |
| HTTP response | Published content returns `200` without unintended login walls or access restrictions |
| HTML content | The main content is available without depending entirely on complex interactions |
| `robots.txt` | Search engines are not accidentally blocked from content you want discovered |
| `noindex` | Pages intended for indexing are not incorrectly marked noindex |
| Canonical | The page points to the correct, accessible canonical URL |
| Sitemap | The sitemap lists canonical content pages you want search engines to discover |
| Internal links | Important pages can be reached through navigation, lists or related articles |

One common misunderstanding is that `robots.txt` primarily controls **crawling**, while `noindex` controls **inclusion in the search index**. If robots rules prevent a search engine from crawling a page, it may also be unable to read the page's `noindex` directive.

Likewise, `robots.txt` is not a security mechanism for hiding sensitive content.

References: [Google technical requirements](https://developers.google.com/search/docs/essentials/technical), [Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro), [Using noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

## 3. Research search intent before deciding which page to write

The point of keyword research is not to find the term with the highest search volume. It is to understand **what the person searching for that term wants to accomplish**.

For turning search intent into keyword clusters, page ownership and execution priorities, see the [SEO Keyword Research Guide](/en/blog/seo-keyword-research-guide/).

The same topic can involve different intentions:

| Search intent | What the user wants | Usually suitable pages |
| --- | --- | --- |
| Understand a concept | What is it, and why is it needed? | Introductory articles, explanations |
| Learn a method | How do I do this or troubleshoot it? | Tutorials, technical documentation |
| Compare options | What is the difference between A and B? | Comparisons, selection guides |
| Find a product or service | What options exist, and are they suitable? | Product, service and category pages |
| Find a brand | Official website, documentation or contact details | Home, About and Contact pages |

For example, “What is a static site generator?” and “How do I deploy a static website?” are different tasks. The pages can link to each other without putting everything into one article.

Plan content in this order:

1. Write the target reader's actual question in one sentence.
2. Check whether a page already answers it.
3. Compare existing Titles, H1 headings, content and search intent to identify the primary page.
4. Improve an existing page where possible; create a new one only for a genuinely distinct need.
5. After publishing, adjust based on real queries and user behavior.

Without Search Console or reliable third-party data, do not invent search volumes, keyword difficulty or estimated traffic.

## 4. Give each page a clear role in the information architecture

Navigation serves users first, and also helps search engines discover content. The following is one common example of website structure, not a template every website must follow:

```text
/
├── about/
├── services/
├── products/
├── blog/
│   └── example-article/
├── projects/
└── contact/
```

Each type of page can have a clear responsibility:

- **Homepage:** Tell visitors what the website is and where its important content is.
- **Category page:** Help readers narrow their choices and understand a topic or product family.
- **Product or service page:** Explain the specific offering, its characteristics, limitations and available next steps.
- **Article:** Answer a specific question thoroughly, with methods, explanations, evidence and related reading.
- **Project or case study:** Show what was actually done and which outcomes are supported by evidence.
- **Contact page:** Provide a clear, usable way to get in touch.

Directory names in URLs are not ranking magic. Using `/blog/article-name/` separates articles from other pages for management purposes. Publishing articles at the root does not automatically lead to a Google penalty. Choose a clear, stable structure that suits the site's size, existing routes and maintenance practices.

### What are the practical benefits of using /blog/?

For websites with multiple types of content, such as products, services, projects and articles, `/blog/{slug}/` is often easier to manage long-term than `/{slug}/` at the root:

- **Fewer routing conflicts:** Article names are less likely to conflict with main sections such as `/about/` and `/services/`, although this depends on routing implementation.
- **Easier content analysis:** Filter article performance by the `/blog/` path in Search Console, or configure content groups by page path in GA4.
- **Easier maintenance and migration:** Manage article lists, pagination, redirects and caching rules by directory; this does not mean extra caching rules are required.
- **Easier multilingual expansion:** For example, `/en/blog/example/`, provided the page actually offers complete content in that language.

This is an **information architecture and operations decision**, not a Google requirement that blogs must use `/blog/` to rank. Do not change stable existing URLs merely to unify their appearance.

## 5. Titles, Meta Descriptions and heading hierarchy

### 1. Title: tell readers what the page is about

Every important page should have an HTML Title (SEO title) that matches the content and distinguishes it from other pages. It is usually the most prominent text in a search result. Make the title natural and specific, prioritizing the topic, primary keyword and meaningful distinguishing details instead of mechanically stuffing keywords.

For example, a reader who wants to learn how to deploy a static website may find “Website Setup” too vague. It does not specify whether the tutorial concerns static websites or another type of site, or what they will learn. Mentioning repository configuration, domain setup and troubleshooting helps readers decide whether the tutorial is right for them.

### 2. Meta Description: describe the page's value in one or two sentences

The Meta Description should summarize what readers can accomplish and add useful information that the title cannot fit, rather than simply repeating the title. It may influence the search snippet, but Google does not guarantee it will be displayed verbatim, and it is not a direct ranking lever.

For example, “Learn how to deploy a website.” is below the character limit but does not explain what kind of website, which steps are covered or what help readers will receive. A more informative description can explain that the tutorial covers creating a repository, configuring publishing, connecting a custom domain and troubleshooting common errors.

### 3. Recommended character ranges for Titles and Meta Descriptions

| SEO item | English recommended length | Chinese recommended length |
| --- | --- | --- |
| Title | 50–60 characters | 25–30 characters |
| Meta Description | 120–155 characters | 60–80 characters |

These inclusive ranges count all characters in the complete HTML Title (including any site name automatically appended by the template) and Meta Description, including spaces, punctuation and digits. For mixed Chinese and English text, also check actual display width.

**Staying below the maximum is not the same as meeting the SEO editorial standard.** For ordinary articles, product pages and service pages, metadata should normally meet the recommended range, rather than being as short as possible. AI-generated copy must also be checked against both the minimum and maximum.

- **Below the minimum:** Check whether the topic, intended audience, use case, key features or value for readers is missing. Add information that is genuinely useful.
- **Within the range:** The character-length check passes, but accuracy, natural wording, search intent and display width still need to be checked.
- **Above the maximum:** Remove repetitive or redundant wording, and place important information first to reduce the risk of truncation in search results.

Here are three ways to write a Title for the same static website deployment tutorial:

| Length | English Title | Chinese Title |
| --- | --- | --- |
| Too short | Website Setup (13 characters) | 网站部署 (4 characters) |
| Appropriate | Deploy a Static Website: Repository, Domain and Setup (53 characters) | 静态网站部署教程：从仓库配置到域名绑定与常见故障排查 (26 characters) |
| Too long | Complete Beginner's Guide to Deploying a Static Website with Repository Configuration, Custom Domains and Troubleshooting (121 characters) | 静态网站部署完整入门教程：从创建代码仓库、配置自动发布流程到绑定自定义域名及解决各种常见部署错误 (48 characters) |

Meta Descriptions also need to distinguish between too short, appropriate and too long:

| Length | English example |
| --- | --- |
| Too short | Learn how to deploy a website. (30 characters) |
| Appropriate | Learn how to deploy a static website, configure its repository and publishing workflow, connect a custom domain, and troubleshoot common setup errors. (150 characters) |
| Too long | Learn how to deploy a static website, configure its repository and publishing workflow, connect a custom domain, and troubleshoot common setup errors. This beginner's guide also provides detailed information about all kinds of deployment configuration. (252 characters) |

| Length | Chinese example |
| --- | --- |
| Too short | 了解网站部署方法。 (9 characters) |
| Appropriate | 学习如何部署静态网站，从创建代码仓库、配置发布流程到绑定自定义域名，并了解常见错误的排查方法，帮助初学者顺利完成网站上线。 (61 characters) |
| Too long | 学习如何部署静态网站，从创建代码仓库、配置发布流程到绑定自定义域名，并了解常见错误的排查方法，帮助初学者顺利完成网站上线。本教程还将为初学者详细介绍静态网站部署过程中涉及的各类配置。 (91 characters) |

These examples assume that no extra site name is added to the Title. If a template appends a site name, reserve space for it.

**These ranges are practical editorial standards, not Google ranking thresholds.** Google has no fixed character maximum for Titles or Meta Descriptions. Search results may truncate text according to device width and other factors, and may generate different titles or snippets. The English ranges draw on Semrush's 50–60 character title guidance, Yoast's 120–156 character description assessment and Screaming Frog's warnings for overly long and short text. The Chinese ranges are approximate editorial recommendations based on Chinese characters generally taking up more display space than Latin letters; they are not official Chinese-language standards issued by Google or those tools.

Character counts provide a convenient automated check, not a substitute for actual display width. Preview desktop and mobile search results, especially for mixed-language text, wide characters and brand suffixes. Previews cannot guarantee exactly how Google will display a result. Special pages that genuinely benefit from short titles, such as a homepage or contact page, may be exceptions with a clear justification. AI should not treat exceptions as the default. Do not add irrelevant words to reach the minimum or remove essential information to meet the maximum.

References: [Google title links](https://developers.google.com/search/docs/appearance/title-link), [Google search snippets](https://developers.google.com/search/docs/appearance/snippet), [Semrush SEO basics](https://www.semrush.com/blog/seo-basics/), [Yoast meta description guide](https://yoast.com/meta-descriptions/), [Screaming Frog SEO Spider audit documentation](https://www.screamingfrog.co.uk/seo-spider/user-guide/tabs/).

### 4. H1, H2 and H3: organize content logically

Usually, use one clear main H1, then organize content with H2 and H3 headings. Do not change heading semantics simply to obtain a visual font size or add a fixed number of sections for supposed SEO benefits. The ranges above apply to HTML Titles and Meta Descriptions, not to H1, H2 or H3 heading lengths.

### 5. Use code to check both limits of AI-generated metadata

AI can propose candidate copy, but visual estimation is unreliable for counting characters accurately. Use Python to check both limits of the final, complete title and description:

```python
limits = {
    "en": {"title": (50, 60), "description": (120, 155)},
    "zh": {"title": (25, 30), "description": (60, 80)},
}

def validate_metadata(lang, title, description):
    for field, value in (("title", title), ("description", description)):
        minimum, maximum = limits[lang][field]
        length = len(value)
        if not minimum <= length <= maximum:
            raise ValueError(
                f"{field}: {length} characters; expected {minimum}–{maximum}"
            )
        print(f"{field}: {length} characters — PASS")

validate_metadata(
    "zh",
    "静态网站部署教程：从仓库配置到域名绑定与常见故障排查",
    "学习如何部署静态网站，从创建代码仓库、配置发布流程到绑定自定义域名，并了解常见错误的排查方法，帮助初学者顺利完成网站上线。",
)
validate_metadata(
    "en",
    "Deploy a Static Website: Repository, Domain and Setup",
    "Learn how to deploy a static website, configure its repository and publishing workflow, connect a custom domain, and troubleshoot common setup errors.",
)
```

If either field falls below the minimum or exceeds the maximum, it should not pass the normal length check. Rewrite it based on the actual page content, then run the code again until it passes. The program checks length; the author ensures accuracy and natural wording. Do not mechanically truncate strings or pad them with empty phrases. Templates may automatically append a site name, so verify the complete title and description in the generated HTML before publishing.

Python's `len()` counts Unicode code points, which is not the same as actual search result pixel width or the number of visually distinct characters in some emoji.

## 6. High-quality content is not a pile of keywords and words

A valuable article should answer at least five questions:

1. What problem does the reader actually have?
2. Who is the article written for?
3. What is the most important conclusion?
4. Which sources, tests, observations or experiences support it?
5. What can the reader do after reading it?

Technical tutorials should describe applicable versions, prerequisites, steps, common failure points and verification methods. Comparison articles should explain the conditions of the comparison rather than merely listing pros and cons.

B2B websites that support product selection, purchasing and technical decisions can also consult the [Advanced SEO/GEO Guide](/blog/advanced-seo-geo-guide/) (in Chinese) to learn how to organize professional materials into useful decision support.

**Professional does not mean complicated.** Extra terminology, empty paragraphs and unnecessary tables do not help readers just because they look professional.

### Duplicate content does not automatically mean a penalty

Common terms, specifications and facts appearing on different pages do not mean Google will automatically penalize them. The real questions are whether multiple URLs answer almost the same question, make it hard for search engines to determine the canonical page, or fail to offer readers meaningful additional value.

Prioritize overlapping search intent, inconsistent canonicals and confusing internal links. Do not rewrite objective facts simply to reduce duplication, and never invent data.

### AI can assist writing but cannot replace evidence

AI can help organize outlines, explain terms, identify potential counterexamples or improve wording, but accuracy still depends on reliable sources and real experience.

Google cares whether content is helpful and reliable and whether it involves abusive search manipulation. It does not automatically penalize content merely because AI was used. Conversely, producing large numbers of low-value pages to occupy search results may violate its spam policies.

## 7. GEO: improve content before pursuing AI citations

Google's documentation for AI Overviews and AI Mode does not require websites to install an extra AI-specific SEO plugin. Basic search accessibility, indexing eligibility and content quality remain important for appearing in Google's generative search features.

Practical GEO work includes:

- **Answer questions directly:** Give the conclusion early where appropriate, then explain conditions and evidence.
- **Be specific:** Provide verifiable examples, data, dates, test conditions and references.
- **Define boundaries:** Explain when findings apply and which conclusions remain uncertain.
- **Keep entities consistent:** Names, URLs, authors, products and structured data should not contradict one another.
- **Make pages readable:** Important content should be accessible on ordinary web pages rather than deliberately hidden behind complex interactions.
- **Keep verifying:** Observe identifiable AI referral traffic and actual user behavior instead of estimating citation rates from a single AI conversation.

### Common GEO misconceptions

| Popular claim | More accurate interpretation |
| --- | --- |
| Uploading `llms.txt` improves Google AI rankings | Google has not made `llms.txt` a requirement for special search visibility |
| FAQ Schema guarantees entry into AI Overviews | No such guarantee exists; FAQ content should serve readers first |
| Every paragraph must have a fixed word count to be cited by AI | There is no reliable universal paragraph-length threshold |
| Valid Schema guarantees AI citations | Structured data helps machines understand content but does not promise display or citation |
| GEO has replaced traditional SEO | Traditional search fundamentals remain important, and AI products differ in implementation |

Follow new AI search capabilities without rebuilding an entire website around unproven GEO techniques.

### What are llms.txt, llms-full.txt and single-page Markdown?

Some documentation websites provide Markdown content for AI agents. These formats primarily address **document navigation, on-demand reading and batch processing**, not search rankings.

| File or format | Main purpose | Suitable use |
| --- | --- | --- |
| `/llms.txt` | Briefly describe the site and list important pages or Markdown links by topic | Let agents discover relevant material quickly |
| `/llms-full.txt` | Combine published text from multiple pages into a larger Markdown file | Offline indexing, batch vectorization and large-context processing |
| Single-page Markdown (e.g. `/docs/example/index.md`) | Provide the plain-text version of a single article or document | On-demand agent reading with less HTML template noise |
| `Accept: text/markdown` | Request single-page Markdown through HTTP content negotiation when supported | Offer both HTML and Markdown for the same content |

[Cloudflare Docs for Agents](https://developers.cloudflare.com/docs-for-agents/) offers these delivery formats, including [Workers llms.txt](https://developers.cloudflare.com/workers/llms.txt) and [llms-full.txt](https://developers.cloudflare.com/workers/llms-full.txt). This is a useful **engineering example**, but it does not prove that other websites will receive more AI citations or search traffic.

[llms.txt v2](https://llmstxt.org/) remains an open community proposal, not a mandatory Google standard. It emphasizes a concise Markdown navigation file: an H1 site name, a brief description and document links under H2 categories. Detailed text should generally live in pages that can be read on demand. `llms-full.txt` is an optional full-text aggregation practice used by some websites, not a second sitemap required for all sites.

**Google Search does not require `llms.txt` or `llms-full.txt` for inclusion in AI Overviews or AI Mode.** For Google, prioritize indexable pages, helpful content and correct technical implementation. Whether other AI products read these files must be verified separately rather than assumed.

If you need to publish these Markdown resources:

1. **Generate them from a single published source of truth.** Do not maintain a second copy manually or bundle drafts, internal files, personal information or confidential customer data for public access.
2. **Keep original titles and canonical URLs.** Remove template noise such as headers, navigation and footers; do not add facts absent from the page.
3. **Choose the granularity based on actual needs.** A few important documents may need only `llms.txt`; for larger sites, favor reading individual pages on demand and aggregate full text only when batch processing is needed.
4. **Check file size, links and update synchronization.** Additions, corrections, deletions and renamed URLs must not leave stale copies. Larger files may increase reading and context costs.
5. **Verify actual access and content.** Check HTTP status, encoding, Content-Type, links and public permissions. Accessible Markdown does not guarantee search engines will use or cite it.

For ordinary personal blogs or smaller business websites, **improving existing HTML pages and content is usually more valuable than developing a dedicated AI document system.**

References: [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features).

## 8. URLs, slugs, canonicals and redirects

URLs should first be stable, understandable and maintainable. Focus on the following issues.

### 1. Canonical domain and HTTPS

Choose a primary HTTPS domain and make internal links, canonicals and sitemaps consistent with it. If HTTP, WWW or other domain variants need consolidation, use appropriate permanent redirects and check the final HTTP response.

### 2. Use clear words in slugs rather than concatenated keywords

English paths generally use lowercase words separated by hyphens:

```text
/blog/github-pages-deployment/
```

Google recommends hyphens to separate words in URLs, but there is no official ranking rule requiring all URLs to be under 75 characters or all articles to be within three directory levels.

**A slug should focus on one topic rather than stringing together every possible keyword.** A team may aim for three to five meaningful English words, retaining the topic, necessary model numbers or distinguishing terms. For example, `/blog/github-pages-deployment/` is clearer than `/blog/github-pages-website-free-hosting-deployment-guide-tutorial/`.

This word count is an **optional editorial standard**, not a Google ranking threshold. There is no evidence that every additional word dilutes URL authority by a fixed amount. Do not force the removal of comparison terms such as `vs`, prepositions such as `for`, or model numbers if they affect meaning. Clarity, accuracy and stability matter more than mechanical shortening.

Also, **URL directory depth is not the number of clicks needed to reach a page.** A deeper path is not necessarily harder for a search engine to crawl. Check navigation, ordinary HTML links and actual reachability instead.

Internationalized URLs are not inherently prohibited either. Choose ASCII or local-language slugs based on readers, content and technical maintenance needs.

### 3. Use a consistent trailing-slash convention

`/blog/example` and `/blog/example/` are different URL forms. Choose one canonical form and keep internal links, canonicals, sitemaps and necessary redirects consistent. Google does not require trailing slashes for blogs or prohibit them for product pages.

### 4. Canonical is a hint, not an instruction that must be followed

For parameter variants or duplicate content, use the correct `rel="canonical"` to indicate the preferred URL. Search engines consider the signal but may choose another canonical address.

Do not canonicalize every paginated page to page one or indiscriminately point every URL with parameters to the homepage.

### 5. URL changes require more than updating links

If an old article moves from `/old-article/` to `/blog/new-article/`, consider at least:

- A one-to-one `301` or `308` from the old address to the relevant new address.
- Internal links within content.
- Canonicals, sitemaps and applicable structured data URLs.
- Whether the actual response is the expected `200`, `301` or `404`.

For published pages that already have visits or backlinks, maintaining stable URLs is generally more important than renaming them in bulk for cosmetic consistency.

### 6. Multiple languages and parameters

Plan separate language URLs and applicable `hreflang` when truly independent language versions exist. A page with only translated navigation is not fully localized content. Do not automatically canonicalize another language version to the default language.

Handle filter, pagination and tracking parameters according to whether they change the content, rather than deleting or blocking all of them.

References: [Google URL structure](https://developers.google.com/search/docs/crawling-indexing/url-structure), [Canonicalizing duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

## 9. Internal links: help readers keep solving their problems

Internal links should not exist merely to increase SEO authority. Good links let readers move naturally from a problem explanation to a more specific tutorial, document, product or case study.

For example, an introductory GitHub Pages article can link to deployment steps, domain configuration and troubleshooting instead of randomly recommending unrelated popular articles.

The principles are simple:

- Use real, crawlable HTML links, such as `<a href="/blog/">Blog</a>`.
- Write anchor text that describes the destination instead of relying on context-free “click here” wording.
- Make important articles reachable from lists, categories or related content.
- Recommend pages to each other when they are clearly related, not to meet a link-count quota.
- Do not leave valuable articles accessible only through a sitemap with no normal internal entry point.

## 10. Images, video and page experience

Images and videos should help users understand content before you consider formats and loading strategies.

- Meaningful images need clear, accurate alternative text; purely decorative images can have empty `alt` attributes.
- Keep correct image proportions and necessary details rather than creating visual effects through blurred or misleading cropping.
- Adapt image sizes and dimensions to devices; prioritize important above-the-fold images and defer others as appropriate.
- Video should provide genuinely useful demonstrations or explanations, with text explanations where necessary.
- Mobile pages must not omit important desktop content, navigation or action paths.

The three common Core Web Vitals metrics are:

| Metric | What it measures | Common good-experience target |
| --- | --- | --- |
| LCP | Main content loading speed | ≤ 2.5 seconds |
| INP | Interaction responsiveness | ≤ 200 milliseconds |
| CLS | Visual layout stability | ≤ 0.1 |

These targets are normally evaluated at the 75th percentile of real user data. A single Lighthouse test is not the same as long-term field data, and passing one metric does not promise improved rankings.

References: [Core Web Vitals and Google Search](https://developers.google.com/search/docs/appearance/core-web-vitals), [web.dev Web Vitals](https://web.dev/articles/vitals).

## 11. Structured data: describe real content, do not invent it

Schema.org structured data can help search engines recognize certain types of content. Common types include:

| Type | Common use |
| --- | --- |
| `Organization` / `WebSite` | Describe a real organization or website identity |
| `BreadcrumbList` | Describe the actual navigation hierarchy |
| `Article` | Describe article title, author, date and related information |
| `Product` | Describe a real product and applicable attributes |
| `FAQPage` | Describe eligible Q&A content, without guaranteeing FAQ rich results |

Structured data should match information that is actually visible and verifiable on the page. Do not invent `Offer` or `Review` fields for rich results without evidence of public prices, reviews or inventory.

Use the [Google Rich Results Test](https://search.google.com/test/rich-results) or [Schema Markup Validator](https://validator.schema.org/) to check it, but **passing validation does not guarantee rich results or AI citations**.

## 12. How to tell whether optimization actually works

Do not look only at indexed page counts or Lighthouse scores. Choose metrics that fit the website's objectives:

| Area | What to observe |
| --- | --- |
| Search visibility | Queries, impressions, clicks, CTR and average position in Search Console |
| Index health | Indexing status of published pages, issue reports and URL inspections |
| Content performance | Which pages actually attract visitors with matching search intent |
| User behavior | Reading, further visits, downloads, contact and other real actions |
| AI search | Identifiable AI referral traffic, manual samples and subsequent user behavior |

When a page has a problem, investigate in this order: **Can it be accessed? → Is it indexed? → Is its intent clear? → Are its content and evidence sufficient? → Does it meet user needs?** Do not start by installing more SEO plugins.

If the website aims to generate inquiries, use the [GA4 lead tracking tutorial](/en/blog/ga4-gtm-lead-tracking/) to identify visits that actually lead to successful submissions, not merely search clicks.

### Verify results by section rather than total traffic alone

For a website with multiple sections, filter Search Console by URL paths to observe queries and clicks for articles, products and services separately. In GA4, configure content groups to understand how different content types contribute to reading, registration or inquiries. **Directories do not automatically create GA4 content groups, and search clicks alone cannot establish revenue.**

For each important change, record the publication or update date, affected URLs, changes and observable metrics. When comparing performance before and after, account for seasonality, brand campaigns and changes in search demand. A single ranking fluctuation does not prove that a particular SEO technique worked.

## 13. A short pre-publication checklist

- [ ] The page solves a clear user problem and its content matches the title.
- [ ] Facts, data, screenshots and examples have reliable evidence; inference and fact are distinguished.
- [ ] Title, Description and H1 are specific and natural, without keyword stuffing.
- [ ] Use code to count characters in the final HTML Title and Meta Description; check both recommended limits by language and actual display width. Special-page exceptions need a clear justification.
- [ ] The page can be read fully on desktop and mobile.
- [ ] Content, images, code and related links display correctly.
- [ ] Canonical URLs, canonicals, sitemaps and internal links are consistent.
- [ ] Pages intended for indexing have no accidental crawl or indexing restrictions.
- [ ] Readers have relevant paths to continue reading.
- [ ] If structured data is used, fields match actual page information.
- [ ] Check actual HTTP responses for changed pages, not just source code.
- [ ] If URLs change, check the old address's 301/308, the new address's 200 and synchronized canonicals, internal links and sitemap.
- [ ] If `llms.txt`, single-page Markdown or full-text bundles are provided, verify that sources are public, links work and updates stay synchronized. Do not assume they improve rankings.

## Conclusion

Doing SEO well does not mean achieving perfect scores for every technical metric. Doing GEO well does not mean following every rumor about AI crawling.

For most websites, the best priorities are **clear information architecture, trustworthy original content, accessible HTML, stable URLs, sensible internal links and continuous improvement based on real data**.

Technology makes content easier to find. The content itself determines why readers want to stay.

## Further reading

- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google Search spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google Search title link guidance](https://developers.google.com/search/docs/appearance/title-link)
- [Google Search Console performance report](https://support.google.com/webmasters/answer/7576553)
- [Google Search Console page filters](https://support.google.com/webmasters/answer/17011165)
- [Google Analytics content grouping](https://support.google.com/analytics/answer/11523339)
- [Cloudflare Docs for Agents: Markdown, llms.txt and llms-full.txt](https://developers.cloudflare.com/docs-for-agents/)
- [llms.txt v2 open community proposal](https://llmstxt.org/)

*This is a general practice guide. Implementation should be adapted to website type, technical framework, content scale and actual goals. Search engine and AI product rules may also change.*
