import type { ColorPalette, DesignPreset, TechStack } from './presets.js'
import type { UIType } from './ui-types.js'
import type { BrandTokens, DarkMode, LiveParameters } from './parameters.js'
import {
  ANIMATION_DESCRIPTIONS,
  ICON_LIBRARY_LABELS,
  SPACING_DENSITY_BASE,
  TONE_DESCRIPTIONS,
} from './parameters.js'
import { getBrandSystemById } from './brand-systems.js'
import { hexToOklch, formatOklch, shiftHue, contrastRatio } from './color.js'

// ─── Public state shape ──────────────────────────────────────────────────────

export interface PlaygroundState {
  preset: DesignPreset
  uiType: UIType
  techStack: TechStack
  overrides: {
    primaryColor: string
    secondaryColor: string
    accentColor: string
    borderRadius: string
    fontHeading: string
    fontBody: string
  }
  brand: BrandTokens
  live: LiveParameters
}

const TECH_LABELS: Record<TechStack, string> = {
  'html-css': 'HTML + CSS (vanilla, no framework)',
  react: 'React with CSS Modules',
  next: 'Next.js 16 App Router with Tailwind CSS',
  vue: 'Vue 3 + Composition API with Tailwind CSS',
  svelte: 'SvelteKit with Tailwind CSS',
  tailwind: 'React with Tailwind CSS (shadcn/ui)',
}

// ─── Token resolution ─────────────────────────────────────────────────────────

export interface ResolvedTokens {
  brandName: string
  activeBrandId: string | null
  activeBrandLabel: string | null
  primary: string
  secondary: string
  accent: string
  background: string
  surface: string
  border: string
  text: string
  textMuted: string
  success: string
  warning: string
  error: string
  fontHeading: string
  fontBody: string
  fontMono: string
  baseUnit: number
  radius: string
  shadow: string
  letterSpacing: string
  lineHeight: string
  sectionSpacing: number
  fontScale: number
  opacity: number
  hueShift: number
}

export function resolveNeutralMode(
  basePalette: Pick<ColorPalette, 'background' | 'surface' | 'text' | 'textMuted' | 'border'>,
  mode: DarkMode,
): Pick<ColorPalette, 'background' | 'surface' | 'text' | 'textMuted' | 'border'> {
  if (mode === 'both') return basePalette

  const okBg = hexToOklch(basePalette.background)
  const isBaseDark = okBg ? okBg.L < 0.5 : false

  if (mode === 'true') {
    if (isBaseDark) return basePalette
    return {
      background: '#0b0d12',
      surface: '#141821',
      text: '#f5f7fb',
      textMuted: '#9aa3b2',
      border: '#26303f',
    }
  }

  if (!isBaseDark) return basePalette
  return {
    background: '#fafbfc',
    surface: '#ffffff',
    text: '#0a0c10',
    textMuted: '#5a6373',
    border: '#e3e7ee',
  }
}

export function resolveTokens(state: PlaygroundState): ResolvedTokens {
  const { preset, overrides, brand, live } = state
  const activeBrand = getBrandSystemById(brand.designSystem)

  const sourcePalette = activeBrand ? activeBrand.palette : preset.palette
  const sourceFonts = activeBrand ? activeBrand.fonts : preset.fonts
  const sourceRadius = activeBrand ? activeBrand.borderRadius : preset.borderRadius
  const sourceShadow = activeBrand ? activeBrand.shadow : preset.shadow

  const primary = shiftHue(
    overrides.primaryColor || brand.primaryColor || sourcePalette.primary,
    live.hueShift,
  )
  const secondary = shiftHue(
    overrides.secondaryColor || brand.secondaryColor || sourcePalette.secondary,
    live.hueShift,
  )
  const accent = shiftHue(
    overrides.accentColor || brand.accentColor || sourcePalette.accent,
    live.hueShift,
  )

  const neutrals = resolveNeutralMode(
    {
      background: sourcePalette.background,
      surface: sourcePalette.surface,
      text: sourcePalette.text,
      textMuted: sourcePalette.textMuted,
      border: sourcePalette.border,
    },
    brand.darkMode,
  )

  return {
    brandName: brand.brandName || activeBrand?.name || 'Acme',
    activeBrandId: activeBrand?.id ?? null,
    activeBrandLabel: activeBrand?.name ?? null,
    primary,
    secondary,
    accent,
    background: neutrals.background,
    surface: neutrals.surface,
    border: neutrals.border,
    text: neutrals.text,
    textMuted: neutrals.textMuted,
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    fontHeading: overrides.fontHeading || brand.headingFont || sourceFonts.heading,
    fontBody: overrides.fontBody || brand.bodyFont || sourceFonts.body,
    fontMono: sourceFonts.mono || 'JetBrains Mono, monospace',
    baseUnit: SPACING_DENSITY_BASE[brand.spacingDensity],
    radius: overrides.borderRadius || brand.borderRadius || sourceRadius,
    shadow: sourceShadow,
    letterSpacing: preset.letterSpacing,
    lineHeight: preset.lineHeight,
    sectionSpacing: live.sectionSpacing,
    fontScale: live.fontScale,
    opacity: live.opacityLevel,
    hueShift: live.hueShift,
  }
}

