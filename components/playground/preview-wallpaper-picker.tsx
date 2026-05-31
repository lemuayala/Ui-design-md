'use client'

import {
  PREVIEW_WALLPAPERS,
  wallpaperForPreset,
  type PreviewWallpaperId,
} from '@/lib/preview-stage'
import { cn } from '@/lib/utils'

export function PreviewWallpaperPicker({
  presetId,
  value,
  onChange,
}: {
  presetId: string
  value: PreviewWallpaperId | null
  onChange: (id: PreviewWallpaperId) => void
}) {
  const activeId = value ?? wallpaperForPreset(presetId)

  return (
    <div
      className="flex flex-wrap items-center gap-3"
      role="radiogroup"
      aria-label="Fondo del escenario de preview"
    >
      {(Object.keys(PREVIEW_WALLPAPERS) as PreviewWallpaperId[]).map((id) => {
        const wp = PREVIEW_WALLPAPERS[id]
        const active = id === activeId
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={wp.label}
            title={wp.label}
            onClick={() => onChange(id)}
            className={cn(
              'flex flex-col items-center gap-1 transition-all duration-200',
              'hover:scale-105',
              active && 'scale-105',
            )}
          >
            <span
              className={cn(
                'block h-8 w-8 rounded-full ring-1 ring-border transition-all duration-200',
                active && 'ring-2 ring-primary scale-110',
              )}
              style={{ background: wp.preview }}
            />
            <span
              className={cn(
                'text-[11px] leading-none transition-colors',
                active ? 'text-foreground font-semibold' : 'text-muted-foreground',
              )}
            >
              {wp.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
