import { describe, expect, it } from 'vitest'
import {
  contrastRatio,
  ensureContrastOklch,
  formatOklch,
  hexToOklch,
  hexToRgb,
  oklchToHex,
  rgbToHex,
  shiftHue,
  withAlpha,
} from '../color'

describe('lib/color — OKLch & WCAG engine', () => {
  it('converts 3-char and 6-char HEX <-> RGB accurately', () => {
    expect(hexToRgb('#fff')).toEqual({ r: 255, g: 255, b: 255 })
    expect(hexToRgb('#0a84ff')).toEqual({ r: 10, g: 132, b: 255 })
    expect(hexToRgb('invalid')).toBeNull()
    expect(rgbToHex({ r: 10, g: 132, b: 255 })).toBe('#0a84ff')
  })

  it('round-trips HEX -> OKLch -> HEX within sRGB rounding tolerance', () => {
    const samples = ['#0a84ff', '#5e6ad2', '#1db954', '#cc785c', '#09090b', '#ffffff']
    for (const hex of samples) {
      const ok = hexToOklch(hex)
      expect(ok).not.toBeNull()
      const back = oklchToHex(ok!)
      const origRgb = hexToRgb(hex)!
      const backRgb = hexToRgb(back)!
      expect(Math.abs(origRgb.r - backRgb.r)).toBeLessThanOrEqual(1)
      expect(Math.abs(origRgb.g - backRgb.g)).toBeLessThanOrEqual(1)
      expect(Math.abs(origRgb.b - backRgb.b)).toBeLessThanOrEqual(1)
    }
    expect(hexToOklch('not-a-color')).toBeNull()
  })

  it('formats OKLch CSS strings with and without alpha', () => {
    const ok = hexToOklch('#0a84ff')!
    expect(formatOklch(ok)).toMatch(/^oklch\(\d+\.\d% 0\.\d{3} \d+\.\d\)$/)
    expect(formatOklch(ok, 0.5)).toContain('/ 0.5)')
  })

  it('shifts hue while preserving valid hex output', () => {
    const shifted = shiftHue('#0a84ff', 120)
    expect(shifted).toMatch(/^#[0-9a-f]{6}$/)
    expect(shifted).not.toBe('#0a84ff')
    expect(shiftHue('invalid-hex', 45)).toBe('invalid-hex')
  })

  it('formats rgba() with clamped alpha', () => {
    expect(withAlpha('#000000', 0.4)).toBe('rgba(0,0,0,0.4)')
    expect(withAlpha('#ffffff', 2)).toBe('rgba(255,255,255,1)')
    expect(withAlpha('invalid-hex', 0.5)).toBe('invalid-hex')
  })

  it('computes WCAG 2.1 contrast ratios accurately', () => {
    expect(contrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 0)
    expect(contrastRatio('#111111', '#111111')).toBeCloseTo(1, 2)
  })

  it('auto-fixes low-contrast foregrounds in OKLch on both dark and light backgrounds', () => {
    const fixedOnDark = ensureContrastOklch('#1e293b', '#09090b', 4.5)
    expect(contrastRatio(fixedOnDark, '#09090b')).toBeGreaterThanOrEqual(4.5)

    const fixedOnLight = ensureContrastOklch('#93c5fd', '#ffffff', 4.5)
    expect(contrastRatio(fixedOnLight, '#ffffff')).toBeGreaterThanOrEqual(4.5)

    expect(ensureContrastOklch('#ffffff', '#09090b', 4.5)).toBe('#ffffff')
    expect(ensureContrastOklch('invalid-hex', '#09090b', 4.5)).toBe('invalid-hex')
  })
})