// ─── DESIGN.md generation ────────────────────────────────────────────────────

function colorRow(role: string, hex: string, use: string): string {
  const ok = hexToOklch(hex)
  const oklch = ok ? formatOklch(ok) : '—'
  return `| ${role} | \`${hex}\` | \`${oklch}\` | ${use} |`
}

function aaCheck(fg: string, bg: string, threshold = 4.5): string {
  const r = contrastRatio(fg, bg)
  const pass = r >= threshold
  return `${r.toFixed(2)}:1 ${pass ? '✅' : '⚠️'}`
}

export function generatePrompt(state: PlaygroundState): string {
  const t = resolveTokens(state)
  const { preset, uiType, techStack, brand } = state
  const activeBrand = getBrandSystemById(brand.designSystem)

  const heroHeadline = brand.brandKeywords.length
    ? `Build ${brand.brandKeywords[0] ?? 'modern'} products that ${brand.brandKeywords[1] ?? 'deliver'}.`
    : `Build stunning UIs 10× faster.`

  const tonedComponents = uiType.components
    .map((c, i) => `${i + 1}. **${c}**`)
    .join('\n')

  const darkLine =
    brand.darkMode === 'both'
      ? 'Both light and dark themes required (auto switch via `prefers-color-scheme` + `.dark` class toggle).'
      : brand.darkMode === 'true'
        ? 'Dark theme only.'
        : 'Light theme only.'

  const styleTitle = activeBrand ? `${activeBrand.name} (${preset.name})` : preset.name
  const summaryQuote = activeBrand
    ? `${activeBrand.tagline} — Base preset: ${preset.name}.`
    : preset.description

  const brandRulesSection = activeBrand
    ? `\n**Brand system rules — ${activeBrand.name}**\n${activeBrand.rules.map((r) => `- ${r}`).join('\n')}\n`
    : ''

  const surfaceHex =
    typeof t.surface === 'string' && t.surface.startsWith('#') ? t.surface : t.background
  const borderHex =
    typeof t.border === 'string' && t.border.startsWith('#') ? t.border : '#e5e5e5'
  const mutedHex =
    typeof t.textMuted === 'string' && t.textMuted.startsWith('#') ? t.textMuted : '#737373'

  const isCurrentDark = (hexToOklch(t.background)?.L ?? 0.9) < 0.5
  const companionBlock =
    brand.darkMode === 'both'
      ? isCurrentDark
        ? `
[data-theme="light"] {
  --color-bg: #fafbfc;
  --color-surface: #ffffff;
  --color-border: #e3e7ee;
  --color-fg: #0a0c10;
  --color-fg-muted: #5a6373;
}`
        : `
.dark, [data-theme="dark"] {
  --color-bg: #0b0d12;
  --color-surface: #141821;
  --color-border: #26303f;
  --color-fg: #f5f7fb;
  --color-fg-muted: #9aa3b2;
}`
      : ''

  return `# DESIGN.md — ${t.brandName} · ${uiType.name} · ${styleTitle}

## 1. Meta
- **Brand:** ${t.brandName}
- **Preset:** ${preset.name} (${preset.category})
- **UI Type:** ${uiType.name}
- **Tech Stack:** ${TECH_LABELS[techStack]}
- **Tone:** ${brand.contentTone} — ${TONE_DESCRIPTIONS[brand.contentTone]}
- **Density:** ${brand.spacingDensity} (base ${t.baseUnit}px)
- **Dark mode:** ${darkLine}
- **Animation:** ${brand.animationLevel} — ${ANIMATION_DESCRIPTIONS[brand.animationLevel]}
- **Icon library:** ${ICON_LIBRARY_LABELS[brand.iconLibrary]}
- **Source design-system:** ${activeBrand ? `${activeBrand.name} (\`${activeBrand.id}\`)` : `custom (preset = \`${preset.id}\`)`}
- **Brand keywords:** ${brand.brandKeywords.length ? brand.brandKeywords.map((k) => `\`${k}\``).join(', ') : '—'}

> ${summaryQuote}

---

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
${colorRow('Primary', t.primary, 'CTAs · links · focus ring')}
${colorRow('Secondary', t.secondary, 'Surfaces · secondary badges')}
${colorRow('Accent', t.accent, 'Highlights · micro-CTAs')}
${colorRow('Background', t.background, 'Body')}
${colorRow('Surface', surfaceHex, 'Cards · panels')}
${colorRow('Border', borderHex, 'Dividers · inputs')}
${colorRow('Text', t.text, 'Foreground principal')}
${colorRow('Text-muted', mutedHex, 'Secondary text')}
${colorRow('Success', t.success, 'Positive state')}
${colorRow('Warning', t.warning, 'Warning state')}
${colorRow('Error', t.error, 'Destructive state')}

**Contrast checks (WCAG 2.1 AA)**
- Text on Background: ${aaCheck(t.text, t.background)}
- Primary on Background: ${aaCheck(t.primary, t.background, 3)}
- White on Primary (CTA): ${aaCheck('#ffffff', t.primary)}

> Goal: 4.5:1 normal text · 3:1 large text or icons.
> Live \`hue_shift\` applied to primary/secondary/accent: **${t.hueShift}°**.
> Live \`opacity_level\` on translucent surfaces: **${t.opacity.toFixed(2)}**.

---

## 3. Typography

| Role | Font stack | Weight | Size | Line-height | Letter-spacing |
|------|------------|--------|------|-------------|----------------|
| Display | \`${t.fontHeading}\` | 800 | clamp(2.5rem, 5vw, ${(4 * t.fontScale).toFixed(2)}rem) | 1.05 | -0.03em |
| H1 | \`${t.fontHeading}\` | 700 | ${(2.25 * t.fontScale).toFixed(2)}rem | 1.15 | -0.02em |
| H2 | \`${t.fontHeading}\` | 700 | ${(1.75 * t.fontScale).toFixed(2)}rem | 1.20 | -0.02em |
| H3 | \`${t.fontHeading}\` | 600 | ${(1.375 * t.fontScale).toFixed(2)}rem | 1.30 | -0.01em |
| Body lg | \`${t.fontBody}\` | 400 | ${(1.125 * t.fontScale).toFixed(2)}rem | ${t.lineHeight} | 0 |
| Body | \`${t.fontBody}\` | 400 | ${(1 * t.fontScale).toFixed(2)}rem | ${t.lineHeight} | 0 |
| Caption | \`${t.fontBody}\` | 500 | 0.8125rem | 1.4 | 0.01em |
| Code | \`${t.fontMono}\` | 400 | 0.875rem | 1.5 | 0 |

- **Font scale (live):** ×${t.fontScale.toFixed(2)}
- **Letter-spacing default:** ${t.letterSpacing}
- **Line-height default:** ${t.lineHeight}

---

## 4. Spacing & Layout

- **Base unit:** ${t.baseUnit}px (\`${brand.spacingDensity}\` density)
- **Spacing scale:** ${[1, 2, 3, 4, 6, 8, 12, 16].map((n) => `${n * t.baseUnit}`).join(' · ')}
- **Section padding (Y):** ${t.sectionSpacing}px (live)
- **Container max-width:** 1200px
- **Grid gap:** 24px desktop · 16px mobile
- **Breakpoints:** 375 · 640 · 768 · 1024 · 1280 · 1440

---

## 5. Shape & Elevation

- **Radius scale:** \`xs:2 · sm:4 · md:8 · lg:12 · xl:16 · 2xl:24 · full:9999\`
- **Default radius:** \`${t.radius}\`
- **Shadow scale:**
  - \`sm\`: \`0 1px 2px rgba(0,0,0,.06)\`
  - \`md\`: \`0 4px 8px rgba(0,0,0,.08)\`
  - \`lg\`: \`0 12px 24px rgba(0,0,0,.10)\`
  - \`xl\`: \`0 24px 48px rgba(0,0,0,.12)\`
- **Active shadow token:** \`${t.shadow}\`

---

## 6. Components (mínimos para *${uiType.name}*)

${tonedComponents}

For every component declare anatomy, props/variants, and the 9-state matrix in §7.
${brandRulesSection}
${getPresetSpecificRules(preset.id)}

---

## 7. States Matrix

| State | Visual rule |
|-------|-------------|
| Default | Base tokens |
| Hover | bg shift +6%, cursor pointer, 240ms ease-out |
| Focus-visible | 2px ring \`${t.primary}\` @ 40% offset 2px (no \`outline:none\` sin reemplazo) |
| Active | translateY(1px) o scale(0.98) |
| Disabled | opacity .5, cursor not-allowed, aria-disabled="true" |
| Loading | spinner inline + aria-busy="true" |
| Empty | ilustración SVG + mensaje + CTA primaria |
| Error | border error, icono, helper rojo, role="alert" |
| Success | toast 4s + icono check |

---

## 8. Accessibility (WCAG 2.1 AA)

- Mobile-first breakpoints: 375 → 640 → 768 → 1024 → 1280
- All interactive targets: ≥ 44 × 44 px
- Focus visible on every interactive (keyboard + mouse)
- Screen reader: aria-label en botones icon-only · aria-expanded en collapsibles · role="alert" en toasts críticos
- Images: meaningful alt text · decorativas alt=""
- Forms: cada input con \`<label>\` o \`aria-label\` · errores con \`aria-describedby\`
- Motion: respetar \`@media (prefers-reduced-motion: reduce)\`
- Color: nunca como único portador de información (icono + texto)

---

## 9. Tokens (CSS custom properties)

\`\`\`css
:root {
  /* Color */
  --color-primary: ${t.primary};
  --color-primary-oklch: ${hexToOklch(t.primary) ? formatOklch(hexToOklch(t.primary)!) : t.primary};
  --color-secondary: ${t.secondary};
  --color-accent: ${t.accent};
  --color-bg: ${t.background};
  --color-surface: ${surfaceHex};
  --color-border: ${borderHex};
  --color-fg: ${t.text};
  --color-fg-muted: ${mutedHex};
  --color-success: ${t.success};
  --color-warning: ${t.warning};
  --color-error: ${t.error};

  /* Shape */
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 24px;
  --radius-full: 9999px;
  --radius: ${t.radius};

  /* Spacing */
  --space-1: ${t.baseUnit}px;
  --space-2: ${t.baseUnit * 2}px;
  --space-3: ${t.baseUnit * 3}px;
  --space-4: ${t.baseUnit * 4}px;
  --space-6: ${t.baseUnit * 6}px;
  --space-8: ${t.baseUnit * 8}px;
  --space-12: ${t.baseUnit * 12}px;
  --space-16: ${t.baseUnit * 16}px;
  --section-y: ${t.sectionSpacing}px;

  /* Typography */
  --font-heading: ${t.fontHeading};
  --font-body: ${t.fontBody};
  --font-mono: ${t.fontMono};
  --font-scale: ${t.fontScale};

  /* Motion */
  --motion-fast: 150ms;
  --motion-base: 240ms;
  --motion-slow: 420ms;
  --easing-standard: cubic-bezier(.2,.8,.2,1);
}${companionBlock}
\`\`\`

---

## File Structure (${TECH_LABELS[techStack]})

${getFileStructure(techStack, uiType.id)}

---

## Usage Notes — Do's and Don'ts

**Do**
- Keep one accent color, one default radius, one shadow elevation per component.
- Resolve every token through the variables above (no hardcoded colors).
- Verify every text/background pair against \`contrast-ratio\` before shipping.

**Don't**
- Don't mix more than 3 typefaces.
- Don't use color as the only information channel.
- Don't override \`outline\` without providing a replacement focus indicator.

---

## Brand voice (${brand.contentTone})

${TONE_DESCRIPTIONS[brand.contentTone]}

Hero candidate: *"${heroHeadline}"*

---

*Generated by UIForge / Ui-design-md — premium DESIGN.md for AI agents · v2.*
`
}

