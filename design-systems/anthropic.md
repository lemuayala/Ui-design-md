# DESIGN.md — Anthropic

## 1. Meta
- **Brand:** Anthropic
- **Direction:** Editorial Monocle
- **Vibe:** Calm research lab; warm cream + ink. Quiet authority.
- **Source:** anthropic.com, Claude.ai, Anthropic Research papers (2024–2025).

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary (Anthropic Coral) | `#cc785c` | `oklch(63% 0.13 40)` | CTA, links |
| Background (Cream) | `#f0eee5` | `oklch(94% 0.013 92)` | Body |
| Surface | `#f9f7f0` | `oklch(96% 0.013 92)` | Cards |
| Ink (Body text) | `#191919` | `oklch(20% 0 0)` | Foreground |
| Text-muted | `#5d5d5d` | `oklch(45% 0 0)` | Secondary |
| Border | `#e4e0d3` | `oklch(91% 0.013 92)` | Dividers |
| Accent (Slate) | `#3d4654` | `oklch(33% 0.025 250)` | Quotes |
| Success | `#5a8c4a` | `oklch(56% 0.10 138)` | Validations |
| Error | `#c44536` | `oklch(54% 0.18 30)` | Errors |

## 3. Typography
- **Display:** Tiempos Headline / Lyon — serif headlines
- **Body:** Styrene B / Inter Tight — sans
- **Long-form:** Tiempos Text — research papers

| Role | Font | Weight | Size |
|------|------|--------|------|
| Display | Tiempos Headline | 600 | clamp(48, 7vw, 96) |
| H2 | Styrene B | 600 | 32 |
| Body | Styrene B | 400 | 17 |
| Long-form | Tiempos Text | 400 | 18, line 1.7 |

## 4. Spacing
8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. Article max 680px. Generous gutters.

## 5. Shape & Elevation
- Radius: `0 · 4 · 8` — default `8` for cards, `0` for editorial blocks.
- Shadows: minimal. Use top-border accents (`border-top: 2px solid var(--accent)`).

## 6. Components
- **Article header** — coral kicker, serif title, date+author.
- **Pullquote** — coral left bar, italic Tiempos.
- **Research card** — sand surface, ink title, slate body.
- **Citation row** — small caps label + number.

## 7. States
Standard 9; focus ring uses coral `oklch(63% 0.13 40 / .35)`.

## 8. Accessibility
- AAA on body type wherever possible (cream + ink ≈ 14:1).
- Long-form respects 60–80 chars per line.
- All figures captioned.

## 9. Usage notes
**Do**
- Lead with serif on long-form, sans on UI.
- Treat coral as a kicker / link / CTA — never a fill.
- Maintain warm tones, never cold gray.

**Don't**
- Mix coral with blue or purple accents.
- Use shadows on cards.
- Drop the cream background for pure white.
