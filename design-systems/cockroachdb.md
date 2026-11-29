# DESIGN.md — CockroachDB

## 1. Meta
- **Brand:** CockroachDB
- **Catalog ID:** `cockroachdb`
- **Category:** Database
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#6933ff` | `oklch(53.3% 0.272 284.5)` | CTA, links, focus |
| Secondary | `#00c7b7` | `oklch(74.6% 0.132 184.7)` | Surfaces secundarias |
| Accent | `#3b82f6` | `oklch(62.3% 0.188 259.8)` | Highlights |
| Background | `#0b0c14` | `oklch(15.7% 0.017 278.7)` | Body |
| Surface | `#151726` | `oklch(21.0% 0.030 277.7)` | Cards |
| Border | `#272b42` | `oklch(29.6% 0.042 275.9)` | Divisores |
| Text | `#f3f4f8` | `oklch(96.8% 0.005 275.0)` | Principal |
| Text-muted | `#9399b2` | `oklch(68.7% 0.037 274.7)` | Secundario |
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