function getPresetSpecificRules(presetId: string): string {
  const rules: Record<string, string> = {
    glassmorphism: `**Preset rules — Glassmorphism**
- All cards use \`backdrop-filter: blur(16px)\` with saturation \`1.4–1.6\`.
- Surfaces are translucent (~7% white) on top of vivid gradient backgrounds.
- Inner highlight border: \`1px solid rgba(255,255,255,.15)\`.
- No fully opaque colored blocks.
- **Ecosystem bridge:** For production-ready liquid-glass React / React Native primitives & MCP specs, pair this \`DESIGN.md\` with \`@lemuayala/glass-ui-core\` (\`npx @lemuayala/glass-ui-core add\`) or \`@lemuayala/glass-ui-mcp\`.`,
    neobrutalism: `**Preset rules — Neobrutalism**
- 2–4px solid black borders on every interactive.
- Offset shadows without blur: \`4px 4px 0 #000\`.
- Buttons "press" on hover: shift to \`2px 2px 0 #000\` + translate(2px,2px).
- One vibrant fill (yellow, orange, pink) reserved for primary CTA.
- Border-radius ≤ 4px. No gradients.`,
    minimalist: `**Preset rules — Minimalist**
- Whitespace is the most important element.
- 2–3 colors: black, white, one accent (\`${'${primary}'}\`).
- Typography carries the visual weight.
- Borders \`1px solid var(--color-border)\` — never heavier.
- Animations: 150ms fade-ins only.`,
    cyberpunk: `**Preset rules — Cyberpunk**
- Primary text uses \`text-shadow\` glow in primary.
- Borders at ~30% primary opacity.
- Cards & focused inputs: \`box-shadow: 0 0 20px var(--color-primary)\`.
- Monospace throughout. No serifs.`,
    'corporate-saas': `**Preset rules — Corporate SaaS**
- 8px spacing grid throughout.
- Primary blue only for CTAs, links, and active states.
- Data tables: alternating rows, sticky header.
- Empty states: illustration + descriptive message + primary CTA.
- Charts use the brand blue as primary series color.`,
    'retro-80s': `**Preset rules — Retro 80s**
- Subtle scanline or grid overlay on hero (CSS \`::after\`).
- Borders & glows in primary pink/purple.
- Headings ALL CAPS · letter-spacing ≥ 0.1em.
- Pixel-art / grid-line decorative elements welcome.
- Backgrounds: deep purple → near-black gradient.`,
    'nature-organic': `**Preset rules — Nature / Organic**
- Humanist serif for headings (Lora).
- Decorative SVG: leaf, plant, texture.
- Soft earthy shadows.
- Avoid sharp corners and neon.
- Imagery: warm, natural, slightly muted.`,
    editorial: `**Preset rules — Editorial**
- Hero headline very large \`clamp(3rem, 10vw, 8rem)\` in serif.
- One red accent ONLY for links, highlights, pullquotes.
- No decorative shadows — borders + whitespace do the work.
- Drop-cap on long articles.
- Newspaper-style grid: columns, rules, hierarchy.`,
    'aurora-dark': `**Preset rules — Aurora Dark**
- Subtle gradient borders via pseudo-elements.
- Glowing card halos in accent at 5–10% opacity.
- Three-color palette used sparingly.
- Background: dark navy, NOT pure black.
- Smooth entrance animations for premium feel.`,
  }
  return rules[presetId] || '- Follow the preset aesthetic guidelines consistently throughout.'
}

