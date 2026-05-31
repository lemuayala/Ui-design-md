'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { buildPreviewHTML } from '@/lib/preview-html'
import { PreviewStageBg } from '@/components/playground/preview-stage-bg'
import { PreviewWallpaperPicker } from '@/components/playground/preview-wallpaper-picker'
import { IosStatusBar } from '@/components/playground/ios-status-bar'
import { ViewChrome } from '@/components/playground/view-chrome'
import {
  PREVIEW_DEVICE_FRAMES,
  safeInsetsForFrame,
  type PreviewDeviceFrame,
} from '@/lib/device-frame'
import { prefersReducedMotion } from '@/lib/preview-motion'
import { usePlaygroundMobile } from '@/hooks/use-playground-mobile'
import {
  wallpaperForPreset,
  type PreviewWallpaperId,
} from '@/lib/preview-stage'
import { cn } from '@/lib/utils'
import { Monitor, Tablet, Smartphone, ExternalLink, RefreshCw, Loader } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

const FRAME_OPTIONS: {
  id: PreviewDeviceFrame
  label: string
  Icon: typeof Smartphone
}[] = [
  { id: 'iphone', label: 'iPhone', Icon: Smartphone },
  { id: 'ipad', label: 'iPad', Icon: Tablet },
  { id: 'full', label: 'Full', Icon: Monitor },
]

