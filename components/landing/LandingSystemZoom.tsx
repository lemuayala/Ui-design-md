'use client'

import { useCallback, useRef, type CSSProperties } from 'react'
import { FileCode2, ShieldCheck } from 'lucide-react'
import { useT } from '@/lib/i18n/provider'
import { isMobileViewport, segment } from '@/lib/scroll-progress'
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
  primaryHex: string
  primaryOklch: string
  contrast: number
  radius: string
  fontName: string
  swatches: string[]
  options: ZoomSystemOption[]
  activeOptionId: string
  onSelectOption: (id: string) => void
}

export function LandingSystemZoom({
  systemLabel,
  primaryHex,
  primaryOklch,
  contrast,
  radius,
  fontName,
  swatches,
  options,
  activeOptionId,
  onSelectOption,
}: LandingSystemZoomProps) {
  const t = useT()
  const blurReadoutRef = useRef<HTMLSpanElement | null>(null)
  const sectionReadoutRef = useRef<HTMLSpanElement | null>(null)
  const statusRef = useRef<HTMLSpanElement | null>(null)
  const cardRef = useRef<HTMLDivElement | null>(null)

  const rawLabel = t('landing.zoom.statusRaw')
  const compiledLabel = t('landing.zoom.statusCompiled')

  const onProgress = useCallback(
    (p: number) => {
      const lite = isMobileViewport()
      const prog = lite ? 1 : segment(p, BLUR_START, BLUR_END)
      const px = Math.round(prog * MAX_BLUR_PX)
      const sec = Math.max(1, Math.min(9, Math.round(1 + prog * 8)))

      if (blurReadoutRef.current) blurReadoutRef.current.textContent = `${px}px`
      if (sectionReadoutRef.current) sectionReadoutRef.current.textContent = `§${sec}/9`
      if (statusRef.current) {
        statusRef.current.textContent = prog >= 0.85 ? compiledLabel : rawLabel
      }
      cardRef.current?.toggleAttribute('data-settled', p >= ZOOM_END)
    },
    [compiledLabel, rawLabel],
  )

  const chips = [
    {
      k: t('landing.zoom.chip.color'),
      v: primaryOklch,
      at: 0.78,
      place: 'gg-zoom-chip-a',
    },
    {
      k: t('landing.zoom.chip.contrast'),
      v: `${contrast.toFixed(1)}:1 · PASS`,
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
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {t('landing.zoom.eyebrow')}
          </span>
          <h2
            id="system-zoom-title"
            className="mt-3.5 text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-4xl md:text-5xl"
          >
            {t('landing.zoom.title')}
          </h2>
        </div>

        <div className="gg-zoom-stage">
          <div className="gg-zoom-window bg-[#0a0c12]">
            {/* UIForge dark drafting canvas + OKLch gamut glow */}
            <div aria-hidden className="gg-zoom-shapes">
              <div className="uf-zoom-glow-a" />
              <div className="uf-zoom-glow-b" />
              <div className="uf-zoom-glow-c" />
              <div className="uf-zoom-grid" />

              {/* Unscoped "AI-slop" fragments behind the glass spec card */}
              <div className="uf-chaos-frag uf-chaos-1 hidden sm:block">
                <span className="text-amber-300/90">prompt:</span> &quot;make it modern &amp; pop&quot;
              </div>
              <div className="uf-chaos-frag uf-chaos-2 hidden sm:block">
                <span className="text-rose-300/90">contrast:</span> 2.1:1 · FAIL
              </div>
              <div className="uf-chaos-frag uf-chaos-3 hidden sm:block">
                bg-purple-600 shadow-2xl rounded-3xl??
              </div>
              <div className="uf-chaos-frag uf-chaos-4 hidden sm:block">
                --radius: undefined · 6 fonts loaded
              </div>

              <span className="gg-zoom-word">DESIGN.MD</span>
            </div>

            {/* Frosted Liquid-Glass DESIGN.md Compiler Card */}
            <div
              ref={cardRef}
              className="gg-zoom-card"
              role="region"
              aria-label={t('landing.zoom.cardTitle')}
            >
              <div className="gg-zoom-card-body">
                {/* Header row */}
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-white/25"
                      style={{
                        background: `linear-gradient(135deg, ${primaryHex}cc, rgba(255,255,255,0.12))`,
                      }}
                    >
                      <FileCode2 className="h-4.5 w-4.5 text-white" strokeWidth={2.1} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-mono text-xs font-semibold tracking-tight text-white sm:text-sm">
                          DESIGN.md · {systemLabel}
                        </p>
                      </div>
                      <p className="truncate font-mono text-[10px] text-white/70">
                        <span ref={statusRef}>{compiledLabel}</span>
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-200 ring-1 ring-emerald-300/35">
                    <ShieldCheck className="h-3 w-3" />
                    AA {contrast.toFixed(1)}:1
                  </span>
                </div>

                {/* Live Brand System quick pills inside the glass card */}
                <div className="mt-3.5 flex flex-wrap items-center gap-1">
                  {options.slice(0, 4).map((opt) => {
                    const active = opt.id === activeOptionId
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSelectOption(opt.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] transition-all ${
                          active
                            ? 'bg-white/22 font-semibold text-white ring-1 ring-white/40'
                            : 'bg-white/[0.06] text-white/70 hover:bg-white/14 hover:text-white'
                        }`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: opt.dot }}
                        />
                        {opt.label}
                      </button>
                    )
                  })}
                </div>

                {/* 5 Semantic Swatches */}
                <div className="mt-3.5 grid grid-cols-5 gap-1.5">
                  {swatches.map((hex, idx) => (
                    <div
                      key={`${hex}-${idx}`}
                      className="flex flex-col gap-1 rounded-lg bg-black/25 p-1.5 ring-1 ring-white/15"
                    >
                      <span
                        className="h-4 w-full rounded-[5px] ring-1 ring-white/20"
                        style={{ background: hex }}
                      />
                      <span className="truncate text-center font-mono text-[9px] text-white/80">
                        {hex}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Live Frost + Spec Section Telemetry */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2.5 font-mono text-[10px] text-white/85">
                  <span className="truncate">{primaryOklch}</span>
                  <span className="tabular-nums text-white/90">
                    glass <span ref={blurReadoutRef}>{MAX_BLUR_PX}px</span> ·{' '}
                    <span ref={sectionReadoutRef} className="text-amber-200">
                      §9/9
                    </span>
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
              <span className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground">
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
