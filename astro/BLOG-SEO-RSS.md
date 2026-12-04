# Blog SEO/RSS integration

## Blog-02: subscription and filters

Import `blogRssPath(lang)` from `src/lib/blog-seo.ts`. It returns `/rss.xml` for zh and `/en/rss.xml` for en. BaseLayout automatically advertises the matching feed on blog pages. Use a normal RSS link, no JS required.

Use client-side filtering on the existing blog index; keep canonical and hreflang on the unfiltered index. If a separate static filter route is introduced, pass `blogNoindex={true}` to BaseLayout; the existing sitemap integration excludes it. Do not include filter state in canonical links.

## Blog-03: article layout

Import `buildBlogSeo` from `src/lib/blog-seo.ts`:

```astro
const blogSeo = buildBlogSeo(post, canonical);
<BaseLayout ... active="blog" ogType="article" {blogSeo}
  breadcrumbTitle={post.data.title} ...>
```

The optional cover is `{ url: string, alt?: string, type?: string, width?: number, height?: number }`. The Blog-01 cover string is automatically used when available. Pass the optional object only if actual image metadata is available. Only pass actual image dimensions/type. The default is the existing Licat 1200×630 image. Remove the old article:published_time and BlogPosting script from the head slot when using blogSeo, to avoid duplicate metadata. Existing title, description, canonical, alternateZh/alternateEn and breadcrumbTitle remain unchanged. Keep the existing BaseLayout breadcrumb navigation as the single visual breadcrumb (its items also generate BreadcrumbList).

## Blog-05: Markdown

Keep the canonical article HTML as the indexable URL. The sitemap already excludes non-HTML resources. Use paths ending in .md under /blog/ or /en/blog/ for public Markdown, or update the scoped Cloudflare rule if a different path is chosen. On production rollout, apply `cloudflare/blog-index-response-header.json` as a response-header transform rule to set `X-Robots-Tag: noindex` on Markdown copies and llms-full.txt; do not disallow those URLs in robots.txt (crawlers need to read the header). GitHub Pages does not implement Cloudflare Pages _headers; the JSON rule is not active until configured in Cloudflare. Existing llms.txt and generated llms-full.txt remain available.

## Build

RSS is generated at build time from the same blog collection, using @astrojs/rss and the documented Markdown rendering/sanitizing approach. No runtime service or browser scripts are required.
