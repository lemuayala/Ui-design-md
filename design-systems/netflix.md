# DESIGN.md — Netflix

## 1. Meta
- **Brand:** Netflix
- **Catalog ID:** `netflix`
- **Category:** Media
- **Visual direction:** Modern Minimal
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#e50914` | `oklch(58.1% 0.235 28.0)` | CTA, links, focus |
| Secondary | `#b20710` | `oklch(48.2% 0.194 27.6)` | Surfaces secundarias |
| Accent | `#46d369` | `oklch(76.8% 0.190 148.1)` | Highlights |
| Background | `#141414` | `oklch(19.1% 0.000 89.9)` | Body |
| Surface | `#1f1f1f` | `oklch(23.9% 0.000 89.9)` | Cards |
| Border | `#2f2f2f` | `oklch(30.5% 0.000 89.9)` | Divisores |
| Text | `#ffffff` | `oklch(100.0% 0.000 89.9)` | Principal |
| Text-muted | `#a3a3a3` | `oklch(71.5% 0.000 89.9)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Media).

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
