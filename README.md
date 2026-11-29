# UIForge (`Ui-design-md`)

**Interactive Design System Workbench, CLI & MCP Server (`DESIGN.md` Compiler) for AI Coding Agents.**

Live workbench: **[ui-forge-play.vercel.app](https://ui-forge-play.vercel.app)**

UIForge lets you explore, tune in real time, and compile deterministic, WCAG-accessible design system specifications (`DESIGN.md`, `:root` CSS, Tailwind v4 `@theme`, W3C Design Tokens `tokens.json`, standalone HTML, and PNG mockups) ready for Claude Code, Cursor, Antigravity, Copilot, and v0.

## Monorepo Architecture

- **Web App (`app/`, `components/`, `lib/`)** — Next.js 16 App Router Landing (`/`) + 3-panel Playground (`/play`).
- **[`@lemuayala/ui-forge-core`](./packages/core)** — Single source of truth for OKLch math, WCAG 2.1 AA auto-fix, 24 Brand Systems, 9 Presets, 8 UI Archetypes, `DESIGN.md` compiler, token exporters, and the **`ui-forge` CLI**.
- **[`@lemuayala/ui-forge-mcp`](./packages/mcp)** — Official Model Context Protocol (MCP) server (`io.github.lemuayala/ui-forge`) exposing `list_design_systems`, `compile_design_md`, `export_design_tokens`, and `audit_and_fix_contrast`.

## Zero-Config CLI & MCP

```bash
# Auto-detect project stack and compile DESIGN.md + tokens.css
npx @lemuayala/ui-forge-core init --brand linear --ui dashboard --auto-fix-aa

# Add the official UIForge MCP server to Claude Code
claude mcp add ui-forge -- npx -y @lemuayala/ui-forge-mcp
```

## Quick Start (Local Development)

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) (Landing) or [http://localhost:3000/play](http://localhost:3000/play) (Playground).

## Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Build workspace packages & start Next.js dev server |
| `pnpm build` | Build workspace packages & production Next.js app |
| `pnpm lint` | Run ESLint 9 flat config |
| `pnpm typecheck` | Build & typecheck `@lemuayala/ui-forge-core`, `@lemuayala/ui-forge-mcp`, and Next.js |
| `pnpm test` | Run Vitest unit & integration suite |
| `pnpm test:coverage` | Run Vitest with `v8` coverage thresholds |
| `pnpm release:pack` | Verify publishable npm tarballs for `packages/*` (`--dry-run`) |
| `pnpm generate:design-systems` | Regenerate `design-systems/*.md` catalog with computed OKLch tokens |
