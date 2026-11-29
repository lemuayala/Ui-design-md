import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { BRAND_SYSTEMS, getBrandSystemById } from './brand-systems.js'
import { contrastRatio, ensureContrastOklch, formatOklch, hexToOklch, hexToRgb } from './color.js'
import { DEFAULT_BRAND, DEFAULT_LIVE, type DarkMode, type SpacingDensity } from './parameters.js'
import { PRESETS, type TechStack } from './presets.js'
import { generatePrompt, resolveTokens, type PlaygroundState } from './prompt-generator.js'
import {
  buildCssVars,
  buildTailwindV4Theme,
  buildW3cTokensJson,
  type TokenExportFormat,
} from './token-exports.js'
import { UI_TYPES } from './ui-types.js'

export interface CliIo {
  cwd: string
  stdout: (msg: string) => void
  stderr: (msg: string) => void
}

const VALID_STACKS: TechStack[] = ['next', 'tailwind', 'react', 'vue', 'svelte', 'html-css']
const VALID_DARK: DarkMode[] = ['true', 'false', 'both']
const VALID_DENSITY: SpacingDensity[] = ['compact', 'normal', 'spacious']
const VALID_TOKEN_FORMATS: TokenExportFormat[] = ['css', 'tailwind-v4', 'w3c-json']

const HELP_TEXT = `UIForge CLI (@lemuayala/ui-forge-core)

Usage:
  npx @lemuayala/ui-forge-core init [options]
  npx @lemuayala/ui-forge-core list
  npx @lemuayala/ui-forge-core audit <fgHex> <bgHex> [--fix]

Options for init:
  --brand <id>         Canonical brand system (e.g. linear, stripe, anthropic, apple, vercel)
  --preset <id>        Style preset (glassmorphism, neobrutalism, minimalist, editorial, ...)
  --ui <id>            Page archetype (landing, dashboard, ecommerce, auth, profile, pricing, blog, components)
  --stack <id>         Target stack (next, tailwind, react, vue, svelte, html-css) — auto-detected if omitted
  --name <BrandName>   Product / brand name — inferred from package.json if omitted
  --dark <mode>        Theme mode: true | false | both
  --density <mode>     Spacing density: compact | normal | spacious
  --hue <deg>          OKLch hue shift in degrees (0-360)
  --tokens <format>    Token file format: css | tailwind-v4 | w3c-json (default: css)
  --dir <path>         Output directory for DESIGN.md and tokens file (default: .)
  --auto-fix-aa        Auto-adjust primary color lightness in OKLch to reach WCAG 2.1 AA (4.5:1)
  --agent-rules        Also generate .cursor/rules/design-system.mdc referencing @DESIGN.md
  --force              Overwrite existing files
  -h, --help           Show this help message
`

