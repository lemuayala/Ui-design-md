'use client'

import { useState } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { generatePrompt } from '@/lib/prompt-generator'
import { type TechStack } from '@/lib/presets'
import {
  ICON_LIBRARY_LABELS,
  type AnimationLevel,
  type ContentTone,
  type DarkMode,
  type IconLibrary,
  type SpacingDensity,
} from '@/lib/parameters'
import { toast } from 'sonner'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { downloadText } from '@/lib/preview-export'
import { cn } from '@/lib/utils'
import {
  Copy,
  Check,
  Download,
  ChevronDown,
  RotateCcw,
  Palette,
  Type,
  Code2,
  Sliders,
  Hash,
  Sun,
  Moon,
  Monitor,
  X,
  Plus,
  Sparkles,
} from 'lucide-react'

// ─── Static option lists ─────────────────────────────────────────────────────

const TECH_OPTIONS: { id: TechStack; label: string; color: string }[] = [
  { id: 'next',     label: 'Next.js',         color: '#ffffff' },
  { id: 'react',    label: 'React',           color: '#61dafb' },
  { id: 'tailwind', label: 'shadcn/ui',       color: '#a855f7' },
  { id: 'vue',      label: 'Vue 3',           color: '#41b883' },
  { id: 'svelte',   label: 'SvelteKit',       color: '#ff3e00' },
  { id: 'html-css', label: 'HTML + CSS',      color: '#e44d26' },
]

const HEADING_FONTS = [
  'Inter, sans-serif',
  'Space Grotesk, sans-serif',
  'Playfair Display, serif',
  'DM Sans, sans-serif',
  'Lora, serif',
  'Orbitron, sans-serif',
  'Geist, sans-serif',
  'Plus Jakarta Sans, sans-serif',
  'Outfit, sans-serif',
  'Clash Display, sans-serif',
  'Satoshi, sans-serif',
  'Cabinet Grotesk, sans-serif',
  'Syne, sans-serif',
  'Fraunces, serif',
  'Instrument Serif, serif',
  'DM Serif Display, serif',
  'Space Mono, monospace',
  'JetBrains Mono, monospace',
]

const BODY_FONTS = [
  'Inter, sans-serif',
  'Space Grotesk, sans-serif',
  'DM Sans, sans-serif',
  'Lora, serif',
  'Source Sans Pro, sans-serif',
  'Geist, sans-serif',
  'Plus Jakarta Sans, sans-serif',
  'Outfit, sans-serif',
  'Satoshi, sans-serif',
  'Cabinet Grotesk, sans-serif',
  'Switzer, sans-serif',
  'General Sans, sans-serif',
  'IBM Plex Sans, sans-serif',
  'Figtree, sans-serif',
  'Manrope, sans-serif',
  'Karla, sans-serif',
  'Spectral, serif',
  'EB Garamond, serif',
  'Chivo, sans-serif',
  'Work Sans, sans-serif',
]

const RADIUS_OPTIONS = [
  { label: 'None', value: '0px'    },
  { label: 'XS',   value: '4px'    },
  { label: 'SM',   value: '8px'    },
  { label: 'MD',   value: '12px'   },
  { label: 'LG',   value: '16px'   },
  { label: 'XL',   value: '24px'   },
  { label: 'Full', value: '9999px' },
]

const DENSITY_OPTIONS: { id: SpacingDensity; label: string; sub: string }[] = [
  { id: 'compact',  label: 'Compact',  sub: '4px base' },
  { id: 'normal',   label: 'Normal',   sub: '8px base' },
  { id: 'spacious', label: 'Spacious', sub: '12px base' },
]

const ANIMATION_OPTIONS: { id: AnimationLevel; label: string }[] = [
  { id: 'none',     label: 'None' },
  { id: 'minimal',  label: 'Minimal' },
  { id: 'moderate', label: 'Moderate' },
  { id: 'rich',     label: 'Rich' },
]

