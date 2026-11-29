// ─────────────────────────────────────────────────────────────────────────────
//  color.ts
//  Helpers de color sin dependencias externas.
//   - hexToRgb / rgbToHex
//   - rgbToOklch (aproximación CSS color-4)
//   - shiftHue: rota matiz preservando L y C
// ─────────────────────────────────────────────────────────────────────────────

export interface RGB { r: number; g: number; b: number }
export interface Oklch { L: number; C: number; h: number }

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n))

export function hexToRgb(hex: string): RGB | null {
  const m = hex.replace('#', '').match(/^([0-9a-f]{3}|[0-9a-f]{6})$/i)
  if (!m) return null
  let h = m[0]
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  const num = parseInt(h, 16)
  return {
    r: (num >> 16) & 0xff,
    g: (num >> 8) & 0xff,
    b: num & 0xff,
  }
}

export function rgbToHex({ r, g, b }: RGB): string {
  const to = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0')
  return `#${to(r)}${to(g)}${to(b)}`
}

// sRGB -> linear
function srgbToLinear(c: number): number {
  const x = c / 255
  return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)
}

// linear -> sRGB
function linearToSrgb(c: number): number {
  const x = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055
  return clamp(x * 255, 0, 255)
}

// Linear sRGB -> OKLab (Björn Ottosson)
function linearRgbToOklab(r: number, g: number, b: number) {
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
  const l_ = Math.cbrt(l), m_ = Math.cbrt(m), s_ = Math.cbrt(s)
  return {
    L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  }
}

function oklabToLinearRgb(L: number, a: number, b: number) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b
  const s_ = L - 0.0894841775 * a - 1.291485548 * b
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3
  return {
    r: 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  }
}

export function rgbToOklch({ r, g, b }: RGB): Oklch {
  const lr = srgbToLinear(r), lg = srgbToLinear(g), lb = srgbToLinear(b)
  const lab = linearRgbToOklab(lr, lg, lb)
  const C = Math.sqrt(lab.a ** 2 + lab.b ** 2)
  let h = (Math.atan2(lab.b, lab.a) * 180) / Math.PI
  if (h < 0) h += 360
  return { L: lab.L, C, h }
}

export function oklchToRgb({ L, C, h }: Oklch): RGB {
  const a = C * Math.cos((h * Math.PI) / 180)
  const b = C * Math.sin((h * Math.PI) / 180)
  const lin = oklabToLinearRgb(L, a, b)
  return {
    r: linearToSrgb(lin.r),
    g: linearToSrgb(lin.g),
    b: linearToSrgb(lin.b),
  }
}

export function hexToOklch(hex: string): Oklch | null {
  const rgb = hexToRgb(hex)
  return rgb ? rgbToOklch(rgb) : null
}

export function oklchToHex(ok: Oklch): string {
  return rgbToHex(oklchToRgb(ok))
}

export function formatOklch({ L, C, h }: Oklch, alpha = 1): string {
  const Lp = (L * 100).toFixed(1) + '%'
  const Cs = C.toFixed(3)
  const hs = h.toFixed(1)
  return alpha < 1
    ? `oklch(${Lp} ${Cs} ${hs} / ${alpha})`
    : `oklch(${Lp} ${Cs} ${hs})`
}

/** Shift hue by `delta` degrees, preserving L and C. */
export function shiftHue(hex: string, delta: number): string {
  const ok = hexToOklch(hex)
  if (!ok) return hex
  const h = ((ok.h + delta) % 360 + 360) % 360
  return oklchToHex({ ...ok, h })
}

/** Adjust alpha for any hex color, returning rgba(). */
export function withAlpha(hex: string, alpha: number): string {
  const rgb = hexToRgb(hex)
  if (!rgb) return hex
  return `rgba(${Math.round(rgb.r)},${Math.round(rgb.g)},${Math.round(rgb.b)},${clamp(alpha, 0, 1)})`
}

/** WCAG contrast ratio between two HEX colors. */
export function contrastRatio(hex1: string, hex2: string): number {
  const lum = (hex: string) => {
    const rgb = hexToRgb(hex)
    if (!rgb) return 0
    const r = srgbToLinear(rgb.r)
    const g = srgbToLinear(rgb.g)
    const b = srgbToLinear(rgb.b)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const L1 = lum(hex1), L2 = lum(hex2)
  const [hi, lo] = L1 > L2 ? [L1, L2] : [L2, L1]
  return (hi + 0.05) / (lo + 0.05)
}

/**
 * Adjusts `fgHex` lightness in OKLch by the minimum perceptual amount needed
 * to reach `minRatio` (default 4.5:1 WCAG AA) against `bgHex`, preserving hue.
 */
export function ensureContrastOklch(
  fgHex: string,
  bgHex: string,
  minRatio = 4.5,
): string {
  if (!hexToRgb(fgHex) || !hexToRgb(bgHex)) return fgHex
  if (contrastRatio(fgHex, bgHex) >= minRatio) return fgHex

  const ok = hexToOklch(fgHex)
  if (!ok) return fgHex

  const whiteContrast = contrastRatio('#ffffff', bgHex)
  const blackContrast = contrastRatio('#000000', bgHex)
  const goLighter = whiteContrast >= blackContrast

  const candidateAt = (t: number): string => {
    const targetL = goLighter
      ? ok.L + (0.985 - ok.L) * t
      : ok.L + (0.02 - ok.L) * t
    const chromaFade = t > 0.65 ? 1 - ((t - 0.65) / 0.35) * 0.75 : 1
    return oklchToHex({
      L: clamp(targetL, 0.01, 0.99),
      C: ok.C * chromaFade,
      h: ok.h,
    })
  }

  let lo = 0
  let hi = 1
  let best = goLighter ? '#ffffff' : '#09090b'

  for (let i = 0; i < 22; i++) {
    const mid = (lo + hi) / 2
    const hex = candidateAt(mid)
    if (contrastRatio(hex, bgHex) >= minRatio) {
      best = hex
      hi = mid
    } else {
      lo = mid
    }
  }

  return best
}
