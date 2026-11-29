'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react'
import { PRESETS, type TechStack } from './presets'
import { UI_TYPES } from './ui-types'
import { getBrandSystemById } from './brand-systems'
import {
  DEFAULT_BRAND,
  DEFAULT_LIVE,
  type BrandTokens,
  type DarkMode,
  type LiveParameters,
  type SpacingDensity,
} from './parameters'
import type { PlaygroundState } from './prompt-generator'
import type { WallpaperId } from '@/components/playground/Wallpaper'

export type CenterView = 'browser' | 'markdown' | 'tokens'

interface PlaygroundContextValue {
  state: PlaygroundState
  view: CenterView
  setView: (v: CenterView) => void
  wallpaper: WallpaperId
  setWallpaper: (id: WallpaperId) => void
  customWallpaper: string | null
  setCustomWallpaper: (dataUrl: string | null) => void
  shareUrl: string
  presetsOpen: boolean
  setPresetsOpen: (open: boolean) => void
  shortcutsOpen: boolean
  setShortcutsOpen: (open: boolean) => void
  setPreset: (id: string) => void
  setDesignSystem: (id: string | null) => void
  setUIType: (id: string) => void
  setTechStack: (stack: TechStack) => void
  setOverride: (key: keyof PlaygroundState['overrides'], value: string) => void
  setBrand: <K extends keyof BrandTokens>(key: K, value: BrandTokens[K]) => void
  setLive: <K extends keyof LiveParameters>(key: K, value: LiveParameters[K]) => void
  resetOverrides: () => void
  resetAll: () => void
}

const defaultOverrides: PlaygroundState['overrides'] = {
  primaryColor: '',
  secondaryColor: '',
  accentColor: '',
  borderRadius: '',
  fontHeading: '',
  fontBody: '',
}

const VALID_WALLPAPERS: WallpaperId[] = ['aurora', 'sunset', 'ocean', 'ember', 'mono', 'custom']
const PROFILE_STORAGE_KEY = 'uiforge-profile-v1'

interface StoredProfile {
  techStack?: TechStack
  brandName?: string
  contentTone?: BrandTokens['contentTone']
  iconLibrary?: BrandTokens['iconLibrary']
  brandKeywords?: string[]
  wallpaper?: Exclude<WallpaperId, 'custom'>
}

const PlaygroundContext = createContext<PlaygroundContextValue | null>(null)

