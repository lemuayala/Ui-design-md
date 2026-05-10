'use client'

import { PRESETS } from '@/lib/presets'
import { UI_TYPES } from '@/lib/ui-types'
import {
  ICON_LIBRARY_LABELS,
  type AnimationLevel,
  type ContentTone,
  type DarkMode,
  type IconLibrary,
  type SpacingDensity,
} from '@/lib/parameters'
import type { ParameterControlKey, ParameterControlValue, ParameterValues } from '@/lib/parameter-values'
import { POPULAR_DESIGN_SYSTEM_IDS } from '@/lib/design-system-ids'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { X, Plus } from 'lucide-react'
import { useState } from 'react'

const TECH_OPTIONS = [
  { id: 'html-css', label: 'HTML + CSS' },
  { id: 'react', label: 'React' },
  { id: 'next', label: 'Next.js' },
  { id: 'tailwind', label: 'Tailwind / shadcn' },
  { id: 'vue', label: 'Vue' },
  { id: 'svelte', label: 'SvelteKit' },
] as const

const RADIUS_ORDER = ['0px', '4px', '8px', '12px', '16px', '24px', '9999px'] as const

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

export interface ParameterControlsProps {
  values: ParameterValues
  onChange: (key: ParameterControlKey, value: ParameterControlValue) => void
  className?: string
}

