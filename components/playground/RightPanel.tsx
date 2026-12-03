'use client'

import { useState, type CSSProperties } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { generatePrompt, resolveTokens } from '@/lib/prompt-generator'
import { BRAND_SYSTEMS, getBrandSystemById } from '@/lib/brand-systems'
import { type TechStack } from '@/lib/presets'
import {
  DEFAULT_LIVE,
  ICON_LIBRARY_LABELS,
  type AnimationLevel,
  type ContentTone,
  type DarkMode,
  type IconLibrary,
  type SpacingDensity,
} from '@/lib/parameters'
import { Segmented } from '@/components/playground/Segmented'
import { useT } from '@/lib/i18n/provider'
import { downloadText } from '@/lib/preview-export'
import { contrastRatio, ensureContrastOklch } from '@/lib/color'
import { cn } from '@/lib/utils'
import { Copy, Check, Download, RotateCcw, Sliders, X, Plus, Wand2 } from 'lucide-react'

const TECH_OPTIONS: { id: TechStack; label: string }[] = [
  { id: 'next', label: 'Next.js' },
  { id: 'tailwind', label: 'shadcn/ui' },
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue 3' },
  { id: 'svelte', label: 'SvelteKit' },
  { id: 'html-css', label: 'HTML/CSS' },
]

const HEADING_FONTS = [
  'Inter, sans-serif',
  'Space Grotesk, sans-serif',
  'Playfair Display, serif',
  'DM Sans, sans-serif',
  'Lora, serif',
  'Orbitron, sans-serif',
]

const BODY_FONTS = [
  'Inter, sans-serif',
  'Space Grotesk, sans-serif',
  'DM Sans, sans-serif',
  'Lora, serif',
  'Source Sans Pro, sans-serif',
]

const RADIUS_OPTIONS = [
  { value: '0px', label: '0' },
  { value: '4px', label: '4' },
  { value: '8px', label: '8' },
  { value: '12px', label: '12' },
  { value: '16px', label: '16' },
  { value: '24px', label: '24' },
  { value: '9999px', label: 'Full' },
]

const TONE_OPTIONS: { id: ContentTone; label: string }[] = [
  { id: 'professional', label: 'Professional' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'technical', label: 'Technical' },
  { id: 'startup', label: 'Startup' },
  { id: 'luxury', label: 'Luxury' },
  { id: 'playful', label: 'Playful' },
]

const INPUT_CLASS =
  'w-full rounded-xl border border-border bg-foreground/[0.03] px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground/60 transition-colors focus:outline-none focus:ring-2 focus:ring-ring/40'

const SELECT_CLASS =
  'w-full cursor-pointer rounded-xl border border-border bg-foreground/[0.03] px-3 py-2 text-xs text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring/40'

function RangeSlider({
  label,
  value,
  defaultValue,
  min,
  max,
  step,
  displayValue,
  onChange,
}: {
  label: string
  value: number
  defaultValue: number
  min: number
  max: number
  step: number
  displayValue: string
  onChange: (next: number) => void
}) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
  const isModified = Math.abs(value - defaultValue) > 0.001
  const inputId = `uf-range-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={inputId} className="text-[11px] font-medium text-muted-foreground">
          {label}
        </label>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[11px] font-medium text-foreground tabular-nums">
            {displayValue}
          </span>
          {isModified && (
            <button
              type="button"
              onClick={() => onChange(defaultValue)}
              className="rounded p-0.5 text-muted-foreground/70 hover:bg-foreground/10 hover:text-foreground transition-colors"
              aria-label={`Reset ${label}`}
              title={`Reset (${defaultValue})`}
            >
              <RotateCcw className="h-2.5 w-2.5" />
            </button>
          )}
        </div>
      </div>
      <input
        id={inputId}
        name={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onDoubleClick={() => onChange(defaultValue)}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--slider-pct': `${pct.toFixed(1)}%` } as CSSProperties}
        className="gg-range"
        aria-label={label}
      />
    </div>
  )
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  const safeHex = /^#[0-9a-fA-F]{6}$/.test(value) ? value : '#6366f1'
  const colorId = `uf-color-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-foreground/[0.025] px-2.5 py-1.5">
      <label htmlFor={colorId} className="text-xs text-muted-foreground">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <span className="font-mono text-[11px] uppercase text-foreground/85 tabular-nums">
          {value}
        </span>
        <span className="relative h-6 w-6 shrink-0 cursor-pointer overflow-hidden rounded-full ring-1 ring-foreground/20 transition-transform hover:scale-105">
          <span className="absolute inset-0" style={{ background: value }} />
          <input
            id={colorId}
            name={colorId}
            type="color"
            value={safeHex}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            aria-label={`${label} color`}
          />
        </span>
      </div>
    </div>
  )
}

