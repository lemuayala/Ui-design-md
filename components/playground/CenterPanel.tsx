'use client'

import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { buildPreviewHTML } from '@/lib/preview-html'
import { cn } from '@/lib/utils'
import { Monitor, Tablet, Smartphone, RefreshCw, Maximize2, ExternalLink } from 'lucide-react'

type Device = 'desktop' | 'tablet' | 'mobile'

const DEVICE_CONFIG: Record<
  Device,
  { width: number; height: number; label: string; notch: boolean; homeBar: boolean }
> = {
  desktop: { width: 1280, height: 800, label: 'Desktop', notch: false, homeBar: false },
  tablet:  { width: 768,  height: 1024, label: 'Tablet',  notch: false, homeBar: false },
  mobile:  { width: 390,  height: 844,  label: 'Mobile',  notch: true,  homeBar: true  },
}

const DEVICE_ICONS = { desktop: Monitor, tablet: Tablet, mobile: Smartphone }

export function CenterPanel() {
  const { state } = usePlayground()
  const [device, setDevice] = useState<Device>('desktop')
  const [refreshKey, setRefreshKey] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.5)

  const html = useMemo(() => buildPreviewHTML(state), [state])
  const cfg = DEVICE_CONFIG[device]

  // Calculate scale dynamically based on container size
  useEffect(() => {
    function computeScale() {
      if (!containerRef.current) return
      const { width: cw, height: ch } = containerRef.current.getBoundingClientRect()
      const padding = 48
      const scaleW = (cw - padding) / cfg.width
      const scaleH = (ch - padding) / cfg.height
      setScale(Math.min(scaleW, scaleH, 1))
    }
    computeScale()
    const ro = new ResizeObserver(computeScale)
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [cfg.width, cfg.height])

  const openExternal = useCallback(() => {
    const win = window.open('', '_blank')
    if (win) {
      win.document.write(html)
      win.document.close()
    }
  }, [html])

  const frameStyle = {
    desktop: 'rounded-lg border-[3px] border-[oklch(0.28_0_0)]',
    tablet:  'rounded-[20px] border-[8px] border-[oklch(0.22_0_0)]',
    mobile:  'rounded-[36px] border-[10px] border-[oklch(0.22_0_0)]',
  }[device]

  return (
    <div className="flex flex-col h-full bg-[oklch(0.085_0_0)] overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-panel-border bg-panel-header shrink-0">
        {/* Device switcher */}
        <div className="flex items-center gap-0.5 bg-[oklch(0.16_0_0)] rounded-lg p-0.5">
          {(Object.keys(DEVICE_CONFIG) as Device[]).map((d) => {
            const Icon = DEVICE_ICONS[d]
            const active = device === d
            return (
              <button
                key={d}
                onClick={() => setDevice(d)}
                className={cn(
                  'flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all duration-150',
                  active
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
                aria-label={`${DEVICE_CONFIG[d].label} view`}
                aria-pressed={active}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{DEVICE_CONFIG[d].label}</span>
              </button>
            )
          })}
        </div>

        {/* Active preset + UI type pill */}
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-white/10"
            style={{ background: state.preset.accentColor }}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-foreground truncate">{state.preset.name}</span>
          <span className="text-muted-foreground/40 text-xs shrink-0">·</span>
          <span className="text-xs text-muted-foreground truncate">{state.uiType.name}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={openExternal}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
            aria-label="Open in new tab"
            title="Open in new tab"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setRefreshKey((k) => k + 1)}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
            aria-label="Refresh preview"
            title="Refresh preview"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Preview stage */}
      <div
        ref={containerRef}
        className="flex-1 flex items-center justify-center overflow-hidden relative"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, oklch(0.13 0.02 262) 0%, oklch(0.085 0 0) 70%)' }}
      >
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, oklch(0.35 0 0) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
          aria-hidden="true"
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
          {/* Mobile notch */}
          {cfg.notch && (
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center gap-2"
              style={{
                width: 120,
                height: 28,
                background: 'oklch(0.20 0 0)',
                borderRadius: '0 0 18px 18px',
                marginTop: -4,
              }}
              aria-hidden="true"
            >
              <div className="w-2 h-2 rounded-full bg-[oklch(0.30_0_0)]" />
              <div className="w-10 h-2 rounded-full bg-[oklch(0.28_0_0)]" />
            </div>
          )}

          {/* Device frame */}
          <div
            className={cn('w-full h-full overflow-hidden relative', frameStyle)}
            style={{ width: cfg.width, height: cfg.height }}
          >
            {/* Browser chrome for desktop */}
            {device === 'desktop' && (
              <div
                className="absolute top-0 left-0 right-0 z-10 flex items-center gap-2 px-3"
                style={{ height: 28, background: 'oklch(0.18 0 0)', borderBottom: '1px solid oklch(0.25 0 0)' }}
                aria-hidden="true"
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
                    localhost:3000 — {state.preset.name.toLowerCase()} · {state.uiType.name.toLowerCase()}
                  </span>
                </div>
              </div>
            )}

            <iframe
              key={`${state.preset.id}-${state.uiType.id}-${JSON.stringify(state.overrides)}-${refreshKey}`}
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

          {/* Mobile home bar */}
          {cfg.homeBar && (
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10"
              style={{
                width: 100,
                height: 4,
                background: 'oklch(0.55 0 0)',
                borderRadius: 2,
                marginBottom: 6,
              }}
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-panel-border bg-panel-header shrink-0">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            <span className="text-[10px] text-muted-foreground">Live</span>
          </span>
          <span className="text-[10px] text-muted-foreground/40">
            {cfg.width}&thinsp;×&thinsp;{cfg.height}
          </span>
          <span className="text-[10px] text-muted-foreground/40">
            {Math.round(scale * 100)}%
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground/60">{state.preset.category}</span>
          <span className="text-muted-foreground/30">·</span>
          {state.preset.keywords.slice(0, 3).map((kw) => (
            <span
              key={kw}
              className="text-[9px] px-1.5 py-0.5 rounded-full bg-badge-bg text-badge-text font-medium"
            >
              {kw}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
