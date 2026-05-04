'use client'

import { useState } from 'react'
import { PlaygroundProvider } from '@/lib/playground-context'
import { LeftPanel } from '@/components/playground/LeftPanel'
import { CenterPanel } from '@/components/playground/CenterPanel'
import { RightPanel } from '@/components/playground/RightPanel'
import { PanelLeftOpen, PanelRightOpen, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TopHeader } from '@/components/playground/TopHeader'

export default function UIForgePage() {
  // On mobile, only one panel is visible at a time
  const [mobilePanel, setMobilePanel] = useState<'left' | 'right' | null>(null)

  return (
    <PlaygroundProvider>
      <div className="flex flex-col h-screen w-screen overflow-hidden bg-background text-foreground font-sans">
        <TopHeader />
        {/* ── Three-panel row ── */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* ── Left panel ── */}
        {/* Desktop: always visible */}
        <div className="hidden lg:flex lg:w-[220px] xl:w-[240px] shrink-0 flex-col h-full">
          <LeftPanel />
        </div>

        {/* Mobile: drawer overlay */}
        {mobilePanel === 'left' && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div className="w-[260px] h-full flex flex-col shadow-2xl">
              <LeftPanel />
            </div>
            <button
              className="flex-1 bg-background/60 backdrop-blur-sm"
              onClick={() => setMobilePanel(null)}
              aria-label="Close panel"
            />
          </div>
        )}

        {/* ── Center panel ── */}
        <div className="flex-1 min-w-0 flex flex-col h-full relative">
          {/* Mobile toolbar */}
          <div className="lg:hidden flex items-center justify-between px-3 py-2 bg-panel-header border-b border-panel-border shrink-0">
            <button
              onClick={() => setMobilePanel(mobilePanel === 'left' ? null : 'left')}
              className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle preset panel"
            >
              {mobilePanel === 'left' ? <X className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>
            <span className="text-xs font-semibold text-muted-foreground">UIForge</span>
            <button
              onClick={() => setMobilePanel(mobilePanel === 'right' ? null : 'right')}
              className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle customizer panel"
            >
              {mobilePanel === 'right' ? <X className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex-1 min-h-0">
            <CenterPanel />
          </div>
        </div>

        {/* ── Right panel ── */}
        {/* Desktop: always visible */}
        <div className="hidden lg:flex lg:w-[280px] xl:w-[300px] shrink-0 flex-col h-full">
          <RightPanel />
        </div>

        {/* Mobile: drawer overlay */}
        {mobilePanel === 'right' && (
          <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
            <button
              className="flex-1 bg-background/60 backdrop-blur-sm"
              onClick={() => setMobilePanel(null)}
              aria-label="Close panel"
            />
            <div className="w-[280px] h-full flex flex-col shadow-2xl">
              <RightPanel />
            </div>
          </div>
        )}
        </div>{/* end three-panel row */}
      </div>
    </PlaygroundProvider>
  )
}