const TONE_OPTIONS: { id: ContentTone; label: string }[] = [
  { id: 'professional', label: 'Professional' },
  { id: 'playful',      label: 'Playful' },
  { id: 'luxury',       label: 'Luxury' },
  { id: 'technical',    label: 'Technical' },
  { id: 'minimal',      label: 'Minimal' },
  { id: 'startup',      label: 'Startup' },
]

const DARK_OPTIONS: { id: DarkMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'false', label: 'Light', icon: Sun },
  { id: 'true',  label: 'Dark',  icon: Moon },
  { id: 'both',  label: 'Both',  icon: Monitor },
]

// ─── Reusable bits ───────────────────────────────────────────────────────────

function ColorSwatch({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex items-center gap-2.5">
      <label
        className="relative w-8 h-8 rounded-lg border border-border overflow-hidden cursor-pointer shrink-0 hover:ring-2 hover:ring-primary/50 transition-all"
        title={`Edit ${label}`}
      >
        <div className="absolute inset-0" style={{ background: value }} />
        <input
          type="color"
          value={value.startsWith('#') ? value : '#6366f1'}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          aria-label={`${label} color picker`}
        />
      </label>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] text-muted-foreground leading-none mb-1">{label}</p>
        <p className="text-[11px] font-mono text-foreground leading-none truncate">{value}</p>
      </div>
    </div>
  )
}

function Section({
  icon: Icon,
  title,
  hint,
  defaultOpen = true,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  hint?: string
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-3 text-left hover:bg-secondary/30 transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
            {title}
          </span>
          {hint && <span className="text-[11px] text-muted-foreground/60">· {hint}</span>}
        </div>
        <ChevronDown
          className={cn(
            'w-3 h-3 text-muted-foreground transition-transform duration-300',
            open && 'rotate-180',
          )}
        />
      </button>
      <div
        className={cn(
          'grid transition-all duration-300 ease-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4">{children}</div>
        </div>
      </div>
    </div>
  )
}

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  unit?: string
  onChange: (v: number) => void
}

function Slider({ label, value, min, max, step, unit = '', onChange }: SliderProps) {
  const percent = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] text-muted-foreground">{label}</span>
        <span className="text-[11px] font-mono text-foreground">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--color-primary,theme(colors.primary.DEFAULT))]"
        style={{ '--_v': `${percent}%` } as React.CSSProperties}
        aria-label={label}
      />
    </div>
  )
}

function ChipGroup<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string; sub?: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => {
        const active = opt.id === value
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={cn(
              'flex flex-col items-start gap-0.5 px-2.5 py-1.5 rounded-lg border text-left transition-all',
              active
                ? 'bg-primary/10 border-primary/35 text-foreground'
                : 'bg-secondary/30 border-border text-muted-foreground hover:bg-secondary hover:text-foreground',
            )}
            aria-pressed={active}
          >
            <span className="text-[11px] font-medium leading-none">{opt.label}</span>
            {opt.sub && (
              <span className="text-[11px] text-muted-foreground leading-none">{opt.sub}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

function KeywordsInput({
  value,
  onChange,
}: {
  value: string[]
  onChange: (next: string[]) => void
}) {
  const [draft, setDraft] = useState('')

  function addTag() {
    const v = draft.trim()
    if (!v) return
    if (value.includes(v)) {
      setDraft('')
      return
    }
    onChange([...value, v])
    setDraft('')
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1">
        {value.map((kw) => (
          <span
            key={kw}
            className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-full bg-primary/10 border border-primary/30 text-foreground"
          >
            {kw}
            <button
              type="button"
              onClick={() => onChange(value.filter((k) => k !== kw))}
              className="text-muted-foreground hover:text-foreground"
              aria-label={`Remove keyword ${kw}`}
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </span>
        ))}
      </div>
      <div className="flex items-center gap-1.5">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              addTag()
            }
          }}
          placeholder="Add keyword + Enter"
          className="flex-1 text-[11px] px-2.5 py-1.5 rounded-lg border border-border bg-secondary text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          aria-label="Add brand keyword"
        />
        <button
          type="button"
          onClick={addTag}
          className="p-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/70 text-foreground"
          aria-label="Add keyword"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>
    </div>
  )
}

