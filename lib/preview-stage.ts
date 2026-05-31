import type { DarkMode } from './parameters'
import { hexToRgb, rgbToHex, type RGB } from './color'

/** Acentos iOS / Glass UI para el preview (no altera presets del generador). */
export const GLASS_UI_PREVIEW = {
  primary: '#0a84ff',
  secondary: '#5ac8fa',
  accent: '#38f9d7',
  cyan: '#00d4ff',
} as const

export type PreviewWallpaperId = 'aurora' | 'sunset' | 'ocean' | 'ember' | 'mono'

export const PREVIEW_WALLPAPERS: Record<
  PreviewWallpaperId,
  { label: string; bg: string; preview: string }
> = {
  aurora: {
    label: 'Aurora',
    preview: 'linear-gradient(135deg, #00d4ff 0%, #0a84ff 50%, #38f9d7 100%)',
    bg: 'radial-gradient(at 20% 30%, #0a84ff 0px, transparent 55%), radial-gradient(at 80% 10%, #00d4ff 0px, transparent 55%), radial-gradient(at 70% 80%, #38f9d7 0px, transparent 55%), linear-gradient(135deg, #051026 0%, #0a1a3a 100%)',
  },
  sunset: {
    label: 'Sunset',
    preview: 'linear-gradient(135deg, #ff7a59 0%, #ff3d7f 50%, #ffb648 100%)',
    bg: 'radial-gradient(at 18% 22%, #ff7a59 0px, transparent 55%), radial-gradient(at 78% 14%, #ff3d7f 0px, transparent 55%), radial-gradient(at 60% 88%, #ffb648 0px, transparent 55%), linear-gradient(135deg, #2a0f1a 0%, #3a1410 100%)',
  },
  ocean: {
    label: 'Ocean',
    preview: 'linear-gradient(135deg, #1e3a8a 0%, #0ea5e9 50%, #06b6d4 100%)',
    bg: 'radial-gradient(at 30% 20%, #1e3a8a 0px, transparent 50%), radial-gradient(at 70% 70%, #0ea5e9 0px, transparent 55%), radial-gradient(at 20% 80%, #06b6d4 0px, transparent 50%), linear-gradient(180deg, #051124 0%, #02060f 100%)',
  },
  ember: {
    label: 'Ember',
    preview: 'linear-gradient(135deg, #ef4444 0%, #f97316 50%, #facc15 100%)',
    bg: 'radial-gradient(at 25% 25%, #ef4444 0px, transparent 50%), radial-gradient(at 75% 30%, #f97316 0px, transparent 55%), radial-gradient(at 50% 80%, #facc15 0px, transparent 45%), linear-gradient(135deg, #1a0606 0%, #240a0a 100%)',
  },
  mono: {
    label: 'Mono',
    preview: 'linear-gradient(135deg, #2a2a2a 0%, #6b6b6b 50%, #d4d4d4 100%)',
    bg: 'radial-gradient(at 30% 30%, #4a4a4a 0px, transparent 55%), radial-gradient(at 70% 70%, #2a2a2a 0px, transparent 55%), linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
  },
}

/** Fondo claro tipo iOS para preview en modo light. */
export const PREVIEW_LIGHT_STAGE_BG =
  'radial-gradient(ellipse 80% 50% at 50% -10%, oklch(0.62 0.2 265 / 0.14), transparent 55%), radial-gradient(ellipse 60% 45% at 85% 35%, oklch(0.72 0.16 320 / 0.08), transparent 50%), linear-gradient(180deg, #fafafa 0%, #f2f2f7 100%)'

const PRESET_WALLPAPER: Record<string, PreviewWallpaperId> = {
  glassmorphism: 'aurora',
  'aurora-dark': 'aurora',
  cyberpunk: 'ocean',
  'corporate-saas': 'mono',
  minimalist: 'mono',
  'retro-80s': 'ember',
  'nature-organic': 'sunset',
  editorial: 'mono',
  neobrutalism: 'mono',
}

