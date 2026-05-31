'use client'

import { useEffect, useState } from 'react'
import { LeftPanel } from '@/components/playground/LeftPanel'
import { CenterPanel } from '@/components/playground/CenterPanel'
import { RightPanel } from '@/components/playground/RightPanel'
import { AppBackground } from '@/components/playground/app-background'
import { TopHeader } from '@/components/playground/TopHeader'
import {
  PlaygroundMobileTabs,
  playgroundPanelClass,
  type PlaygroundMobilePanel,
} from '@/components/playground/playground-mobile-tabs'
import { usePlayground, type CenterView } from '@/lib/playground-context'
import { cn } from '@/lib/utils'

export function PlaygroundLayout({ initialView }: { initialView?: CenterView } = {}) {
  const [mobilePanel, setMobilePanel] = useState<PlaygroundMobilePanel>('preview')
  const { setView } = usePlayground()

  useEffect(() => {
    if (initialView) setView(initialView)
  }, [initialView, setView])

  return (
    <div className="relative flex h-dvh max-h-dvh w-full flex-col overflow-hidden font-sans text-foreground">
      <AppBackground />
      <TopHeader />

      <main className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:gap-3 sm:px-4 sm:py-3 lg:gap-4 lg:px-6 lg:py-4">
        <div className="order-1 shrink-0 lg:hidden sticky top-0 z-20 -mx-3 -mt-2 px-3 pt-2 pb-1 bg-background/90 backdrop-blur-sm sm:-mx-4 sm:px-4">
          <PlaygroundMobileTabs active={mobilePanel} onChange={setMobilePanel} />
        </div>

        <div className="mx-auto grid min-h-0 w-full max-w-[1800px] flex-1 grid-cols-1 gap-2 sm:gap-3 lg:grid-cols-[minmax(220px,260px)_1fr_minmax(280px,340px)] lg:gap-4 xl:grid-cols-[260px_1fr_320px]">
          <section
            aria-label="Biblioteca de presets"
            className={cn(
              'gg-glass gg-glass-inset uif-playground-panel order-2 overflow-hidden rounded-2xl lg:order-1',
              playgroundPanelClass('library', mobilePanel),
            )}
          >
            <LeftPanel />
          </section>

          <section
            aria-label="Preview and documentation"
            className={cn(
              'gg-glass gg-glass-inset uif-playground-panel order-2 min-w-0 overflow-hidden rounded-2xl max-lg:min-h-[min(52dvh,100%)] max-lg:flex-1 lg:order-2',
              playgroundPanelClass('preview', mobilePanel),
            )}
          >
            <CenterPanel />
          </section>

          <section
            aria-label="Controls and export"
            className={cn(
              'gg-glass gg-glass-inset uif-playground-panel order-2 overflow-hidden rounded-2xl lg:order-3',
              playgroundPanelClass('controls', mobilePanel),
            )}
          >
            <RightPanel />
          </section>
        </div>
      </main>
    </div>
  )
}
