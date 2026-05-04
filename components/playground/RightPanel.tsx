'use client'

import { useState, useMemo } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { generatePrompt, generateShortPrompt } from '@/lib/prompt-generator'
import { type TechStack } from '@/lib/presets'
import { cn } from '@/lib/utils'
import {
  Copy,
  Check,
  Download,
  ChevronDown,
  ChevronUp,
  Wand2,
  RotateCcw,
  Palette,
  Type,
  Code2,
} from 'lucide-react'

const TECH_OPTIONS: { id: TechStack; label: string; short: string }[] = [
  { id: 'next', label: 'Next.js', short: 'Next' },
  { id: 'react', label: 'React', short: 'React' },
  { id: 'tailwind', label: 'React + shadcn', short: 'shadcn' },
  { id: 'vue', label: 'Vue 3', short: 'Vue' },
  { id: 'svelte', label: 'SvelteKit', short: 'Svelte' },
  { id: 'html-css', label: 'HTML + CSS', short: 'HTML' },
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

const RADIUS_OPTIONS = ['0px', '4px', '8px', '12px', '16px', '24px', '9999px']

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
        className="relative w-8 h-8 rounded-lg border border-border overflow-hidden cursor-pointer shrink-0 shadow-sm hover:ring-1 hover:ring-primary transition-all"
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
        <p className="text-[10px] text-muted-foreground leading-none mb-1">{label}</p>
        <p className="text-[11px] font-mono text-foreground truncate">{value}</p>
      </div>
    </div>
  )
}

function Section({
  icon: Icon,
  title,
  defaultOpen = true,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-panel-border">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-3 text-left hover:bg-secondary/40 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs font-semibold text-foreground">{title}</span>
        </div>
        {open ? (
          <ChevronUp className="w-3 h-3 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-3 h-3 text-muted-foreground" />
        )}
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  )
}

type Tab = 'customize' | 'prompt'

