# UIForge (`Ui-design-md`) — Architecture & Module Graph

## 1. System Overview

UIForge is an interactive **Design System Playground & Deterministic `DESIGN.md` Generator** built on Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.3.

```mermaid
flowchart TD
  subgraph Routes["App Router (app/)"]
    Landing["/ (LandingPage)<br/>Interactive live studio + DESIGN.md showcase"]
    Play["/play (PlaygroundLayout)<br/>Full 3-panel design studio"]
    Compat["/preview & /generator<br/>Compatibility entrypoints"]
  end

  subgraph Providers["Global Client Contexts"]
    Theme["AppThemeContext<br/>(Light / Dark shell)"]
    I18n["I18nProvider<br/>(EN / ES dictionaries)"]
    PG["PlaygroundProvider<br/>(PlaygroundState + Wallpaper + URL sync)"]
  end

  subgraph Core["Core Deterministic Engine (lib/)"]
    Presets["lib/presets.ts<br/>(9 Visual Presets)"]
    Brands["lib/brand-systems.ts<br/>(24 Canonical Brands)"]
    UITypes["lib/ui-types.ts<br/>(8 Page Archetypes)"]
    Color["lib/color.ts<br/>(sRGB ↔ OKLab ↔ OKLch + WCAG AA)"]
    Resolver["lib/prompt-generator.ts<br/>resolveTokens() + generatePrompt()"]
    HTML["lib/preview-html.ts<br/>buildPreviewHTML() (8 responsive templates)"]
  end

  Routes --> Providers
  PG --> Presets
  PG --> Brands
  PG --> UITypes
  Resolver --> Color
  Resolver --> Presets
  Resolver --> Brands
  HTML --> Resolver
  HTML --> Color
```

## 2. Route Map

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `components/landing/LandingPage.tsx` | Product narrative, live 6-system interactive switcher, `DESIGN.md` preview, AI agent workflow, and legacy `?ui=...` redirect to `/play`. |
| `/play` | `components/playground/PlaygroundLayout.tsx` | Full 3-column studio (`Properties` · `Preview Stage + Wallpapers` · `DESIGN.md / Tokens / HTML`), URL query sync, and keyboard shortcuts (`1`–`8`, `P`/`⌘K`, `D`, `T`, `L`, `S`, `?`). |
| `/preview` | `app/preview/page.tsx` | Direct playground entrypoint focused on the browser stage. |
| `/generator` | `app/generator/page.tsx` | Direct playground entrypoint focused on `DESIGN.md`. |

## 3. Documentation & Agent Assets

| Path | Role |
| :--- | :--- |
| `AGENTS.md` | Contributor & AI agent rules, UI conventions, knowledge graph (`graphify`) commands, and Next.js 16 notice. |
| `docs/ARCHITECTURE.md` | System architecture, module graph, and route map (this document). |
| `docs/DESIGN-PROMPT-SPEC.md` | Formal contract for the 9-section `DESIGN.md` output and token priority cascade. |
| `docs/visual-directions.md` | The 5 curated visual schools (*Editorial Monocle, Modern Minimal, Tech Utility, Brutalist, Soft Warm*). |
| `skills/_manifest.md` | Open Design skill definitions (`design-md-generator`, `prototype`, `deck`, `design-system`). |
| `design-systems/_catalog.md` | Index of 137 reference brand `.md` cards with computed OKLch tokens. |
