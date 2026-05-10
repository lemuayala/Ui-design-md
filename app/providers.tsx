'use client'

import type { ReactNode } from 'react'
import { PlaygroundProvider } from '@/lib/playground-context'

export function Providers({ children }: { children: ReactNode }) {
  return <PlaygroundProvider>{children}</PlaygroundProvider>
}
