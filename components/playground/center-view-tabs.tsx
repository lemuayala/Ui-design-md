'use client'

import { FileCode2, Globe, Palette } from 'lucide-react'
import { usePlayground, type CenterView } from '@/lib/playground-context'
import { playgroundSegmentItem, playgroundSegmentShell } from './playground-mobile-tabs'
import { cn } from '@/lib/utils'

const VIEWS: {
  id: CenterView
  label: string
  Icon: typeof Globe
}[] = [
  { id: 'browser', label: 'Browser', Icon: Globe },
  { id: 'markdown', label: 'DESIGN.md', Icon: FileCode2 },
  { id: 'tokens', label: 'Tokens', Icon: Palette },
]

/** Center panel view selector — visible on mobile (desktop header is hidden). */
export function CenterViewTabs({ className }: { className?: string }) {
  const { view, setView } = usePlayground()

  return (
    <div
      className={cn('grid shrink-0 grid-cols-3 gap-1 lg:hidden', playgroundSegmentShell, className)}
      role="tablist"
      aria-label="Vista del panel central"
    >
      {VIEWS.map(({ id, label, Icon }) => {
        const active = view === id
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setView(id)}
            className={playgroundSegmentItem(
              active,
              'flex items-center justify-center gap-1 px-1.5 py-2',
            )}
          >
            <Icon className="h-3 w-3 shrink-0" strokeWidth={2.2} />
            <span className="truncate text-[11px]">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
