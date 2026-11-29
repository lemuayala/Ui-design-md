# DESIGN.md — Cyber Neon

## 1. Meta
- **Brand:** Cyber Neon
- **Catalog ID:** `cyber-neon`
- **Category:** Theme
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#00f5d4` | `oklch(86.8% 0.160 178.2)` | CTA, links, focus |
| Secondary | `#f15bb5` | `oklch(69.3% 0.205 346.8)` | Surfaces secundarias |
| Accent | `#fee440` | `oklch(91.4% 0.172 99.8)` | Highlights |
| Background | `#080710` | `oklch(13.6% 0.020 289.2)` | Body |
| Surface | `#131122` | `oklch(19.0% 0.034 288.1)` | Cards |
| Border | `#2b264a` | `oklch(29.3% 0.064 288.1)` | Divisores |
| Text | `#f5f5ff` | `oklch(97.3% 0.013 286.2)` | Principal |
| Text-muted | `#9693b5` | `oklch(67.8% 0.050 289.0)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Theme).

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
