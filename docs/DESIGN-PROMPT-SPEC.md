# DESIGN.md Specification

UIForge (`Ui-design-md`) generates deterministic **DESIGN.md** specifications for AI coding agents (Claude Code, Cursor, Antigravity, Copilot, v0).

## Token Resolution Priority

```text
user.overrides  >  brandSystem (lib/brand-systems.ts)  >  preset (lib/presets.ts)
  └─ followed by live OKLch hue_shift, font_scale, section_spacing, and opacity_level
```

## Mandatory 9 Sections

1. **Meta** — Brand name, active preset, UI archetype, target tech stack, voice tone, spacing density, dark mode policy, animation level, icon library, source brand design system, and keywords.
2. **Color System** — 11 semantic roles (`Primary`, `Secondary`, `Accent`, `Background`, `Surface`, `Border`, `Text`, `Text-muted`, `Success`, `Warning`, `Error`) with both `HEX` and perceptual `oklch(L C h)` values plus live **WCAG 2.1 AA** contrast ratios.
3. **Typography** — 8-step type scale (`Display`, `H1`, `H2`, `H3`, `Body lg`, `Body`, `Caption`, `Code`) scaled dynamically by `font_scale`.
4. **Spacing & Layout** — Density-keyed base unit (`4px` compact · `8px` normal · `12px` spacious), 8-step scale, live `section_spacing`, container max-width, and responsive breakpoints.
5. **Shape & Elevation** — Radius scale, active default radius, shadow scale, and brand/preset shadow token.
6. **Components** — Mandatory components for the selected UI archetype plus brand-specific rules and preset aesthetic rules.
7. **States Matrix** — 9 interactive states (`Default`, `Hover`, `Focus-visible`, `Active`, `Disabled`, `Loading`, `Empty`, `Error`, `Success`).
8. **Accessibility** — WCAG 2.1 AA target sizes (`≥44×44px`), keyboard focus rings, ARIA rules, `prefers-reduced-motion`, and non-color-only status indicators.
9. **Tokens (CSS Custom Properties)** — Copy-paste `:root` block (plus companion `[data-theme="light"]` or `.dark` block when `darkMode === 'both'`).

## Runtime API

```ts
import { resolveTokens, generatePrompt, generateShortPrompt } from '@/lib/prompt-generator'

const tokens = resolveTokens(state)
const designMd = generatePrompt(state)
const quickPrompt = generateShortPrompt(state)
```

## URL State Parameters

The playground synchronizes state in the URL query string (`?ui=dashboard&brand=linear&wp=aurora&hue=0...`) so configurations can be bookmarked or shared directly.
