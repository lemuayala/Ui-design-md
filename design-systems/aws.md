# DESIGN.md — AWS

## 1. Meta
- **Brand:** AWS
- **Catalog ID:** `aws`
- **Category:** Cloud
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#ff9900` | `oklch(77.2% 0.174 64.6)` | CTA, links, focus |
| Secondary | `#232f3e` | `oklch(30.1% 0.032 254.3)` | Surfaces secundarias |
| Accent | `#0073bb` | `oklch(54.0% 0.141 246.7)` | Highlights |
| Background | `#f8f9fa` | `oklch(98.2% 0.002 247.8)` | Body |
| Surface | `#ffffff` | `oklch(100.0% 0.000 89.9)` | Cards |
| Border | `#d5dbdb` | `oklch(88.7% 0.007 197.0)` | Divisores |
| Text | `#16191f` | `oklch(21.3% 0.013 264.3)` | Principal |
| Text-muted | `#545b64` | `oklch(46.8% 0.017 254.7)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Cloud).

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
