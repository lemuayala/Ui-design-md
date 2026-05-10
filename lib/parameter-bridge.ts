import type { PlaygroundState } from './prompt-generator'
import type { TechStack } from './presets'
import type { BrandTokens, LiveParameters } from './parameters'
import type { ParameterControlKey, ParameterControlValue, ParameterValues } from './parameter-values'

export function playgroundToParameterValues(state: PlaygroundState): ParameterValues {
  const { preset, uiType, techStack, overrides, brand, live } = state
  const palette = preset.palette
  return {
    brand_name: brand.brandName,
    preset: preset.id,
    ui_type: uiType.id,
    tech_stack: techStack,
    primary_color: overrides.primaryColor || palette.primary,
    secondary_color: overrides.secondaryColor || palette.secondary,
    accent_color: overrides.accentColor || palette.accent,
    border_radius: overrides.borderRadius || brand.borderRadius || preset.borderRadius,
    heading_font: overrides.fontHeading || brand.headingFont || preset.fonts.heading,
    body_font: overrides.fontBody || brand.bodyFont || preset.fonts.body,
    spacing_density: brand.spacingDensity,
    dark_mode: brand.darkMode,
    animation_level: brand.animationLevel,
    content_tone: brand.contentTone,
    brand_keywords: [...brand.brandKeywords],
    primary_icon_library: brand.iconLibrary,
    design_system: brand.designSystem ?? '',
    hue_shift: live.hueShift,
    section_spacing: live.sectionSpacing,
    font_scale: live.fontScale,
    opacity_level: live.opacityLevel,
  }
}

export interface PlaygroundSetters {
  setPreset: (id: string) => void
  setUIType: (id: string) => void
  setTechStack: (s: TechStack) => void
  setOverride: (key: keyof PlaygroundState['overrides'], value: string) => void
  setBrand: <K extends keyof BrandTokens>(key: K, value: BrandTokens[K]) => void
  setLive: <K extends keyof LiveParameters>(key: K, value: LiveParameters[K]) => void
}

export function handleParameterChange(
  setters: PlaygroundSetters,
  key: ParameterControlKey,
  value: ParameterControlValue,
): void {
  switch (key) {
    case 'brand_name':
      setters.setBrand('brandName', String(value))
      break
    case 'preset':
      setters.setPreset(String(value))
      break
    case 'ui_type':
      setters.setUIType(String(value))
      break
    case 'tech_stack':
      setters.setTechStack(String(value) as TechStack)
      break
    case 'primary_color':
      setters.setOverride('primaryColor', String(value))
      break
    case 'secondary_color':
      setters.setOverride('secondaryColor', String(value))
      break
    case 'accent_color':
      setters.setOverride('accentColor', String(value))
      break
    case 'border_radius':
      setters.setOverride('borderRadius', String(value))
      break
    case 'heading_font':
      setters.setOverride('fontHeading', String(value))
      break
    case 'body_font':
      setters.setOverride('fontBody', String(value))
      break
    case 'spacing_density':
      setters.setBrand('spacingDensity', value as BrandTokens['spacingDensity'])
      break
    case 'dark_mode':
      setters.setBrand('darkMode', value as BrandTokens['darkMode'])
      break
    case 'animation_level':
      setters.setBrand('animationLevel', value as BrandTokens['animationLevel'])
      break
    case 'content_tone':
      setters.setBrand('contentTone', value as BrandTokens['contentTone'])
      break
    case 'brand_keywords':
      setters.setBrand('brandKeywords', value as string[])
      break
    case 'primary_icon_library':
      setters.setBrand('iconLibrary', value as BrandTokens['iconLibrary'])
      break
    case 'design_system': {
      const v = String(value).trim()
      setters.setBrand('designSystem', v === '' ? null : v)
      break
    }
    case 'hue_shift':
      setters.setLive('hueShift', Number(value))
      break
    case 'section_spacing':
      setters.setLive('sectionSpacing', Number(value))
      break
    case 'font_scale':
      setters.setLive('fontScale', Number(value))
      break
    case 'opacity_level':
      setters.setLive('opacityLevel', Number(value))
      break
    default: {
      const _exhaustive: never = key
      void _exhaustive
    }
  }
}
