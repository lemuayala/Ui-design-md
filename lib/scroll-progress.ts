export type ScrollSceneMode = 'hero' | 'sticky' | 'through'

export const SCROLL_SCENE_FINAL: Record<ScrollSceneMode, number> = {
  hero: 0,
  sticky: 1,
  through: 0.5,
}

export interface ScrollMetrics {
  scrollY: number
  viewportHeight: number
  top: number
  height: number
}

export function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n))
}

export function scrollProgress(mode: ScrollSceneMode, m: ScrollMetrics): number {
  const vh = Math.max(1, m.viewportHeight)
  switch (mode) {
    case 'hero':
      return clamp01(m.scrollY / (vh * 0.9))
    case 'sticky':
      return clamp01(-m.top / Math.max(1, m.height - vh))
    case 'through':
      return clamp01((vh - m.top) / (vh + m.height))
  }
}

export function segment(p: number, start: number, end: number): number {
  return clamp01((p - start) / Math.max(1e-6, end - start))
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function isMobileViewport(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(max-width: 767px)').matches
}
