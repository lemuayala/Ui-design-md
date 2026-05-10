---
name: prototype
version: 1.1.0
description: "Renders a live HTML/JSX prototype that materializes the design tokens produced by `design-md-generator`. Use when: you want to *see* the design (not just read its DESIGN.md), test the visual direction across device frames, or share a static preview link."
od:
  mode: prototype
  preview:
    type: html
    entry: templates/<ui_type>.html
    reload: debounce-150
  craft:
    requires: [typography, color]
  inputs:
    - name: state
      type: object
      required: true
      description: PlaygroundState (see `lib/prompt-generator.ts`).
    - name: device
      type: enum
      values: [desktop, tablet, mobile]
      default: desktop
  outputs:
    primary: output/preview.html
---

# prototype

The prototype skill turns a `PlaygroundState` (preset · ui_type · tech_stack · brand · live params) into a single self-contained HTML preview rendered inside an iframe at 1280×800 / 768×1024 / 390×844.

## Templates

One file per `ui_type`:

- `templates/landing.html`
- `templates/dashboard.html`
- `templates/ecommerce.html`
- `templates/auth.html`
- `templates/profile.html`
- `templates/pricing.html`
- `templates/blog.html`
- `templates/components.html`

Templates are intentionally **small and inline** so users can copy/paste them into v0, Cursor, or a static site. They use only CSS variables already declared in §9 of the DESIGN.md.

## Rendering pipeline

```
PlaygroundState
  → resolveTokens()           // lib/prompt-generator.ts
  → buildPreviewHTML()        // lib/preview-html.ts
  → <iframe srcDoc=…>         // CenterPanel
```

The pipeline is **deterministic**: same state ⇒ identical bytes. This makes the prototype safe to use for regression diffs.

## Device frames

The CenterPanel wraps the iframe in a chrome-less device frame:

- Desktop: 3px border, browser tab simulation.
- Tablet: 8px border, 20px radius.
- Mobile: 10px border, 36px radius, notch + home bar.

## What it intentionally does NOT do

- It does not bundle React, Tailwind or any runtime — pure HTML/CSS to keep the iframe sandbox light.
- It does not run JavaScript inside the preview (sandbox `allow-same-origin allow-scripts` only).
- It does not call APIs.