// ─── Main panel ──────────────────────────────────────────────────────────────

export function RightPanel() {
  const {
    state,
    setTechStack,
    setOverride,
    setBrand,
    setLive,
    resetOverrides,
    resetAll,
    setView,
  } = usePlayground()
  const [copied, setCopied] = useState(false)

  const palette      = state.preset.palette
  const hasOverrides = Object.values(state.overrides).some(Boolean)
  const activeRadius = state.overrides.borderRadius || state.brand.borderRadius || state.preset.borderRadius

  async function copyDesignMd() {
    try {
      const md = generatePrompt(state)
      await navigator.clipboard.writeText(md)
      setCopied(true)
      toast.success('Copied to clipboard', {
        description: 'DESIGN.md is ready to paste into your AI agent.',
      })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Could not copy', {
        description: 'Clipboard access was denied. Try downloading instead.',
      })
    }
  }

  function downloadDesignMd() {
    const md = generatePrompt(state)
    const slug = `${state.brand.brandName.toLowerCase().replace(/\s+/g, '-')}-${state.preset.id}-${state.uiType.id}`
    downloadText(`DESIGN-${slug}.md`, md, 'text/markdown')
    toast.success('Download started', {
      description: `DESIGN-${slug}.md`,
    })
  }

  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden">
        {/* Sticky export bar */}
        <div className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-2.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={copyDesignMd}
                className={cn(
                  'flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-bold transition-opacity',
                  copied
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-primary text-primary-foreground hover:opacity-90',
                )}
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied!' : 'Copy DESIGN.md'}
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" sideOffset={6}>
              Copy full DESIGN.md to clipboard
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={downloadDesignMd}
                className="p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors"
                aria-label="Download DESIGN.md"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" sideOffset={6}>
              Download .md file
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => setView('markdown')}
                className="p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors"
                aria-label="View DESIGN.md"
              >
                <Sparkles className="w-3.5 h-3.5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" sideOffset={6}>
              View in center panel
            </TooltipContent>
          </Tooltip>
        </div>

      <div className="gg-scroll min-h-0 flex-1 overflow-y-auto">
        {/* Brand */}
        <Section icon={Hash} title="Brand">
          <div className="flex flex-col gap-3 mt-1">
            <div>
              <p className="text-[11px] text-muted-foreground mb-1.5">Brand name</p>
              <input
                value={state.brand.brandName}
                onChange={(e) => setBrand('brandName', e.target.value)}
                placeholder="Acme"
                className="w-full text-xs px-2.5 py-2 rounded-lg border border-border bg-secondary text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                aria-label="Brand name"
              />
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground mb-1.5">Brand keywords</p>
              <KeywordsInput
                value={state.brand.brandKeywords}
                onChange={(next) => setBrand('brandKeywords', next)}
              />
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground mb-1.5">Tone</p>
              <ChipGroup<ContentTone>
                options={TONE_OPTIONS}
                value={state.brand.contentTone}
                onChange={(v) => setBrand('contentTone', v)}
              />
            </div>
          </div>
        </Section>

        {/* Tech stack */}
        <Section icon={Code2} title="Tech Stack">
          <div className="grid grid-cols-2 gap-1.5 mt-1">
            {TECH_OPTIONS.map((opt) => {
              const isActive = state.techStack === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTechStack(opt.id)}
                  className={cn(
                    'flex items-center gap-2 py-2 px-3 rounded-lg text-xs font-medium border transition-all duration-150',
                    isActive
                      ? 'bg-primary/10 border-primary/35 text-foreground'
                      : 'bg-secondary/30 border-border text-muted-foreground hover:bg-secondary hover:text-foreground',
                  )}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: isActive ? opt.color : 'currentColor', opacity: isActive ? 1 : 0.4 }}
                    aria-hidden
                  />
                  {opt.label}
                </button>
              )
            })}
          </div>
        </Section>

        {/* Colors */}
        <Section icon={Palette} title="Colors">
          <div className="flex flex-col gap-3 mt-1">
            <ColorSwatch
              label="Primary"
              value={state.overrides.primaryColor || palette.primary}
              onChange={(v) => setOverride('primaryColor', v)}
            />
            <ColorSwatch
              label="Secondary"
              value={state.overrides.secondaryColor || palette.secondary}
              onChange={(v) => setOverride('secondaryColor', v)}
            />
            <ColorSwatch
              label="Accent"
              value={state.overrides.accentColor || palette.accent}
              onChange={(v) => setOverride('accentColor', v)}
            />
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground/60 mb-2">
              Full palette
            </p>
            <div className="flex gap-1.5">
              {[
                state.overrides.primaryColor   || palette.primary,
                state.overrides.secondaryColor || palette.secondary,
                state.overrides.accentColor    || palette.accent,
                palette.background,
                palette.surface,
                palette.text,
                palette.border,
              ].map((color, i) => (
                <div
                  key={i}
                  className="h-6 flex-1 rounded-md border border-border"
                  style={{ background: color }}
                  title={color}
                  aria-label={`Palette color: ${color}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground/60 mb-2">
              Border radius
            </p>
            <div className="flex flex-wrap gap-1">
              {RADIUS_OPTIONS.map(({ label, value }) => {
                const isActive = activeRadius === value
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setOverride('borderRadius', value)}
                    className={cn(
                      'text-[11px] px-2 py-1 border transition-all font-medium',
                      isActive
                        ? 'bg-primary/10 border-primary/35 text-foreground'
                        : 'border-border text-muted-foreground hover:border-border hover:text-foreground',
                    )}
                    style={{ borderRadius: value === '9999px' ? '9999px' : '6px' }}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>
        </Section>

        {/* Typography */}
        <Section icon={Type} title="Typography">
          <div className="flex flex-col gap-3 mt-1">
            <div>
              <p className="text-[11px] text-muted-foreground mb-1.5">Heading font</p>
              <Select
                value={state.overrides.fontHeading || state.preset.fonts.heading}
                onValueChange={(v) => setOverride('fontHeading', v)}
              >
                <SelectTrigger className="w-full text-xs h-9 rounded-lg border border-border bg-secondary text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border border-border bg-background/95 backdrop-blur-xl">
                  {HEADING_FONTS.map((f) => (
                    <SelectItem key={f} value={f} className="text-xs">
                      {f.split(',')[0]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <p className="text-[11px] text-muted-foreground mb-1.5">Body font</p>
              <Select
                value={state.overrides.fontBody || state.preset.fonts.body}
                onValueChange={(v) => setOverride('fontBody', v)}
              >
                <SelectTrigger className="w-full text-xs h-9 rounded-lg border border-border bg-secondary text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border border-border bg-background/95 backdrop-blur-xl">
                  {BODY_FONTS.map((f) => (
                    <SelectItem key={f} value={f} className="text-xs">
                      {f.split(',')[0]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div
              className="p-3 rounded-lg border border-border bg-secondary/30 space-y-1"
              aria-label="Typography preview"
            >
              <p
                className="text-sm font-bold leading-tight"
                style={{ fontFamily: state.overrides.fontHeading || state.preset.fonts.heading }}
              >
                Heading sample
              </p>
              <p
                className="text-xs text-muted-foreground leading-relaxed"
                style={{ fontFamily: state.overrides.fontBody || state.preset.fonts.body }}
              >
                Body text sample — readable and clear.
              </p>
            </div>
          </div>
        </Section>

        {/* System */}
        <Section icon={Sliders} title="System">
          <div className="flex flex-col gap-3 mt-1">
            <div>
              <p className="text-[11px] text-muted-foreground mb-1.5">Spacing density</p>
              <ChipGroup<SpacingDensity>
                options={DENSITY_OPTIONS}
                value={state.brand.spacingDensity}
                onChange={(v) => setBrand('spacingDensity', v)}
              />
            </div>

            <div>
              <p className="text-[11px] text-muted-foreground mb-1.5">Dark mode</p>
              <div className="flex gap-1.5">
                {DARK_OPTIONS.map(({ id, label, icon: Icon }) => {
                  const active = state.brand.darkMode === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setBrand('darkMode', id)}
                      className={cn(
                        'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-all',
                        active
                          ? 'bg-primary/10 border-primary/35 text-foreground'
                          : 'bg-secondary/30 border-border text-muted-foreground hover:text-foreground',
                      )}
                      aria-pressed={active}
                    >
                      <Icon className="w-3 h-3" />
                      {label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="text-[11px] text-muted-foreground mb-1.5">Animation level</p>
              <ChipGroup<AnimationLevel>
                options={ANIMATION_OPTIONS}
                value={state.brand.animationLevel}
                onChange={(v) => setBrand('animationLevel', v)}
              />
            </div>

            <div>
              <p className="text-[11px] text-muted-foreground mb-1.5">Icon library</p>
              <Select
                value={state.brand.iconLibrary}
                onValueChange={(v) => setBrand('iconLibrary', v as IconLibrary)}
              >
                <SelectTrigger className="w-full text-xs h-9 rounded-lg border border-border bg-secondary text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border border-border bg-background/95 backdrop-blur-xl">
                  {(Object.keys(ICON_LIBRARY_LABELS) as IconLibrary[]).map((id) => (
                    <SelectItem key={id} value={id} className="text-xs">
                      {ICON_LIBRARY_LABELS[id]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Section>

        {/* Live sliders */}
        <Section icon={Sliders} title="Live tuning" hint="cambia el preview en vivo">
          <div className="flex flex-col gap-4 mt-1">
            <Slider
              label="Hue shift"
              value={state.live.hueShift}
              min={0}
              max={360}
              step={5}
              unit="°"
              onChange={(v) => setLive('hueShift', v)}
            />
            <Slider
              label="Section spacing"
              value={state.live.sectionSpacing}
              min={16}
              max={128}
              step={4}
              unit="px"
              onChange={(v) => setLive('sectionSpacing', v)}
            />
            <Slider
              label="Font scale"
              value={Number(state.live.fontScale.toFixed(2))}
              min={0.8}
              max={1.4}
              step={0.05}
              unit="×"
              onChange={(v) => setLive('fontScale', v)}
            />
            <Slider
              label="Surface opacity"
              value={Number(state.live.opacityLevel.toFixed(2))}
              min={0.3}
              max={1}
              step={0.05}
              onChange={(v) => setLive('opacityLevel', v)}
            />
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => {
                    setLive('hueShift', 0)
                    setLive('sectionSpacing', 48)
                    setLive('fontScale', 1)
                    setLive('opacityLevel', 1)
                  }}
                  className="flex items-center gap-2 text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset live
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={6}>
                Reset live sliders to defaults
              </TooltipContent>
            </Tooltip>
          </div>
        </Section>

        {(hasOverrides || state.brand.brandKeywords.length > 0) && (
          <div className="px-4 py-3 border-t border-border flex items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={resetOverrides}
                  className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset overrides
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={6}>
                Reset color, font, and radius overrides
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={resetAll}
                  className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors ml-auto"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset all
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={6}>
                Reset everything to defaults
              </TooltipContent>
            </Tooltip>
          </div>
        )}
      </div>
    </aside>
  )
}
