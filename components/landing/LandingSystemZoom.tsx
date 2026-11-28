'use client'

import { useCallback, useRef, type CSSProperties } from 'react'
import { Layers } from 'lucide-react'
import { useT } from '@/lib/i18n/provider'
import { isMobileViewport, segment } from '@/lib/scroll-progress'
import { ScrollScene } from './ScrollScene'
import { Wallpaper } from '@/components/playground/Wallpaper'

const ZOOM_END = 0.38
const BLUR_START = 0.42
const BLUR_END = 0.74
const MAX_BLUR_PX = 28

const BLUR_STEPS: Array<[number, string]> = [
  [0, 'raw'],
  [6, 'sm'],
  [14, 'md'],
  [20, 'lg'],
  [25, 'xl'],
]

function blurStepLabel(px: number): string {
  let token = 'raw'
  for (const [min, name] of BLUR_STEPS) {
    if (px >= min) token = name
  }
  return token
}

export function LandingSystemZoom() {
  const t = useT()
  const readoutRef = useRef<HTMLSpanElement | null>(null)
  const tokenRef = useRef<HTMLSpanElement | null>(null)
  const cardRef = useRef<HTMLDivElement | null>(null)

  const onProgress = useCallback((p: number) => {
    const lite = isMobileViewport()
    const px = lite ? MAX_BLUR_PX : Math.round(segment(p, BLUR_START, BLUR_END) * MAX_BLUR_PX)
    if (readoutRef.current) readoutRef.current.textContent = `${px}px`
    if (tokenRef.current) tokenRef.current.textContent = blurStepLabel(px)
    cardRef.current?.toggleAttribute('data-settled', p >= ZOOM_END)
  }, [])

  const chips = [
    { k: t('landing.zoom.chip.color'), v: 'oklch(70% 0.18 250)', at: 0.78, place: 'gg-zoom-chip-a' },
    { k: t('landing.zoom.chip.contrast'), v: '14.8:1 · AA ✅', at: 0.82, place: 'gg-zoom-chip-b' },
    { k: t('landing.zoom.chip.radius'), v: '16px · 28px blur', at: 0.86, place: 'gg-zoom-chip-c' },
    { k: t('landing.zoom.chip.brands'), v: '24 Brands · 9 Presets', at: 0.9, place: 'gg-zoom-chip-d' },
  ]

  return (
    <ScrollScene
      mode="sticky"
      as="section"
      id="zoom"
      labelledBy="system-zoom-title"
      className="gg-zoom-scene relative"
      onProgress={onProgress}
      style={
        {
          '--zoom-end': ZOOM_END,
          '--blur-start': BLUR_START,
          '--blur-end': BLUR_END,
          '--blur-max': `${MAX_BLUR_PX}px`,
        } as CSSProperties
      }
    >
      <div className="gg-zoom-pin">
        <div className="gg-zoom-title mx-auto max-w-3xl px-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {t('landing.zoom.eyebrow')}
          </span>
          <h2
            id="system-zoom-title"
            className="mt-4 text-balance text-3xl font-bold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-4xl md:text-5xl"
          >
            {t('landing.zoom.title')}
          </h2>
        </div>

        <div className="gg-zoom-stage">
          <div className="gg-zoom-window">
            <Wallpaper id="aurora" />
            <div aria-hidden className="gg-zoom-shapes">
              <span className="gg-zoom-shape gg-zoom-shape-1" />
              <span className="gg-zoom-shape gg-zoom-shape-2" />
              <span className="gg-zoom-shape gg-zoom-shape-3" />
              <span className="gg-zoom-word">TOKENS</span>
            </div>

            <div
              ref={cardRef}
              className="gg-zoom-card"
              role="img"
              aria-label={t('landing.zoom.cardTitle')}
            >
              <div className="gg-zoom-card-body">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/25">
                    <Layers className="h-5 w-5 text-white" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">
                      {t('landing.zoom.cardTitle')}
                    </p>
                    <p className="truncate text-xs text-white/75">
                      {t('landing.zoom.cardSub')}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-200 ring-1 ring-emerald-300/30">
                    AA 14.8:1
                  </span>
                </div>

                {/* Palette swatches */}
                <div className="mt-4 grid grid-cols-5 gap-1.5">
                  {['#0a84ff', '#5e6ad2', '#38f9d7', '#f0eee5', '#08090a'].map((hex) => (
                    <span
                      key={hex}
                      className="h-2.5 rounded-full ring-1 ring-white/25"
                      style={{ background: hex }}
                    />
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[11px] text-white/85">
                  <span>backdrop-blur · oklch</span>
                  <span className="tabular-nums">
                    <span ref={tokenRef}>xl</span> · <span ref={readoutRef}>{MAX_BLUR_PX}px</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {chips.map(({ k, v, at, place }) => (
            <div
              key={k}
              aria-hidden
              className={`gg-zoom-chip ${place}`}
              style={{ '--t': at } as CSSProperties}
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {k}
              </span>
              <span className="font-mono text-sm font-semibold text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </ScrollScene>
  )
}
