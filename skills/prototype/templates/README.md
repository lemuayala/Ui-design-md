# prototype/templates

The runtime templates live in code at `lib/preview-html.ts` so they share the resolved tokens with the rest of the playground. This folder is reserved for future static exports (one HTML file per UI type) used by:

- the `Open in new tab` action in CenterPanel,
- offline review of a generated DESIGN.md,
- regression diffs between commits.

When exporting, name the files:

- `landing.html`
- `dashboard.html`
- `ecommerce.html`
- `auth.html`
- `profile.html`
- `pricing.html`
- `blog.html`
- `components.html`
