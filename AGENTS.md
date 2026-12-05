# Licat website development

Follow the existing project conventions in astro/UI-GUIDE.md. Reuse the real UI components in astro/src/components/ui and existing GlassSurface, theme tokens, shared layout and GSAP motion recipes. Do not recreate a card, control or generic interaction in page-specific CSS when an existing shared component fits. Extend shared components for genuinely reusable requirements, preserve semantic page-specific layouts and motion, and use design-liquid-glass-ui and reversible-scroll-motion in skills/. Review the live bilingual component catalogue at /design-system/ and /en/design-system/ when changing shared components. No new framework or decorative motion by default.

Licat uses Crystal Clear Liquid Glass, not frosted/milky glass. Follow the approved iOS 27-inspired clear optical direction: low body tint, minimal role-based blur, directional edge highlights and shadow, restrained state light spill, visible scenery, readable text. Do not increase whole-surface white opacity as a shortcut. The approved switch palette and optical effect are the lighting reference. Visual approval is separate from code tests.

Use the shared semantic --color-* tokens for foreground, emphasis, control and state colors. Active states are vivid and distinct from disabled; neutral glass stays clear. Verify contrast against the rendered background, not just declared colors.
