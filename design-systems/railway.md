# DESIGN.md — Railway

## 1. Meta
- **Brand:** Railway
- **Catalog ID:** `railway`
- **Category:** Hosting
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#a855f7` | `oklch(62.7% 0.233 303.9)` | CTA, links, focus |
| Secondary | `#ec4899` | `oklch(65.6% 0.212 354.3)` | Surfaces secundarias |
| Accent | `#38bdf8` | `oklch(75.4% 0.139 232.7)` | Highlights |
| Background | `#13111c` | `oklch(18.6% 0.022 292.4)` | Body |
| Surface | `#1c1929` | `oklch(22.5% 0.031 292.3)` | Cards |
| Border | `#2e2942` | `oklch(29.8% 0.045 292.6)` | Divisores |
| Text | `#f8fafc` | `oklch(98.4% 0.003 247.9)` | Principal |
| Text-muted | `#94a3b8` | `oklch(71.1% 0.035 256.8)` | Secundario |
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
