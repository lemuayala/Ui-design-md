'use client'

import { BookOpen, Eye, Sliders } from 'lucide-react'
import { cn } from '@/lib/utils'

export type PlaygroundMobilePanel = 'library' | 'preview' | 'controls'

export const playgroundSegmentShell =
  'rounded-xl border border-border bg-foreground/[0.03] p-1 shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)]'

export function playgroundSegmentItem(active: boolean, className?: string) {
  return cn(
    'touch-manipulation rounded-[10px] text-[11px] font-medium transition-all duration-200',
    active
      ? 'bg-foreground/10 text-foreground shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)]'
      : 'text-muted-foreground hover:text-foreground',
    className,
  )
}

const PANELS: {
  id: PlaygroundMobilePanel
  label: string
  Icon: typeof Sliders
}[] = [
  { id: 'preview', label: 'Preview', Icon: Eye },
  { id: 'library', label: 'Library', Icon: BookOpen },
  { id: 'controls', label: 'Controls', Icon: Sliders },
]

export function PlaygroundMobileTabs({
  active,
  onChange,
}: {
  active: PlaygroundMobilePanel
  onChange: (panel: PlaygroundMobilePanel) => void
}) {
  return (
    <div
      className={cn('grid shrink-0 grid-cols-3 gap-1 lg:hidden', playgroundSegmentShell)}
      role="tablist"
      aria-label="Paneles del playground"
    >
      {PANELS.map(({ id, label, Icon }) => {
        const isActive = active === id
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(id)}
            className={playgroundSegmentItem(
              isActive,
              'flex items-center justify-center gap-1.5 px-2 py-2.5',
            )}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
            <span className="truncate">{label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function playgroundPanelClass(
  panel: PlaygroundMobilePanel,
  active: PlaygroundMobilePanel,
): string {
  return cn(
    'flex min-h-0 flex-col overflow-hidden',
    active === panel ? 'max-lg:flex max-lg:min-h-0 max-lg:flex-1' : 'max-lg:hidden',
    'lg:flex lg:flex-1',
  )
}
