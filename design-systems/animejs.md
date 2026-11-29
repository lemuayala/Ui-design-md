# DESIGN.md — Anime.js

## 1. Meta
- **Brand:** Anime.js
- **Catalog ID:** `animejs`
- **Category:** Animation
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#ff4b4b` | `oklch(67.1% 0.217 25.2)` | CTA, links, focus |
| Secondary | `#18ff92` | `oklch(87.9% 0.218 154.2)` | Surfaces secundarias |
| Accent | `#5a87ff` | `oklch(65.2% 0.185 266.0)` | Highlights |
| Background | `#111116` | `oklch(18.0% 0.010 285.3)` | Body |
| Surface | `#1b1b22` | `oklch(22.5% 0.014 285.3)` | Cards |
| Border | `#2c2c38` | `oklch(29.8% 0.022 285.0)` | Divisores |
| Text | `#f5f5f7` | `oklch(97.1% 0.003 286.4)` | Principal |
| Text-muted | `#9595a3` | `oklch(67.4% 0.020 285.8)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Animation).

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
