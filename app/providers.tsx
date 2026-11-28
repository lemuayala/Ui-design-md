'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { PlaygroundProvider } from '@/lib/playground-context'

type AppTheme = 'light' | 'dark'

interface AppThemeContextValue {
  theme: AppTheme
  toggleTheme: () => void
}

const AppThemeContext = createContext<AppThemeContextValue>({
  theme: 'dark',
  toggleTheme: () => {},
})

export function useAppTheme() {
  return useContext(AppThemeContext)
}

export function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<AppTheme>('dark')

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('uiforge-shell-theme')
      const initial: AppTheme = saved === 'light' ? 'light' : 'dark'
      setTheme(initial)
      document.documentElement.classList.toggle('dark', initial === 'dark')
    } catch {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: AppTheme = prev === 'dark' ? 'light' : 'dark'
      document.documentElement.classList.toggle('dark', next === 'dark')
      try {
        window.localStorage.setItem('uiforge-shell-theme', next)
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  return (
    <AppThemeContext.Provider value={{ theme, toggleTheme }}>
      <PlaygroundProvider>{children}</PlaygroundProvider>
    </AppThemeContext.Provider>
  )
}
