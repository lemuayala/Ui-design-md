'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { useT } from '@/lib/i18n/provider'
import { buildPreviewHTML } from '@/lib/preview-html'
import { getBrandSystemById } from '@/lib/brand-systems'
import {
  Wallpaper,
  WallpaperPicker,
  getWallpaperCss,
} from '@/components/playground/Wallpaper'
import {
  captureIframeAsPng,
  downloadText,
  openHtmlInPrintableWindow,
} from '@/lib/preview-export'
import { cn } from '@/lib/utils'
import {
  Monitor,
  Maximize2,
  Tablet,
  Smartphone,
  ExternalLink,
  RefreshCw,
  FileCode,
  ImageDown,
  Printer,
  Loader2,
} from 'lucide-react'

type Device = 'desktop' | 'ipad' | 'iphone' | 'full'

const DEVICE_SPECS: Record<
  Exclude<Device, 'full'>,
  { width: number; height: number; label: string; radius: string }
> = {
  iphone: { width: 412, height: 892, label: 'iPhone', radius: '2.75rem' },
  ipad: { width: 834, height: 1120, label: 'iPad', radius: '2rem' },
  desktop: { width: 1280, height: 800, label: 'Desktop', radius: '1rem' },
}

export function BrowserView() {
  const {
    state,
    wallpaper,
    setWallpaper,
    customWallpaper,
    setCustomWallpaper,
  } = usePlayground()
  const t = useT()
  const activeBrand = getBrandSystemById(state.brand.designSystem)
  const [device, setDevice] = useState<Device>('desktop')
  const [refreshKey, setRefreshKey] = useState(0)
  const [exportingPng, setExportingPng] = useState(false)
  const [exportError, setExportError] = useState<string | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [scale, setScale] = useState(0.55)

  const wallpaperCss = useMemo(
    () => getWallpaperCss(wallpaper, customWallpaper),
    [wallpaper, customWallpaper],
  )
  const html = useMemo(
    () => buildPreviewHTML(state, wallpaperCss),
    [state, wallpaperCss],
  )

  const fileSlug = useMemo(() => {
    const brandSlug = (state.brand.brandName || activeBrand?.name || 'uiforge')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    const styleSlug = activeBrand ? activeBrand.id : state.preset.id
    return `${brandSlug}-${styleSlug}-${state.uiType.id}`
  }, [state.brand.brandName, activeBrand, state.preset.id, state.uiType.id])

  useEffect(() => {
    if (device === 'full') return
    const spec = DEVICE_SPECS[device]
    function computeScale() {
      if (!stageRef.current) return
      const { width: cw, height: ch } = stageRef.current.getBoundingClientRect()
      if (cw <= 0 || ch <= 0) return
      const pad = cw < 640 ? 20 : 48
      const scaleW = (cw - pad) / spec.width
      const scaleH = (ch - pad) / spec.height
      setScale(Math.max(0.22, Math.min(scaleW, scaleH, 1)))
    }
    computeScale()
    const ro = new ResizeObserver(computeScale)
    if (stageRef.current) ro.observe(stageRef.current)
    return () => ro.disconnect()
  }, [device])

  function handleDownloadHtml() {
    setExportError(null)
    downloadText(`preview-${fileSlug}.html`, html, 'text/html;charset=utf-8')
  }

  async function handleExportPng() {
    if (!iframeRef.current || exportingPng) return
    setExportError(null)
    setExportingPng(true)
    try {
      await captureIframeAsPng(iframeRef.current, `preview-${fileSlug}.png`)
    } catch {
      setExportError('PNG capture unavailable in this browser.')
    } finally {
      setExportingPng(false)
    }
  }

  function handlePrintPdf() {
    setExportError(null)
    const win = openHtmlInPrintableWindow(html)
    if (win) {
      win.setTimeout(() => {
        win.focus()
        win.print()
      }, 350)
    }
  }

  const spec = device === 'full' ? null : DEVICE_SPECS[device]
  const scaledW = spec ? Math.round(spec.width * scale) : 0
  const scaledH = spec ? Math.round(spec.height * scale) : 0

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Top Chrome bar — exact glass-ui Preview chrome */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border/60 bg-background/90 px-2.5 py-2 backdrop-blur-none lg:bg-background/55 lg:backdrop-blur-md sm:px-3.5">
        <div className="flex min-w-0 flex-1 items-center gap-1">
          {(
            [
              { id: 'iphone' as const, label: 'iPhone', Icon: Smartphone },
              { id: 'ipad' as const, label: 'iPad', Icon: Tablet },
              { id: 'desktop' as const, label: 'Desktop', Icon: Monitor },
              { id: 'full' as const, label: 'Full', Icon: Maximize2 },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = device === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => setDevice(id)}
                aria-pressed={active}
                aria-label={label}
                className={cn(
                  'flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-medium transition-all duration-200 sm:px-2.5 sm:py-1.5 sm:text-[11px] focus-ring',
                  active
                    ? 'border-foreground/20 bg-foreground/15 text-foreground shadow-sm'
                    : 'border-border/80 bg-foreground/[0.04] text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground',
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
                <span className="hidden sm:inline xl:hidden 2xl:inline">{label}</span>
              </button>
            )
          })}

          {spec && (
            <span className="ml-1.5 hidden 2xl:inline font-mono text-[10px] text-muted-foreground/70 tabular-nums">
              {spec.width}×{spec.height} · {Math.round(scale * 100)}%
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={handleDownloadHtml}
            aria-label="Download standalone HTML"
            title="Download standalone HTML"
            className="flex h-7 min-w-7 items-center justify-center gap-1 rounded-full border border-border bg-foreground/[0.04] px-2 text-[10.5px] font-medium text-muted-foreground transition-colors hover:bg-foreground/[0.08] hover:text-foreground 2xl:px-2.5 focus-ring"
          >
            <FileCode className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden 2xl:inline">HTML</span>
          </button>
          <button
            type="button"
            onClick={handleExportPng}
            disabled={exportingPng}
            aria-label="Capture PNG"
            title="Capture PNG"
            className="flex h-7 min-w-7 items-center justify-center gap-1 rounded-full border border-border bg-foreground/[0.04] px-2 text-[10.5px] font-medium text-muted-foreground transition-colors hover:bg-foreground/[0.08] hover:text-foreground disabled:opacity-40 2xl:px-2.5 focus-ring"
          >
            {exportingPng ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
            ) : (
              <ImageDown className="h-3.5 w-3.5 shrink-0" />
            )}
            <span className="hidden 2xl:inline">PNG</span>
          </button>
          <button
            type="button"
            onClick={handlePrintPdf}
            aria-label="Print or save PDF"
            title="Print / Save PDF"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-foreground/[0.04] text-muted-foreground transition-colors hover:bg-foreground/[0.08] hover:text-foreground focus-ring"
          >
            <Printer className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setRefreshKey((k) => k + 1)}
            aria-label="Reload preview"
            title="Reload preview"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-foreground/[0.04] text-muted-foreground transition-colors hover:bg-foreground/[0.08] hover:text-foreground focus-ring"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => openHtmlInPrintableWindow(html)}
            aria-label="Open preview in new tab"
            title="Open in new tab"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-foreground/[0.04] text-muted-foreground transition-colors hover:bg-foreground/[0.08] hover:text-foreground focus-ring"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {exportError && (
        <div
          role="alert"
          className="border-b border-destructive/30 bg-destructive/10 px-4 py-1.5 text-xs text-destructive"
        >
          {exportError}
        </div>
      )}

      {/* Stage with vibrant glass-ui Wallpaper behind the screens */}
      <div ref={stageRef} className="relative min-h-0 flex-1 overflow-hidden">
        <Wallpaper id={wallpaper} customUrl={customWallpaper} />

        {device === 'full' ? (
          <div className="relative z-10 h-full w-full">
            <iframe
              key={`full-${refreshKey}`}
              ref={iframeRef}
              srcDoc={html}
              title={`${activeBrand ? activeBrand.name : state.preset.name} — ${state.uiType.name} preview`}
              className="block h-full w-full border-0 bg-transparent"
              sandbox="allow-scripts allow-same-origin"
              loading="eager"
            />
          </div>
        ) : (
          <div className="relative z-10 flex h-full w-full items-center justify-center">
            <div
              className="relative shrink-0 transition-[width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: scaledW,
                height: scaledH,
              }}
            >
              <div
                className="relative shrink-0"
                style={{
                  width: spec!.width,
                  height: spec!.height,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
              >
                {/* Dynamic Island (iPhone) */}
                {device === 'iphone' && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-3 z-30 flex h-[24px] w-[88px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2.5 shadow-[inset_0_0_2px_rgba(255,255,255,0.18)]"
                  >
                    <div className="h-2 w-2 rounded-full bg-white/15" />
                  </div>
                )}

                {/* Front Camera (iPad) */}
                {device === 'ipad' && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-2 z-30 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/25"
                  />
                )}

                <div
                  className={cn(
                    'relative h-full w-full overflow-hidden bg-black',
                    device === 'desktop'
                      ? 'border-[3px] border-neutral-950/90 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_28px_60px_-12px_rgba(0,0,0,0.65)]'
                      : 'border-[8px] border-neutral-950 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_28px_60px_-12px_rgba(0,0,0,0.65)]',
                  )}
                  style={{ borderRadius: spec!.radius }}
                >
                  {device === 'desktop' && (
                    <div
                      aria-hidden
                      className="flex h-8 items-center gap-2 border-b border-white/10 bg-[#141519] px-3.5"
                    >
                      <div className="flex gap-1.5">
                        <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                        <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                        <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      </div>
                      <div className="mx-auto flex h-5 w-80 max-w-[55%] items-center justify-center rounded-md bg-white/[0.06] px-3">
                        <span className="truncate font-mono text-[10px] text-white/55">
                          {(state.brand.brandName || 'acme').toLowerCase().replace(/\s+/g, '-')}.app ·{' '}
                          {(activeBrand ? activeBrand.name : state.preset.name).toLowerCase()}
                        </span>
                      </div>
                      <div className="w-11" />
                    </div>
                  )}

                  <iframe
                    key={`${device}-${refreshKey}`}
                    ref={iframeRef}
                    srcDoc={html}
                    title={`${activeBrand ? activeBrand.name : state.preset.name} — ${state.uiType.name} preview`}
                    className="block w-full border-0 bg-transparent"
                    style={{
                      height: device === 'desktop' ? spec!.height - 32 : spec!.height,
                    }}
                    sandbox="allow-scripts allow-same-origin"
                    loading="eager"
                  />
                </div>

                {device !== 'desktop' && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute bottom-3 left-1/2 z-30 h-1 w-28 -translate-x-1/2 rounded-full bg-white/45"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Wallpaper picker bar — exact glass-ui bottom bar */}
      <div className="flex shrink-0 flex-col gap-2 border-t border-border bg-background/90 px-3 py-2.5 backdrop-blur-none lg:bg-background/40 lg:backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-3">
        <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {t('panel.wallpaper')}
        </span>
        <WallpaperPicker
          value={wallpaper}
          customUrl={customWallpaper}
          onChange={setWallpaper}
          onCustomUpload={(url) => {
            setCustomWallpaper(url)
            setWallpaper('custom')
          }}
          onCustomClear={() => {
            setCustomWallpaper(null)
            if (wallpaper === 'custom') setWallpaper('aurora')
          }}
        />
      </div>
    </div>
  )
}
