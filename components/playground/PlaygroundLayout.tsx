'use client'

import { useEffect, useState } from 'react'
import { LeftPanel } from '@/components/playground/LeftPanel'
import { CenterPanel } from '@/components/playground/CenterPanel'
import { RightPanel } from '@/components/playground/RightPanel'
import { PanelLeftOpen, PanelRightOpen, X } from 'lucide-react'
import { TopHeader } from '@/components/playground/TopHeader'
import { usePlayground, type CenterView } from '@/lib/playground-context'

export function PlaygroundLayout({ initialView }: { initialView?: CenterView } = {}) {
  const [mobilePanel, setMobilePanel] = useState<'left' | 'right' | null>(null)
  const { setView } = usePlayground()

  useEffect(() => {
    if (initialView) setView(initialView)
  }, [initialView, setView])

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden text-foreground font-sans">
      <TopHeader />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <div className="hidden lg:flex lg:w-[230px] xl:w-[260px] shrink-0 flex-col h-full">
          <LeftPanel />
        </div>

        {mobilePanel === 'left' && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div className="w-[260px] h-full flex flex-col shadow-2xl">
              <LeftPanel />
            </div>
            <button
              type="button"
              className="flex-1 bg-background/60 backdrop-blur-sm"
              onClick={() => setMobilePanel(null)}
              aria-label="Cerrar panel"
            />
          </div>
        )}

        <div className="flex-1 min-w-0 flex flex-col h-full relative">
          <div className="lg:hidden flex items-center justify-between px-3 py-2 glass-header border-b border-panel-border shrink-0">
            <button
              type="button"
              onClick={() => setMobilePanel(mobilePanel === 'left' ? null : 'left')}
              className="p-2 rounded-lg hover:bg-white/[0.06] text-muted-foreground hover:text-foreground transition-colors focus-ring"
              aria-label="Abrir panel de presets"
            >
              {mobilePanel === 'left' ? <X className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
            <span className="text-xs font-semibold text-muted-foreground">UIForge</span>
            <button
              type="button"
              onClick={() => setMobilePanel(mobilePanel === 'right' ? null : 'right')}
              className="p-2 rounded-lg hover:bg-white/[0.06] text-muted-foreground hover:text-foreground transition-colors focus-ring"
              aria-label="Abrir panel de controles"
            >
              {mobilePanel === 'right' ? <X className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex-1 min-h-0">
            <CenterPanel />
          </div>
        </div>

        <div className="hidden lg:flex lg:w-[300px] xl:w-[320px] shrink-0 flex-col h-full">
          <RightPanel />
        </div>

        {mobilePanel === 'right' && (
          <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
            <button
              type="button"
              className="flex-1 bg-background/60 backdrop-blur-sm"
              onClick={() => setMobilePanel(null)}
              aria-label="Cerrar panel"
            />
            <div className="w-[300px] h-full flex flex-col shadow-2xl">
              <RightPanel />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
