# DESIGN.md — Framer Motion

## 1. Meta
- **Brand:** Framer Motion
- **Catalog ID:** `framer-motion`
- **Category:** Animation
- **Visual direction:** Modern Minimal
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#ff0080` | `oklch(64.5% 0.260 2.5)` | CTA, links, focus |
| Secondary | `#7928ca` | `oklch(49.1% 0.228 300.4)` | Surfaces secundarias |
| Accent | `#0070f3` | `oklch(57.3% 0.214 258.2)` | Highlights |
| Background | `#09090b` | `oklch(14.1% 0.004 285.8)` | Body |
| Surface | `#141418` | `oklch(19.3% 0.008 285.6)` | Cards |
| Border | `#27272a` | `oklch(27.4% 0.005 286.0)` | Divisores |
| Text | `#fafafa` | `oklch(98.5% 0.000 89.9)` | Principal |
| Text-muted | `#9ca3af` | `oklch(71.4% 0.019 261.3)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Animation).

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
