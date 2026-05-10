import type {
  AnimationLevel,
  ContentTone,
  DarkMode,
  IconLibrary,
  SpacingDensity,
} from './parameters'

export type ParameterControlKey =
  | 'brand_name'
  | 'preset'
  | 'ui_type'
  | 'tech_stack'
  | 'primary_color'
  | 'secondary_color'
  | 'accent_color'
  | 'border_radius'
  | 'heading_font'
  | 'body_font'
  | 'spacing_density'
  | 'dark_mode'
  | 'animation_level'
  | 'content_tone'
  | 'brand_keywords'
  | 'primary_icon_library'
  | 'design_system'
  | 'hue_shift'
  | 'section_spacing'
  | 'font_scale'
  | 'opacity_level'

export type ParameterControlValue =
  | string
  | number
  | string[]
  | SpacingDensity
  | DarkMode
  | AnimationLevel
  | ContentTone
  | IconLibrary

export interface ParameterValues {
  brand_name: string
  preset: string
  ui_type: string
  tech_stack: string
  primary_color: string
  secondary_color: string
  accent_color: string
  border_radius: string
  heading_font: string
  body_font: string
  spacing_density: SpacingDensity
  dark_mode: DarkMode
  animation_level: AnimationLevel
  content_tone: ContentTone
  brand_keywords: string[]
  primary_icon_library: IconLibrary
  design_system: string
  hue_shift: number
  section_spacing: number
  font_scale: number
  opacity_level: number
}
