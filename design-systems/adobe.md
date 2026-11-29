# DESIGN.md — Adobe Spectrum

## 1. Meta
- **Brand:** Adobe Spectrum
- **Catalog ID:** `adobe`
- **Category:** Creative
- **Visual direction:** Modern Minimal
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#fa0f00` | `oklch(62.1% 0.251 29.7)` | CTA, links, focus |
| Secondary | `#1473e6` | `oklch(57.1% 0.193 257.1)` | Surfaces secundarias |
| Accent | `#9256d9` | `oklch(58.4% 0.194 301.8)` | Highlights |
| Background | `#ffffff` | `oklch(100.0% 0.000 89.9)` | Body |
| Surface | `#f5f5f5` | `oklch(97.0% 0.000 89.9)` | Cards |
| Border | `#e1e1e1` | `oklch(91.0% 0.000 89.9)` | Divisores |
| Text | `#222222` | `oklch(25.2% 0.000 89.9)` | Principal |
| Text-muted | `#6e6e6e` | `oklch(53.8% 0.000 89.9)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Creative).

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
