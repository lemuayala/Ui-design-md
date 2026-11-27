# DESIGN.md — Material 3

## 1. Meta
- **Brand:** Material 3
- **Catalog ID:** `material`
- **Category:** Cross-platform
- **Visual direction:** Modern Minimal
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#6750a4` | `oklch(49.6% 0.130 293.7)` | CTA, links, focus |
| Secondary | `#625b71` | `oklch(48.6% 0.036 299.6)` | Surfaces secundarias |
| Accent | `#7d5260` | `oklch(49.0% 0.061 358.4)` | Highlights |
| Background | `#fef7ff` | `oklch(98.4% 0.013 321.9)` | Body |
| Surface | `#f3edf7` | `oklch(95.4% 0.015 312.2)` | Cards |
| Border | `#cac4d0` | `oklch(82.9% 0.018 308.2)` | Divisores |
| Text | `#1d1b20` | `oklch(22.7% 0.010 303.7)` | Principal |
| Text-muted | `#49454f` | `oklch(39.8% 0.017 303.7)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Cross-platform).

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
