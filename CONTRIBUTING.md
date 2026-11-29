# Contributing to UIForge

Thanks for considering a contribution. Bug reports, brand palettes, style presets, page archetypes, docs fixes, and tests are all welcome.

## Reporting bugs and suggesting features

- Search [Issues](https://github.com/lemuayala/Ui-design-md/issues) first.
- Open a new issue using the **Bug report** or **Feature request** form. For token or preview bugs, include a share URL from the [playground](https://ui-forge-play.vercel.app/play) (`S` shortcut).
- Security issues go through a [private advisory](https://github.com/lemuayala/Ui-design-md/security/advisories/new), never a public issue (see [SECURITY.md](SECURITY.md)).

## Branches and pull requests

```text
feature branch ──PR──▶ dev ──release PR──▶ main ──▶ npm + MCP Registry + GitHub Release + Vercel
```

1. Fork the repository and branch from `dev` (`feat/…`, `fix/…`, `docs/…`).
2. Open your pull request **against `dev`**. Maintainer release PRs target `main`.
3. CI must pass (`pnpm lint`, `pnpm typecheck`, `pnpm test:coverage`, `pnpm release:pack`, `pnpm build`).
4. Keep each PR focused on a single change and fill out the pull request template.

### Commits and automatic versioning

Use [Conventional Commits](https://www.conventionalcommits.org/): `feat(core): …`, `fix(playground): …`, `docs: …`, `ci(release): …`.

When a release PR merges into `main`, `.github/workflows/release.yml` inspects commits since the last tag:
- `feat:` bumps the **minor** version across the monorepo.
- `fix:`, `perf:`, or `refactor:` bumps the **patch** version.
- `docs:` or `chore:` merges without publishing a new package version.

### Changelog

Add user-facing notes in [CHANGELOG.md](CHANGELOG.md) when bumping manually (`pnpm version:bump`), or write clear Conventional Commit subjects so the release workflow can assemble the changelog entry cleanly.

## Development setup

Requires Node 20.9+ (CI runs on Node 22) and **pnpm**.

```bash
pnpm install
pnpm dev                                    # builds workspace packages, then starts Next.js
pnpm lint && pnpm typecheck && pnpm test
pnpm test:coverage                          # enforces v8 coverage thresholds
pnpm release:pack                           # dry-run npm tarballs for packages/*
```

## Technical guidelines

- **Single source of truth:** tokens, presets, brand systems, OKLch math, WCAG contrast auto-fix, HTML preview templates, token exporters, and the `DESIGN.md` compiler live in `@lemuayala/ui-forge-core` (`packages/core/src`). The web app (`lib/*.ts`), the CLI, and the MCP server (`packages/mcp`) all consume that package—never duplicate logic in UI components.
- **Adding a brand system or page archetype:** follow the checklists in [AGENTS.md](AGENTS.md) and update tests in `lib/__tests__/system.test.ts`.
- **Styling:** Tailwind CSS v4 and the `gg-glass` tokens in `app/globals.css`. Do not introduce competing panel styles, and never use emojis as UI icons inside preview templates (`packages/core/src/preview-html.ts`).
- **Internationalization:** every UI string in `/` or `/play` belongs in `lib/i18n/dictionaries.ts` in both **English (`en`)** and **Spanish (`es`)**, keeping standard developer terms (`Design systems`, `Tokens`, `Presets`, `Preview`, `Hue Shift`) natural rather than literally translated.
- **Types:** strict TypeScript across all three workspace packages (`pnpm typecheck`).

## Code of Conduct

This project follows the [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you agree to uphold it.
