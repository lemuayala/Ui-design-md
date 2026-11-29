# DESIGN.md — GitLab

## 1. Meta
- **Brand:** GitLab
- **Catalog ID:** `gitlab`
- **Category:** Devtools
- **Visual direction:** Tech Utility
- **Tokens origin:** Canonical brand palette (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#fc6d26` | `oklch(70.2% 0.191 43.0)` | CTA, links, focus |
| Secondary | `#6b4fbb` | `oklch(51.3% 0.163 291.6)` | Surfaces secundarias |
| Accent | `#fca326` | `oklch(78.7% 0.162 68.5)` | Highlights |
| Background | `#1f1e24` | `oklch(23.9% 0.011 293.2)` | Body |
| Surface | `#292831` | `oklch(28.2% 0.016 290.4)` | Cards |
| Border | `#3a3845` | `oklch(34.8% 0.023 292.2)` | Divisores |
| Text | `#ececef` | `oklch(94.4% 0.004 286.3)` | Principal |
| Text-muted | `#9997a3` | `oklch(68.2% 0.018 293.6)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Devtools).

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
