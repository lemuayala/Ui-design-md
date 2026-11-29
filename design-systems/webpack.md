# DESIGN.md — Webpack

## 1. Meta
- **Brand:** Webpack
- **Catalog ID:** `webpack`
- **Category:** Build
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#8dd6f9` | `oklch(84.1% 0.088 229.8)` | CTA, links, focus |
| Secondary | `#1c78c0` | `oklch(55.8% 0.138 248.0)` | Surfaces secundarias |
| Accent | `#5a9fd4` | `oklch(67.9% 0.105 243.4)` | Highlights |
| Background | `#121820` | `oklch(20.7% 0.018 255.7)` | Body |
| Surface | `#1c2530` | `oklch(26.1% 0.024 253.7)` | Cards |
| Border | `#2c3a4b` | `oklch(34.4% 0.035 253.6)` | Divisores |
| Text | `#f0f5fa` | `oklch(96.8% 0.009 247.9)` | Principal |
| Text-muted | `#8ea0b2` | `oklch(69.8% 0.033 248.3)` | Secundario |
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
