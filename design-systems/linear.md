# DESIGN.md — Linear

## 1. Meta
- **Brand:** Linear
- **Direction:** Modern Minimal
- **Vibe:** Built for fast-moving teams. Quiet, premium, deeply functional.
- **Source:** linear.app, Linear Blog (2024–2025), Linear Brand Kit.

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary (Linear Blue) | `#5e6ad2` | `oklch(54.5% 0.158 270)` | CTA, links, focus |
| Primary contrast | `#7c87f5` | `oklch(64% 0.155 269)` | Hover state |
| Background | `#08090a` | `oklch(13% 0.005 262)` | App body |
| Surface 1 | `#0e1014` | `oklch(15% 0.008 262)` | Cards |
| Surface 2 | `#16171b` | `oklch(18% 0.008 262)` | Elevated panels |
| Border | `#23252a` | `oklch(24% 0.008 262)` | Dividers |
| Text | `#f7f8f8` | `oklch(96% 0.002 264)` | Foreground |
| Text-muted | `#8a8f98` | `oklch(64% 0.012 264)` | Secondary |
| Success | `#4cb782` | `oklch(72% 0.13 156)` | Done |
| Warning | `#f2c94c` | `oklch(85% 0.14 86)` | In review |
| Error | `#eb5757` | `oklch(65% 0.20 25)` | Cancelled |

## 3. Typography
- **Display / H:** Inter Tight (700/800), letter-spacing -0.025em
- **Body:** Inter (400/500), 14–15px, line-height 1.55
- **Mono:** Berkeley Mono / JetBrains Mono (400), shortcuts and code

| Role | Font | Weight | Size |
|------|------|--------|------|
| Display | Inter Tight | 800 | 56–80 |
| H1 | Inter Tight | 700 | 32 |
| H2 | Inter Tight | 700 | 24 |
| Body | Inter | 400 | 14 |
| Caption | Inter | 500 | 12 |

## 4. Spacing
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 4). Sidebar 220px desktop. Topbar 48px. Issue row 36px.

## 5. Shape & Elevation
- Radius: `xs:4 · sm:6 · md:8 · lg:12 · xl:16` — default `8`
- Shadow: minimal. `0 0 0 1px var(--border)` is the elevation language. No drop shadows on cards.
- Inset highlight: `inset 0 1px 0 rgba(255,255,255,0.04)` on dark surfaces.

## 6. Components
- **Issue row** — id chip · status icon · title · assignee avatar · priority. Hover: bg shift to surface-2.
- **Command palette** — fixed top-center modal, mono shortcuts, fuzzy search, keyboard-first.
- **Status pill** — 10px radius, semantic color, dot + label.
- **Sidebar** — collapsible sections, drag-and-drop, integer counters tabular-nums.

## 7. States
9 states matrix; focus-visible uses `2px ring var(--primary) @ 40% offset 0`.

## 8. Accessibility
- Strict 4.5:1 on body, 3:1 on supporting text.
- Every shortcut has both keyboard and aria-label.
- Reduced motion respected on issue list virtualization.

## 9. Usage notes
**Do**
- Use color for status, never for decoration.
- Keep tabular-nums on counters (issues, points, time).
- Treat keyboard navigation as primary.

**Don't**
- Add gradients or shadows to cards.
- Use more than one accent simultaneously.
- Animate beyond 240ms on layout shifts.
