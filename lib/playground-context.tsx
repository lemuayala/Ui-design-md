'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { PRESETS, type TechStack } from './presets'
import { UI_TYPES } from './ui-types'
import { getBrandSystemById } from './brand-systems'
import {
  DEFAULT_BRAND,
  DEFAULT_LIVE,
  type BrandTokens,
  type LiveParameters,
} from './parameters'
import type { PlaygroundState } from './prompt-generator'

export type CenterView = 'browser' | 'markdown' | 'tokens'

interface PlaygroundContextValue {
  state: PlaygroundState
  view: CenterView
  setView: (v: CenterView) => void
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

const PlaygroundContext = createContext<PlaygroundContextValue | null>(null)

export function PlaygroundProvider({
  children,
  initialView = 'browser',
}: {
  children: ReactNode
  initialView?: CenterView
}) {
  const [state, setState] = useState<PlaygroundState>({
    preset: PRESETS[0],
    uiType: UI_TYPES[0],
    techStack: 'next',
    overrides: { ...defaultOverrides },
    brand: { ...DEFAULT_BRAND },
    live: { ...DEFAULT_LIVE },
  })
  const [view, setView] = useState<CenterView>(initialView)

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
