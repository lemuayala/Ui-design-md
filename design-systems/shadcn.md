# DESIGN.md — shadcn/ui

## 1. Meta
- **Brand:** shadcn/ui
- **Direction:** Modern Minimal
- **Vibe:** Headless primitives + Tailwind tokens. Zinc-based neutrals.
- **Source:** ui.shadcn.com.

## 2. Color System (CSS variables)

```css
:root {
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  --card: 0 0% 100%;
  --primary: 240 5.9% 10%;
  --primary-foreground: 0 0% 98%;
  --secondary: 240 4.8% 95.9%;
  --muted: 240 4.8% 95.9%;
  --muted-foreground: 240 3.8% 46.1%;
  --accent: 240 4.8% 95.9%;
  --destructive: 0 84.2% 60.2%;
  --border: 240 5.9% 90%;
  --input: 240 5.9% 90%;
  --ring: 240 5.9% 10%;
  --radius: 0.5rem;
}
.dark {
  --background: 240 10% 3.9%;
  --foreground: 0 0% 98%;
  --primary: 0 0% 98%;
  --primary-foreground: 240 5.9% 10%;
  /* … inverted scale … */
}
```

| Role | HEX (light) | OKLch |
|------|-------------|-------|
| primary | `#18181b` | `oklch(20% 0.005 270)` |
| muted | `#f4f4f5` | `oklch(96% 0.005 270)` |
| destructive | `#ef4444` | `oklch(64% 0.22 25)` |
| ring | `#18181b` | `oklch(20% 0.005 270)` |

## 3. Typography
- **Display / Body:** Inter Variable (or Geist).
- **Mono:** Geist Mono / JetBrains Mono.

## 4. Spacing
Tailwind 4-grid. Common: 8 / 12 / 16 / 24 / 32 / 48. Container `max-w-7xl`.

## 5. Shape & Elevation
- Radius var: `--radius` (default `0.5rem` = 8px). Cards inherit.
- Shadow: subtle `shadow-sm`. Cards default `border` only.

## 6. Components
- **Button** — variants: `default · destructive · outline · secondary · ghost · link`.
- **Input** — h-10, rounded-md, focus ring.
- **Card** — header + content + footer slots.
- **Dialog · Dropdown · Sheet** — built on Radix.

## 7. States
Standard 9. Use Radix data attributes (`data-state="open"`, `data-disabled`).

## 8. Accessibility
- Inherits Radix's WCAG AA + ARIA patterns.
- Focus ring uses `--ring`.

## 9. Usage notes
**Do**
- Use CSS variables for theming.
- Compose Radix primitives, never replace.
- Keep `--radius` consistent across the app.

**Don't**
- Override Radix data attributes.
- Mix Zinc and Slate palettes.
- Skip the dark theme block.
