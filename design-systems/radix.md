# DESIGN.md — Radix UI

## 1. Meta
- **Brand:** Radix UI
- **Catalog ID:** `radix`
- **Category:** Headless library
- **Visual direction:** Modern Minimal
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#3e63dd` | `oklch(54.4% 0.191 267.0)` | CTA, links, focus |
| Secondary | `#6e56cf` | `oklch(54.2% 0.179 288.0)` | Surfaces secundarias |
| Accent | `#12a594` | `oklch(64.9% 0.114 182.0)` | Highlights |
| Background | `#111113` | `oklch(17.9% 0.004 286.0)` | Body |
| Surface | `#18191b` | `oklch(21.3% 0.004 264.5)` | Cards |
| Border | `#2b2d30` | `oklch(29.6% 0.006 258.4)` | Divisores |
| Text | `#eeeef0` | `oklch(95.0% 0.003 286.3)` | Principal |
| Text-muted | `#b0b4ba` | `oklch(76.9% 0.010 258.3)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Headless library).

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
