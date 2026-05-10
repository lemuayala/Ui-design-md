'use client'

import { useMemo, useEffect, useState, type CSSProperties, type Ref } from 'react'
import { buildPreviewHTML } from '@/lib/preview-html'
import type { PlaygroundState } from '@/lib/prompt-generator'
import { cn } from '@/lib/utils'

export type DeviceFrameId = 'iphone-15-pro' | 'ipad' | 'pixel-8' | 'macbook'

const DEVICE_LAYOUT: Record<
  DeviceFrameId,
  { label: string; width: number; height: number; radius: string; bezel: string; notch?: boolean }
> = {
  'iphone-15-pro': {
    label: 'iPhone 15 Pro',
    width: 393,
    height: 852,
    radius: '2.75rem',
    bezel: '10px',
    notch: true,
  },
  ipad: {
    label: 'iPad 11"',
    width: 820,
    height: 1180,
    radius: '1.25rem',
    bezel: '12px',
  },
  'pixel-8': {
    label: 'Pixel 8',
    width: 412,
    height: 915,
    radius: '2rem',
    bezel: '9px',
    notch: true,
  },
  macbook: {
    label: 'MacBook 14"',
    width: 1512,
    height: 982,
    radius: '0.75rem',
    bezel: '3px',
  },
}

export interface LivePreviewProps {
  /** Estado completo del playground (recomendado). */
  state: PlaygroundState
  device: DeviceFrameId
  className?: string
  iframeClassName?: string
  /** Escala del marco (0–1). */
  scale?: number
  /** Ref al iframe (p. ej. export PNG). */
  iframeRef?: Ref<HTMLIFrameElement>
}

export function LivePreview({
  state,
  device,
  className,
  iframeClassName,
  scale = 0.45,
  iframeRef: iframeRefProp,
}: LivePreviewProps) {
  const cfg = DEVICE_LAYOUT[device]
  const html = useMemo(() => buildPreviewHTML(state), [state])
  const [iframeErr, setIframeErr] = useState(false)

  const setRefs = (el: HTMLIFrameElement | null) => {
    if (typeof iframeRefProp === 'function') iframeRefProp(el)
    else if (iframeRefProp != null && typeof iframeRefProp === 'object' && 'current' in iframeRefProp) {
      ;(iframeRefProp as { current: HTMLIFrameElement | null }).current = el
    }
  }

  useEffect(() => {
    setIframeErr(false)
  }, [html])

  const frameStyle: CSSProperties = {
    width: cfg.width,
    height: cfg.height,
    borderRadius: cfg.radius,
    border: `${cfg.bezel} solid oklch(0.22 0 0)`,
    overflow: 'hidden',
    boxShadow: '0 24px 48px oklch(0 0 0 / 0.35)',
  }

  return (
    <div
      className={cn('flex flex-col items-center gap-2', className)}
      role="region"
      aria-label={`Vista previa ${cfg.label}`}
    >
      {iframeErr && (
        <p className="text-xs text-destructive" role="alert">
          No se pudo cargar la vista previa.
        </p>
      )}
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
        }}
      >
        <div className="relative" style={frameStyle}>
          {device === 'macbook' && (
            <div
              className="flex h-7 items-center gap-2 border-b border-white/10 bg-[oklch(0.18_0_0)] px-3"
              aria-hidden
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 truncate text-[10px] text-white/40 font-mono">preview.local</span>
            </div>
          )}
          {cfg.notch && (
            <div
              className="pointer-events-none absolute left-1/2 top-0 z-10 flex h-7 w-28 -translate-x-1/2 items-end justify-center rounded-b-2xl bg-black/90"
              aria-hidden
            >
              <span className="mb-1 h-1 w-10 rounded-full bg-white/20" />
            </div>
          )}
          <iframe
            ref={setRefs}
            title={`Preview ${state.preset.name} · ${state.uiType.name}`}
            srcDoc={html}
            onError={() => setIframeErr(true)}
            className={cn(
              'block w-full border-0 bg-white',
              device === 'macbook' ? 'h-[calc(100%-1.75rem)]' : 'h-full',
              iframeClassName,
            )}
            sandbox="allow-scripts allow-same-origin"
            loading="lazy"
          />
        </div>
      </div>
      <span className="text-[10px] text-muted-foreground tabular-nums">
        {cfg.label} · {cfg.width}×{cfg.height} · {Math.round(scale * 100)}%
      </span>
    </div>
  )
}

export function getDeviceIds(): DeviceFrameId[] {
  return Object.keys(DEVICE_LAYOUT) as DeviceFrameId[]
}
