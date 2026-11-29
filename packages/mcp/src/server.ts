import {
  BRAND_SYSTEMS,
  DEFAULT_BRAND,
  DEFAULT_LIVE,
  PRESETS,
  UI_TYPES,
  buildCssVars,
  buildTailwindV4Theme,
  buildW3cTokensJson,
  contrastRatio,
  ensureContrastOklch,
  formatOklch,
  generatePrompt,
  generateShortPrompt,
  getBrandSystemById,
  hexToOklch,
  hexToRgb,
  resolveTokens,
  type DarkMode,
  type PlaygroundState,
  type SpacingDensity,
  type TechStack,
} from '@lemuayala/ui-forge-core'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'

const stackEnum = z.enum(['next', 'tailwind', 'react', 'vue', 'svelte', 'html-css'])
const darkEnum = z.enum(['true', 'false', 'both'])
const densityEnum = z.enum(['compact', 'normal', 'spacious'])
const tokenFormatEnum = z.enum(['css', 'tailwind-v4', 'w3c-json'])

export function printMcpClientConfig(): string {
  return JSON.stringify(
    {
      mcpServers: {
        'ui-forge': {
          command: 'npx',
          args: ['-y', '@lemuayala/ui-forge-mcp'],
        },
      },
    },
    null,
    2,
  )
}

export const UIFORGE_SERVER_INSTRUCTIONS = `UIForge compiles complete, WCAG-verified Design Systems and 9-section DESIGN.md specifications from @lemuayala/ui-forge-core.

When to use it:
- Starting a new web/app UI, landing page, dashboard, auth flow, pricing page, or component library.
- Applying an authentic brand aesthetic (Linear, Stripe, Vercel, Anthropic, Apple HIG, Notion, Figma, Supabase, Spotify, Airbnb, Shopify, GitHub Primer, etc.) or style preset (Glassmorphism, Neobrutalism, Minimalist, Editorial, Corporate SaaS, etc.).
- Auditing or fixing color contrast in perceptual OKLch space to meet WCAG 2.1 AA (4.5:1).

How to use it:
1. Call \`list_design_systems\` if you need to inspect available brand IDs, preset IDs, UI archetypes, or stacks.
2. Call \`compile_design_md\` (passing \`autoFixContrast: true\` by default) and write the returned \`designMd\` to \`DESIGN.md\` at the repository root.
3. Call \`export_design_tokens\` (\`css\`, \`tailwind-v4\`, or \`w3c-json\`) to write exact CSS custom properties or W3C tokens.
4. For glassmorphism primitives on React / React Native, pair UIForge's system spec with \`@lemuayala/glass-ui-core\` / \`@lemuayala/glass-ui-mcp\`.`

interface BuildStateArgs {
  brand?: string
  preset?: string
  ui?: string
  stack?: TechStack
  brandName?: string
  darkMode?: DarkMode
  density?: SpacingDensity
  hueShift?: number
  primaryColor?: string
  accentColor?: string
  borderRadius?: string
  autoFixContrast?: boolean
}

function buildPlaygroundState(args: BuildStateArgs): PlaygroundState {
  const brandSys = args.brand ? getBrandSystemById(args.brand) : null
  const preset = brandSys
    ? PRESETS.find((p) => p.id === brandSys.basePresetId) ?? PRESETS[0]
    : args.preset
      ? PRESETS.find((p) => p.id === args.preset) ?? PRESETS[0]
      : PRESETS[0]

  const uiType = UI_TYPES.find((u) => u.id === (args.ui ?? 'dashboard')) ?? UI_TYPES[0]
  const techStack: TechStack = args.stack ?? 'next'
  const darkMode: DarkMode = args.darkMode ?? (brandSys ? brandSys.defaultDarkMode : 'both')
  const spacingDensity: SpacingDensity =
    args.density ?? (brandSys ? brandSys.defaultDensity : 'normal')

  const state: PlaygroundState = {
    preset,
    uiType,
    techStack,
    overrides: {
      primaryColor: args.primaryColor ?? '',
      secondaryColor: '',
      accentColor: args.accentColor ?? '',
      borderRadius: args.borderRadius ?? '',
      fontHeading: '',
      fontBody: '',
    },
    brand: {
      ...DEFAULT_BRAND,
      brandName: args.brandName ?? (brandSys ? brandSys.name : 'Acme'),
      designSystem: brandSys ? brandSys.id : null,
      darkMode,
      spacingDensity,
    },
    live: {
      ...DEFAULT_LIVE,
      hueShift: args.hueShift ?? 0,
    },
  }

  if (args.autoFixContrast) {
    const initial = resolveTokens(state)
    if (contrastRatio(initial.primary, initial.background) < 4.5) {
      state.overrides.primaryColor = ensureContrastOklch(initial.primary, initial.background, 4.5)
      state.live.hueShift = 0
    }
  }

  return state
}