export function BrowserView() {
  const { state } = usePlayground()
  const isPlaygroundMobile = usePlaygroundMobile()
  const [deviceFrame, setDeviceFrame] = useState<PreviewDeviceFrame>('full')
  const [wallpaperId, setWallpaperId] = useState<PreviewWallpaperId | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [enterToken, setEnterToken] = useState(0)
  const [iframeLoading, setIframeLoading] = useState(true)
  const deviceShellRef = useRef<HTMLDivElement>(null)

  const spec = PREVIEW_DEVICE_FRAMES[deviceFrame]
  const safe = safeInsetsForFrame(deviceFrame)
  const isFull = deviceFrame === 'full'
  const isIosFrame = deviceFrame === 'iphone' || deviceFrame === 'ipad'
  const titlebarH = isFull ? (spec.titlebar ?? 28) : 0

  const html = useMemo(
    () => buildPreviewHTML(state, { deviceFrame }),
    [state, deviceFrame],
  )

  useEffect(() => {
    setIframeLoading(true)
  }, [html])

  useEffect(() => {
    if (isPlaygroundMobile) {
      setDeviceFrame('full')
    }
  }, [isPlaygroundMobile])

  useEffect(() => {
    setWallpaperId(null)
  }, [state.preset.id])

  const selectFrame = useCallback((frame: PreviewDeviceFrame) => {
    setDeviceFrame(frame)
    setEnterToken((t) => t + 1)
  }, [])

  useEffect(() => {
    const shell = deviceShellRef.current
    if (!shell || prefersReducedMotion()) return
    shell.dataset.enter = '1'
    const t = window.setTimeout(() => {
      delete shell.dataset.enter
    }, 580)
    return () => window.clearTimeout(t)
  }, [deviceFrame, enterToken])

  function openExternal() {
    const win = window.open('', '_blank')
    if (win) {
      win.document.write(buildPreviewHTML(state, { deviceFrame: 'full' }))
      win.document.close()
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <ViewChrome>
        <div className="flex min-w-0 flex-1 items-center gap-1">
            {FRAME_OPTIONS.map(({ id, label, Icon }) => {
              const active = deviceFrame === id
              if (isPlaygroundMobile && id !== 'full') return null
              return (
                <Tooltip key={id}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={() => selectFrame(id)}
                      aria-pressed={active}
                      aria-label={label}
                      className={cn(
                        'flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-medium transition-all duration-200 sm:px-2.5 sm:py-1.5 sm:text-[11px]',
                        active
                          ? 'border-foreground/20 bg-foreground/15 text-foreground shadow-sm'
                          : 'border-border/80 bg-foreground/[0.04] text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground',
                      )}
                    >
                      <Icon className="h-3 w-3 shrink-0" strokeWidth={2.2} />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" sideOffset={8}>
                    {label === 'Full' ? 'Full browser preview' : `${label} frame preview`}
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </div>

        <div className="flex shrink-0 items-center gap-2 text-[11px] tabular-nums text-muted-foreground">
          <span className="hidden md:inline">
            {spec.width}×{spec.height}
          </span>
          <span className="hidden items-center gap-1 sm:inline-flex">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[oklch(0.72_0.19_155)]"
              style={{
                animation: prefersReducedMotion()
                  ? undefined
                  : 'gg-live-dot-pulse 2.4s ease-in-out infinite',
              }}
            />
            live
          </span>
        </div>

          <div className="flex shrink-0 items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => setRefreshKey((k) => k + 1)}
                  className="rounded-lg p-1.5 text-muted-foreground transition-colors duration-200 hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
                  aria-label="Refresh preview"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom" sideOffset={8}>
                Refresh preview
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={openExternal}
                  className="rounded-lg p-1.5 text-muted-foreground transition-colors duration-200 hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
                  aria-label="Open in new tab"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom" sideOffset={8}>
                Open in new tab
              </TooltipContent>
            </Tooltip>
          </div>
      </ViewChrome>

      <div className="uif-preview-stage uif-preview-stage-mobile relative min-h-0 flex-1 overflow-hidden bg-foreground/[0.02]">
        <PreviewStageBg
          presetId={state.preset.id}
          wallpaperId={wallpaperId ?? wallpaperForPreset(state.preset.id)}
        />

        <div
          className={cn(
            'absolute inset-0 z-[1] flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isFull ? 'p-0' : 'p-2 sm:p-5 lg:p-6',
          )}
        >
          <div
            ref={deviceShellRef}
            className={cn(
              'uif-preview-device-shell relative flex min-h-0 min-w-0 flex-col overflow-hidden',
              isFull &&
                'h-full w-full rounded-none border-none bg-transparent shadow-none',
              !isFull &&
                'h-full w-auto max-w-full border-[4px] border-neutral-950 bg-black shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05),0_20px_40px_-10px_rgba(0,0,0,0.5)]',
            )}
            style={
              !isFull
                ? {
                    aspectRatio: `${spec.width} / ${spec.height}`,
                    maxHeight: '100%',
                    maxWidth: `min(100%, ${spec.width}px)`,
                    borderRadius: spec.radius,
                  }
                : undefined
            }
          >
            {deviceFrame === 'iphone' && (
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-3 z-50 flex h-[24px] w-[84px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2.5 shadow-[inset_0_0_2px_rgba(255,255,255,0.15)]"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-700 ring-2 ring-black/80 shadow-[inset_0_1px_2px_rgba(255,255,255,0.25)]" />
              </div>
            )}

            {deviceFrame === 'ipad' && (
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-2 z-50 h-2 w-2 -translate-x-1/2 rounded-full bg-white/25 ring-1 ring-white/10 shadow-[inset_0_0_2px_rgba(255,255,255,0.2)]"
              />
            )}

            {isIosFrame && (
              <>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 z-30 h-12 bg-gradient-to-b from-black/55 to-transparent"
                />
                <IosStatusBar
                  frame={deviceFrame}
                  className="pointer-events-none z-40 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
                />
              </>
            )}

            {isFull && (
              <div
                aria-hidden
                className="flex shrink-0 items-center gap-2 border-b border-white/10 bg-[#1c1c1e] px-3"
                style={{ height: titlebarH }}
              >
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <div className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="mx-4 flex h-4 flex-1 items-center rounded-sm bg-white/[0.06] px-2">
                  <span className="truncate font-mono text-[9px] text-white/45">
                    {state.brand.brandName.toLowerCase().replace(/\s+/g, '-')}.dev
                  </span>
                </div>
              </div>
            )}

            <div className="relative flex min-h-0 flex-1 flex-col">
              {iframeLoading && (
                <div className="absolute inset-0 z-[5] flex items-center justify-center bg-black/80">
                  <Loader className="h-5 w-5 animate-spin text-white/60" />
                </div>
              )}
              <iframe
                key={`${refreshKey}-${deviceFrame}`}
                srcDoc={html}
                title={`${state.preset.name} — ${state.uiType.name} preview`}
                className="block h-full min-h-0 w-full flex-1 border-0 bg-black"
                sandbox="allow-scripts allow-same-origin"
                loading="eager"
                onLoad={() => setIframeLoading(false)}
              />
            </div>

            {deviceFrame === 'iphone' && (
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 z-50 h-1 w-[134px] -translate-x-1/2 rounded-full bg-white/55"
                style={{ bottom: Math.max(8, safe.bottom * 0.35) }}
              />
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-col gap-2 border-t border-border bg-background/90 px-3 py-2.5 backdrop-blur-none max-lg:bg-background/90 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4 lg:bg-background/40 lg:backdrop-blur-xl">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Wallpaper
        </span>
        <PreviewWallpaperPicker
          presetId={state.preset.id}
          value={wallpaperId}
          onChange={setWallpaperId}
        />
      </div>
    </div>
  )
}
