import { describe, expect, it } from 'vitest'
import { PRESETS } from '../presets'
import { BRAND_SYSTEMS, getBrandSystemById } from '../brand-systems'
import { UI_TYPES } from '../ui-types'
import { DEFAULT_BRAND, DEFAULT_LIVE } from '../parameters'
import {
  generatePrompt,
  generateShortPrompt,
  resolveTokens,
  type PlaygroundState,
} from '../prompt-generator'
import {
  buildCssVars,
  buildTailwindV4Theme,
  buildW3cTokensJson,
} from '../token-exports'
import { buildPreviewHTML } from '../preview-html'
import { dictionaries } from '../i18n/dictionaries'
import { parseMarkedWords } from '../marked-words'
import { segment, scrollProgress, isMobileViewport, prefersReducedMotion } from '../scroll-progress'
import { rootMetadata, siteJsonLd, PLAY_METADATA } from '../seo'

function makeState(partial?: Partial<PlaygroundState>): PlaygroundState {
  return {
    preset: PRESETS[0],
    uiType: UI_TYPES[0],
    techStack: 'next',
    overrides: {
      primaryColor: '',
      secondaryColor: '',
      accentColor: '',
      borderRadius: '',
      fontHeading: '',
      fontBody: '',
    },
    brand: { ...DEFAULT_BRAND },
    live: { ...DEFAULT_LIVE },
    ...partial,
  }
}

