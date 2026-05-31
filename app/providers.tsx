'use client'

import type { ReactNode } from 'react'
import { ThemeProvider } from '@/components/theme-provider'
import { PlaygroundProvider } from '@/lib/playground-context'
import { Toaster } from 'sonner'
import { TooltipProvider } from '@/components/ui/tooltip'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <PlaygroundProvider>
        <TooltipProvider delayDuration={300}>
          {children}
          <Toaster
            position="top-center"
            theme="system"
            toastOptions={{
              classNames: {
                toast:
                  'rounded-2xl border border-border !bg-card/90 !backdrop-blur-xl shadow-lg !text-foreground',
                title: 'text-sm font-semibold tracking-tight text-foreground',
                description: 'text-xs text-muted-foreground leading-relaxed',
                actionButton:
                  'rounded-full bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5',
                cancelButton: 'rounded-full text-muted-foreground text-xs',
              },
            }}
          />
        </TooltipProvider>
      </PlaygroundProvider>
    </ThemeProvider>
  )
}
