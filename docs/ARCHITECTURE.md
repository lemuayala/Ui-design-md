# UIForge (`Ui-design-md`) — Architecture & Monorepo Graph

## 1. System Overview

UIForge is a **Design System Workbench, Zero-Config CLI & Official MCP Server (`DESIGN.md` Compiler)** built as a `pnpm` monorepo on Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.3.

```mermaid
flowchart TD
  subgraph Core["@lemuayala/ui-forge-core (packages/core)"]
    Presets["presets.ts (9 Visual Presets)"]
    Brands["brand-systems.ts (24 Canonical Brands)"]
    UITypes["ui-types.ts (8 Page Archetypes)"]
    Color["color.ts (OKLch + ensureContrastOklch AA)"]
    Compiler["prompt-generator.ts + token-exports.ts"]
    HTML["preview-html.ts (8 Responsive Templates)"]
    CLI["cli-runner.ts (npx @lemuayala/ui-forge-core init)"]
  end

  subgraph MCP["@lemuayala/ui-forge-mcp (packages/mcp)"]
    Server["McpServer (stdio)<br/>list_design_systems · compile_design_md<br/>export_design_tokens · audit_and_fix_contrast"]
  end

  subgraph Web["Web Workbench (app/ + components/)"]
    Landing["/ (LandingPage)<br/>Apple scroll scenes + live studio"]
    Play["/play (PlaygroundLayout)<br/>3-panel gg-glass studio + URL state"]
  end

  MCP --> Core
  Web --> Core
  CLI --> Compiler
```

## 2. Packages & Routes

| Surface | Location | Purpose |
| :--- | :--- | :--- |
| `/` | `components/landing/LandingPage.tsx` | Interactive Landing with Apple scroll scenes, live Brand DNA preview, `SpecPanel` tabs, and `CLI` / `MCP` switcher. |
| `/play` | `components/playground/PlaygroundLayout.tsx` | Full 3-column `gg-glass` studio (`Tokens & Props` · `Preview Stage` · `DESIGN.md / Tokens / HTML`), WCAG AA auto-fix, and multi-format exports. |
| `@lemuayala/ui-forge-core` | `packages/core/` | Single source of truth for all tokens, OKLch math, HTML previews, `DESIGN.md` generation, and the `ui-forge` CLI (`init`, `list`, `audit`). |
| `@lemuayala/ui-forge-mcp` | `packages/mcp/` | Official MCP server (`io.github.lemuayala/ui-forge`) with `server.json` manifest, 2 resources, and 4 tools for coding agents. |
