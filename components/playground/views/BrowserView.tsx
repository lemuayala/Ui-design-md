'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { buildPreviewHTML } from '@/lib/preview-html'
import { getBrandSystemById } from '@/lib/brand-systems'
import {
  captureIframeAsPng,
  downloadText,
  openHtmlInPrintableWindow,
} from '@/lib/preview-export'
import { cn } from '@/lib/utils'
import {
  Monitor,
  Laptop,
  Tablet,
  Smartphone,
  ExternalLink,
  RefreshCw,
  FileCode,
  ImageDown,
  Printer,
  Loader2,
} from 'lucide-react'

type Device = 'desktop' | 'macbook' | 'tablet' | 'iphone' | 'pixel'

const DEVICE_CONFIG: Record<
  Device,
  { width: number; height: number; label: string; notch: boolean; homeBar: boolean; browserBar: boolean }
> = {
  desktop: { width: 1280, height: 800, label: 'Desktop', notch: false, homeBar: false, browserBar: true },
  macbook: { width: 1512, height: 982, label: 'MacBook 14"', notch: false, homeBar: false, browserBar: true },
  tablet: { width: 820, height: 1180, label: 'iPad 11"', notch: false, homeBar: true, browserBar: false },
  iphone: { width: 393, height: 852, label: 'iPhone 15 Pro', notch: true, homeBar: true, browserBar: false },
  pixel: { width: 412, height: 915, label: 'Pixel 8', notch: true, homeBar: true, browserBar: false },
}

const DEVICE_ICONS: Record<Device, React.ComponentType<{ className?: string }>> = {
  desktop: Monitor,
  macbook: Laptop,
  tablet: Tablet,
  iphone: Smartphone,
  pixel: Smartphone,
}