export function createUiForgeMcpServer(): McpServer {
  const server = new McpServer(
    {
      name: 'ui-forge',
      version: '0.6.0',
    },
    { instructions: UIFORGE_SERVER_INSTRUCTIONS },
  )

  server.registerResource(
    'systems-catalog',
    'uiforge://catalog/systems',
    {
      title: 'UIForge Presets, Brand Systems & UI Archetypes Catalog',
      description:
        'Complete JSON catalog of 24 canonical Brand Design Systems, 9 Style Presets, 8 UI Archetypes, and 6 Tech Stacks.',
      mimeType: 'application/json',
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: 'application/json',
          text: JSON.stringify(
            {
              presets: PRESETS.map((p) => ({
                id: p.id,
                name: p.name,
                category: p.category,
                tagline: p.tagline,
                primary: p.palette.primary,
              })),
              brandSystems: BRAND_SYSTEMS.map((b) => ({
                id: b.id,
                name: b.name,
                category: b.category,
                tagline: b.tagline,
                primary: b.palette.primary,
                defaultDarkMode: b.defaultDarkMode,
                defaultDensity: b.defaultDensity,
              })),
              uiArchetypes: UI_TYPES,
              stacks: ['next', 'tailwind', 'react', 'vue', 'svelte', 'html-css'],
            },
            null,
            2,
          ),
        },
      ],
    }),
  )

  server.registerResource(
    'design-md-rules',
    'uiforge://spec/rules',
    {
      title: 'UIForge DESIGN.md Anti-Slop & WCAG 2.1 AA Rules',
      description: 'Core perceptual OKLch, typography, state matrix, and anti-slop rules enforced by UIForge.',
      mimeType: 'text/markdown',
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: 'text/markdown',
          text: `# UIForge Design Engineering Rules

1. **Deterministic Tokens First**: Never invent arbitrary hex values in components. Consume semantic CSS variables (\`--color-primary\`, \`--color-bg\`, \`--color-surface\`, \`--color-border\`, \`--radius\`) generated by UIForge.
2. **Perceptual OKLch & WCAG 2.1 AA**: Body text against background must maintain >= 4.5:1 contrast. Interactive accents and CTAs should pass >= 4.5:1 (use \`audit_and_fix_contrast\` to adjust lightness in OKLch while preserving hue).
3. **Complete 9-State Coverage**: Every interactive component must account for Default, Hover, Focus-visible, Active, Disabled, Loading, Empty, Error, and Success states.
4. **Crisp Vector Iconography**: Never use emojis as UI icons; use consistent stroke-based SVG icon libraries (\`lucide-react\`, \`phosphor-react\`, \`heroicons\`).
5. **Glass UI Bridge**: When building liquid-glass / frosted surfaces on React or Expo React Native, pair UIForge's \`DESIGN.md\` with \`@lemuayala/glass-ui-core\`.
`,
        },
      ],
    }),
  )

  server.registerTool(
    'list_design_systems',
    {
      title: 'List UIForge Brand Systems, Presets & Archetypes',
      description:
        'List all 24 canonical Brand Design Systems (Linear, Stripe, Anthropic, Apple HIG, Vercel, etc.), 9 Style Presets, 8 UI Archetypes, and 6 Tech Stacks.',
      inputSchema: {
        search: z.string().optional().describe('Optional case-insensitive filter on brand or preset name/category'),
      },
    },
    async ({ search }) => {
      const q = search?.trim().toLowerCase()
      const brands = q
        ? BRAND_SYSTEMS.filter(
            (b) =>
              b.id.includes(q) ||
              b.name.toLowerCase().includes(q) ||
              b.category.toLowerCase().includes(q) ||
              b.tagline.toLowerCase().includes(q),
          )
        : BRAND_SYSTEMS
      const presets = q
        ? PRESETS.filter(
            (p) =>
              p.id.includes(q) ||
              p.name.toLowerCase().includes(q) ||
              p.tagline.toLowerCase().includes(q),
          )
        : PRESETS

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                brandSystems: brands.map((b) => ({
                  id: b.id,
                  name: b.name,
                  category: b.category,
                  tagline: b.tagline,
                  primary: b.palette.primary,
                })),
                presets: presets.map((p) => ({
                  id: p.id,
                  name: p.name,
                  tagline: p.tagline,
                  primary: p.palette.primary,
                })),
                uiArchetypes: UI_TYPES.map((u) => ({ id: u.id, name: u.name })),
                stacks: ['next', 'tailwind', 'react', 'vue', 'svelte', 'html-css'],
              },
              null,
              2,
            ),
          },
        ],
      }
    },
  )

  server.registerTool(
    'compile_design_md',
    {
      title: 'Compile 9-Section DESIGN.md Specification',
      description:
        'Compile a complete deterministic 9-section DESIGN.md specification, concise Quick Prompt, resolved OKLch tokens, and WCAG 2.1 AA contrast report.',
      inputSchema: {
        brand: z.string().optional().describe('Brand system ID (e.g. linear, stripe, anthropic, apple, vercel, supabase)'),
        preset: z.string().optional().describe('Fallback style preset ID (e.g. glassmorphism, neobrutalism, minimalist)'),
        ui: z.string().optional().describe('UI archetype ID (landing, dashboard, ecommerce, auth, profile, pricing, blog, components)'),
        stack: stackEnum.optional().describe('Target framework stack (default: next)'),
        brandName: z.string().max(80).optional().describe('Product or brand name for the generated spec'),
        darkMode: darkEnum.optional().describe('Theme support: true | false | both'),
        density: densityEnum.optional().describe('Spacing grid density: compact | normal | spacious'),
        hueShift: z.number().min(0).max(360).optional().describe('Perceptual OKLch hue rotation in degrees'),
        primaryColor: z.string().optional().describe('Optional custom primary HEX override (#rrggbb)'),
        accentColor: z.string().optional().describe('Optional custom accent HEX override (#rrggbb)'),
        borderRadius: z.string().optional().describe('Optional border-radius override (e.g. 12px)'),
        autoFixContrast: z.boolean().optional().describe('Automatically adjust primary lightness in OKLch to meet 4.5:1 WCAG AA'),
      },
    },
    async (args) => {
      const state = buildPlaygroundState(args)
      const resolved = resolveTokens(state)
      const designMd = generatePrompt(state)
      const shortPrompt = generateShortPrompt(state)
      const textBgContrast = contrastRatio(resolved.text, resolved.background)
      const primaryBgContrast = contrastRatio(resolved.primary, resolved.background)
      const primaryOk = hexToOklch(resolved.primary)

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                filePath: 'DESIGN.md',
                system: resolved.activeBrandLabel ?? state.preset.name,
                uiArchetype: state.uiType.id,
                stack: state.techStack,
                wcagAudit: {
                  textOnBackground: Number(textBgContrast.toFixed(2)),
                  primaryOnBackground: Number(primaryBgContrast.toFixed(2)),
                  passesAA: textBgContrast >= 4.5 && primaryBgContrast >= 4.5,
                },
                tokensSummary: {
                  primary: resolved.primary,
                  primaryOklch: primaryOk ? formatOklch(primaryOk) : resolved.primary,
                  background: resolved.background,
                  foreground: resolved.text,
                  radius: resolved.radius,
                  fontHeading: resolved.fontHeading,
                  fontBody: resolved.fontBody,
                },
                shortPrompt,
                designMd,
              },
              null,
              2,
            ),
          },
        ],
      }
    },
  )

  server.registerTool(
    'export_design_tokens',
    {
      title: 'Export CSS :root, Tailwind v4 @theme, or W3C JSON Tokens',
      description:
        'Export exact design tokens as CSS custom properties (:root), Tailwind CSS v4 (@theme inline), or W3C Design Tokens JSON ($value / $type + oklch).',
      inputSchema: {
        format: tokenFormatEnum.describe('Output format: css | tailwind-v4 | w3c-json'),
        brand: z.string().optional().describe('Brand system ID (e.g. linear, stripe, anthropic, apple)'),
        preset: z.string().optional().describe('Style preset ID if brand is omitted'),
        brandName: z.string().max(80).optional().describe('Product / brand name'),
        darkMode: darkEnum.optional().describe('Theme mode: true | false | both'),
        hueShift: z.number().min(0).max(360).optional().describe('OKLch hue shift (0-360)'),
        autoFixContrast: z.boolean().optional().describe('Auto-fix primary contrast to >= 4.5:1 AA'),
      },
    },
    async (args) => {
      const state = buildPlaygroundState(args)
      const resolved = resolveTokens(state)
      const code =
        args.format === 'w3c-json'
          ? buildW3cTokensJson(state.brand.brandName, resolved)
          : args.format === 'tailwind-v4'
            ? buildTailwindV4Theme(state.brand.brandName, state.brand.darkMode, resolved)
            : buildCssVars(state.brand.brandName, state.brand.darkMode, resolved)

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                format: args.format,
                suggestedFileName: args.format === 'w3c-json' ? 'tokens.json' : 'tokens.css',
                code,
              },
              null,
              2,
            ),
          },
        ],
      }
    },
  )

  server.registerTool(
    'audit_and_fix_contrast',
    {
      title: 'Audit & Auto-Fix WCAG Contrast in OKLch',
      description:
        'Compute WCAG 2.1 contrast ratio between two HEX colors and return the perceptually closest OKLch-adjusted foreground HEX that meets minRatio (default 4.5:1 AA).',
      inputSchema: {
        foregroundHex: z.string().describe('Foreground HEX color (e.g. #93c5fd)'),
        backgroundHex: z.string().describe('Background HEX color (e.g. #ffffff)'),
        minRatio: z.number().min(1).max(21).optional().describe('Target contrast ratio (default 4.5 for AA, 7.0 for AAA)'),
      },
    },
    async ({ foregroundHex, backgroundHex, minRatio = 4.5 }) => {
      if (!hexToRgb(foregroundHex) || !hexToRgb(backgroundHex)) {
        return {
          isError: true,
          content: [
            {
              type: 'text',
              text: 'Invalid HEX color provided. Expected 3-digit or 6-digit hex (e.g. #0a84ff).',
            },
          ],
        }
      }

      const currentRatio = contrastRatio(foregroundHex, backgroundHex)
      const fixedHex = ensureContrastOklch(foregroundHex, backgroundHex, minRatio)
      const fixedRatio = contrastRatio(fixedHex, backgroundHex)
      const ok = hexToOklch(fixedHex)

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                foregroundHex,
                backgroundHex,
                minRatio,
                currentRatio: Number(currentRatio.toFixed(2)),
                passesAA: currentRatio >= 4.5,
                passesAAA: currentRatio >= 7,
                fixedHex,
                fixedOklch: ok ? formatOklch(ok) : fixedHex,
                fixedRatio: Number(fixedRatio.toFixed(2)),
              },
              null,
              2,
            ),
          },
        ],
      }
    },
  )

  return server
}
