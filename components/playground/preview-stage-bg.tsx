'use client'

import {
  wallpaperForPreset,
  PREVIEW_WALLPAPERS,
  type PreviewWallpaperId,
} from '@/lib/preview-stage'
import { cn } from '@/lib/utils'

/**
 * Preview stage background (behind the device frame), aligned with Glass UI.
 */
export function PreviewStageBg({
  presetId,
  wallpaperId,
  className,
}: {
  presetId: string
  wallpaperId?: PreviewWallpaperId | null
  className?: string
}) {
  const id = wallpaperId ?? wallpaperForPreset(presetId)
  const wp = PREVIEW_WALLPAPERS[id]

  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0', className)}>
      <div
        className="absolute inset-0 opacity-90 transition-[background] duration-700 dark:opacity-100"
        style={{ background: wp.bg }}
      />
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage:
            'linear-gradient(to right, color-mix(in oklch, var(--foreground) 5%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 5%, transparent) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, #000 35%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, #000 35%, transparent 78%)',
        }}
      />
    </div>
  )
}
