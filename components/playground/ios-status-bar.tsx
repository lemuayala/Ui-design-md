'use client'

import { Battery, Signal, Wifi } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PreviewDeviceFrame } from '@/lib/device-frame'

export function IosStatusBar({
  frame,
  className,
}: {
  frame: Exclude<PreviewDeviceFrame, 'full'>
  className?: string
}) {
  const isIpad = frame === 'ipad'

  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between font-semibold text-white/95 mix-blend-luminosity',
        isIpad ? 'h-6 px-6 text-[10px]' : 'h-11 px-7 text-[11px]',
        className,
      )}
      aria-hidden
    >
      <span className="tabular-nums">{isIpad ? '9:41 AM' : '9:41'}</span>
      <div className="flex items-center gap-1.5">
        {!isIpad && <Signal className="h-3 w-3 opacity-90" strokeWidth={2.5} />}
        <Wifi className="h-3 w-3 opacity-90" strokeWidth={2.5} />
        <Battery className="h-4 w-4 opacity-90" strokeWidth={2.5} />
      </div>
    </div>
  )
}
