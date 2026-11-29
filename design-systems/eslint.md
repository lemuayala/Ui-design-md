# DESIGN.md — ESLint

## 1. Meta
- **Brand:** ESLint
- **Catalog ID:** `eslint`
- **Category:** Linting
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#4b32c3` | `oklch(44.8% 0.211 281.6)` | CTA, links, focus |
| Secondary | `#8080f2` | `oklch(65.3% 0.166 280.8)` | Surfaces secundarias |
| Accent | `#38bdf8` | `oklch(75.4% 0.139 232.7)` | Highlights |
| Background | `#10101c` | `oklch(18.0% 0.025 283.7)` | Body |
| Surface | `#19192b` | `oklch(22.3% 0.035 283.2)` | Cards |
| Border | `#2c2c47` | `oklch(30.6% 0.048 283.2)` | Divisores |
| Text | `#f3f3fa` | `oklch(96.6% 0.009 286.2)` | Principal |
| Text-muted | `#9696b3` | `oklch(68.3% 0.042 285.2)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Linting).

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