function getFileStructure(techStack: TechStack, uiTypeId: string): string {
  const structures: Record<TechStack, string> = {
    'html-css': `\`\`\`
index.html
styles/
  reset.css
  tokens.css
  components.css
  layout.css
  ${uiTypeId}.css
\`\`\``,
    react: `\`\`\`
src/
  components/
    ui/
    ${uiTypeId}/
  styles/
    tokens.module.css
  App.tsx
  main.tsx
\`\`\``,
    next: `\`\`\`
app/
  globals.css
  layout.tsx
  page.tsx
components/
  ui/
  ${uiTypeId}/
lib/
  utils.ts
\`\`\``,
    vue: `\`\`\`
src/
  components/
    ui/
    ${uiTypeId}/
  assets/
    tokens.css
  App.vue
  main.ts
\`\`\``,
    svelte: `\`\`\`
src/
  lib/
    components/
      ui/
      ${uiTypeId}/
    styles/
      tokens.css
  routes/
    +page.svelte
\`\`\``,
    tailwind: `\`\`\`
app/
  globals.css
  layout.tsx
  page.tsx
components/
  ui/
  ${uiTypeId}/
\`\`\``,
  }
  return structures[techStack] || structures['next']
}

export function generateShortPrompt(state: PlaygroundState): string {
  const t = resolveTokens(state)
  const { preset, uiType, techStack, brand } = state
  const styleDesc = t.activeBrandLabel
    ? `${t.activeBrandLabel} brand system (${preset.name})`
    : `${preset.name} — ${preset.tagline}`

  return `Build a ${uiType.name} for ${t.brandName} in ${TECH_LABELS[techStack]}. Style: ${styleDesc}. Tone: ${brand.contentTone}. Density: ${brand.spacingDensity}. Animation: ${brand.animationLevel}. Dark mode: ${brand.darkMode}. Colors: primary ${t.primary}, accent ${t.accent}, bg ${t.background}, text ${t.text}. Font: ${t.fontHeading} headings, ${t.fontBody} body. Border-radius: ${t.radius}. Section spacing: ${t.sectionSpacing}px. Font-scale: ${t.fontScale.toFixed(2)}. Hue-shift: ${t.hueShift}°. Include: ${uiType.components.slice(0, 4).join(', ')}.`
}
