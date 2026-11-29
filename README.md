# UIForge (`Ui-design-md`)

**Interactive Design System Workbench & `DESIGN.md` Compiler for AI Coding Agents.**

UIForge lets you explore, tune in real time, and compile deterministic, WCAG-accessible design system specifications (`DESIGN.md`, `:root` CSS, Tailwind v4 `@theme`, W3C Design Tokens `tokens.json`, standalone HTML, and PNG mockups) ready for Claude Code, Cursor, Antigravity, Copilot, and v0.

## Highlights

- **9 Visual Presets × 8 UI Archetypes × 6 Tech Stacks** — Landing, Dashboard, E-commerce, Auth, Profile, Pricing, Blog, and Components.
- **24 Interactive Brand Design Systems + 137 Reference Cards** — Apply authentic palettes, typography, radii, and elevation rules from *Linear, Stripe, Vercel, Anthropic, OpenAI, Apple HIG, Notion, Figma, Supabase, Spotify, Netflix, Airbnb, Shopify, GitHub Primer*, and more (`lib/brand-systems.ts` & `design-systems/*.md`).
- **Perceptual Color & 1-Click WCAG 2.1 AA Auto-Fix** — Zero-dependency `HEX ↔ OKLab ↔ OKLch` conversion, live `hueShift` preserving lightness/chroma, contrast auditing, and binary-search `ensureContrastOklch` auto-fix (`lib/color.ts`).
- **Multi-Format Exports** — Export 9-section `DESIGN.md`, `:root` CSS custom properties, Tailwind v4 `@theme inline`, W3C Design Tokens JSON (`$value` / `$type`), standalone HTML, PNG mockups, or PDF.
- **Bilingual (`EN` / `ES`) & URL Shareable** — Instant URL state sync (`S`), keyboard shortcuts (`1–8`, `P`, `D`, `T`, `L`, `?`), and `localStorage` project profile persistence.

## Quick Start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) (Landing) or [http://localhost:3000/play](http://localhost:3000/play) (Playground).

## Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Start Next.js development server |
| `pnpm build` | Production build (strict TypeScript) |
| `pnpm lint` | Run ESLint 9 flat config |
| `pnpm typecheck` | Run `tsc --noEmit` |
| `pnpm test` | Run Vitest unit & integration suite |
| `pnpm test:coverage` | Run Vitest with `v8` coverage thresholds |
| `pnpm generate:design-systems` | Regenerate `design-systems/*.md` catalog with computed OKLch tokens |