export function PlaygroundProvider({
  children,
  initialView = 'browser',
}: {
  children: ReactNode
  initialView?: CenterView
}) {
  const [hydrated, setHydrated] = useState(false)
  const [state, setState] = useState<PlaygroundState>({
    preset: PRESETS[0],
    uiType: UI_TYPES[0],
    techStack: 'next',
    overrides: { ...defaultOverrides },
    brand: { ...DEFAULT_BRAND },
    live: { ...DEFAULT_LIVE },
  })
  const [view, setView] = useState<CenterView>(initialView)
  const [wallpaper, setWallpaper] = useState<WallpaperId>('aurora')
  const [customWallpaper, setCustomWallpaper] = useState<string | null>(null)
  const [presetsOpen, setPresetsOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  // Hydrate from localStorage profile + URL query params once on mount (URL takes precedence)
  useEffect(() => {
    try {
      let stored: StoredProfile = {}
      try {
        const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY)
        if (raw) stored = JSON.parse(raw) as StoredProfile
      } catch {
        /* ignore storage errors */
      }

      const sp = new URLSearchParams(window.location.search)
      const uiId = sp.get('ui')
      const presetId = sp.get('preset')
      const brandId = sp.get('brand')
      const wpId = sp.get('wp') as WallpaperId | null
      const stack = sp.get('stack') as TechStack | null
      const name = sp.get('name')
      const dm = sp.get('dm') as DarkMode | null
      const density = sp.get('density') as SpacingDensity | null
      const hue = sp.get('hue')
      const spacing = sp.get('space')
      const scale = sp.get('scale')
      const opacity = sp.get('alpha')

      if (wpId && VALID_WALLPAPERS.includes(wpId) && wpId !== 'custom') {
        setWallpaper(wpId)
      } else if (stored.wallpaper && VALID_WALLPAPERS.includes(stored.wallpaper)) {
        setWallpaper(stored.wallpaper)
      }

      setState((prev) => {
        const matchedUi = uiId ? UI_TYPES.find((u) => u.id === uiId) : undefined
        const matchedBrand = brandId ? getBrandSystemById(brandId) : null
        const matchedPreset = matchedBrand
          ? PRESETS.find((p) => p.id === matchedBrand.basePresetId)
          : presetId
            ? PRESETS.find((p) => p.id === presetId)
            : undefined

        return {
          ...prev,
          preset: matchedPreset ?? prev.preset,
          uiType: matchedUi ?? prev.uiType,
          techStack: stack ?? stored.techStack ?? prev.techStack,
          brand: {
            ...prev.brand,
            brandName: name ?? stored.brandName ?? prev.brand.brandName,
            contentTone: stored.contentTone ?? prev.brand.contentTone,
            iconLibrary: stored.iconLibrary ?? prev.brand.iconLibrary,
            brandKeywords: stored.brandKeywords ?? prev.brand.brandKeywords,
            designSystem: matchedBrand ? matchedBrand.id : prev.brand.designSystem,
            darkMode: dm ?? (matchedBrand ? matchedBrand.defaultDarkMode : prev.brand.darkMode),
            spacingDensity:
              density ?? (matchedBrand ? matchedBrand.defaultDensity : prev.brand.spacingDensity),
          },
          live: {
            hueShift: hue != null ? Number(hue) || 0 : prev.live.hueShift,
            sectionSpacing: spacing != null ? Number(spacing) || 48 : prev.live.sectionSpacing,
            fontScale: scale != null ? Number(scale) || 1 : prev.live.fontScale,
            opacityLevel: opacity != null ? Number(opacity) || 1 : prev.live.opacityLevel,
          },
        }
      })
    } catch {
      /* ignore malformed URL params */
    }
    setHydrated(true)
  }, [])

  // Persist Project Profile in localStorage
  useEffect(() => {
    if (!hydrated || typeof window === 'undefined') return
    try {
      const profile: StoredProfile = {
        techStack: state.techStack,
        brandName: state.brand.brandName,
        contentTone: state.brand.contentTone,
        iconLibrary: state.brand.iconLibrary,
        brandKeywords: state.brand.brandKeywords,
        wallpaper: wallpaper !== 'custom' ? wallpaper : undefined,
      }
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
    } catch {
      /* ignore quota errors */
    }
  }, [
    hydrated,
    state.techStack,
    state.brand.brandName,
    state.brand.contentTone,
    state.brand.iconLibrary,
    state.brand.brandKeywords,
    wallpaper,
  ])

  const queryString = useMemo(() => {
    const sp = new URLSearchParams()
    sp.set('ui', state.uiType.id)
    if (state.brand.designSystem) {
      sp.set('brand', state.brand.designSystem)
    } else {
      sp.set('preset', state.preset.id)
    }
    if (wallpaper !== 'aurora' && wallpaper !== 'custom') sp.set('wp', wallpaper)
    if (state.techStack !== 'next') sp.set('stack', state.techStack)
    if (state.brand.brandName && state.brand.brandName !== 'Acme') {
      sp.set('name', state.brand.brandName)
    }
    if (state.brand.darkMode !== 'both') sp.set('dm', state.brand.darkMode)
    if (state.brand.spacingDensity !== 'normal') sp.set('density', state.brand.spacingDensity)
    if (state.live.hueShift !== 0) sp.set('hue', String(state.live.hueShift))
    if (state.live.sectionSpacing !== 48) sp.set('space', String(state.live.sectionSpacing))
    if (state.live.fontScale !== 1) sp.set('scale', state.live.fontScale.toFixed(2))
    if (state.live.opacityLevel !== 1) sp.set('alpha', state.live.opacityLevel.toFixed(2))
    return sp.toString()
  }, [state, wallpaper])

  // Sync URL silently only inside playground routes (/play, /preview, /generator)
  useEffect(() => {
    if (!hydrated || typeof window === 'undefined') return
    const path = window.location.pathname
    if (path === '/play' || path === '/preview' || path === '/generator') {
      const nextUrl = `${path}?${queryString}`
      window.history.replaceState(null, '', nextUrl)
    }
  }, [hydrated, queryString])

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return ''
    return `${window.location.origin}/play?${queryString}`
  }, [queryString])

  const setPreset = useCallback((id: string) => {
    const preset = PRESETS.find((p) => p.id === id)
    if (preset) {
      setState((prev) => ({
        ...prev,
        preset,
        overrides: { ...defaultOverrides },
        brand: {
          ...prev.brand,
          designSystem: null,
        },
        live: { ...DEFAULT_LIVE },
      }))
    }
  }, [])

  const setDesignSystem = useCallback((id: string | null) => {
    if (!id) {
      setState((prev) => ({
        ...prev,
        overrides: { ...defaultOverrides },
        brand: {
          ...prev.brand,
          designSystem: null,
          darkMode: 'both',
          spacingDensity: 'normal',
        },
      }))
      return
    }
    const sys = getBrandSystemById(id)
    if (!sys) return
    const basePreset = PRESETS.find((p) => p.id === sys.basePresetId)
    setState((prev) => ({
      ...prev,
      preset: basePreset ?? prev.preset,
      overrides: { ...defaultOverrides },
      brand: {
        ...prev.brand,
        designSystem: sys.id,
        darkMode: sys.defaultDarkMode,
        spacingDensity: sys.defaultDensity,
      },
      live: { ...DEFAULT_LIVE },
    }))
  }, [])

  const setUIType = useCallback((id: string) => {
    const uiType = UI_TYPES.find((u) => u.id === id)
    if (uiType) setState((prev) => ({ ...prev, uiType }))
  }, [])

  const setTechStack = useCallback((techStack: TechStack) => {
    setState((prev) => ({ ...prev, techStack }))
  }, [])

  const setOverride = useCallback(
    (key: keyof PlaygroundState['overrides'], value: string) => {
      setState((prev) => ({ ...prev, overrides: { ...prev.overrides, [key]: value } }))
    },
    [],
  )

  const setBrand = useCallback(
    <K extends keyof BrandTokens>(key: K, value: BrandTokens[K]) => {
      setState((prev) => ({ ...prev, brand: { ...prev.brand, [key]: value } }))
    },
    [],
  )

  const setLive = useCallback(
    <K extends keyof LiveParameters>(key: K, value: LiveParameters[K]) => {
      setState((prev) => ({ ...prev, live: { ...prev.live, [key]: value } }))
    },
    [],
  )

  const resetOverrides = useCallback(() => {
    setState((prev) => ({ ...prev, overrides: { ...defaultOverrides } }))
  }, [])

  const resetAll = useCallback(() => {
    setState((prev) => ({
      ...prev,
      overrides: { ...defaultOverrides },
      brand: { ...DEFAULT_BRAND },
      live: { ...DEFAULT_LIVE },
    }))
  }, [])

  return (
    <PlaygroundContext.Provider
      value={{
        state,
        view,
        setView,
        wallpaper,
        setWallpaper,
        customWallpaper,
        setCustomWallpaper,
        shareUrl,
        presetsOpen,
        setPresetsOpen,
        shortcutsOpen,
        setShortcutsOpen,
        setPreset,
        setDesignSystem,
        setUIType,
        setTechStack,
        setOverride,
        setBrand,
        setLive,
        resetOverrides,
        resetAll,
      }}
    >
      {children}
    </PlaygroundContext.Provider>
  )
}

export function usePlayground() {
  const ctx = useContext(PlaygroundContext)
  if (!ctx) throw new Error('usePlayground must be used within PlaygroundProvider')
  return ctx
}