export function RightPanel() {
  const { state, setTechStack, setOverride, resetOverrides } = usePlayground()
  const [tab, setTab] = useState<Tab>('customize')
  const [copied, setCopied] = useState(false)
  const [copiedShort, setCopiedShort] = useState(false)

  const fullPrompt = useMemo(() => generatePrompt(state), [state])
  const shortPrompt = useMemo(() => generateShortPrompt(state), [state])

  const palette = state.preset.palette
  const hasOverrides = Object.values(state.overrides).some(Boolean)

  async function copy(text: string, setter: (v: boolean) => void) {
    await navigator.clipboard.writeText(text)
    setter(true)
    setTimeout(() => setter(false), 2000)
  }

  function download() {
    const blob = new Blob([fullPrompt], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `DESIGN-${state.preset.id}-${state.uiType.id}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <aside className="flex flex-col h-full bg-panel-bg border-l border-panel-border overflow-hidden">
      {/* Tab switcher */}
      <div className="flex items-center border-b border-panel-border bg-panel-header shrink-0">
        {(['customize', 'prompt'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              'flex-1 py-3 text-xs font-semibold transition-colors capitalize border-b-2',
              tab === t
                ? 'text-foreground border-primary'
                : 'text-muted-foreground border-transparent hover:text-foreground',
            )}
          >
            {t === 'customize' ? 'Customize' : 'Prompt'}
          </button>
        ))}
      </div>

      {tab === 'customize' && (
        <div className="flex-1 overflow-y-auto min-h-0">
          {/* Tech stack */}
          <Section icon={Code2} title="Tech Stack">
            <div className="grid grid-cols-2 gap-1.5 mt-1">
              {TECH_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setTechStack(opt.id)}
                  className={cn(
                    'py-2 px-3 rounded-lg text-xs font-medium border transition-all duration-150',
                    state.techStack === opt.id
                      ? 'bg-primary/10 border-primary/40 text-foreground'
                      : 'bg-secondary/40 border-panel-border text-muted-foreground hover:bg-secondary hover:text-foreground',
                  )}
                >
                  {opt.label}
                </button>
              ))}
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

            {/* Border radius */}
            <div className="mt-4">
              <p className="text-[10px] text-muted-foreground mb-2">Border Radius</p>
              <div className="flex flex-wrap gap-1.5">
                {RADIUS_OPTIONS.map((r) => {
                  const active = (state.overrides.borderRadius || state.preset.borderRadius) === r
                  return (
                    <button
                      key={r}
                      onClick={() => setOverride('borderRadius', r)}
                      className={cn(
                        'text-[10px] px-2 py-1 border rounded-md transition-all',
                        active
                          ? 'bg-primary/10 border-primary/40 text-foreground'
                          : 'border-panel-border text-muted-foreground hover:border-border hover:text-foreground',
                      )}
                      style={{ borderRadius: r === '9999px' ? '9999px' : '6px' }}
                    >
                      {r}
                    </button>
                  )
                })}
              </div>
            </div>
          </Section>

          {/* Typography */}
          <Section icon={Type} title="Typography" defaultOpen={false}>
            <div className="flex flex-col gap-3 mt-1">
              <div>
                <p className="text-[10px] text-muted-foreground mb-1.5">Heading Font</p>
                <select
                  value={state.overrides.fontHeading || state.preset.fonts.heading}
                  onChange={(e) => setOverride('fontHeading', e.target.value)}
                  className="w-full text-xs px-2.5 py-2 rounded-lg border border-panel-border bg-secondary text-foreground cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {HEADING_FONTS.map((f) => (
                    <option key={f} value={f}>
                      {f.split(',')[0]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground mb-1.5">Body Font</p>
                <select
                  value={state.overrides.fontBody || state.preset.fonts.body}
                  onChange={(e) => setOverride('fontBody', e.target.value)}
                  className="w-full text-xs px-2.5 py-2 rounded-lg border border-panel-border bg-secondary text-foreground cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {BODY_FONTS.map((f) => (
                    <option key={f} value={f}>
                      {f.split(',')[0]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Section>

          {/* Reset */}
          {hasOverrides && (
            <div className="px-4 py-3">
              <button
                onClick={resetOverrides}
                className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Reset to preset defaults
              </button>
            </div>
          )}

          {/* Palette preview */}
          <div className="px-4 py-3 border-t border-panel-border">
            <p className="text-[10px] text-muted-foreground mb-2">Palette Preview</p>
            <div className="flex gap-1.5 flex-wrap">
              {[
                state.overrides.primaryColor || palette.primary,
                state.overrides.secondaryColor || palette.secondary,
                state.overrides.accentColor || palette.accent,
                palette.background,
                palette.surface,
              ].map((color, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-md border border-white/10"
                  style={{ background: color }}
                  title={color}
                  aria-label={`Color swatch: ${color}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'prompt' && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Short prompt */}
          <div className="px-4 py-3 border-b border-panel-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-semibold">Quick Prompt</span>
              </div>
              <button
                onClick={() => copy(shortPrompt, setCopiedShort)}
                className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Copy quick prompt"
              >
                {copiedShort ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                {copiedShort ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed bg-secondary/60 rounded-lg p-2.5 border border-panel-border line-clamp-4">
              {shortPrompt}
            </p>
          </div>

          {/* Full DESIGN.md */}
          <div className="flex-1 flex flex-col overflow-hidden px-4 py-3">
            <div className="flex items-center justify-between mb-2 shrink-0">
              <span className="text-xs font-semibold">DESIGN.md</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={download}
                  className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Download DESIGN.md"
                >
                  <Download className="w-3 h-3" />
                  .md
                </button>
                <button
                  onClick={() => copy(fullPrompt, setCopied)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-primary text-primary-foreground text-[10px] font-semibold hover:opacity-90 transition-opacity"
                  aria-label="Copy full DESIGN.md prompt"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied!' : 'Copy all'}
                </button>
              </div>
            </div>
            <pre className="flex-1 overflow-y-auto text-[10px] leading-relaxed font-mono text-muted-foreground bg-secondary/40 rounded-lg p-3 border border-panel-border whitespace-pre-wrap break-words min-h-0">
              {fullPrompt}
            </pre>
          </div>

          {/* Metadata strip */}
          <div className="px-4 py-2.5 border-t border-panel-border bg-panel-header shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: state.preset.accentColor }}
                  aria-hidden="true"
                />
                <span className="text-[10px] text-muted-foreground">
                  {state.preset.name} · {state.uiType.name}
                </span>
              </div>
              <span className="text-[10px] text-muted-foreground">
                {fullPrompt.length.toLocaleString()} chars
              </span>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
