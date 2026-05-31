'use client'

import { useMemo, useEffect, useState, useCallback, type CSSProperties, type MutableRefObject, type Ref } from 'react'
import { buildPreviewHTML } from '@/lib/preview-html'
import type { PlaygroundState } from '@/lib/prompt-generator'
import { PreviewStageBg } from '@/components/playground/preview-stage-bg'
import { PREVIEW_DEVICE_FRAMES, type PreviewDeviceFrame } from '@/lib/device-frame'
import { cn } from '@/lib/utils'

type DeviceFrameId = PreviewDeviceFrame

const DEVICE_LAYOUT: Record<
  DeviceFrameId,
  { label: string; width: number; height: number; radius: string; bezel: string; notch?: boolean }
> = {
  iphone: {
    label: 'iPhone 17 Pro Max',
    width: PREVIEW_DEVICE_FRAMES.iphone.width,
    height: PREVIEW_DEVICE_FRAMES.iphone.height,
    radius: PREVIEW_DEVICE_FRAMES.iphone.radius,
    bezel: '8px',
    notch: true,
  },
  ipad: {
    label: 'iPad Pro 11"',
    width: PREVIEW_DEVICE_FRAMES.ipad.width,
    height: PREVIEW_DEVICE_FRAMES.ipad.height,
    radius: PREVIEW_DEVICE_FRAMES.ipad.radius,
    bezel: '10px',
  },
  full: {
    label: 'Desktop',
    width: PREVIEW_DEVICE_FRAMES.full.width,
    height: PREVIEW_DEVICE_FRAMES.full.height,
    radius: PREVIEW_DEVICE_FRAMES.full.radius,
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

  const setRefs = useCallback((el: HTMLIFrameElement | null) => {
    if (typeof iframeRefProp === 'function') iframeRefProp(el)
    else if (iframeRefProp != null && typeof iframeRefProp === 'object' && 'current' in iframeRefProp) {
      // eslint-disable-next-line react-hooks/immutability -- standard React ref callback pattern for both callback refs and ref objects
      ;(iframeRefProp as MutableRefObject<HTMLIFrameElement | null>).current = el
    }
  }, [iframeRefProp])

  useEffect(() => {
    setIframeErr(false)
  }, [html])

  const frameStyle: CSSProperties = {
    width: cfg.width,
    height: cfg.height,
    borderRadius: cfg.radius,
    border: `${cfg.bezel} solid var(--border)`,
    overflow: 'hidden',
    boxShadow: '0 24px 48px oklch(0 0 0 / 0.28)',
  }

  return (
    <div
      className={cn('relative flex flex-col items-center gap-2', className)}
      role="region"
      aria-label={`Vista previa ${cfg.label}`}
    >
      <PreviewStageBg presetId={state.preset.id} className="rounded-2xl" />
      {iframeErr && (
        <p className="relative z-[1] text-xs text-destructive" role="alert">
          No se pudo cargar la vista previa.
        </p>
      )}
      <div
        className="relative z-[1]"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top center',
        }}
      >
        <div className="relative bg-[#0a0a0c]" style={frameStyle}>
          {device === 'full' && (
            <div
              className="flex h-7 items-center gap-2 border-b border-white/10 bg-[#1c1c1e] px-3"
              aria-hidden
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 truncate text-[11px] text-white/40 font-mono">preview.local</span>
            </div>
          )}
          {cfg.notch && (
            <div
              className="pointer-events-none absolute left-1/2 top-3 z-50 flex h-[24px] w-[84px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2.5 shadow-[inset_0_0_2px_rgba(255,255,255,0.15)]"
              aria-hidden
            >
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-700 ring-2 ring-black/80 shadow-[inset_0_1px_2px_rgba(255,255,255,0.25)]" />
            </div>
          )}
          <iframe
            ref={setRefs}
            title={`Preview ${state.preset.name} · ${state.uiType.name}`}
            srcDoc={html}
            onError={() => setIframeErr(true)}
            className={cn(
              'block w-full border-0 bg-white',
              device === 'full' ? 'h-[calc(100%-1.75rem)]' : 'h-full',
              iframeClassName,
            )}
            sandbox="allow-scripts allow-same-origin"
            loading="lazy"
          />
        </div>
      </div>
      <span className="text-[11px] text-muted-foreground tabular-nums">
        {cfg.label} · {cfg.width}×{cfg.height} · {Math.round(scale * 100)}%
      </span>
    </div>
  )
}

export function getDeviceIds(): DeviceFrameId[] {
  return Object.keys(DEVICE_LAYOUT) as DeviceFrameId[]
}