export function RightPanel() {
  const {
    state,
    setDesignSystem,
    setTechStack,
    setOverride,
    setBrand,
    setLive,
    resetAll,
  } = usePlayground()
  const t = useT()
  const [copied, setCopied] = useState(false)
  const [kwDraft, setKwDraft] = useState('')

  const activeBrand = getBrandSystemById(state.brand.designSystem)
  const resolved = resolveTokens(state)
  const basePalette = activeBrand ? activeBrand.palette : state.preset.palette
  const baseFonts = activeBrand ? activeBrand.fonts : state.preset.fonts
  const activeRadius = resolved.radius

  function addKeyword() {
    const v = kwDraft.trim()
    if (!v || state.brand.brandKeywords.includes(v)) {
      setKwDraft('')
      return
    }
    setBrand('brandKeywords', [...state.brand.brandKeywords, v])
    setKwDraft('')
  }

  async function copyDesignMd() {
    try {
      await navigator.clipboard.writeText(generatePrompt(state))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* ignore */
    }
  }

  function downloadDesignMd() {
    const md = generatePrompt(state)
    const slug = `${(state.brand.brandName || 'acme').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${activeBrand ? activeBrand.id : state.preset.id}-${state.uiType.id}`
    downloadText(`DESIGN-${slug}.md`, md, 'text/markdown;charset=utf-8')
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Header — glass-ui style */}
      <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3.5">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-muted-foreground" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t('panel.properties')}
          </h2>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
        >
          <RotateCcw className="h-3 w-3" />
          {t('actions.reset')}
        </button>
      </div>

      {/* Scrollable controls */}
      <div className="gg-scroll flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-5">
        {/* Live Sliders — placed upfront for instant visual feedback */}
        <section className="space-y-3">
          <div className="flex items-baseline justify-between">
            <h3 className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {t('panel.liveTuning')}
            </h3>
            <span className="text-[10px] text-muted-foreground/65">{t('panel.doubleClickReset')}</span>
          </div>

          <div className="space-y-3.5 rounded-2xl border border-border bg-foreground/[0.02] p-3.5">
            <RangeSlider
              label={t('panel.hueShift')}
              value={state.live.hueShift}
              defaultValue={DEFAULT_LIVE.hueShift}
              min={0}
              max={360}
              step={5}
              displayValue={`${state.live.hueShift}°`}
              onChange={(v) => setLive('hueShift', v)}
            />
            <RangeSlider
              label={t('panel.sectionSpacing')}
              value={state.live.sectionSpacing}
              defaultValue={DEFAULT_LIVE.sectionSpacing}
              min={16}
              max={96}
              step={4}
              displayValue={`${state.live.sectionSpacing}px`}
              onChange={(v) => setLive('sectionSpacing', v)}
            />
            <RangeSlider
              label={t('panel.fontScale')}
              value={Number(state.live.fontScale.toFixed(2))}
              defaultValue={DEFAULT_LIVE.fontScale}
              min={0.85}
              max={1.3}
              step={0.05}
              displayValue={`${state.live.fontScale.toFixed(2)}×`}
              onChange={(v) => setLive('fontScale', v)}
            />
            <RangeSlider
              label={t('panel.surfaceOpacity')}
              value={Number(state.live.opacityLevel.toFixed(2))}
              defaultValue={DEFAULT_LIVE.opacityLevel}
              min={0.35}
              max={1}
              step={0.05}
              displayValue={`${Math.round(state.live.opacityLevel * 100)}%`}
              onChange={(v) => setLive('opacityLevel', v)}
            />
          </div>
        </section>

        <div className="h-px bg-border" />

        {/* Theme & Density (Segmented like glass-ui) */}
        <section className="space-y-4">
          <Segmented<DarkMode>
            label={t('panel.previewTheme')}
            options={[
              { value: 'false', label: t('panel.theme.light') },
              { value: 'true', label: t('panel.theme.dark') },
              { value: 'both', label: t('panel.theme.system') },
            ]}
            value={state.brand.darkMode}
            onChange={(v) => setBrand('darkMode', v)}
          />

          <Segmented<SpacingDensity>
            label={t('panel.density')}
            options={[
              { value: 'compact', label: t('panel.density.compact') },
              { value: 'normal', label: t('panel.density.normal') },
              { value: 'spacious', label: t('panel.density.spacious') },
            ]}
            value={state.brand.spacingDensity}
            onChange={(v) => setBrand('spacingDensity', v)}
          />

          <Segmented<string>
            label={t('panel.radius')}
            description={activeRadius}
            options={RADIUS_OPTIONS}
            value={
              RADIUS_OPTIONS.some((r) => r.value === activeRadius) ? activeRadius : '8px'
            }
            onChange={(v) => setOverride('borderRadius', v)}
          />

          <Segmented<AnimationLevel>
            label={t('panel.motion')}
            options={[
              { value: 'none', label: 'None' },
              { value: 'minimal', label: 'Min' },
              { value: 'moderate', label: 'Mod' },
              { value: 'rich', label: 'Rich' },
            ]}
            value={state.brand.animationLevel}
            onChange={(v) => setBrand('animationLevel', v)}
          />
        </section>

        <div className="h-px bg-border" />

        {/* Colors */}
        <section className="space-y-2.5">
          <div className="flex items-baseline justify-between">
            <h3 className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {t('panel.palette')}
            </h3>
            <div className="flex items-center gap-2">
              {state.live.hueShift !== 0 && (
                <span className="font-mono text-[10px] text-muted-foreground">
                  +{state.live.hueShift}° hue
                </span>
              )}
              {contrastRatio(resolved.primary, resolved.background) < 4.5 && (
                <button
                  type="button"
                  onClick={() => {
                    const fixed = ensureContrastOklch(resolved.primary, resolved.background, 4.5)
                    setLive('hueShift', 0)
                    setOverride('primaryColor', fixed)
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-primary/35 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary transition-colors hover:bg-primary/20 focus-ring"
                  title="Adjust primary lightness in OKLch to pass WCAG 2.1 AA (4.5:1)"
                >
                  <Wand2 className="h-2.5 w-2.5" />
                  <span>{t('actions.autoFixAa')}</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <ColorField
              label={t('panel.primary')}
              value={resolved.primary}
              onChange={(v) => setOverride('primaryColor', v)}
            />
            <ColorField
              label={t('panel.secondary')}
              value={resolved.secondary}
              onChange={(v) => setOverride('secondaryColor', v)}
            />
            <ColorField
              label={t('panel.accent')}
              value={resolved.accent}
              onChange={(v) => setOverride('accentColor', v)}
            />
          </div>

          <div className="grid grid-cols-7 gap-1 pt-1">
            {[
              resolved.primary,
              resolved.secondary,
              resolved.accent,
              resolved.background,
              resolved.surface,
              resolved.text,
              basePalette.border,
            ].map((color, idx) => (
              <div
                key={idx}
                className="h-5 rounded-md ring-1 ring-foreground/10"
                style={{ background: color }}
                title={color}
              />
            ))}
          </div>
        </section>

        <div className="h-px bg-border" />

        {/* Typography */}
        <section className="space-y-3">
          <h3 className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {t('panel.typography')}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label htmlFor="uf-heading-font" className="text-[10px] text-muted-foreground">
                {t('panel.heading')}
              </label>
              <select
                id="uf-heading-font"
                value={state.overrides.fontHeading || baseFonts.heading}
                onChange={(e) => setOverride('fontHeading', e.target.value)}
                className={SELECT_CLASS}
              >
                {HEADING_FONTS.map((f) => (
                  <option key={f} value={f} className="bg-popover text-popover-foreground">
                    {f.split(',')[0]}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="uf-body-font" className="text-[10px] text-muted-foreground">
                {t('panel.body')}
              </label>
              <select
                id="uf-body-font"
                value={state.overrides.fontBody || baseFonts.body}
                onChange={(e) => setOverride('fontBody', e.target.value)}
                className={SELECT_CLASS}
              >
                {BODY_FONTS.map((f) => (
                  <option key={f} value={f} className="bg-popover text-popover-foreground">
                    {f.split(',')[0]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <div className="h-px bg-border" />

        {/* Brand & Target Stack */}
        <section className="space-y-3">
          <h3 className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            {t('panel.brandStack')}
          </h3>

          <div className="space-y-1">
            <label htmlFor="uf-brand-sys" className="text-[10px] text-muted-foreground">
              {t('panel.refSystem')}
            </label>
            <select
              id="uf-brand-sys"
              value={state.brand.designSystem ?? ''}
              onChange={(e) => setDesignSystem(e.target.value || null)}
              className={SELECT_CLASS}
            >
              <option value="" className="bg-popover text-popover-foreground">
                Preset: {state.preset.name}
              </option>
              {BRAND_SYSTEMS.map((b) => (
                <option key={b.id} value={b.id} className="bg-popover text-popover-foreground">
                  {b.name} · {b.category}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="uf-brand-name" className="text-[10px] text-muted-foreground">
              {t('panel.brandName')}
            </label>
            <input
              id="uf-brand-name"
              value={state.brand.brandName}
              onChange={(e) => setBrand('brandName', e.target.value)}
              placeholder="Acme"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-[10px] text-muted-foreground">{t('panel.framework')}</span>
            <div className="grid grid-cols-3 gap-1 rounded-xl border border-border bg-foreground/[0.03] p-0.5">
              {TECH_OPTIONS.map((opt) => {
                const active = state.techStack === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTechStack(opt.id)}
                    className={cn(
                      'rounded-[10px] px-2 py-1.5 text-[11px] font-medium transition-all focus-ring',
                      active
                        ? 'bg-foreground/10 text-foreground shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)]'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label htmlFor="uf-tone" className="text-[10px] text-muted-foreground">
                Voice Tone
              </label>
              <select
                id="uf-tone"
                value={state.brand.contentTone}
                onChange={(e) => setBrand('contentTone', e.target.value as ContentTone)}
                className={SELECT_CLASS}
              >
                {TONE_OPTIONS.map((t) => (
                  <option key={t.id} value={t.id} className="bg-popover text-popover-foreground">
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="uf-icons" className="text-[10px] text-muted-foreground">
                Icons
              </label>
              <select
                id="uf-icons"
                value={state.brand.iconLibrary}
                onChange={(e) => setBrand('iconLibrary', e.target.value as IconLibrary)}
                className={SELECT_CLASS}
              >
                {(Object.keys(ICON_LIBRARY_LABELS) as IconLibrary[]).map((id) => (
                  <option key={id} value={id} className="bg-popover text-popover-foreground">
                    {ICON_LIBRARY_LABELS[id]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Keywords */}
          <div className="space-y-1.5">
            <label htmlFor="uf-keyword-input" className="text-[10px] text-muted-foreground">
              Keywords
            </label>
            {state.brand.brandKeywords.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {state.brand.brandKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-foreground/[0.05] px-2.5 py-0.5 text-[10px] font-medium text-foreground"
                  >
                    {kw}
                    <button
                      type="button"
                      onClick={() =>
                        setBrand(
                          'brandKeywords',
                          state.brand.brandKeywords.filter((k) => k !== kw),
                        )
                      }
                      className="text-muted-foreground hover:text-foreground"
                      aria-label={`Remove ${kw}`}
                    >
                      <X className="h-2.5 w-2.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <input
                id="uf-keyword-input"
                name="keywordInput"
                value={kwDraft}
                onChange={(e) => setKwDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addKeyword()
                  }
                }}
                placeholder="fast, trusted, minimal…"
                className={INPUT_CLASS}
                aria-label="Add brand keyword"
              />
              <button
                type="button"
                onClick={addKeyword}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-border bg-foreground/[0.04] text-muted-foreground transition-colors hover:bg-foreground/[0.08] hover:text-foreground"
                aria-label="Add keyword"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Footer primary export bar */}
      <div className="flex shrink-0 items-center gap-2 border-t border-border px-4 py-3">
        <button
          type="button"
          onClick={copyDesignMd}
          className={cn(
            'flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all focus-ring',
            copied
              ? 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-300 border border-emerald-500/30'
              : 'bg-foreground text-background hover:opacity-90',
          )}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? t('panel.designMdCopied') : t('panel.copyDesignMd')}
        </button>
        <button
          type="button"
          onClick={downloadDesignMd}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-foreground/[0.03] text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground focus-ring"
          aria-label="Download DESIGN.md"
          title="Download .md"
        >
          <Download className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