export function detectProjectContext(cwd: string): { stack: TechStack; name: string } {
  const pkgPath = join(cwd, 'package.json')
  if (!existsSync(pkgPath)) {
    return { stack: 'html-css', name: 'Acme' }
  }
  try {
    const raw = JSON.parse(readFileSync(pkgPath, 'utf8')) as {
      name?: string
      dependencies?: Record<string, string>
      devDependencies?: Record<string, string>
    }
    const deps = { ...(raw.dependencies ?? {}), ...(raw.devDependencies ?? {}) }
    const cleanName = raw.name
      ? raw.name
          .replace(/^@[^/]+\//, '')
          .replace(/[-_]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase())
      : 'Acme'

    let stack: TechStack = 'html-css'
    if (deps.next) stack = 'next'
    else if (deps['@sveltejs/kit'] || deps.svelte) stack = 'svelte'
    else if (deps.vue || deps.nuxt) stack = 'vue'
    else if (deps.tailwindcss && deps.react) stack = 'tailwind'
    else if (deps.react) stack = 'react'

    return { stack, name: cleanName }
  } catch {
    return { stack: 'next', name: 'Acme' }
  }
}

function readFlag(argv: string[], flag: string): string | undefined {
  const idx = argv.indexOf(flag)
  if (idx === -1) return undefined
  const val = argv[idx + 1]
  return val && !val.startsWith('-') ? val : undefined
}

export function isSafeRelativeDir(rel: string): boolean {
  if (!rel || rel === '.') return true
  if (rel.startsWith('/') || rel.startsWith('\\') || /^[a-zA-Z]:/.test(rel)) return false
  const parts = rel.split(/[\\/]+/)
  return parts.every((p) => p !== '..' && /^[a-zA-Z0-9._@~-]+$/.test(p))
}

export function runUiForgeCli(argv: string[], io: CliIo): number {
  if (argv.length === 0 || argv.includes('-h') || argv.includes('--help')) {
    io.stdout(HELP_TEXT)
    return 0
  }

  const command = argv[0]

  if (command === 'list') {
    io.stdout(
      'Style Presets (9):\n  ' +
        PRESETS.map((p) => `${p.id.padEnd(16)} ${p.name} — ${p.tagline}`).join('\n  '),
    )
    io.stdout(
      '\nBrand Design Systems (24):\n  ' +
        BRAND_SYSTEMS.map((b) => `${b.id.padEnd(14)} ${b.name} (${b.category})`).join('\n  '),
    )
    io.stdout('\nUI Archetypes (8):\n  ' + UI_TYPES.map((u) => u.id).join(', '))
    io.stdout('\nTarget Stacks (6):\n  ' + VALID_STACKS.join(', '))
    return 0
  }

  if (command === 'audit') {
    const fg = argv[1]
    const bg = argv[2]
    if (!fg || !bg || !hexToRgb(fg) || !hexToRgb(bg)) {
      io.stderr('Usage: ui-forge audit <fgHex> <bgHex> [--fix] (e.g. ui-forge audit "#93c5fd" "#ffffff" --fix)')
      return 1
    }
    const ratio = contrastRatio(fg, bg)
    const aa = ratio >= 4.5
    const aaa = ratio >= 7
    const fixed = ensureContrastOklch(fg, bg, 4.5)
    const fixedRatio = contrastRatio(fixed, bg)
    const ok = hexToOklch(fixed)
    io.stdout(
      JSON.stringify(
        {
          foreground: fg,
          background: bg,
          ratio: Number(ratio.toFixed(2)),
          passesAA: aa,
          passesAAA: aaa,
          suggestedHex: fixed,
          suggestedOklch: ok ? formatOklch(ok) : fixed,
          suggestedRatio: Number(fixedRatio.toFixed(2)),
        },
        null,
        2,
      ),
    )
    return argv.includes('--fix') || aa ? 0 : 1
  }

  if (command !== 'init') {
    io.stderr(`Unknown command: ${command}\n\n${HELP_TEXT}`)
    return 1
  }

  const detected = detectProjectContext(io.cwd)
  const brandId = readFlag(argv, '--brand')
  const presetId = readFlag(argv, '--preset')
  const uiId = readFlag(argv, '--ui') ?? 'dashboard'
  const stackArg = readFlag(argv, '--stack') as TechStack | undefined
  const nameArg = readFlag(argv, '--name')
  const darkArg = readFlag(argv, '--dark') as DarkMode | undefined
  const densityArg = readFlag(argv, '--density') as SpacingDensity | undefined
  const hueArg = readFlag(argv, '--hue')
  const tokensFmt = (readFlag(argv, '--tokens') ?? 'css') as TokenExportFormat
  const outDirRel = readFlag(argv, '--dir') ?? '.'
  const autoFixAa = argv.includes('--auto-fix-aa')
  const writeAgentRules = argv.includes('--agent-rules')
  const force = argv.includes('--force')

  if (!isSafeRelativeDir(outDirRel)) {
    io.stderr(`Invalid --dir "${outDirRel}". Must be a safe relative directory without "..".`)
    return 1
  }

  const brandSys = brandId ? getBrandSystemById(brandId) : null
  if (brandId && !brandSys) {
    io.stderr(
      `Unknown brand "${brandId}". Available: ${BRAND_SYSTEMS.map((b) => b.id).join(', ')}`,
    )
    return 1
  }

  const preset = brandSys
    ? PRESETS.find((p) => p.id === brandSys.basePresetId) ?? PRESETS[0]
    : presetId
      ? PRESETS.find((p) => p.id === presetId)
      : PRESETS[0]

  if (!preset) {
    io.stderr(`Unknown preset "${presetId}". Available: ${PRESETS.map((p) => p.id).join(', ')}`)
    return 1
  }

  const uiType = UI_TYPES.find((u) => u.id === uiId)
  if (!uiType) {
    io.stderr(`Unknown --ui "${uiId}". Available: ${UI_TYPES.map((u) => u.id).join(', ')}`)
    return 1
  }

  const techStack = stackArg ?? detected.stack
  if (!VALID_STACKS.includes(techStack)) {
    io.stderr(`Unknown --stack "${techStack}". Available: ${VALID_STACKS.join(', ')}`)
    return 1
  }

  const darkMode = darkArg ?? (brandSys ? brandSys.defaultDarkMode : 'both')
  if (!VALID_DARK.includes(darkMode)) {
    io.stderr(`Invalid --dark "${darkMode}". Use true | false | both.`)
    return 1
  }

  const spacingDensity = densityArg ?? (brandSys ? brandSys.defaultDensity : 'normal')
  if (!VALID_DENSITY.includes(spacingDensity)) {
    io.stderr(`Invalid --density "${spacingDensity}". Use compact | normal | spacious.`)
    return 1
  }

  if (!VALID_TOKEN_FORMATS.includes(tokensFmt)) {
    io.stderr(`Invalid --tokens "${tokensFmt}". Use css | tailwind-v4 | w3c-json.`)
    return 1
  }

  const brandName = nameArg ?? (brandSys ? brandSys.name : detected.name)
  const hueShift = hueArg != null ? Number(hueArg) || 0 : 0

  const state: PlaygroundState = {
    preset,
    uiType,
    techStack,
    overrides: {
      primaryColor: '',
      secondaryColor: '',
      accentColor: '',
      borderRadius: '',
      fontHeading: '',
      fontBody: '',
    },
    brand: {
      ...DEFAULT_BRAND,
      brandName,
      designSystem: brandSys ? brandSys.id : null,
      darkMode,
      spacingDensity,
    },
    live: {
      ...DEFAULT_LIVE,
      hueShift,
    },
  }

  if (autoFixAa) {
    const initial = resolveTokens(state)
    if (contrastRatio(initial.primary, initial.background) < 4.5) {
      state.overrides.primaryColor = ensureContrastOklch(initial.primary, initial.background, 4.5)
      state.live.hueShift = 0
    }
  }

  const resolved = resolveTokens(state)
  const designMd = generatePrompt(state)
  const tokenFileName = tokensFmt === 'w3c-json' ? 'tokens.json' : 'tokens.css'
  const tokenContent =
    tokensFmt === 'w3c-json'
      ? buildW3cTokensJson(brandName, resolved)
      : tokensFmt === 'tailwind-v4'
        ? buildTailwindV4Theme(brandName, darkMode, resolved)
        : buildCssVars(brandName, darkMode, resolved)

  const absOutDir = resolve(io.cwd, outDirRel)
  mkdirSync(absOutDir, { recursive: true })

  const written: string[] = []
  const mdPath = join(absOutDir, 'DESIGN.md')
  if (existsSync(mdPath) && !force) {
    io.stderr(`Skipped DESIGN.md (already exists; pass --force to overwrite)`)
  } else {
    writeFileSync(mdPath, designMd, 'utf8')
    written.push(outDirRel === '.' ? 'DESIGN.md' : `${outDirRel}/DESIGN.md`)
  }

  const tokPath = join(absOutDir, tokenFileName)
  if (existsSync(tokPath) && !force) {
    io.stderr(`Skipped ${tokenFileName} (already exists; pass --force to overwrite)`)
  } else {
    writeFileSync(tokPath, tokenContent, 'utf8')
    written.push(outDirRel === '.' ? tokenFileName : `${outDirRel}/${tokenFileName}`)
  }

  if (writeAgentRules) {
    const cursorDir = resolve(io.cwd, '.cursor/rules')
    mkdirSync(cursorDir, { recursive: true })
    const rulePath = join(cursorDir, 'design-system.mdc')
    if (!existsSync(rulePath) || force) {
      const ruleBody = `---
description: Enforce UIForge DESIGN.md tokens, typography, and WCAG 2.1 AA rules
globs: ["**/*.tsx", "**/*.jsx", "**/*.vue", "**/*.svelte", "**/*.css"]
alwaysApply: true
---

Always read and follow \`@DESIGN.md\` and \`@${tokenFileName}\` before creating or modifying UI components.
- Primary token: \`${resolved.primary}\`
- Border radius: \`${resolved.radius}\`
- Heading font: \`${resolved.fontHeading}\`
- Never introduce arbitrary colors or spacing outside the tokens defined in \`DESIGN.md\`.
`
      writeFileSync(rulePath, ruleBody, 'utf8')
      written.push('.cursor/rules/design-system.mdc')
    }
  }

  io.stdout(
    `UIForge compiled ${brandSys ? `${brandSys.name} (${preset.name})` : preset.name} for ${techStack}:\n  ` +
      (written.length > 0 ? written.map((w) => `✓ ${w}`).join('\n  ') : '(no files overwritten)'),
  )
  return 0
}
