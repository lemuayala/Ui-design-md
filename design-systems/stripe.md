# DESIGN.md — Stripe

## 1. Meta
- **Brand:** Stripe
- **Direction:** Modern Minimal
- **Vibe:** "Infrastructure for the internet." Calm, exact, docs-first.
- **Source:** stripe.com, Stripe Press, Stripe Atlantic patterns (2024–2025).

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary (Stripe Purple) | `#635bff` | `oklch(56% 0.21 280)` | CTA, links |
| Primary 600 | `#0a2540` | `oklch(23% 0.07 252)` | Headings on light |
| Background | `#ffffff` | `oklch(100% 0 0)` | Body |
| Surface 1 | `#f6f9fc` | `oklch(98% 0.005 248)` | Cards |
| Surface dark | `#0a2540` | `oklch(23% 0.07 252)` | Hero / panels |
| Border | `#e3e8ee` | `oklch(94% 0.008 252)` | Dividers |
| Text | `#0a2540` | `oklch(23% 0.07 252)` | Foreground |
| Text-muted | `#425466` | `oklch(45% 0.04 252)` | Body secondary |
| Success | `#00d924` | `oklch(80% 0.27 138)` | Charge succeeded |
| Warning | `#ffa500` | `oklch(78% 0.18 71)` | Action required |
| Error | `#df1b41` | `oklch(56% 0.22 16)` | Failed |

## 3. Typography
- **Display:** Sohne (Sohne-Buch, 600/700), tight tracking
- **Body:** Sohne, Inter fallback, 16/24
- **Mono:** Berkeley Mono / Source Code Pro

| Role | Font | Weight | Size |
|------|------|--------|------|
| Hero | Sohne | 600 | 64–96 (clamp 4rem 8vw 6rem) |
| H2 | Sohne | 600 | 36 |
| Body | Sohne | 400 | 16 |
| Caption | Sohne | 500 | 12 |

## 4. Spacing
8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. Container max 1080. Section Y clamp(64, 8vw, 128).

## 5. Shape & Elevation
- Radius: `sm:4 · md:6 · lg:8 · xl:12` — default `6`
- Shadow `card`: `0 50px 100px -20px rgba(50,50,93,.25), 0 30px 60px -30px rgba(0,0,0,.30)` (the famous "Stripe shadow")
- Use shadows sparingly; light surfaces over white.

## 6. Components
- **Pricing matrix** — 3 tier cards, the middle highlighted.
- **API doc snippet** — split layout, code on right.
- **Hero gradient** — radial conic gradient (Atlantic) used in heroes only.
- **Inline code** — `0.875em`, `rgba(135,90,255,0.10)` background.

## 7. States
Default · hover (color-shift +6%) · focus-visible (ring `var(--primary)` 40%) · active · disabled · loading (spinner inline) · empty · error · success.

## 8. Accessibility
- AA on every body / CTA pair.
- Focus rings always visible on inputs and links.
- Code blocks include copy button with aria-label.

## 9. Usage notes
**Do**
- Reserve purple for primary CTA.
- Use the Atlantic gradient sparingly (1× per page).
- Always show the result of an action with a green check.

**Don't**
- Add purple decorative blocks. Purple = action only.
- Use the Atlantic gradient inside cards or modals.
- Mix Sohne and Inter on the same screen.
