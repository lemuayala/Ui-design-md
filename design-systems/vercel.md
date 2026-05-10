# DESIGN.md — Vercel

## 1. Meta
- **Brand:** Vercel
- **Direction:** Tech Utility
- **Vibe:** "Develop. Preview. Ship." Black-and-white, Geist sans, minimal chrome.
- **Source:** vercel.com, Geist Design System, Vercel Edge Network docs.

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary (Black) | `#000000` | `oklch(0% 0 0)` | CTA, ink |
| Background | `#000000` | `oklch(0% 0 0)` | Body (dark default) |
| Background light | `#ffffff` | `oklch(100% 0 0)` | Body (light) |
| Surface 1 | `#0a0a0a` | `oklch(15% 0 0)` | Card on dark |
| Surface 2 | `#181818` | `oklch(20% 0 0)` | Elevated |
| Border | `#262626` | `oklch(26% 0 0)` | Dark dividers |
| Text dark | `#ededed` | `oklch(95% 0 0)` | On dark |
| Text light | `#000000` | `oklch(0% 0 0)` | On light |
| Text-muted | `#a1a1a1` | `oklch(72% 0 0)` | Secondary |
| Success | `#0070f3` | `oklch(58% 0.22 252)` | Deployed |
| Warning | `#f5a623` | `oklch(78% 0.16 75)` | Building |
| Error | `#e00` | `oklch(60% 0.23 27)` | Failed |

## 3. Typography
- **Display / Body:** Geist Sans (Variable, 400/500/600/700)
- **Mono:** Geist Mono — code blocks, env vars, IDs

| Role | Font | Weight | Size |
|------|------|--------|------|
| Hero | Geist Sans | 700 | clamp(48, 8vw, 96) |
| H1 | Geist Sans | 600 | 40 |
| Body | Geist Sans | 400 | 16 |
| Code | Geist Mono | 400 | 14 |

## 4. Spacing
8-grid. Section Y `clamp(48, 8vw, 128)`. Container max 1200. Header 56px.

## 5. Shape & Elevation
- Radius: `0 · 4 · 6 · 8` — default `8`. Often `4` on inputs/buttons in docs.
- Shadow: `0 1px 2px rgba(0,0,0,.06)` on light, `0 0 0 1px var(--border)` on dark.

## 6. Components
- **Deployment card** — 1px border, status dot, 4-row meta.
- **Edge function** — code block + region map.
- **Domains row** — drag handle, monospace domain, status pill.
- **CLI block** — black background, white text, $ prompt, copy button.

## 7. States
Standard 9; focus-visible: `2px ring #fff` on dark, `2px ring #000` on light (offset 2px).

## 8. Accessibility
- Inverts cleanly between dark and light themes.
- All icons paired with text or aria-label.
- Code blocks readable at 14/20 minimum.

## 9. Usage notes
**Do**
- Default to dark; offer light toggle.
- Use color *only* for status (primary blue, success, warning, error).
- Keep all chrome black/white.

**Don't**
- Add brand colors inside cards.
- Use rounded-full pills for code-related UI.
- Animate deployment status icons (motion ≠ data).
