# DESIGN.md — Shopify Liquid

## 1. Meta
- **Brand:** Shopify Liquid
- **Catalog ID:** `shopify-liquid`
- **Category:** E-commerce
- **Visual direction:** Soft Warm
- **Tokens origin:** Soft Warm reference scale (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#65a30d` | `oklch(64.8% 0.175 131.7)` | CTA, links, focus |
| Secondary | `#d6a469` | `oklch(75.2% 0.096 70.1)` | Surfaces secundarias |
| Accent | `#dc8a50` | `oklch(70.7% 0.124 54.5)` | Highlights |
| Background | `#fafaf7` | `oklch(98.4% 0.004 106.5)` | Body |
| Surface | `#f5f0e8` | `oklch(95.7% 0.012 79.8)` | Cards |
| Border | `#e2d9c8` | `oklch(88.8% 0.025 83.4)` | Divisores |
| Text | `#1c160d` | `oklch(20.5% 0.019 77.4)` | Principal |
| Text-muted | `#7c6d56` | `oklch(54.3% 0.039 78.3)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para E-commerce).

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
