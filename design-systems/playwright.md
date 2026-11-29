# DESIGN.md — Playwright

## 1. Meta
- **Brand:** Playwright
- **Catalog ID:** `playwright`
- **Category:** Testing
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#2ead33` | `oklch(65.6% 0.194 143.4)` | CTA, links, focus |
| Secondary | `#d65348` | `oklch(61.3% 0.167 27.8)` | Surfaces secundarias |
| Accent | `#1d9bf0` | `oklch(66.7% 0.161 245.5)` | Highlights |
| Background | `#101411` | `oklch(18.6% 0.009 153.1)` | Body |
| Surface | `#19201b` | `oklch(23.5% 0.014 154.1)` | Cards |
| Border | `#29352c` | `oklch(31.5% 0.023 152.6)` | Divisores |
| Text | `#f2f6f3` | `oklch(96.9% 0.006 153.8)` | Principal |
| Text-muted | `#8fa193` | `oklch(69.1% 0.029 152.1)` | Secundario |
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
