# DESIGN.md — shadcn + Tailwind

## 1. Meta
- **Brand:** shadcn + Tailwind
- **Catalog ID:** `shadcn-tailwind`
- **Category:** Cookbook
- **Visual direction:** Modern Minimal
- **Source:** plantilla generada Ui-design-md (tokens de referencia; validar con marca).

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | `#171717` | *(derivar)* | CTA, links, focus |
| Secondary | `#f4f4f5` | *(derivar)* | Surfaces secundarias |
| Accent | `#2563eb` | *(derivar)* | Highlights |
| Background | `#ffffff` | *(derivar)* | Body |
| Surface | `#fafafa` | *(derivar)* | Cards |
| Border | `#e4e4e7` | *(derivar)* | Divisores |
| Text | `#09090b` | *(derivar)* | Principal |
| Text-muted | `#71717a` | *(derivar)* | Secundario |
| Success | `#22c55e` | *(derivar)* | OK |
| Warning | `#f59e0b` | *(derivar)* | Aviso |
| Error | `#ef4444` | *(derivar)* | Error |

> Sustituye *(derivar)* por valores `oklch()` reales (ver `lib/color.ts` en el repo).

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking ligeramente negativo en display.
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
- WCAG 2.1 AA en texto normal (4.5:1).
- Focus visible; targets ≥ 44×44px; `prefers-reduced-motion`.

## 9. Usage notes
**Do:** mantener pocos acentos, tokens en variables CSS, contraste verificado.
**Don't:** mezclar 3+ familias tipográficas; usar color como única señal.
