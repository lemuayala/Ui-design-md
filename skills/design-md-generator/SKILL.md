---
name: design-md-generator
version: 2.0.0
description: "Generates premium DESIGN.md files with complete design tokens (HEX + OKLch), typography systems, spacing scales, component specs, state matrices, accessibility (WCAG 2.1 AA), and anti-AI-slop guardrails. Use when: creating design specs, building UI components from specs, establishing design systems, or needing comprehensive design documentation for AI agents."
od:
  mode: design-system
  preview:
    type: markdown
    entry: output/DESIGN.md
    reload: debounce-300
  design_system:
    requires: true
    sections: [color, typography, spacing, components, accessibility]
  craft:
    requires: [typography, color, anti-ai-slop]
  inputs:
    - name: brand_name
      type: string
      required: true
      default: Acme
    - name: preset
      type: enum
      values: [glassmorphism, neobrutalism, minimalist, cyberpunk, corporate-saas, retro-80s, nature-organic, editorial, aurora-dark]
      default: minimalist
    - name: ui_type
      type: enum
      values: [landing, dashboard, ecommerce, auth, profile, pricing, blog, components]
      default: landing
    - name: tech_stack
      type: enum
      values: [html-css, react, next, tailwind, vue, svelte]
      default: next
    - name: primary_color
      type: color
      default: "#6366f1"
    - name: secondary_color
      type: color
      default: "#8b5cf6"
    - name: accent_color
      type: color
      default: "#06b6d4"
    - name: border_radius
      type: enum
      values: ["0px", "4px", "8px", "12px", "16px", "24px", "9999px"]
      default: "8px"
    - name: heading_font
      type: string
      default: "Inter, sans-serif"
    - name: body_font
      type: string
      default: "Inter, sans-serif"
    - name: spacing_density
      type: enum
      values: [compact, normal, spacious]
      default: normal
    - name: dark_mode
      type: enum
      values: ["true", "false", "both"]
      default: "both"
    - name: animation_level
      type: enum
      values: [none, minimal, moderate, rich]
      default: moderate
    - name: content_tone
      type: enum
      values: [professional, playful, luxury, technical, minimal, startup]
      default: professional
    - name: brand_keywords
      type: array
      items: string
      description: Brand keywords driving copy and aesthetic, e.g. ["innovation","speed","trust"].
    - name: primary_icon_library
      type: enum
      values: [lucide-react, phosphor-react, heroicons, fontawesome, material-icons]
      default: lucide-react
    - name: design_system
      type: string
      description: Optional. Brand id from design-systems/ (e.g. "linear", "stripe"). Tokens are merged with priority user > brand > preset.
  parameters:
    - name: hue_shift
      type: hue
      default: 0
      range: [0, 360]
    - name: section_spacing
      type: spacing
      default: 48
      range: [16, 128]
    - name: font_scale
      type: font-scale
      default: 1.0
      range: [0.8, 1.4]
    - name: opacity_level
      type: opacity
      default: 1.0
      range: [0.3, 1.0]
  outputs:
    primary: output/DESIGN.md
    secondary:
      - output/preview.html
      - output/components.json
---

# design-md-generator

Premium generator for `DESIGN.md` files consumed by AI coding agents (Claude, GPT, DeepSeek, Gemini, Cursor, Copilot, v0).

## What it does

Given the 18 inputs above, the skill produces a single `DESIGN.md` containing **nine** mandatory sections:

1. **Meta** — brand, preset, tech stack, tone, density, dark mode, animation, icon library, source design-system.
2. **Color System** — 11 tokens with HEX + OKLch + WCAG AA contrast checks.
3. **Typography** — 8 levels (Display → Code) scaled by `font_scale`.
4. **Spacing & Layout** — 9-step scale (4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96) keyed by density.
5. **Shape & Elevation** — 7-step radius scale + 4-level shadow scale + preset override.
6. **Components** — 6–10 mandatory per `ui_type` with anatomy, props, examples.
7. **States Matrix** — 9 states × every interactive control (Default, Hover, Focus-visible, Active, Disabled, Loading, Empty, Error, Success).
8. **Accessibility** — WCAG 2.1 AA: contrast, focus, target size, ARIA, motion, color-only.
9. **Tokens (CSS variables)** — copy-paste ready `:root { … }`.

Plus a "Usage notes" do/don't list and a brand voice paragraph aligned with `content_tone`.

## How it reasons (Think-Step)

1. Parse the 18 inputs.
2. Pick visual direction (1 of 5 schools — see `references/craft.md`).
3. Inject design system if `design_system` is set (see `../design-system/SKILL.md`).
4. Resolve tokens with `hue_shift`, `font_scale`, `section_spacing`, `opacity_level`.
5. Audit Self-Critique 5D (Coherence, Contrast, Hierarchy, Anti-AI-slop, Implementability).
6. Print.

## Anti-patterns blocked

- Generic hero copy ("Build amazing experiences with X").
- Random purple blobs without visual rationale.
- Brutalist + 16px radius.
- Neon glow on minimalist preset.
- Text contrast below WCAG AA.
- More than 3 typefaces.
- Mixed border-radius without reason.

See `references/craft.md` for the complete list.

## Live parameters

The four sliders (`hue_shift`, `section_spacing`, `font_scale`, `opacity_level`) recompute the resolved tokens on every change without altering the underlying preset. The preview iframe and the DESIGN.md re-render with debounce 300ms.

## Outputs

- `output/DESIGN.md` (primary).
- `output/preview.html` (rendered HTML for offline review).
- `output/components.json` (programmatic spec — token map + component list).

## References

- [`references/presets.md`](./references/presets.md)
- [`references/ui-types.md`](./references/ui-types.md)
- [`references/tech-stacks.md`](./references/tech-stacks.md)
- [`references/craft.md`](./references/craft.md)
