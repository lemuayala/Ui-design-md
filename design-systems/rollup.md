# DESIGN.md — Rollup

## 1. Meta
- **Brand:** Rollup
- **Catalog ID:** `rollup`
- **Category:** Build
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#ec4a3f` | `oklch(63.7% 0.200 28.1)` | CTA, links, focus |
| Secondary | `#ff6b35` | `oklch(70.5% 0.193 39.2)` | Surfaces secundarias |
| Accent | `#fbbf24` | `oklch(83.7% 0.164 84.4)` | Highlights |
| Background | `#161314` | `oklch(19.1% 0.005 355.4)` | Body |
| Surface | `#221d1f` | `oklch(23.7% 0.009 351.6)` | Cards |
| Border | `#362e31` | `oklch(31.1% 0.013 353.2)` | Divisores |
| Text | `#f7f3f4` | `oklch(96.8% 0.004 360.0)` | Principal |
| Text-muted | `#a3989b` | `oklch(69.0% 0.014 359.0)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Build).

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
