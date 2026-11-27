# UIForge (`Ui-design-md`)

**Interactive Design System Playground & `DESIGN.md` Generator for AI Coding Agents.**

UIForge lets you design, preview in real time, and export complete, accessible design system specifications (`DESIGN.md`, `:root` CSS variables, standalone HTML, and PNG mockups) ready for Claude Code, Cursor, Antigravity, Copilot, and v0.

## Highlights

- **9 Visual Presets × 8 UI Archetypes × 6 Tech Stacks** — Landing Page, Dashboard, E-commerce, Auth, Profile, Pricing, Blog, and Component Kit.
- **24 Interactive Brand Design Systems** — Apply authentic palettes, typography, radii, and elevation rules from *Linear, Stripe, Vercel, Anthropic, OpenAI, Apple HIG, Notion, Figma, Supabase, Spotify, Netflix, Airbnb, Shopify, GitHub Primer*, and more (`lib/brand-systems.ts`), plus **137 reference `.md` specs** in `design-systems/`.
- **Perceptual Color & WCAG 2.1 AA Engine** — Zero-dependency `HEX ↔ OKLab ↔ OKLch` conversion, live `hueShift` preserving lightness/chroma, and live contrast auditing (`lib/color.ts`).
- **Multi-Device Live Preview & Exports** — Preview across *Desktop, MacBook 14", iPad 11", iPhone 15 Pro*, and *Pixel 8* frames, and export `.md`, `.css`, `.html`, `.png`, or PDF.

## Quick Start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Start Next.js development server |
| `pnpm build` | Production build (strict TypeScript) |
| `pnpm typecheck` | Run `tsc --noEmit` |
| `pnpm lint` | Run ESLint |
| `pnpm generate:design-systems` | Regenerate `design-systems/*.md` catalog with computed OKLch tokens |