export function ParameterControls({ values, onChange, className }: ParameterControlsProps) {
  const [keywordDraft, setKeywordDraft] = useState('')

  const radiusIndex = Math.max(0, RADIUS_ORDER.indexOf(values.border_radius as (typeof RADIUS_ORDER)[number]))
  const radiusSliderVal = radiusIndex >= 0 ? radiusIndex : 2

  function setRadiusFromSlider(idx: number) {
    const i = Math.round(idx)
    const clamped = Math.min(RADIUS_ORDER.length - 1, Math.max(0, i))
    onChange('border_radius', RADIUS_ORDER[clamped])
  }

  function addKeyword() {
    const v = keywordDraft.trim()
    if (!v || values.brand_keywords.includes(v)) {
      setKeywordDraft('')
      return
    }
    onChange('brand_keywords', [...values.brand_keywords, v])
    setKeywordDraft('')
  }

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <section className="space-y-3" aria-labelledby="pc-brand">
        <h2 id="pc-brand" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Marca y brief
        </h2>
        <div className="space-y-1.5">
          <Label htmlFor="brand_name">Nombre de marca</Label>
          <Input
            id="brand_name"
            value={values.brand_name}
            onChange={(e) => onChange('brand_name', e.target.value)}
            autoComplete="organization"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="design_system">Design system (catálogo)</Label>
          <select
            id="design_system"
            value={values.design_system === '' ? 'none' : values.design_system}
            onChange={(e) => onChange('design_system', e.target.value === 'none' ? '' : e.target.value)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {POPULAR_DESIGN_SYSTEM_IDS.map((id) => (
              <option key={id} value={id === 'none' ? 'none' : id}>
                {id === 'none' ? '— Ninguno —' : id}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="space-y-3" aria-labelledby="pc-core">
        <h2 id="pc-core" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Preset y stack
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="preset">Preset visual</Label>
            <select
              id="preset"
              value={values.preset}
              onChange={(e) => onChange('preset', e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ui_type">Tipo de UI</Label>
            <select
              id="ui_type"
              value={values.ui_type}
              onChange={(e) => onChange('ui_type', e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {UI_TYPES.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="tech_stack">Tech stack</Label>
            <select
              id="tech_stack"
              value={values.tech_stack}
              onChange={(e) => onChange('tech_stack', e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {TECH_OPTIONS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="space-y-3" aria-labelledby="pc-colors">
        <h2 id="pc-colors" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Color
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {(
            [
              ['primary_color', 'Primario', values.primary_color],
              ['secondary_color', 'Secundario', values.secondary_color],
              ['accent_color', 'Acento', values.accent_color],
            ] as const
          ).map(([key, label, hex]) => (
            <div key={key} className="flex items-center gap-3">
              <Label htmlFor={key} className="w-24 shrink-0 text-muted-foreground">
                {label}
              </Label>
              <input
                id={key}
                type="color"
                value={hex.startsWith('#') ? hex : '#6366f1'}
                onChange={(e) => onChange(key, e.target.value)}
                className="h-9 w-12 cursor-pointer rounded border border-input bg-background"
                aria-label={`${label} color`}
              />
              <Input
                value={hex}
                onChange={(e) => onChange(key, e.target.value)}
                className="font-mono text-xs"
                aria-label={`${label} hex`}
              />
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Radio de bordes</span>
            <span className="font-mono">{values.border_radius}</span>
          </div>
          <Slider
            value={[radiusSliderVal]}
            min={0}
            max={RADIUS_ORDER.length - 1}
            step={1}
            onValueChange={(v) => setRadiusFromSlider(v[0] ?? 0)}
            aria-label="Border radius"
          />
        </div>
      </section>

      <section className="space-y-3" aria-labelledby="pc-type">
        <h2 id="pc-type" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Tipografía
        </h2>
        <div className="space-y-1.5">
          <Label htmlFor="heading_font">Heading</Label>
          <select
            id="heading_font"
            value={values.heading_font}
            onChange={(e) => onChange('heading_font', e.target.value)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {HEADING_FONTS.map((f) => (
              <option key={f} value={f}>
                {f.split(',')[0]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="body_font">Body</Label>
          <select
            id="body_font"
            value={values.body_font}
            onChange={(e) => onChange('body_font', e.target.value)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {BODY_FONTS.map((f) => (
              <option key={f} value={f}>
                {f.split(',')[0]}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="space-y-3" aria-labelledby="pc-system">
        <h2 id="pc-system" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Sistema
        </h2>
        <div className="space-y-1.5">
          <Label htmlFor="spacing_density">Densidad de espacio</Label>
          <select
            id="spacing_density"
            value={values.spacing_density}
            onChange={(e) => onChange('spacing_density', e.target.value as SpacingDensity)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="compact">Compact</option>
            <option value="normal">Normal</option>
            <option value="spacious">Spacious</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="dark_mode">Modo oscuro</Label>
          <select
            id="dark_mode"
            value={values.dark_mode}
            onChange={(e) => onChange('dark_mode', e.target.value as DarkMode)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="false">Claro</option>
            <option value="true">Oscuro</option>
            <option value="both">Ambos</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="animation_level">Animación</Label>
          <select
            id="animation_level"
            value={values.animation_level}
            onChange={(e) => onChange('animation_level', e.target.value as AnimationLevel)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="none">None</option>
            <option value="minimal">Minimal</option>
            <option value="moderate">Moderate</option>
            <option value="rich">Rich</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="content_tone">Tono de contenido</Label>
          <select
            id="content_tone"
            value={values.content_tone}
            onChange={(e) => onChange('content_tone', e.target.value as ContentTone)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="professional">Professional</option>
            <option value="playful">Playful</option>
            <option value="luxury">Luxury</option>
            <option value="technical">Technical</option>
            <option value="minimal">Minimal</option>
            <option value="startup">Startup</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="primary_icon_library">Iconos</Label>
          <select
            id="primary_icon_library"
            value={values.primary_icon_library}
            onChange={(e) => onChange('primary_icon_library', e.target.value as IconLibrary)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {(Object.keys(ICON_LIBRARY_LABELS) as IconLibrary[]).map((id) => (
              <option key={id} value={id}>
                {ICON_LIBRARY_LABELS[id]}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="space-y-3" aria-labelledby="pc-keywords">
        <h2 id="pc-keywords" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Keywords
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {values.brand_keywords.map((kw) => (
            <span
              key={kw}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-xs"
            >
              {kw}
              <button
                type="button"
                onClick={() => onChange('brand_keywords', values.brand_keywords.filter((k) => k !== kw))}
                className="text-muted-foreground hover:text-foreground"
                aria-label={`Quitar ${kw}`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            value={keywordDraft}
            onChange={(e) => setKeywordDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addKeyword()
              }
            }}
            placeholder="Añadir keyword"
            aria-label="Nueva keyword"
          />
          <Button type="button" variant="secondary" size="icon" onClick={addKeyword} aria-label="Añadir">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="pc-live">
        <h2 id="pc-live" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Ajuste en vivo
        </h2>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Hue shift</span>
            <span className="font-mono">{values.hue_shift}°</span>
          </div>
          <Slider
            value={[values.hue_shift]}
            min={0}
            max={360}
            step={5}
            onValueChange={(v) => onChange('hue_shift', v[0] ?? 0)}
            aria-label="Hue shift"
          />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Section spacing</span>
            <span className="font-mono">{values.section_spacing}px</span>
          </div>
          <Slider
            value={[values.section_spacing]}
            min={16}
            max={128}
            step={4}
            onValueChange={(v) => onChange('section_spacing', v[0] ?? 48)}
            aria-label="Section spacing"
          />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Font scale</span>
            <span className="font-mono">{values.font_scale.toFixed(2)}×</span>
          </div>
          <Slider
            value={[values.font_scale]}
            min={0.8}
            max={1.4}
            step={0.05}
            onValueChange={(v) => onChange('font_scale', v[0] ?? 1)}
            aria-label="Font scale"
          />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Opacidad superficie</span>
            <span className="font-mono">{values.opacity_level.toFixed(2)}</span>
          </div>
          <Slider
            value={[values.opacity_level]}
            min={0.3}
            max={1}
            step={0.05}
            onValueChange={(v) => onChange('opacity_level', v[0] ?? 1)}
            aria-label="Opacity level"
          />
        </div>
      </section>
    </div>
  )
}
