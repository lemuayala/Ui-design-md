# DESIGN.md — Vite

## 1. Meta
- **Brand:** Vite
- **Catalog ID:** `vite`
- **Category:** Build
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#646cff` | `oklch(60.7% 0.215 275.6)` | CTA, links, focus |
| Secondary | `#bd34fe` | `oklch(62.6% 0.279 311.4)` | Surfaces secundarias |
| Accent | `#41d1ff` | `oklch(80.4% 0.134 224.1)` | Highlights |
| Background | `#1b1b1f` | `oklch(22.4% 0.008 285.8)` | Body |
| Surface | `#202127` | `oklch(24.9% 0.011 278.0)` | Cards |
| Border | `#2e2e32` | `oklch(30.3% 0.007 286.0)` | Divisores |
| Text | `#dfdfd6` | `oklch(90.1% 0.012 106.6)` | Principal |
| Text-muted | `#98989f` | `oklch(68.2% 0.010 286.1)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Build).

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
