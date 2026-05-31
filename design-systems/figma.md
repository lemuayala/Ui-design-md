# DESIGN.md — Figma

## 1. Meta
- **Brand:** Figma
- **Direction:** Modern Minimal
- **Vibe:** Creative tool with playful brand, professional UI.
- **Source:** figma.com, Config presentations, Figma DS team.

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Brand 1 | `#0acf83` | `oklch(74% 0.21 156)` | Green |
| Brand 2 | `#a259ff` | `oklch(60% 0.27 295)` | Purple |
| Brand 3 | `#f24e1e` | `oklch(64% 0.23 35)` | Orange |
| Brand 4 | `#ff7262` | `oklch(72% 0.18 30)` | Coral |
| Brand 5 | `#1abcfe` | `oklch(74% 0.16 224)` | Blue |
| Background | `#ffffff` | `oklch(100% 0 0)` | Marketing body |
| App background | `#1e1e1e` | `oklch(22% 0 0)` | Editor |
| Toolbar | `#2c2c2c` | `oklch(28% 0 0)` | Editor toolbar |
| Border | `#444444` | `oklch(35% 0 0)` | Editor dividers |
| Text (light) | `#000000` | `oklch(0% 0 0)` | Marketing |
| Text (dark) | `#ffffff` | `oklch(100% 0 0)` | Editor |

## 3. Typography
- **Display / Body:** Whyte / Inter (marketing). Inter (UI editor).
- **Mono:** Roboto Mono, plug-in code.

| Role | Font | Weight | Size |
|------|------|--------|------|
| Hero | Whyte | 700 | clamp(48, 8vw, 96) |
| Body | Inter | 400 | 16 |
| UI 11 | Inter | 400 | 11 (editor labels) |

## 4. Spacing
4-grid; editor density. Marketing on 8-grid. Sidebar 240. Property row 28.

## 5. Shape & Elevation
- Radius: `2 · 4 · 6` — default `4`. Marketing `8`.
- Shadows: Figma's "shadow" style: `0 1px 2px rgba(0,0,0,.05), 0 0 0 1px rgba(0,0,0,.05)`.

## 6. Components
- **Layer row** — icon · name · visibility · lock.
- **Properties panel** — collapsible sections, numeric inputs with drag.
- **Color picker** — eyedropper, OKLch / HSL / RGB tabs.
- **Comment pin** — avatar dot anchored to canvas.

## 7. States
Standard 9 + multi-select.

## 8. Accessibility
- Editor density requires keyboard-first design.
- Tooltips on every icon-only control.
- Color picker exposes all numeric inputs (no color-only).

## 9. Usage notes
**Do**
- Use the 5 brand colors as accents, never as fills.
- Keep editor UI dense (11px allowed when paired with strong icon language).
- Marketing breathes — editor doesn't.

**Don't**
- Use brand colors for state semantics.
- Add gradients in the editor.
- Mix Whyte and Inter on the same surface.
