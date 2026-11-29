# DESIGN.md — Fly.io

## 1. Meta
- **Brand:** Fly.io
- **Catalog ID:** `fly`
- **Category:** Hosting
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#7c3aed` | `oklch(54.1% 0.247 293.0)` | CTA, links, focus |
| Secondary | `#a855f7` | `oklch(62.7% 0.233 303.9)` | Surfaces secundarias |
| Accent | `#ec4899` | `oklch(65.6% 0.212 354.3)` | Highlights |
| Background | `#110d1b` | `oklch(17.2% 0.029 296.4)` | Body |
| Surface | `#1b152b` | `oklch(21.5% 0.043 295.1)` | Cards |
| Border | `#2f254a` | `oklch(29.5% 0.066 294.4)` | Divisores |
| Text | `#f6f3ff` | `oklch(97.0% 0.016 297.5)` | Principal |
| Text-muted | `#a39bb8` | `oklch(70.6% 0.043 297.9)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Hosting).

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
