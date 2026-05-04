'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { PRESETS, type TechStack } from './presets'
import { UI_TYPES } from './ui-types'
import type { PlaygroundState } from './prompt-generator'

interface PlaygroundContextValue {
  state: PlaygroundState
  setPreset: (id: string) => void
  setUIType: (id: string) => void
  setTechStack: (stack: TechStack) => void
  setOverride: (key: keyof PlaygroundState['overrides'], value: string) => void
  resetOverrides: () => void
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

export function PlaygroundProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlaygroundState>({
    preset: PRESETS[0],
    uiType: UI_TYPES[0],
    techStack: 'next',
    overrides: { ...defaultOverrides },
  })

  const setPreset = useCallback((id: string) => {
    const preset = PRESETS.find((p) => p.id === id)
    if (preset) {
      setState((prev) => ({ ...prev, preset, overrides: { ...defaultOverrides } }))
    }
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

  const resetOverrides = useCallback(() => {
    setState((prev) => ({ ...prev, overrides: { ...defaultOverrides } }))
  }, [])

  return (
    <PlaygroundContext.Provider
      value={{ state, setPreset, setUIType, setTechStack, setOverride, resetOverrides }}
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
