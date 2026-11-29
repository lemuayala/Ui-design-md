# DESIGN.md — GitHub

## 1. Meta
- **Brand:** GitHub
- **Catalog ID:** `github`
- **Category:** Devtools
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#2f81f7` | `oklch(61.8% 0.193 258.3)` | CTA, links, focus |
| Secondary | `#238636` | `oklch(54.6% 0.147 146.3)` | Surfaces secundarias |
| Accent | `#8957e5` | `oklch(58.4% 0.205 295.6)` | Highlights |
| Background | `#0d1117` | `oklch(17.6% 0.014 258.4)` | Body |
| Surface | `#161b22` | `oklch(22.0% 0.016 256.8)` | Cards |
| Border | `#30363d` | `oklch(33.0% 0.015 252.3)` | Divisores |
| Text | `#e6edf3` | `oklch(94.3% 0.011 243.7)` | Principal |
| Text-muted | `#7d8590` | `oklch(61.4% 0.019 256.3)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Devtools).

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
