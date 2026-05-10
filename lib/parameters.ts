// ─────────────────────────────────────────────────────────────────────────────
//  parameters.ts
//  Catálogo de los 18 parámetros editables + 4 sliders en vivo.
//  Es la fuente de verdad para PlaygroundContext, RightPanel y prompt-generator.
// ─────────────────────────────────────────────────────────────────────────────

export type SpacingDensity = 'compact' | 'normal' | 'spacious'
export type DarkMode = 'true' | 'false' | 'both'
export type AnimationLevel = 'none' | 'minimal' | 'moderate' | 'rich'
export type ContentTone =
  | 'professional'
  | 'playful'
  | 'luxury'
  | 'technical'
  | 'minimal'
  | 'startup'
export type IconLibrary =
  | 'lucide-react'
  | 'phosphor-react'
  | 'heroicons'
  | 'fontawesome'
  | 'material-icons'

export interface BrandTokens {
  brandName: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  borderRadius: string
  headingFont: string
  bodyFont: string
  spacingDensity: SpacingDensity
  darkMode: DarkMode
  animationLevel: AnimationLevel
  contentTone: ContentTone
  brandKeywords: string[]
  iconLibrary: IconLibrary
  designSystem: string | null
}

export interface LiveParameters {
  hueShift: number       // 0 .. 360 (degrees)
  sectionSpacing: number // 16 .. 128 (px)
  fontScale: number      // 0.8 .. 1.4
  opacityLevel: number   // 0.3 .. 1.0
}

export const DEFAULT_BRAND: BrandTokens = {
  brandName: 'Acme',
  primaryColor: '',
  secondaryColor: '',
  accentColor: '',
  borderRadius: '',
  headingFont: '',
  bodyFont: '',
  spacingDensity: 'normal',
  darkMode: 'both',
  animationLevel: 'moderate',
  contentTone: 'professional',
  brandKeywords: [],
  iconLibrary: 'lucide-react',
  designSystem: null,
}

export const DEFAULT_LIVE: LiveParameters = {
  hueShift: 0,
  sectionSpacing: 48,
  fontScale: 1,
  opacityLevel: 1,
}

export const SPACING_DENSITY_BASE: Record<SpacingDensity, number> = {
  compact: 4,
  normal: 8,
  spacious: 12,
}

export const ANIMATION_DESCRIPTIONS: Record<AnimationLevel, string> = {
  none: 'No animations. Instant state changes.',
  minimal: 'Subtle fades only (150ms ease).',
  moderate: 'Fade + transform on hover/state. ~240ms with cubic-bezier(.2,.8,.2,1).',
  rich: 'Spring entrance, parallax, layout transitions, micro-interactions everywhere.',
}

export const TONE_DESCRIPTIONS: Record<ContentTone, string> = {
  professional: 'Direct, technical, no adjectives. Trust through clarity.',
  playful: 'Warm, brief, occasional wink. Buttons feel pressable.',
  luxury: 'Slow, spacious, refined vocabulary. Type breathes.',
  technical: 'Stripe-docs voice. Short examples, exact values.',
  minimal: 'One sentence per point. One accent. One radius.',
  startup: 'Energetic, action-driven. Ship the hero, iterate the rest.',
}

export const ICON_LIBRARY_LABELS: Record<IconLibrary, string> = {
  'lucide-react': 'Lucide',
  'phosphor-react': 'Phosphor',
  heroicons: 'Heroicons',
  fontawesome: 'Font Awesome',
  'material-icons': 'Material Icons',
}

// ─────────────────────────────────────────────────────────────────────────────
//  Visual directions (5 escuelas curadas)
// ─────────────────────────────────────────────────────────────────────────────

export interface VisualDirection {
  id: string
  name: string
  vibe: string
  colors: string
  typography: string
  presetIds: string[]
}

export const VISUAL_DIRECTIONS: VisualDirection[] = [
  {
    id: 'editorial-monocle',
    name: 'Editorial Monocle',
    vibe: 'Magazine. High contrast. Long-form.',
    colors: 'Black, Red, Cream',
    typography: 'Serif (Playfair, Libre Baskerville)',
    presetIds: ['editorial'],
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    vibe: 'Clean. Confident. Quietly premium.',
    colors: 'Black, White, Gray + 1 accent',
    typography: 'Sans (Inter, DM Sans)',
    presetIds: ['minimalist', 'corporate-saas', 'aurora-dark'],
  },
  {
    id: 'tech-utility',
    name: 'Tech Utility',
    vibe: 'Developer-first. Dense. Futuristic.',
    colors: 'Blue, Slate, Cyan, Black',
    typography: 'Mono + Sans (JetBrains, Inter)',
    presetIds: ['cyberpunk', 'aurora-dark', 'glassmorphism'],
  },
  {
    id: 'brutalist',
    name: 'Brutalist',
    vibe: 'Raw. Loud. Confident.',
    colors: 'Black, Cream, one neon (orange / pink)',
    typography: 'Bold (Space Grotesk, Archivo)',
    presetIds: ['neobrutalism', 'retro-80s'],
  },
  {
    id: 'soft-warm',
    name: 'Soft Warm',
    vibe: 'Friendly. Earthy. Alive.',
    colors: 'Earth, Terracotta, Sand, Cream',
    typography: 'Humanist (Lora, Source Sans)',
    presetIds: ['nature-organic'],
  },
]
