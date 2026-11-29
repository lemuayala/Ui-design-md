# DESIGN.md — Vitest

## 1. Meta
- **Brand:** Vitest
- **Catalog ID:** `vitest`
- **Category:** Testing
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#729b1b` | `oklch(63.6% 0.154 126.8)` | CTA, links, focus |
| Secondary | `#fcc72b` | `oklch(85.4% 0.165 87.8)` | Surfaces secundarias |
| Accent | `#646cff` | `oklch(60.7% 0.215 275.6)` | Highlights |
| Background | `#161714` | `oklch(20.2% 0.006 122.0)` | Body |
| Surface | `#20221d` | `oklch(24.8% 0.010 124.9)` | Cards |
| Border | `#31352c` | `oklch(32.2% 0.016 126.9)` | Divisores |
| Text | `#f2f4ef` | `oklch(96.4% 0.007 124.4)` | Principal |
| Text-muted | `#9aa092` | `oklch(69.7% 0.021 126.0)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Testing).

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
