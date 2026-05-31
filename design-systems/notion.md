# DESIGN.md — Notion

## 1. Meta
- **Brand:** Notion
- **Direction:** Soft Warm × Modern Minimal
- **Vibe:** Friendly, illustrative, doc-first. Warm whites and lots of whitespace.
- **Source:** notion.so, Notion Blog, Notion Web Clipper.

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Background (Off-white) | `#ffffff` | `oklch(100% 0 0)` | Body |
| Surface | `#f7f6f3` | `oklch(97% 0.004 80)` | Toolbars |
| Hover | `#efeeec` | `oklch(94% 0.005 80)` | Row hover |
| Border | `#e9e9e7` | `oklch(93% 0.005 80)` | Dividers |
| Ink (Text) | `#37352f` | `oklch(28% 0.012 70)` | Foreground |
| Text-muted | `#787774` | `oklch(54% 0.005 70)` | Secondary |
| Brand Red | `#e03e3e` | `oklch(60% 0.20 25)` | Accent / errors |
| Highlight Yellow | `#fbf3db` | `oklch(96% 0.04 80)` | Highlights |
| Highlight Blue | `#ddebf1` | `oklch(92% 0.024 230)` | Mentions |

Block colors come from a 10-color palette: gray · brown · orange · yellow · green · blue · purple · pink · red + default.

## 3. Typography
- **Display / Body:** Inter (400/500/600), San Francisco fallback.
- **Mono:** SF Mono, JetBrains Mono.
- **Serif option (per page):** Lyon Text.

| Role | Font | Weight | Size |
|------|------|--------|------|
| Page title | Inter | 700 | 40 |
| H1 | Inter | 600 | 30 |
| H2 | Inter | 600 | 24 |
| Body | Inter | 400 | 16, line 1.5 |
| Caption | Inter | 400 | 14 |

## 4. Spacing
4-grid. Page max 720px (default), 1200 (wide). Toolbar 44. Block padding 3px.

## 5. Shape & Elevation
- Radius: `3 · 6 · 12` — default `3` (everything is small radius).
- Shadow: minimal. Hover surfaces use background shift only.
- Drag handles appear on row hover.

## 6. Components
- **Block** — handle on hover, inline toolbar on selection.
- **Slash menu** — keyboard-first, fuzzy search, icons.
- **Database** — table / board / gallery / calendar / list / timeline views.
- **Comment thread** — avatar, name, timestamp, body.

## 7. States
Standard 9 + selected (block highlight light blue) + dragging (lift + drop indicator).

## 8. Accessibility
- 4.5:1 on ink/cream.
- Keyboard navigation across blocks (arrow keys + cmd-shift).
- Page roles correctly announced (heading, list, table).

## 9. Usage notes
**Do**
- Default to text + emoji headers.
- Prefer color hints over heavy borders.
- Keep cards minimal — Notion is doc-shaped.

**Don't**
- Add gradients to blocks.
- Heavy shadows on cards.
- Lock the page width — let the user resize.
