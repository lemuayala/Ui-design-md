# DESIGN.md — Tailwind UI

## 1. Meta
- **Brand:** Tailwind UI / Tailwind CSS
- **Direction:** Modern Minimal
- **Vibe:** Utility-first, pragmatic, blue accent.
- **Source:** tailwindcss.com, Tailwind UI components.

## 2. Color System (Tailwind v4 default)

| Role | HEX | OKLch |
|------|-----|-------|
| Sky 500 (Primary) | `#0ea5e9` | `oklch(70% 0.13 230)` |
| Indigo 600 | `#4f46e5` | `oklch(53% 0.21 270)` |
| Slate 50 | `#f8fafc` | `oklch(98% 0.005 248)` |
| Slate 200 | `#e2e8f0` | `oklch(94% 0.012 248)` |
| Slate 600 | `#475569` | `oklch(48% 0.04 252)` |
| Slate 900 | `#0f172a` | `oklch(20% 0.04 252)` |
| Emerald 500 | `#10b981` | `oklch(70% 0.16 162)` |
| Amber 500 | `#f59e0b` | `oklch(78% 0.16 75)` |
| Rose 500 | `#f43f5e` | `oklch(64% 0.22 16)` |

Use the 50/100/200/300/400/500/600/700/800/900 scale for any hue.

## 3. Typography
- **Display / Body:** Inter Variable.
- **Mono:** JetBrains Mono / Fira Code.

| Role | Class | Size |
|------|-------|------|
| h1 | `text-4xl md:text-5xl` | 36/48 |
| h2 | `text-3xl` | 30 |
| body | `text-base` | 16 |
| caption | `text-xs` | 12 |

## 4. Spacing
4-grid via Tailwind: `1 = 4px`. Container max `7xl` (80rem). Padding scale `0–24`.

## 5. Shape & Elevation
- Radius: `rounded-md` (6) default, `rounded-lg` (8), `rounded-xl` (12), `rounded-2xl` (16).
- Shadows: `shadow-sm · shadow · shadow-md · shadow-lg · shadow-xl · shadow-2xl`.

## 6. Components (Tailwind UI)
Standard catalog: marketing hero · pricing · feature grid · CTA section · footer · auth · application shell · sidebar · stacked list · empty state · table · form layout · modal.

## 7. States
Standard 9. Use `hover:`, `focus-visible:`, `disabled:`, `aria-invalid:` variants.

## 8. Accessibility
- Tailwind v4 ships with `[data-slot]` markers; pair with `aria-*` attributes.
- Use `focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2` everywhere.

## 9. Usage notes
**Do**
- Use sky/indigo for primary, slate for surfaces.
- Compose with `clsx` + `tailwind-merge`.
- Keep arbitrary values rare.

**Don't**
- Reach for `!important`.
- Mix `slate` and `gray` palettes.
- Drop the focus ring without replacement.
