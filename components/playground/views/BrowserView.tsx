'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { buildPreviewHTML } from '@/lib/preview-html'
import { cn } from '@/lib/utils'
import { Monitor, Tablet, Smartphone, ExternalLink, RefreshCw } from 'lucide-react'

type Device = 'desktop' | 'tablet' | 'mobile'

const DEVICE_CONFIG: Record<
  Device,
  { width: number; height: number; label: string; notch: boolean; homeBar: boolean }
> = {
  desktop: { width: 1280, height: 800, label: 'Desktop', notch: false, homeBar: false },
  tablet:  { width: 820,  height: 1180, label: 'Tablet',  notch: false, homeBar: false },
  mobile:  { width: 393,  height: 852,  label: 'Mobile',  notch: true,  homeBar: true  },
}

const DEVICE_ICONS = { desktop: Monitor, tablet: Tablet, mobile: Smartphone }

export function BrowserView() {
  const { state } = usePlayground()
  const [device, setDevice] = useState<Device>('desktop')
  const [refreshKey, setRefreshKey] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.5)

  const html = useMemo(() => buildPreviewHTML(state), [state])
  const cfg = DEVICE_CONFIG[device]

  useEffect(() => {
    function computeScale() {
      if (!containerRef.current) return
      const { width: cw, height: ch } = containerRef.current.getBoundingClientRect()
      const padding = 64
      const scaleW = (cw - padding) / cfg.width
      const scaleH = (ch - padding) / cfg.height
      setScale(Math.min(scaleW, scaleH, 1))
    }
    computeScale()
    const ro = new ResizeObserver(computeScale)
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [cfg.width, cfg.height])

  const frameStyle = {
    desktop: 'rounded-xl border-[3px] border-[oklch(0.30_0_0)] shadow-[0_30px_60px_-20px_oklch(0_0_0/0.6)]',
    tablet:  'rounded-[26px] border-[10px] border-[oklch(0.20_0_0)] shadow-[0_30px_60px_-20px_oklch(0_0_0/0.6)]',
    mobile:  'rounded-[44px] border-[10px] border-[oklch(0.18_0_0)] shadow-[0_30px_60px_-20px_oklch(0_0_0/0.6)]',
  }[device]

  function openExternal() {
    const win = window.open('', '_blank')
    if (win) {
      win.document.write(html)
      win.document.close()
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-panel-border glass-header shrink-0">
        <div className="flex items-center gap-1 rounded-lg border border-white/5 bg-white/[0.03] p-0.5">
          {(Object.keys(DEVICE_CONFIG) as Device[]).map((d) => {
            const Icon = DEVICE_ICONS[d]
            const active = device === d
            return (
              <button
                key={d}
                type="button"
                onClick={() => setDevice(d)}
                className={cn(
                  'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10.5px] font-semibold transition-all focus-ring',
                  active
                    ? 'bg-white/[0.08] text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.04]',
                )}
                aria-pressed={active}
              >
                <Icon className="w-3 h-3" />
                <span className="hidden sm:inline">{DEVICE_CONFIG[d].label}</span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-3 text-[10px] text-muted-foreground/70 tabular-nums">
          <span className="hidden md:inline">{cfg.width}×{cfg.height}</span>
          <span>{Math.round(scale * 100)}%</span>
          <span className="hidden md:inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            live
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setRefreshKey((k) => k + 1)}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors focus-ring"
            aria-label="Refresh preview"
            title="Refrescar preview"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={openExternal}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors focus-ring"
            aria-label="Open in new tab"
            title="Abrir en pestaña nueva"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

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
                width: 120,
                height: 28,
                background: 'oklch(0 0 0)',
                borderRadius: '0 0 18px 18px',
              }}
            >
              <div className="w-2 h-2 rounded-full bg-[oklch(0.30_0_0)]" />
              <div className="w-10 h-2 rounded-full bg-[oklch(0.28_0_0)]" />
            </div>
          )}

          <div
            className={cn('w-full h-full overflow-hidden relative bg-[oklch(0.10_0_0)]', frameStyle)}
            style={{ width: cfg.width, height: cfg.height }}
          >
            {device === 'desktop' && (
              <div
                aria-hidden
                className="absolute top-0 left-0 right-0 z-10 flex items-center gap-2 px-3"
                style={{ height: 28, background: 'oklch(0.18 0 0)', borderBottom: '1px solid oklch(0.25 0 0)' }}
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
                  <span className="text-[9px] text-[oklch(0.45_0_0)] font-mono truncate">
                    {state.brand.brandName.toLowerCase().replace(/\s+/g, '-')}.dev — {state.preset.name.toLowerCase()} · {state.uiType.name.toLowerCase()}
                  </span>
                </div>
              </div>
            )}

            <iframe
              key={refreshKey}
              srcDoc={html}
              title={`${state.preset.name} — ${state.uiType.name} preview`}
              className="w-full border-0 block"
              style={{
                height: device === 'desktop' ? cfg.height - 28 : cfg.height,
                marginTop: device === 'desktop' ? 28 : 0,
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
