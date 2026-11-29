# DESIGN.md — Drizzle

## 1. Meta
- **Brand:** Drizzle
- **Catalog ID:** `drizzle`
- **Category:** ORM
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#c5f74f` | `oklch(91.1% 0.197 124.6)` | CTA, links, focus |
| Secondary | `#84cc16` | `oklch(76.8% 0.204 130.8)` | Surfaces secundarias |
| Accent | `#22d3ee` | `oklch(79.7% 0.134 211.5)` | Highlights |
| Background | `#10120d` | `oklch(17.8% 0.010 125.2)` | Body |
| Surface | `#191c15` | `oklch(22.1% 0.014 126.4)` | Cards |
| Border | `#2b3024` | `oklch(30.0% 0.022 126.1)` | Divisores |
| Text | `#f4f7ee` | `oklch(97.1% 0.012 121.7)` | Principal |
| Text-muted | `#98a18c` | `oklch(69.6% 0.032 126.2)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para ORM).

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
