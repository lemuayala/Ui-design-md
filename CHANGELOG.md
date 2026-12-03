# Changelog

All notable changes to **UIForge (`Ui-design-md`)** are documented in this file.

## [0.6.1] - 2026-12-03

### Changed

- fix(playground): default to Full stage, fix PNG export with modern-screenshot, and resolve DevTools warnings
- docs: add editorial README with screenshots, tech badges, and community governance docs
- ci(release): ensure idempotent MCP Registry sync when npm version is already live

## [0.6.0] - 2026-11-28

### Added

- **Monorepo Core Package (`@lemuayala/ui-forge-core`) & Zero-Config CLI (`ui-forge`)**:
  - Extracted the pure OKLch + WCAG 2.1 AA engine, 24 canonical Brand Design Systems, 9 Style Presets, 8 UI Archetypes, 9-section `DESIGN.md` compiler, and CSS/Tailwind v4/W3C JSON exporters into `packages/core` as a single source of truth.
  - Added the `ui-forge` CLI (`init`, `list`, `audit`) with automatic framework detection (`next`, `tailwind`, `react`, `vue`, `svelte`, `html-css`), `--auto-fix-aa`, and `--agent-rules` (`.cursor/rules/design-system.mdc`).
- **Official MCP Server (`@lemuayala/ui-forge-mcp`)**:
  - Added `packages/mcp` (`io.github.lemuayala/ui-forge`) exposing `list_design_systems`, `compile_design_md`, `export_design_tokens`, and `audit_and_fix_contrast` tools plus `uiforge://catalog/systems` and `uiforge://spec/rules` resources over stdio.
- **Interactive CLI & MCP Switcher on Landing + Release Tarball CI**:
  - Added live `CLI` and `MCP Server` tabs on `/` and `pnpm release:pack` tarball verification in GitHub Actions CI.

## [0.5.0] - 2026-11-28

### Added

