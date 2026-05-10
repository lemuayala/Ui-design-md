# References · Craft (brand-agnostic principles)

Principles every generated DESIGN.md must respect, regardless of preset or design system.

---

## 1. Typography

- **Three levels of hierarchy minimum**: Display, H-tree, Body.
- **One serif + one sans + (optional) one mono.** Three families is the cap.
- **Line-height** scales with size: 1.05 for Display, 1.6 for Body.
- **Letter-spacing**: tighten Display (-0.02em / -0.03em), neutral on Body (0), open on small caps and labels (+0.06em).
- **Long-form rule of measure**: 60–80 characters per line.
- **Numbers**: prefer tabular figures in tables and dashboards (`font-variant-numeric: tabular-nums`).

## 2. Color

- Always derive accents from the same hue family unless the preset explicitly demands contrast (e.g. Editorial red on cream).
- WCAG **AA minimum** for every text/background pair. AAA for body text whenever possible.
- Never carry information by **color alone** — pair with icon or text.
- Provide both HEX and OKLch tokens; OKLch is the source of truth for live `hue_shift`.
- Limit chroma in dark themes (C ≤ 0.16) to avoid neon bleed unless the preset is cyberpunk/retro-80s.

## 3. Spacing & Rhythm

- One base unit (4 / 8 / 12) drives the entire scale.
- Section padding scales with viewport: `clamp(48px, 6vw, 128px)`.
- Vertical rhythm > horizontal rhythm: align baseline of cards in a grid.
- Card padding ≥ 1.5× control padding inside.

## 4. Shape

- One default radius per system.
- Components inside a card may step *down* one radius (card 16 → button 12).
- Mixing 16px and 4px without rationale = anti-pattern.

## 5. Motion

- `prefers-reduced-motion: reduce` always respected.
- Standard easing: `cubic-bezier(.2,.8,.2,1)` for in/out.
- Durations: 150 (micro), 240 (UI), 420 (page), 700 (overlay).
- Stagger children by 30–60ms for list reveals.

## 6. States

Every interactive control must define **all 9 states** explicitly:

```
Default · Hover · Focus-visible · Active · Disabled · Loading · Empty · Error · Success
```

Skipping `Focus-visible` or `Empty` is a release blocker.

## 7. Anti-AI-slop

The generator rejects the following:

- Generic hero ("Build amazing experiences with X").
- Random purple gradients without semantic role.
- Bullet lists with `⚡ 🚀 🎯` and no meaningful copy.
- "Cutting-edge / next-gen / leverage / seamless" in copy.
- 5-feature grid with stock-icon-styled emojis and identical sentence structure.
- Hero CTAs that don't include a value verb (use "Start free trial · 14 days", not "Get started").
- 3+ accent colors used decoratively in the same surface.
- Text-on-image without overlay or text-shadow guarantee of contrast.

## 8. Implementability

A DESIGN.md is implementable if:

- Every numeric value has a unit.
- Every font has at least one fallback.
- Every state has a visual rule.
- Every token in `:root` has a contrast or use note.
- A second engineer (or AI agent) can build the page without asking clarifying questions.
