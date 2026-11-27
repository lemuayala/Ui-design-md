# DESIGN.md — Astro

## 1. Meta
- **Brand:** Astro
- **Catalog ID:** `astro`
- **Category:** Framework
- **Visual direction:** Modern Minimal
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#ff5d01` | `oklch(68.5% 0.211 40.8)` | CTA, links, focus |
| Secondary | `#bc52ee` | `oklch(64.1% 0.233 313.0)` | Surfaces secundarias |
| Accent | `#3245ff` | `oklch(51.9% 0.268 268.7)` | Highlights |
| Background | `#0d0f14` | `oklch(16.9% 0.011 268.0)` | Body |
| Surface | `#171923` | `oklch(21.6% 0.020 275.8)` | Cards |
| Border | `#272b3b` | `oklch(29.2% 0.030 273.5)` | Divisores |
| Text | `#f4f6fb` | `oklch(97.3% 0.007 268.5)` | Principal |
| Text-muted | `#9499ad` | `oklch(68.6% 0.030 274.5)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Framework).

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
