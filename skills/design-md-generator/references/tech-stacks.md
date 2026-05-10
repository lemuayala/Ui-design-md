# References · Tech Stacks (6)

Each `tech_stack` value influences the **File Structure** section of the generated DESIGN.md and the snippet flavor.

| id | Label | Folder convention |
|----|-------|-------------------|
| `html-css` | HTML + CSS (vanilla) | `index.html` + `styles/{reset,tokens,components,layout,<page>}.css` |
| `react` | React (CSS Modules) | `src/components/{ui,<page>}` + `src/styles/tokens.module.css` |
| `next` | Next.js 16 (App Router) + Tailwind v4 | `app/{globals.css,layout.tsx,page.tsx}` + `components/{ui,<page>}` + `lib/utils.ts` |
| `tailwind` | React + Tailwind + shadcn/ui | Same as `next`, omit `app/` |
| `vue` | Vue 3 + Composition API + Tailwind | `src/components/{ui,<page>}` + `src/assets/tokens.css` |
| `svelte` | SvelteKit + Tailwind | `src/lib/components/{ui,<page>}` + `src/lib/styles/tokens.css` + `src/routes/+page.svelte` |

## Defaults

- **Icons:** Lucide React (override via `primary_icon_library`).
- **Animations:** CSS transitions + Framer Motion entrance (when `tech_stack` is React-flavored).
- **CSS engine:** Tailwind v4 for `next`, `tailwind`, `vue`, `svelte`. Vanilla CSS modules otherwise.
- **Type system:** TypeScript everywhere except `html-css`.

## Snippets

The generator drops a `File Structure` codeblock matching the chosen stack. For `next`:

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  ui/
  <ui_type>/
lib/
  utils.ts
```
