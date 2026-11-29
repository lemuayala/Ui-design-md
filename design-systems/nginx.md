# DESIGN.md — nginx

## 1. Meta
- **Brand:** nginx
- **Catalog ID:** `nginx`
- **Category:** Infra
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#009639` | `oklch(58.7% 0.171 147.7)` | CTA, links, focus |
| Secondary | `#00712b` | `oklch(47.9% 0.138 148.2)` | Surfaces secundarias |
| Accent | `#10b981` | `oklch(69.6% 0.149 162.5)` | Highlights |
| Background | `#0d1410` | `oklch(18.2% 0.013 159.7)` | Body |
| Surface | `#16211b` | `oklch(23.5% 0.019 160.6)` | Cards |
| Border | `#26382e` | `oklch(32.2% 0.029 159.9)` | Divisores |
| Text | `#f0f7f2` | `oklch(96.9% 0.010 155.1)` | Principal |
| Text-muted | `#8ca393` | `oklch(69.3% 0.035 155.0)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Infra).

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
