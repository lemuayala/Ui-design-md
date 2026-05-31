---
name: design-system
version: 1.0.0
description: "Catalog of brand-grade design systems (Linear, Stripe, Vercel, Apple, Notion, Supabase, Material 3, Radix, …). Used by `design-md-generator` to inject real-world tokens when the user names a brand. Each system is a brand-agnostic Markdown card with the same shape: meta, color, typography, spacing, components, accessibility, usage notes."
od:
  mode: design-system
  preview:
    type: markdown
    entry: ../../design-systems/<id>.md
    reload: debounce-300
  design_system:
    requires: true
    sections: [color, typography, spacing, components, accessibility]
  inputs:
    - name: id
      type: string
      required: true
      description: Filename slug from `design-systems/` (e.g. "linear", "stripe").
  outputs:
    primary: ../../design-systems/<id>.md
---

# design-system

Each entry under `design-systems/` is a self-contained Markdown card following the **9-section** Open Design contract:

1. Meta
2. Color System (HEX + OKLch)
3. Typography
4. Spacing scale
5. Shape & Elevation
6. Components
7. States
8. Accessibility
9. Usage notes (Do / Don't)

## Why a separate skill

`design-md-generator` consumes one `design-system` at a time. Keeping them in their own catalog:

- Lets users add new brand systems without touching the generator.
- Keeps the diff scope small.
- Makes the catalog browsable independently.

## Token priority

```
user.overrides > design_system.tokens > preset.defaults
```

When `design_system: linear` is set on the generator, the brand colors of Linear take precedence over the active preset, but a manually picked `primary_color` from the user still wins.

## Catalog index

See [`design-systems/_catalog.md`](../../design-systems/_catalog.md).

## How to add a new system

1. Pick a slug (`vercel`, `airbnb`, `intercom`).
2. Create `design-systems/<slug>.md`.
3. Fill in the 9 sections (use any existing system as template).
4. Add a row in `_catalog.md`.
5. (Optional) PR with sources for tokens (brand docs, screenshots, GitHub).
