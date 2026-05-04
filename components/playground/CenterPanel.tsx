'use client'

import { useState, useMemo } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { buildPreviewHTML } from '@/lib/preview-html'
import { cn } from '@/lib/utils'
import { Monitor, Tablet, Smartphone, RefreshCw } from 'lucide-react'

type Device = 'desktop' | 'tablet' | 'mobile'

const DEVICE_CONFIG: Record<Device, { width: number; height: number; label: string; frameStyle: string }> = {
  desktop: {
    width: 1280,
    height: 800,
    label: 'Desktop',
    frameStyle:
      'rounded-lg border-[3px] border-border shadow-[0_0_0_1px_rgba(255,255,255,0.04)] bg-panel-bg',
  },
  tablet: {
    width: 768,
    height: 1024,
    label: 'Tablet',
    frameStyle:
      'rounded-2xl border-[6px] border-border shadow-[0_0_0_1px_rgba(255,255,255,0.04)] bg-panel-bg',
  },
  mobile: {
    width: 390,
    height: 844,
    label: 'Mobile',
    frameStyle:
      'rounded-[28px] border-[8px] border-border shadow-[0_0_0_1px_rgba(255,255,255,0.04)] bg-panel-bg',
  },
}

export function CenterPanel() {
  const { state } = usePlayground()
  const [device, setDevice] = useState<Device>('desktop')
  const [key, setKey] = useState(0)

  const html = useMemo(() => buildPreviewHTML(state), [state])
  const cfg = DEVICE_CONFIG[device]

  // Scale the device frame to fit the available space
  const scaleBase = device === 'desktop' ? 0.52 : device === 'tablet' ? 0.48 : 0.54

  return (
    <div className="flex flex-col h-full bg-[oklch(0.09_0_0)] overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-panel-border bg-panel-header shrink-0">
        {/* Device switcher */}
        <div className="flex items-center gap-1 bg-secondary/60 rounded-lg p-0.5">
          {(Object.keys(DEVICE_CONFIG) as Device[]).map((d) => {
            const Icon = d === 'desktop' ? Monitor : d === 'tablet' ? Tablet : Smartphone
            return (
              <button
                key={d}
                onClick={() => setDevice(d)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150',
                  device === d
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
                aria-label={`Switch to ${DEVICE_CONFIG[d].label} view`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{DEVICE_CONFIG[d].label}</span>
              </button>
            )
          })}
        </div>

        {/* Preset name pill */}
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: state.preset.accentColor }}
            aria-hidden="true"
          />
          <span className="text-xs font-medium text-muted-foreground">{state.preset.name}</span>
          <span className="text-muted-foreground/40 text-xs">·</span>
          <span className="text-xs text-muted-foreground">{state.uiType.name}</span>
        </div>

        {/* Refresh */}
        <button
          onClick={() => setKey((k) => k + 1)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-150"
          aria-label="Refresh preview"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>

      {/* Preview area */}
      <div className="flex-1 flex items-center justify-center overflow-hidden p-6">
        <div
          className="relative"
          style={{
            transform: `scale(${scaleBase})`,
            transformOrigin: 'center center',
            width: cfg.width,
            height: cfg.height,
          }}
        >
          {/* Device frame decorations for mobile/tablet */}
          {device === 'mobile' && (
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 z-10"
              style={{ width: 80, height: 24, background: '#111', borderRadius: '0 0 12px 12px', marginTop: -8 }}
              aria-hidden="true"
            />
          )}

          <div
            className={cn('w-full h-full overflow-hidden', cfg.frameStyle)}
            style={{ width: cfg.width, height: cfg.height }}
          >
            <iframe
              key={`${state.preset.id}-${state.uiType.id}-${JSON.stringify(state.overrides)}-${key}`}
              srcDoc={html}
              title={`Preview: ${state.preset.name} ${state.uiType.name}`}
              className="w-full h-full border-0"
              sandbox="allow-scripts allow-same-origin"
              loading="eager"
            />
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-panel-border bg-panel-header shrink-0">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="text-[10px] text-muted-foreground">Live preview</span>
          </span>
          <span className="text-[10px] text-muted-foreground/50">
            {cfg.width} × {cfg.height}px
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground">{state.preset.category}</span>
          <span className="text-muted-foreground/40">·</span>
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
