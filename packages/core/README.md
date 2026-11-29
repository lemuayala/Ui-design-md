# `@lemuayala/ui-forge-core`

Deterministic `DESIGN.md` compiler, zero-dependency `HEX ↔ OKLab ↔ OKLch` color engine, WCAG 2.1 AA contrast auditor & auto-fixer, 24 canonical brand design systems, 9 style presets, multi-format token exporters (`:root` CSS, Tailwind v4 `@theme`, W3C Design Tokens JSON), and zero-config CLI.

Live workbench: **[ui-forge-play.vercel.app](https://ui-forge-play.vercel.app)**

## Zero-Config CLI

```bash
# Auto-detect project stack and write DESIGN.md + tokens.css using Linear's brand system
npx @lemuayala/ui-forge-core init --brand linear

# Export Tailwind v4 @theme + Cursor rule with WCAG AA auto-fix
npx @lemuayala/ui-forge-core init --brand stripe --ui dashboard --tokens tailwind-v4 --agent-rules --auto-fix-aa

# List all 24 brand systems, 9 presets, and 8 screen archetypes
npx @lemuayala/ui-forge-core list

# Audit and auto-fix contrast in OKLch
npx @lemuayala/ui-forge-core audit "#93c5fd" "#ffffff" --fix
```

## Programmatic Usage

```ts
import {
  BRAND_SYSTEMS,
  PRESETS,
  UI_TYPES,
  DEFAULT_BRAND,
  DEFAULT_LIVE,
  resolveTokens,
  generatePrompt,
  ensureContrastOklch,
  buildW3cTokensJson,
} from '@lemuayala/ui-forge-core'
```