describe('UIForge core design system compiler', () => {
  it('validates all 9 presets and 24 brand systems have valid hex colors', () => {
    expect(PRESETS.length).toBe(9)
    expect(BRAND_SYSTEMS.length).toBeGreaterThanOrEqual(24)

    for (const b of BRAND_SYSTEMS) {
      expect(getBrandSystemById(b.id)?.name).toBe(b.name)
      expect(b.palette.primary).toMatch(/^#[0-9a-fA-F]{6}$/)
      expect(b.palette.background).toMatch(/^#[0-9a-fA-F]{6}$/)
      expect(b.rules.length).toBeGreaterThanOrEqual(3)
    }
    expect(getBrandSystemById('non-existent')).toBeNull()
  })

  it('resolves token priority: overrides > brandSystem > preset + live parameters', () => {
    const linear = getBrandSystemById('linear')!
    const withBrand = resolveTokens(
      makeState({
        brand: { ...DEFAULT_BRAND, designSystem: 'linear', spacingDensity: 'compact' },
      }),
    )
    expect(withBrand.primary.toLowerCase()).toBe(linear.palette.primary.toLowerCase())
    expect(withBrand.baseUnit).toBe(4)

    const spaciousLight = resolveTokens(
      makeState({
        brand: { ...DEFAULT_BRAND, designSystem: 'linear', spacingDensity: 'spacious', darkMode: 'false' },
      }),
    )
    expect(spaciousLight.baseUnit).toBe(12)

    const withOverride = resolveTokens(
      makeState({
        brand: { ...DEFAULT_BRAND, designSystem: 'linear' },
        overrides: {
          primaryColor: '#ff3366',
          secondaryColor: '#112233',
          accentColor: '#445566',
          borderRadius: '20px',
          fontHeading: 'Geist, sans-serif',
          fontBody: 'Inter, sans-serif',
        },
        live: { ...DEFAULT_LIVE, hueShift: 30, fontScale: 1.15 },
      }),
    )
    expect(withOverride.radius).toBe('20px')
    expect(withOverride.fontScale).toBe(1.15)
    expect(withOverride.primary).not.toBe('#ff3366')
  })

  it('generates a complete 9-section DESIGN.md across presets and stacks', () => {
    for (const preset of PRESETS) {
      const state = makeState({
        preset,
        techStack: preset.id === 'neobrutalism' ? 'vue' : preset.id === 'minimalist' ? 'svelte' : 'next',
        brand: { ...DEFAULT_BRAND, brandName: 'Nebula', darkMode: 'both', contentTone: 'technical' },
      })
      const md = generatePrompt(state)
      for (let s = 1; s <= 9; s++) {
        expect(md).toContain(`## ${s}.`)
      }
      if (preset.id === 'glassmorphism') {
        expect(md).toContain('@lemuayala/glass-ui-core')
      }
    }

    const short = generateShortPrompt(makeState({ brand: { ...DEFAULT_BRAND, brandName: 'Nebula' } }))
    expect(short).toContain('Nebula')
  })

  it('exports CSS :root, Tailwind v4 @theme, and valid W3C Design Tokens JSON', () => {
    const tokens = resolveTokens(
      makeState({
        brand: { ...DEFAULT_BRAND, designSystem: 'stripe', darkMode: 'both' },
      }),
    )
    const css = buildCssVars('StripeApp', 'both', tokens)
    expect(css).toContain('--color-primary:')
    expect(css).toContain('[data-theme="dark"]')

    const darkLinearTokens = resolveTokens(
      makeState({
        brand: { ...DEFAULT_BRAND, designSystem: 'linear', darkMode: 'both' },
      }),
    )
    expect(buildCssVars('LinearApp', 'both', darkLinearTokens)).toContain('[data-theme="light"]')
    expect(buildCssVars('LinearApp', 'true', darkLinearTokens)).not.toContain('[data-theme=')

    const glassTokens = resolveTokens(
      makeState({
        preset: PRESETS.find((p) => p.id === 'glassmorphism')!,
        brand: { ...DEFAULT_BRAND, darkMode: 'false' },
      }),
    )
    expect(buildW3cTokensJson('GlassApp', glassTokens)).toContain('designtokens.org')

    const tw4 = buildTailwindV4Theme('StripeApp', 'both', tokens)
    expect(tw4).toContain('@import "tailwindcss";')
    expect(tw4).toContain('@theme inline {')

    const w3cRaw = buildW3cTokensJson('StripeApp', tokens)
    const parsed = JSON.parse(w3cRaw)
    expect(parsed.$schema).toContain('designtokens.org')
    expect(parsed.color.primary.$type).toBe('color')
    expect(parsed.color.primary.$extensions.oklch).toContain('oklch(')
  })

  it('renders deterministic responsive HTML across all 8 UI archetypes without @import in <style> or unnamed inputs', () => {
    expect(UI_TYPES.length).toBe(8)
    for (const uiType of UI_TYPES) {
      const html = buildPreviewHTML(makeState({ uiType }), 'linear-gradient(#000, #111)')
      expect(html).toContain('<!DOCTYPE html>')
      expect(html).toContain('--font-scale:')
      expect(html).toContain('uf-card')
      expect(html).not.toContain('@import')

      const doc = new DOMParser().parseFromString(html, 'text/html')
      const fields = doc.querySelectorAll('input, select, textarea')
      fields.forEach((el) => {
        const hasIdOrName = Boolean(el.getAttribute('id') || el.getAttribute('name'))
        expect(hasIdOrName).toBe(true)
      })
    }
  })

  it('maintains 100% key parity between EN and ES dictionaries', () => {
    const enKeys = Object.keys(dictionaries.en).sort()
    const esKeys = Object.keys(dictionaries.es).sort()
    expect(esKeys).toEqual(enKeys)
  })

  it('parses marked accent words and computes scroll segments & SEO metadata', () => {
    const words = parseMarkedWords('Design *systems* ready')
    expect(words).toEqual([
      { text: 'Design', key: false },
      { text: 'systems', key: true },
      { text: 'ready', key: false },
    ])

    expect(segment(0.2, 0.4, 0.8)).toBe(0)
    expect(segment(0.6, 0.4, 0.8)).toBeCloseTo(0.5)
    expect(segment(1, 0.4, 0.8)).toBe(1)

    expect(
      scrollProgress('hero', { scrollY: 90, viewportHeight: 200, top: -90, height: 600 }),
    ).toBeCloseTo(0.5)
    expect(
      scrollProgress('sticky', { scrollY: 200, viewportHeight: 200, top: -100, height: 400 }),
    ).toBeCloseTo(0.5)
    expect(
      scrollProgress('through', { scrollY: 100, viewportHeight: 200, top: 100, height: 200 }),
    ).toBeCloseTo(0.25)

    expect(typeof prefersReducedMotion()).toBe('boolean')
    expect(typeof isMobileViewport()).toBe('boolean')

    expect(siteJsonLd()['@type']).toBe('WebApplication')
    expect(rootMetadata().title).toBeDefined()
    expect(PLAY_METADATA.title).toBe('Playground')
  })
})
