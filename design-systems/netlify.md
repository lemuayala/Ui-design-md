# DESIGN.md — Netlify

## 1. Meta
- **Brand:** Netlify
- **Catalog ID:** `netlify`
- **Category:** Hosting
- **Visual direction:** Modern Minimal
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#00c7b7` | `oklch(74.6% 0.132 184.7)` | CTA, links, focus |
| Secondary | `#014847` | `oklch(36.3% 0.062 193.2)` | Surfaces secundarias |
| Accent | `#2e51ed` | `oklch(51.8% 0.236 267.1)` | Highlights |
| Background | `#0b1215` | `oklch(17.6% 0.012 226.1)` | Body |
| Surface | `#121d21` | `oklch(22.2% 0.018 222.5)` | Cards |
| Border | `#203238` | `oklch(30.4% 0.026 220.7)` | Divisores |
| Text | `#f3f7f8` | `oklch(97.3% 0.004 214.3)` | Principal |
| Text-muted | `#8ba1a7` | `oklch(69.4% 0.026 216.0)` | Secundario |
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
