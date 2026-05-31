# Skills · Master Manifest

Master list of every skill bundled with **UIForge / Ui-design-md**.

| Skill | Mode | Status | Description |
|-------|------|--------|-------------|
| [`design-md-generator`](./design-md-generator/SKILL.md) | `design-system` | ✅ stable | Generates premium DESIGN.md files (9 sections, OKLch tokens, accessibility, anti-AI-slop). |
| [`prototype`](./prototype/SKILL.md) | `prototype` | ✅ stable | Renders HTML/JSX live previews per UI type with the active tokens. |
| [`deck`](./deck/SKILL.md) | `deck` | 🟡 beta | Builds presentation decks (markdown → pptx) describing the design system. |
| [`design-system`](./design-system/SKILL.md) | `design-system` | ✅ stable | Catalogs 70+ brand-grade design systems (Linear, Stripe, Vercel, Apple…). |

---

## Global conventions

- Each skill has its own folder with a top-level `SKILL.md` (Open-Design-style YAML frontmatter + body).
- References live under `references/` (long-form, can be loaded on demand).
- Templates live under `templates/` (HTML / JSX / MDX / pptx fragments).
- All inputs are typed (`string · enum · number · array · color · slider`).
- Every output writes under `output/` (gitignored).

## Versioning

Each `SKILL.md` ships with a `version:` field (semver). Bump on:

- **patch** for typo / token clarification.
- **minor** for new optional inputs or templates.
- **major** for breaking input shape changes.
