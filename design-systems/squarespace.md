# DESIGN.md — Squarespace

## 1. Meta
- **Brand:** Squarespace
- **Catalog ID:** `squarespace`
- **Category:** No-code
- **Visual direction:** Soft Warm
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#111111` | `oklch(17.8% 0.000 89.9)` | CTA, links, focus |
| Secondary | `#3a3a3a` | `oklch(34.8% 0.000 89.9)` | Surfaces secundarias |
| Accent | `#a8845e` | `oklch(63.9% 0.069 67.6)` | Highlights |
| Background | `#fbfaf8` | `oklch(98.5% 0.003 84.6)` | Body |
| Surface | `#f2efe9` | `oklch(95.3% 0.009 84.6)` | Cards |
| Border | `#e3ded5` | `oklch(90.2% 0.013 82.4)` | Divisores |
| Text | `#111111` | `oklch(17.8% 0.000 89.9)` | Principal |
| Text-muted | `#6b6760` | `oklch(51.5% 0.012 81.8)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para No-code).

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
