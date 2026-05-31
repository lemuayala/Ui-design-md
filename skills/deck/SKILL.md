---
name: deck
version: 0.2.0
description: "Generates a presentation deck (Markdown ⇒ PPTX/HTML slides) describing the active design system: tokens, typography, components and rationale. Use when: presenting the design to stakeholders, onboarding new engineers, or archiving a release."
od:
  mode: deck
  preview:
    type: html
    entry: output/deck.html
    reload: debounce-300
  inputs:
    - name: state
      type: object
      required: true
    - name: include_components
      type: boolean
      default: true
    - name: include_accessibility
      type: boolean
      default: true
    - name: brand_logo_url
      type: string
      required: false
  outputs:
    primary: output/deck.md
    secondary:
      - output/deck.html
      - output/deck.pptx
---

# deck

Produces a 12-slide deck following this skeleton:

1. **Title** — `${brand_name} · DESIGN SYSTEM`
2. **Why this system** — visual direction + brand keywords
3. **Color tokens**
4. **Typography**
5. **Spacing & layout**
6. **Shape & elevation**
7. **Motion**
8. **Components — primary CTA**
9. **Components — data dashboards**
10. **States matrix**
11. **Accessibility checklist**
12. **Closing — Do / Don't**

## Templates

- `templates/title.md`
- `templates/tokens.md`
- `templates/components.md`
- `templates/closing.md`

## Status

🟡 **Beta.** PPTX export is not wired in the playground yet. Markdown + HTML is generated; PPTX requires a future integration with `marp` or `reveal-md`.
