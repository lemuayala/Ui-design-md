# DESIGN.md — Corporate Blue

## 1. Meta
- **Brand:** Corporate Blue
- **Catalog ID:** `corporate-blue`
- **Category:** Theme
- **Visual direction:** Modern Minimal
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#1d4ed8` | `oklch(48.8% 0.217 264.4)` | CTA, links, focus |
| Secondary | `#0f172a` | `oklch(20.8% 0.040 265.8)` | Surfaces secundarias |
| Accent | `#0284c7` | `oklch(58.8% 0.139 242.0)` | Highlights |
| Background | `#f8fafc` | `oklch(98.4% 0.003 247.9)` | Body |
| Surface | `#ffffff` | `oklch(100.0% 0.000 89.9)` | Cards |
| Border | `#e2e8f0` | `oklch(92.9% 0.013 255.5)` | Divisores |
| Text | `#0f172a` | `oklch(20.8% 0.040 265.8)` | Principal |
| Text-muted | `#475569` | `oklch(44.6% 0.037 257.3)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Theme).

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
