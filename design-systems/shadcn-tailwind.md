# DESIGN.md — shadcn + Tailwind

## 1. Meta
- **Brand:** shadcn + Tailwind
- **Catalog ID:** `shadcn-tailwind`
- **Category:** Cookbook
- **Visual direction:** Modern Minimal
- **Tokens origin:** Modern Minimal reference scale (HEX + OKLch computed)

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#18181b` | `oklch(21.0% 0.006 285.9)` | CTA, links, focus |
| Secondary | `#f4f4f5` | `oklch(96.7% 0.001 286.4)` | Surfaces secundarias |
| Accent | `#2563eb` | `oklch(54.6% 0.215 262.9)` | Highlights |
| Background | `#ffffff` | `oklch(100.0% 0.000 89.9)` | Body |
| Surface | `#fafafa` | `oklch(98.5% 0.000 89.9)` | Cards |
| Border | `#e4e4e7` | `oklch(92.0% 0.004 286.3)` | Divisores |
| Text | `#09090b` | `oklch(14.1% 0.004 285.8)` | Principal |
| Text-muted | `#71717a` | `oklch(55.2% 0.014 285.9)` | Secundario |
| Success | `#22c55e` | `oklch(72.3% 0.192 149.6)` | OK |
| Warning | `#f59e0b` | `oklch(76.9% 0.165 70.1)` | Aviso |
| Error | `#ef4444` | `oklch(63.7% 0.208 25.3)` | Error |

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking `-0.02em` en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para Cookbook).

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
