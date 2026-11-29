# DESIGN.md — Neon

## 1. Meta
- **Brand:** Neon
- **Catalog ID:** `neon`
- **Category:** Database
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#00e599` | `oklch(81.4% 0.183 160.4)` | CTA, links, focus |
| Secondary | `#00b4d8` | `oklch(71.1% 0.129 219.0)` | Surfaces secundarias |
| Accent | `#a855f7` | `oklch(62.7% 0.233 303.9)` | Highlights |
| Background | `#0a0a0c` | `oklch(14.6% 0.004 285.9)` | Body |
| Surface | `#131418` | `oklch(19.2% 0.008 274.5)` | Cards |
| Border | `#24262d` | `oklch(27.0% 0.013 272.9)` | Divisores |
| Text | `#f4f4f6` | `oklch(96.8% 0.003 286.4)` | Principal |
| Text-muted | `#8e929f` | `oklch(66.1% 0.020 272.2)` | Secundario |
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