- **1-Click WCAG 2.1 AA OKLch Auto-Fix (`ensureContrastOklch`)**: Binary-search lightness solver in `lib/color.ts` wired to **Auto-Fix AA** buttons in `RightPanel` and `SpecPanel` whenever `Primary/Bg` drops below `4.5:1`.
- **Tailwind v4 `@theme` & W3C Design Tokens JSON Exports**: New token format switcher (`:root CSS`, `Tailwind v4 @theme`, `W3C JSON`) in `SpecPanel` (`lib/token-exports.ts`).
- **Project Profile `localStorage` Persistence**: Saves `techStack`, `brandName`, `tone`, `iconLibrary`, `brandKeywords`, and `wallpaper` across reloads (`uiforge-profile-v1`).
- **Expanded Brand Catalog & `glass-ui` Ecosystem Bridge**: Added 60+ authentic brand HEX/OKLch overrides across the 137 `design-systems/*.md` cards and connected `@lemuayala/glass-ui-core` in `Glassmorphism` specs.
- **Vercel Analytics, Speed Insights & Full SEO**: Wired `@vercel/analytics` + `@vercel/speed-insights`, JSON-LD `WebApplication` schema, dynamic `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `icon.svg`, and `vercel.json`.
- **Automated Quality & CI Pipeline**: Added ESLint 9 flat config, Vitest unit & integration test suite with `v8` coverage thresholds, `scripts/changelog-section.mjs`, and `.github/workflows/ci.yml` (`main` & `dev`).

## [0.4.3] - 2026-11-28

### Changed

- **Unified Playground & Landing Materiality**:
  - Restored the original glass-refraction `BrandLogoMark` and removed multi-color amber/pink/green accents in favor of the Playground's restrained neutral-monochrome + single iOS system-blue (`--primary`) glass language.
  - Simplified `LandingSystemZoom` so the frosted glass `DESIGN.md` card (`0px → 26px` blur) sits over the exact `<Wallpaper />` shared with `/play`, with continuous swatch bars and segmented pills.
  - Replaced generic multi-card grids (`§01–§09` boxes and 3-column icon cards) with Playground-native interactive `gg-glass` panels: a 2-tab `DESIGN.md` / `Tokens (:root)` SpecPanel and an interactive `your-repo/` + `Claude Code / Cursor / Antigravity / v0` switcher.

## [0.4.2] - 2026-11-28

### Changed

- **Distinct UIForge Landing Personality**:
  - Replaced the centered `glass-ui` hero layout with an **Editorial Split Hero + Live Brand DNA Inspector** synced across the entire page (`Linear`, `Anthropic`, `Glassmorphism`, `Stripe`, `Vercel`, `Neobrutalism`), new isometric 3-plate `BrandLogoMark`, dual-cadence CAD blueprint grid, and UIForge's Amber-Indigo-Emerald gamut palette.
  - Re-authored `LandingSystemZoom` so the frosted liquid-glass card (`0px → 26px` blur) compiles a live **`DESIGN.md · Glass Spec`** (`§1/9 → §9/9` spec lock, 5-swatch OKLch bar, interactive brand pills, and WCAG AA badge) over unscoped prompt chaos instead of generic blur shapes.
  - Added a **9-Section `DESIGN.md` Blueprint Matrix (`§01`–`§09`)** alongside the live Markdown inspector and a horizontal Compiler CTA banner.
- **Developer-Natural Spanish (`ES`) Terminology**: Preserved standard developer terms in English (`Design systems`, `Brand Systems`, `Presets`, `Tokens`, `Preview`, `Wallpaper`, `Hue Shift`, `Font Scale`, `Radius`, `Motion`, `Light`/`Dark`/`System`, `Pricing`, `Profile`, `Components`) instead of literal translations like *"Sistemas de diseño"* or *"Rotación de matiz"*.

## [0.4.1] - 2026-11-28

### Added

- **Apple-Style Scroll Scenes on `/` (aligned with `glass-ui`)**:
  - **Hero Recede & Masked Word Reveal**: Scroll-driven `.gg-hero-recede` (`--p`) scale/fade and baseline-masked hero headline stagger (`gg-hero-word`).
  - **Pinned System Zoom (`LandingSystemZoom`)**: `200vh` sticky Apple zoom-out window (`scale(s0 → 1)`) over `Aurora` wallpaper + `TOKENS` backdrop, progressive card frosting (`0px → 28px`), and 4 orbiting semantic token chips.
  - **Scroll-Lit Statement (`LandingStatement`)**: `145vh` pinned editorial statement illuminating word-by-word on scroll with gradient-accented `*key*` words (`parseMarkedWords`).
  - **Typographic Counter-Slide (`LandingWordBand`) & Brand Marquee**: Scroll-driven counter-sliding display word band, infinite 24-system brand marquee, `.gg-parallax-rise` stage lift, shared `IntersectionObserver` (`Reveal` / `RevealWords`), and `@property --liquid-angle` conic `SiriCtaLink` CTAs — zero JS animation libraries, full `prefers-reduced-motion` and mobile-lite support.

## [0.4.0] - 2026-11-28

### Added

- **Dedicated Landing Page (`/`) & `/play` Route**: Interactive live showcase on `/` switching across 6 iconic visual systems, 3 page archetypes, and 4 wallpapers with real-time OKLch + WCAG AA token readouts and legacy share-URL redirect to `/play`.
- **Bilingual UI (`EN` / `ES`)**: Zero-dependency dictionary i18n (`lib/i18n/`) across both Landing and Playground with `L` keyboard shortcut and header switcher.
- **Architecture & Knowledge Graph (`graphify`)**: Added `docs/ARCHITECTURE.md`, `.graphifyignore`, and local `graphify` knowledge graph setup matching `glass-ui`.

## [0.3.0] - 2026-11-27

### Added

- **Glass UI Playground Alignment**: Unified 3-column floating `gg-glass` layout (`Properties` · `Preview Stage` · `DESIGN.md / Tokens / HTML`), `Geist` + `Geist Mono` typography, and shell Light/Dark theme toggle (`T`).
- **Header Screen Switcher & Presets Menu**: Top pill bar for switching across all 8 page archetypes (`1`–`8` shortcuts, plus mobile bottom switcher) and `Presets & Brands` popover (`P` / `⌘K`).
- **Interactive Stage Wallpapers**: Added `Aurora`, `Sunset`, `Ocean`, `Ember`, `Mono`, and custom image upload behind `iPhone`, `iPad`, `Desktop`, and `Full` frames, refracting live through `Glassmorphism` surfaces.
- **URL State & Keyboard Shortcuts**: Live URL query synchronization (`Share` button / `S` shortcut) and `ShortcutsDialog` (`?`).
- **Line-Numbered Spec Viewer**: Syntax-highlighted `DESIGN.md`, `:root` CSS tokens with WCAG AA pills, and standalone HTML source tabs.
- **Documentation**: Comprehensive `AGENTS.md` guidelines and `docs/DESIGN-PROMPT-SPEC.md`.

### Fixed

- Fixed range slider track fill (`--slider-pct`) and connected `Font Scale`, `Section Spacing`, and `Surface Opacity` across all 8 responsive preview templates.
- Fixed Flexbox scaling box in `BrowserView` so Desktop (`1280×800`), iPad, and iPhone frames never squish or clip.
- Replaced emoji placeholders in preview templates with crisp inline SVG icons.

## [0.2.0] - 2026-11-27

### Added

- 24 interactive canonical brand design systems (`lib/brand-systems.ts`) wired into token resolution and live HTML previews.
- Computed real `oklch()` values across all 137 `design-systems/*.md` reference cards.
- Multi-format exports (`.md`, `.css`, `.html`, `.png`, printable PDF).

### Changed

- Upgraded Next.js `16.2.4` → `16.4.6` and Tailwind CSS `4.2.0` → `4.3.5`, removed ~60 unused boilerplate files, added baseline security headers, and enabled strict TypeScript builds.
