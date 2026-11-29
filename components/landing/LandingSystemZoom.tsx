'use client'

import { useCallback, useRef, type CSSProperties } from 'react'
import { useT } from '@/lib/i18n/provider'
import { isMobileViewport, segment } from '@/lib/scroll-progress'
import { BrandLogoMark } from '@/components/playground/TopHeader'
import { Wallpaper, type WallpaperId } from '@/components/playground/Wallpaper'
import { ScrollScene } from './ScrollScene'

const ZOOM_END = 0.38
const BLUR_START = 0.4
const BLUR_END = 0.75
const MAX_BLUR_PX = 26

export interface ZoomSystemOption {
  id: string
  label: string
  dot: string
}

interface LandingSystemZoomProps {
  systemLabel: string
  primaryOklch: string
  contrast: number
  radius: string
  fontName: string
  swatches: string[]
  wallpaper: Exclude<WallpaperId, 'custom'>
  options: ZoomSystemOption[]
  activeOptionId: string
  onSelectOption: (id: string) => void
}

export function LandingSystemZoom({
  systemLabel,
  primaryOklch,
  contrast,
  radius,
  fontName,
  swatches,
  wallpaper,
  options,
  activeOptionId,
  onSelectOption,
}: LandingSystemZoomProps) {
  const t = useT()
  const blurReadoutRef = useRef<HTMLSpanElement | null>(null)
  const sectionReadoutRef = useRef<HTMLSpanElement | null>(null)
  const cardRef = useRef<HTMLDivElement | null>(null)

  const onProgress = useCallback((p: number) => {
    const lite = isMobileViewport()
    const prog = lite ? 1 : segment(p, BLUR_START, BLUR_END)
    const px = Math.round(prog * MAX_BLUR_PX)
    const sec = Math.max(1, Math.min(9, Math.round(1 + prog * 8)))

    if (blurReadoutRef.current) blurReadoutRef.current.textContent = `${px}px`
    if (sectionReadoutRef.current) sectionReadoutRef.current.textContent = `§${sec}/9`
    cardRef.current?.toggleAttribute('data-settled', p >= ZOOM_END)
  }, [])

  const chips = [
    {
      k: t('landing.zoom.chip.color'),
      v: primaryOklch,
      at: 0.78,
      place: 'gg-zoom-chip-a',
    },
    {
      k: t('landing.zoom.chip.contrast'),
      v: `AA ${contrast.toFixed(1)}:1`,
      at: 0.82,
      place: 'gg-zoom-chip-b',
    },
    {
      k: t('landing.zoom.chip.radius'),
      v: `${radius} · ${fontName}`,
      at: 0.86,
      place: 'gg-zoom-chip-c',
    },
    {
      k: t('landing.zoom.chip.brands'),
      v: '24 Brands · 9 Presets',
      at: 0.9,
      place: 'gg-zoom-chip-d',
    },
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
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {t('landing.zoom.eyebrow')}
          </span>
          <h2
            id="system-zoom-title"
            className="mt-3 text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-4xl md:text-5xl"
          >
            {t('landing.zoom.title')}
          </h2>
        </div>

        <div className="gg-zoom-stage">
          <div className="gg-zoom-window">
            {/* Exact same stage Wallpaper used inside the /play Playground */}
            <Wallpaper id={wallpaper} />
            <div aria-hidden className="gg-zoom-shapes">
              <div className="uf-zoom-grid" />
              <span className="gg-zoom-word">DESIGN.MD</span>
            </div>

            {/* Frosted Glass Spec Card — same calm material as Playground panels */}
            <div
              ref={cardRef}
              className="gg-zoom-card"
              role="region"
              aria-label={t('landing.zoom.cardTitle')}
            >
              <div className="gg-zoom-card-body">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <BrandLogoMark size={32} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold tracking-tight text-white">
                        DESIGN.md · {systemLabel}
                      </p>
                      <p className="truncate font-mono text-[10px] text-white/65">
                        {t('landing.zoom.cardSub')}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white/90">
                    AA {contrast.toFixed(1)}:1
                  </span>
                </div>

                {/* Segmented pill bar matching /play TopHeader */}
                <div className="mt-3.5 flex flex-wrap items-center gap-1 rounded-full border border-white/12 bg-black/20 p-1">
                  {options.slice(0, 4).map((opt) => {
                    const active = opt.id === activeOptionId
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSelectOption(opt.id)}
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          active
                            ? 'bg-white/18 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22)]'
                            : 'text-white/65 hover:text-white'
                        }`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: opt.dot }}
                        />
                        <span className="truncate">{opt.label}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Clean continuous 5-token palette bar */}
                <div className="mt-3.5 flex h-6 w-full overflow-hidden rounded-lg ring-1 ring-white/20">
                  {swatches.map((hex, idx) => (
                    <div
                      key={`${hex}-${idx}`}
                      title={hex}
                      className="h-full flex-1 transition-colors duration-300"
                      style={{ background: hex }}
                    />
                  ))}
                </div>

                {/* Quiet telemetry footer */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-white/80">
                  <span className="truncate">{primaryOklch}</span>
                  <span className="tabular-nums text-white/90">
                    blur <span ref={blurReadoutRef}>{MAX_BLUR_PX}px</span> ·{' '}
                    <span ref={sectionReadoutRef}>§9/9</span>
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
              <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                {k}
              </span>
              <span className="font-mono text-xs font-semibold text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </ScrollScene>
  )
}
