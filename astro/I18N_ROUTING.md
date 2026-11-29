# Native Astro i18n routing

Astro 7 owns the language-aware URLs, not a separate client-side language router.

- Config: zh/en locales, default zh, no prefix for default.
- Routing helpers in src/lib/site.ts use getRelativeLocaleUrl from astro:i18n.
- `src/data/navigation.json` contains route keys/parent relationships only. Language labels and page text live in `src/i18n/<locale>.json`.
- Every locale uses shared templates under `src/pages/[...locale]/`; `getStaticPaths()` uses `src/lib/locale-routes.ts` and Astro's configured `i18n.locales` (via `astro:config/server`).
- The optional rest `locale` param emits the default Chinese pages without a prefix and other languages with their prefixes. No `src/pages/en/` copies.
- Both home locales render `src/components/home/Home.astro` with text from `src/i18n/<locale>.json`; no locale-specific HTML duplicates.
- Home project destinations are obtained from the shared Astro `projects` Content Collection so localized EAO and other project links cannot diverge.
- BaseLayout validates Astro.currentLocale against the chosen language.
- Blog canonical and language URLs come from Astro. Only real translations get
  reciprocal hreflang links. Untranslated posts switch to the alternate archive.
- The prompt reader consumes Astro-generated locale URLs; query deep links survive.
- Resources uses one shared template for `/resources/` and `/en/resources/`; both locales read the same bilingual resource records.
- All bilingual project landing pages use native Astro locale routes and shared components. Project-specific legacy design assets may remain, but no standalone multilingual HTML landing copies may be added. Historical aliases are explicitly listed in prepare-public.mjs and excluded from the sitemap. The project migration is a user-authorized exception to the indexing-evidence requirement: Cloudflare Single Redirects return HTTP 301 for these nine old language paths. The generated HTML is an immediate noindex fallback, not an HTTP 301. See ../cloudflare/project-i18n-redirects.json. Enable the edge rules only after the new routes are deployed and verified. Lottery calculator uses a Chinese-only Astro shell around its unchanged bundled application; demo/preview artifacts are not translated by default. Project-local headers and styles are preserved; the shared ProjectSiteContext uses the same site navigation catalogue and locale helpers as BaseLayout.
- Do not auto-redirect by browser language on static GitHub Pages.
- Dark/light theme, CSS, Liquid Glass, GSAP and visual design are unchanged.

Validation: npm run build, npm run check, legacy route parity and Playwright
desktop/mobile i18n, navigation, prompt, SEO and glass regression tests.
