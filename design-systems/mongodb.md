# DESIGN.md — MongoDB

## 1. Meta
- **Brand:** MongoDB
- **Catalog ID:** `mongodb`
- **Category:** Database
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#00ed64` | `oklch(82.5% 0.237 148.4)` | CTA, links, focus |
| Secondary | `#00684a` | `oklch(45.8% 0.096 165.1)` | Surfaces secundarias |
| Accent | `#016bf8` | `oklch(56.7% 0.226 259.6)` | Highlights |
| Background | `#001e2b` | `oklch(22.0% 0.044 230.2)` | Body |
| Surface | `#092734` | `oklch(25.8% 0.042 230.4)` | Cards |
| Border | `#1c3c49` | `oklch(33.8% 0.044 226.8)` | Divisores |
| Text | `#f9fbfa` | `oklch(98.6% 0.002 165.1)` | Principal |
| Text-muted | `#889397` | `oklch(65.6% 0.014 221.5)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Database).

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
