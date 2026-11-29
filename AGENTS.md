# UIForge (`Ui-design-md`) — Agent Guidelines

## Stack

- Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4.3
- App-shell glass tokens in `app/globals.css` (`--gg-glass-*`, `.gg-glass`, `.gg-glass-inset`, `.gg-scroll`, `.gg-range`) — aligned with `glass-ui`
- Core runtime modules in `lib/`:
  - `lib/presets.ts` — 9 visual style presets (`glassmorphism`, `neobrutalism`, `minimalist`, `cyberpunk`, `corporate-saas`, `retro-80s`, `nature-organic`, `editorial`, `aurora-dark`)
  - `lib/brand-systems.ts` — 24 interactive canonical brand design systems (*Linear, Stripe, Vercel, Anthropic, OpenAI, Apple HIG, Notion, Figma, Supabase, Spotify, Netflix, Airbnb, Shopify, GitHub Primer*, etc.)
  - `lib/ui-types.ts` — 8 page archetypes (`landing`, `dashboard`, `ecommerce`, `auth`, `profile`, `pricing`, `blog`, `components`)
  - `lib/color.ts` — Zero-dependency `HEX ↔ OKLab ↔ OKLch` conversion, `shiftHue()`, and WCAG 2.1 AA `contrastRatio()`
  - `lib/prompt-generator.ts` — Token resolver (`overrides > brandSystem > preset`) + 9-section `DESIGN.md` & short prompt builder
  - `lib/preview-html.ts` — Deterministic responsive HTML/CSS templates for all 8 page archetypes

## Adding a Page Archetype (`ui_type`)

1. Register the entry in `lib/ui-types.ts` (`UI_TYPES`).
2. Add a responsive template function using `rem` typography (`--font-scale`), `--section-y` / `--stack-gap`, and `.uf-card` in `lib/preview-html.ts` and register it in `TEMPLATES`.
3. Add its short header label in `components/playground/TopHeader.tsx` (`SHORT_SCREEN_LABELS`).
4. Keyboard shortcut `1`–`9` in `components/playground/PlaygroundLayout.tsx` picks up `UI_TYPES` automatically.

## Adding a Brand Design System

1. Add the typed `BrandSystem` entry in `lib/brand-systems.ts` (`BRAND_SYSTEMS`) with canonical HEX palette, font stack, border radius, shadow, default density, default dark mode, and 3 actionable rules.
2. Add or update its Markdown card in `design-systems/<id>.md` (or add to `BRAND_OVERRIDES` in `scripts/generate-design-systems.mjs` and run `pnpm generate:design-systems`).
3. Add a row to `design-systems/_catalog.md`.

## UI Conventions

- Floating playground panels use `gg-glass gg-glass-inset rounded-2xl` (do not introduce competing chrome styles).
- Section labels use `text-[11px] font-medium uppercase tracking-wider text-muted-foreground`.
- Segmented controls use `components/playground/Segmented.tsx`; sliders use `RangeSlider` (`input.gg-range` with `--slider-pct`).
- Preview templates in `lib/preview-html.ts` must never use emojis as UI icons; use crisp inline SVGs (`svgIcon`) that respect `--icon-stroke`.

## `DESIGN.md` Prompts & Docs

- Generator: `lib/prompt-generator.ts` (`generatePrompt`, `generateShortPrompt`, `resolveTokens`)
- Architecture: `docs/ARCHITECTURE.md`
- Spec: `docs/DESIGN-PROMPT-SPEC.md`
- Visual schools: `docs/visual-directions.md`
- Open Design skill manifests: `skills/_manifest.md`
- Internationalization (EN + ES): `lib/i18n/dictionaries.ts` and `lib/i18n/provider.tsx` (every new UI label in `/` or `/play` must be added to both `en` and `es`).

## Knowledge graph (graphify)

- Local only: `graphify-out/` is git-ignored and rebuilt automatically via git hooks (`graphify hook install`).
- Before reading code broadly: `graphify query "<question>" --budget 800`, `graphify explain "<symbol>"`, then read only the lines it points to.
- After structural changes: `graphify update .` if the git hook did not run.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