/** Paleta de acento por preset cuando el usuario no define colores de marca. */
const PRESET_PREVIEW_ACCENTS: Partial<
  Record<string, { primary: string; secondary: string; accent: string }>
> = {
  glassmorphism: {
    primary: GLASS_UI_PREVIEW.primary,
    secondary: GLASS_UI_PREVIEW.secondary,
    accent: GLASS_UI_PREVIEW.accent,
  },
  'aurora-dark': {
    primary: GLASS_UI_PREVIEW.primary,
    secondary: '#64d2ff',
    accent: GLASS_UI_PREVIEW.accent,
  },
  minimalist: {
    primary: '#1c1c1e',
    secondary: '#f2f2f7',
    accent: GLASS_UI_PREVIEW.primary,
  },
  'corporate-saas': {
    primary: GLASS_UI_PREVIEW.primary,
    secondary: '#e8e8ed',
    accent: GLASS_UI_PREVIEW.cyan,
  },
  cyberpunk: {
    primary: '#0a84ff',
    secondary: '#00d4ff',
    accent: '#38f9d7',
  },
}

const IOS_BLEND_PRESETS = new Set([
  'glassmorphism',
  'aurora-dark',
  'minimalist',
  'corporate-saas',
  'cyberpunk',
])

export function mixHex(a: string, b: string, amount: number): string {
  const ra = hexToRgb(a)
  const rb = hexToRgb(b)
  if (!ra || !rb) return a
  const t = Math.min(1, Math.max(0, amount))
  const mix = (x: number, y: number) => x + (y - x) * t
  const out: RGB = {
    r: mix(ra.r, rb.r),
    g: mix(ra.g, rb.g),
    b: mix(ra.b, rb.b),
  }
  return rgbToHex(out)
}

export function wallpaperForPreset(presetId: string): PreviewWallpaperId {
  return PRESET_WALLPAPER[presetId] ?? 'aurora'
}

/** Presets con fondo claro por defecto en el preview. */
const LIGHT_STAGE_PRESETS = new Set(['neobrutalism', 'editorial', 'nature-organic', 'minimalist'])

export function resolvePreviewStageBackground(
  presetId: string,
  darkMode: DarkMode,
): string {
  if (darkMode === 'false') return PREVIEW_LIGHT_STAGE_BG
  if (darkMode === 'both' && LIGHT_STAGE_PRESETS.has(presetId)) {
    return PREVIEW_LIGHT_STAGE_BG
  }
  const id = wallpaperForPreset(presetId)
  return PREVIEW_WALLPAPERS[id].bg
}

export function harmonizePreviewAccents(
  presetId: string,
  colors: { primary: string; secondary: string; accent: string },
  userSetPrimary: boolean,
  userSetSecondary: boolean,
  userSetAccent: boolean,
): { primary: string; secondary: string; accent: string } {
  const presetDefaults = PRESET_PREVIEW_ACCENTS[presetId]
  let { primary, secondary, accent } = colors

  if (!userSetPrimary) {
    primary = presetDefaults?.primary ?? primary
  } else if (IOS_BLEND_PRESETS.has(presetId)) {
    primary = mixHex(primary, GLASS_UI_PREVIEW.primary, 0.28)
  }

  if (!userSetSecondary) {
    secondary = presetDefaults?.secondary ?? secondary
  } else if (IOS_BLEND_PRESETS.has(presetId)) {
    secondary = mixHex(secondary, GLASS_UI_PREVIEW.secondary, 0.18)
  }

  if (!userSetAccent) {
    accent = presetDefaults?.accent ?? accent
  } else if (IOS_BLEND_PRESETS.has(presetId)) {
    accent = mixHex(accent, GLASS_UI_PREVIEW.accent, 0.22)
  }

  return { primary, secondary, accent }
}
