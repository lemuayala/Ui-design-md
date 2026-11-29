# DESIGN.md — Prettier

## 1. Meta
- **Brand:** Prettier
- **Catalog ID:** `prettier`
- **Category:** Formatting
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#f7b93e` | `oklch(82.3% 0.150 80.4)` | CTA, links, focus |
| Secondary | `#ea5e5e` | `oklch(66.2% 0.174 23.1)` | Surfaces secundarias |
| Accent | `#56b3b4` | `oklch(71.1% 0.088 196.3)` | Highlights |
| Background | `#1a2b34` | `oklch(27.8% 0.028 232.2)` | Body |
| Surface | `#233843` | `oklch(32.8% 0.033 231.9)` | Cards |
| Border | `#334d5c` | `oklch(40.6% 0.040 234.4)` | Divisores |
| Text | `#f2f6f8` | `oklch(97.1% 0.005 228.8)` | Principal |
| Text-muted | `#95aab5` | `oklch(72.5% 0.028 230.5)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Formatting).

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
