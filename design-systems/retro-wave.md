# DESIGN.md — Retro Wave

## 1. Meta
- **Brand:** Retro Wave
- **Catalog ID:** `retro-wave`
- **Category:** Theme
- **Visual direction:** Brutalist
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#ff2a85` | `oklch(65.9% 0.246 2.4)` | CTA, links, focus |
| Secondary | `#7b2cbf` | `oklch(48.7% 0.213 303.6)` | Surfaces secundarias |
| Accent | `#00bbf9` | `oklch(74.3% 0.150 231.3)` | Highlights |
| Background | `#12071f` | `oklch(16.1% 0.050 302.6)` | Body |
| Surface | `#1f0e33` | `oklch(21.2% 0.071 301.8)` | Cards |
| Border | `#3b1d5e` | `oklch(31.0% 0.111 301.4)` | Divisores |
| Text | `#fdf4ff` | `oklch(97.7% 0.017 320.1)` | Principal |
| Text-muted | `#b89ec9` | `oklch(73.7% 0.067 311.9)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Theme).

## 5. Shape & Elevation
- Radius: `xs:2 · sm:4 · md:8 · lg:12 · xl:16 · full:9999`
- Sombras: escala `sm / md / lg`; evitar sombras pesadas si la dirección es minimal.

## 6. Components
- **Primarios:** botón CTA, input, card, modal/drawer, toast, navegación.
- Documentar variantes y props mínimas al implementar.

## 7. States
Matriz de 9 estados: Default, Hover, Focus-visible, Active, Disabled, Loading, Empty, Error, Success.

## 8. Accessibility
- WCAG 2.1 AA en texto normal (4.5:1) y 3:1 en texto grande o controles UI.
- Focus visible obligatorio; targets ≥ 44×44px; respetar `prefers-reduced-motion`.

## 9. Usage notes
**Do:** mantener pocos acentos, resolver cada token vía variables CSS, verificar contraste antes de publicar.
**Don't:** mezclar 3+ familias tipográficas; usar color como única señal de estado.
