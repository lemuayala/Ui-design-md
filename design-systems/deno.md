# DESIGN.md — Deno

## 1. Meta
- **Brand:** Deno
- **Catalog ID:** `deno`
- **Category:** Runtime
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#70ffaf` | `oklch(90.1% 0.168 156.1)` | CTA, links, focus |
| Secondary | `#0ea5e9` | `oklch(68.5% 0.148 237.3)` | Surfaces secundarias |
| Accent | `#6366f1` | `oklch(58.5% 0.204 277.1)` | Highlights |
| Background | `#0c0f12` | `oklch(16.6% 0.008 248.3)` | Body |
| Surface | `#151a20` | `oklch(21.5% 0.014 253.1)` | Cards |
| Border | `#252e38` | `oklch(29.7% 0.022 251.3)` | Divisores |
| Text | `#f2f6fa` | `oklch(97.1% 0.007 247.9)` | Principal |
| Text-muted | `#8b98a6` | `oklch(67.4% 0.026 250.2)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Runtime).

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