export function BrowserView() {
  const { state } = usePlayground()
  const activeBrand = getBrandSystemById(state.brand.designSystem)
  const [device, setDevice] = useState<Device>('desktop')
  const [refreshKey, setRefreshKey] = useState(0)
  const [exportingPng, setExportingPng] = useState(false)
  const [exportError, setExportError] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [scale, setScale] = useState(0.5)

  const html = useMemo(() => buildPreviewHTML(state), [state])
  const cfg = DEVICE_CONFIG[device]

  const fileSlug = useMemo(() => {
    const brandSlug = (state.brand.brandName || activeBrand?.name || 'uiforge')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    const styleSlug = activeBrand ? activeBrand.id : state.preset.id
    return `${brandSlug}-${styleSlug}-${state.uiType.id}`
  }, [state.brand.brandName, activeBrand, state.preset.id, state.uiType.id])

  useEffect(() => {
    function computeScale() {
      if (!containerRef.current) return
      const { width: cw, height: ch } = containerRef.current.getBoundingClientRect()
      const padding = 56
      const scaleW = (cw - padding) / cfg.width
      const scaleH = (ch - padding) / cfg.height
      setScale(Math.max(0.2, Math.min(scaleW, scaleH, 1)))
    }
    computeScale()
    const ro = new ResizeObserver(computeScale)
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [cfg.width, cfg.height])

  const frameStyle: Record<Device, string> = {
    desktop: 'rounded-xl border-[3px] border-[oklch(0.30_0_0)] shadow-[0_30px_60px_-20px_oklch(0_0_0/0.6)]',
    macbook: 'rounded-2xl border-[4px] border-[oklch(0.26_0_0)] shadow-[0_30px_60px_-20px_oklch(0_0_0/0.65)]',
    tablet: 'rounded-[26px] border-[10px] border-[oklch(0.20_0_0)] shadow-[0_30px_60px_-20px_oklch(0_0_0/0.6)]',
    iphone: 'rounded-[44px] border-[10px] border-[oklch(0.18_0_0)] shadow-[0_30px_60px_-20px_oklch(0_0_0/0.6)]',
    pixel: 'rounded-[34px] border-[9px] border-[oklch(0.19_0_0)] shadow-[0_30px_60px_-20px_oklch(0_0_0/0.6)]',
  }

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
      setExportError('No se pudo exportar PNG en este navegador.')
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

  function handleOpenExternal() {
    openHtmlInPrintableWindow(html)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-panel-border glass-header shrink-0">
        {/* Device selector */}
        <div className="flex items-center gap-0.5 rounded-lg border border-white/5 bg-white/[0.03] p-0.5">
          {(Object.keys(DEVICE_CONFIG) as Device[]).map((d) => {
            const Icon = DEVICE_ICONS[d]
            const active = device === d
            return (
              <button
                key={d}
                type="button"
                onClick={() => setDevice(d)}
                className={cn(
                  'flex items-center gap-1.5 px-2 py-1 rounded-md text-[10.5px] font-semibold transition-all focus-ring',
                  active
                    ? 'bg-white/[0.09] text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.04]',
                )}
                aria-pressed={active}
                title={`${DEVICE_CONFIG[d].label} (${DEVICE_CONFIG[d].width}×${DEVICE_CONFIG[d].height})`}
              >
                <Icon className="w-3 h-3" />
                <span className="hidden xl:inline">{DEVICE_CONFIG[d].label}</span>
              </button>
            )
          })}
        </div>

        {/* Dimensions & live indicator */}
        <div className="hidden md:flex items-center gap-3 text-[10px] text-muted-foreground/70 tabular-nums">
          <span>
            {cfg.width}×{cfg.height}
          </span>
          <span>{Math.round(scale * 100)}%</span>
          <span className="inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            live
          </span>
        </div>

        {/* Export & window actions */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="flex items-center gap-1 px-2 py-1 rounded-md text-[10.5px] font-medium text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors focus-ring"
            title="Descargar preview como archivo HTML autónomo"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">.html</span>
          </button>
          <button
            type="button"
            onClick={handleExportPng}
            disabled={exportingPng}
            className="flex items-center gap-1 px-2 py-1 rounded-md text-[10.5px] font-medium text-muted-foreground hover:text-foreground hover:bg-white/[0.06] disabled:opacity-50 transition-colors focus-ring"
            title="Capturar preview como imagen PNG"
          >
            {exportingPng ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ImageDown className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">.png</span>
          </button>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors focus-ring"
            aria-label="Imprimir o guardar PDF"
            title="Imprimir / Guardar como PDF"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>
          <div className="w-px h-3.5 bg-panel-border mx-0.5" aria-hidden />
          <button
            type="button"
            onClick={() => setRefreshKey((k) => k + 1)}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors focus-ring"
            aria-label="Refrescar preview"
            title="Refrescar preview"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleOpenExternal}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors focus-ring"
            aria-label="Abrir en pestaña nueva"
            title="Abrir en pestaña nueva"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {exportError && (
        <div
          role="alert"
          className="px-4 py-1.5 text-[11px] bg-destructive/15 text-destructive-foreground border-b border-destructive/30"
        >
          {exportError}
        </div>
      )}

      <div
        ref={containerRef}
        className="flex-1 flex items-center justify-center overflow-hidden relative"
      >
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, oklch(0.40 0.012 262 / 0.30) 1px, transparent 0)',
            backgroundSize: '22px 22px',
            maskImage: 'radial-gradient(ellipse at center, black 50%, transparent 90%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 50%, transparent 90%)',
          }}
        />

        <div
          className="relative"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
            width: cfg.width,
            height: cfg.height,
          }}
        >
          {cfg.notch && (
            <div
              aria-hidden
              className="absolute top-0 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center gap-2"
              style={{
                width: device === 'pixel' ? 32 : 120,
                height: device === 'pixel' ? 22 : 28,
                marginTop: device === 'pixel' ? 12 : 0,
                background: 'oklch(0 0 0)',
                borderRadius: device === 'pixel' ? '9999px' : '0 0 18px 18px',
              }}
            >
              {device === 'iphone' && (
                <>
                  <div className="w-2 h-2 rounded-full bg-[oklch(0.30_0_0)]" />
                  <div className="w-10 h-2 rounded-full bg-[oklch(0.28_0_0)]" />
                </>
              )}
            </div>
          )}

          <div
            className={cn(
              'w-full h-full overflow-hidden relative bg-[oklch(0.10_0_0)]',
              frameStyle[device],
            )}
            style={{ width: cfg.width, height: cfg.height }}
          >
            {cfg.browserBar && (
              <div
                aria-hidden
                className="absolute top-0 left-0 right-0 z-10 flex items-center gap-2 px-3"
                style={{
                  height: 28,
                  background: 'oklch(0.18 0 0)',
                  borderBottom: '1px solid oklch(0.25 0 0)',
                }}
              >
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <div
                  className="flex-1 mx-4 h-4 rounded-sm flex items-center px-2"
                  style={{ background: 'oklch(0.22 0 0)' }}
                >
                  <span className="text-[9px] text-[oklch(0.55_0_0)] font-mono truncate">
                    {(state.brand.brandName || 'acme').toLowerCase().replace(/\s+/g, '-')}.dev —{' '}
                    {(activeBrand ? activeBrand.name : state.preset.name).toLowerCase()} ·{' '}
                    {state.uiType.name.toLowerCase()}
                  </span>
                </div>
              </div>
            )}

            <iframe
              key={refreshKey}
              ref={iframeRef}
              srcDoc={html}
              title={`${activeBrand ? activeBrand.name : state.preset.name} — ${state.uiType.name} preview`}
              className="w-full border-0 block"
              style={{
                height: cfg.browserBar ? cfg.height - 28 : cfg.height,
                marginTop: cfg.browserBar ? 28 : 0,
              }}
              sandbox="allow-scripts allow-same-origin"
              loading="eager"
            />
          </div>

          {cfg.homeBar && (
            <div
              aria-hidden
              className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10"
              style={{
                width: 120,
                height: 4,
                background: 'oklch(0.55 0 0)',
                borderRadius: 2,
                marginBottom: 8,
              }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
