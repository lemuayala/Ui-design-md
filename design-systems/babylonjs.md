# DESIGN.md — Babylon.js

## 1. Meta
- **Brand:** Babylon.js
- **Catalog ID:** `babylonjs`
- **Category:** 3D
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#bb464b` | `oklch(55.5% 0.151 21.0)` | CTA, links, focus |
| Secondary | `#e0684b` | `oklch(65.7% 0.157 34.8)` | Surfaces secundarias |
| Accent | `#2a9d8f` | `oklch(63.0% 0.101 183.0)` | Highlights |
| Background | `#141216` | `oklch(18.6% 0.009 308.0)` | Body |
| Surface | `#201c24` | `oklch(23.5% 0.016 307.7)` | Cards |
| Border | `#332d39` | `oklch(30.9% 0.023 307.6)` | Divisores |
| Text | `#f3f1f5` | `oklch(96.1% 0.006 308.4)` | Principal |
| Text-muted | `#9e97a6` | `oklch(68.7% 0.023 306.7)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para 3D).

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
