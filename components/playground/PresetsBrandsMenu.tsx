'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Wand2, Check, ChevronDown, Search, X } from 'lucide-react'
import { PRESETS } from '@/lib/presets'
import { BRAND_CATEGORIES, BRAND_SYSTEMS, getBrandSystemById } from '@/lib/brand-systems'
import { usePlayground } from '@/lib/playground-context'
import { useT } from '@/lib/i18n/provider'
import { Segmented } from './Segmented'
import { cn } from '@/lib/utils'

export function PresetsBrandsMenu({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { state, setPreset, setDesignSystem } = usePlayground()
  const t = useT()
  const activeBrand = getBrandSystemById(state.brand.designSystem)
  const [tab, setTab] = useState<'presets' | 'brands'>(activeBrand ? 'brands' : 'presets')
  const [query, setQuery] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function onDoc(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) onOpenChange(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onOpenChange(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onOpenChange])

  const filteredBrands = useMemo(() => {
    const q = query.trim().toLowerCase()
    return BRAND_CATEGORIES.reduce<Record<string, (typeof BRAND_SYSTEMS)[number][]>>((acc, cat) => {
      const items = BRAND_SYSTEMS.filter(
        (b) =>
          b.category === cat &&
          (!q ||
            b.name.toLowerCase().includes(q) ||
            b.id.toLowerCase().includes(q) ||
            b.tagline.toLowerCase().includes(q)),
      )
      if (items.length) acc[cat] = items
      return acc
    }, {})
  }, [query])

  const activeLabel = activeBrand ? activeBrand.name : state.preset.name
  const activeDot = activeBrand ? activeBrand.palette.primary : state.preset.accentColor

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        title="Presets & Brand Systems (P)"
        className={cn(
          'flex h-8 items-center gap-1.5 rounded-full border border-border bg-foreground/[0.03] px-3 text-xs font-medium transition-colors focus-ring',
          'hover:bg-foreground/[0.06] hover:text-foreground',
          open ? 'text-foreground bg-foreground/[0.07]' : 'text-muted-foreground',
        )}
      >
        <span
          className="h-2 w-2 shrink-0 rounded-full ring-1 ring-foreground/20"
          style={{ background: activeDot }}
          aria-hidden
        />
        <Wand2 className="h-3.5 w-3.5 sm:hidden" />
        <span className="hidden sm:inline max-w-[110px] truncate text-foreground">
          {activeLabel}
        </span>
        <ChevronDown className={cn('h-3 w-3 transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Presets and Brand Systems"
          className="absolute right-0 top-[calc(100%+8px)] z-50 w-[320px] sm:w-[350px] origin-top-right rounded-2xl border border-border bg-popover/95 p-2.5 text-popover-foreground shadow-2xl backdrop-blur-2xl"
        >
          <div className="space-y-2 pb-2 border-b border-border">
            <Segmented<'presets' | 'brands'>
              options={[
                { value: 'presets', label: `${t('menu.presetsTab')} (${PRESETS.length})` },
                { value: 'brands', label: `${t('menu.brandsTab')} (${BRAND_SYSTEMS.length})` },
              ]}
              value={tab}
              onChange={setTab}
            />

            {tab === 'brands' && (
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="uf-brand-search"
                  name="brandSearch"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('menu.searchBrands')}
                  className="w-full rounded-xl border border-border bg-foreground/[0.04] py-1.5 pl-8 pr-7 text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring/40"
                  autoFocus
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="gg-scroll max-h-[380px] overflow-y-auto pt-2 space-y-1">
            {tab === 'presets' ? (
              PRESETS.map((preset) => {
                const active = !activeBrand && state.preset.id === preset.id
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setPreset(preset.id)
                      onOpenChange(false)
                    }}
                    className={cn(
                      'flex w-full items-start gap-3 rounded-xl px-2.5 py-2 text-left transition-colors',
                      'hover:bg-foreground/[0.06]',
                      active && 'bg-foreground/[0.05]',
                    )}
                  >
                    <div
                      className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl ring-1 ring-foreground/15"
                      style={{ background: preset.previewBg }}
                    >
                      <div
                        className="absolute inset-1.5 rounded-lg border border-white/25 backdrop-blur-md"
                        style={{ background: `${preset.accentColor}55` }}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-foreground">{preset.name}</span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-primary" />}
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                        {preset.tagline}
                      </p>
                    </div>
                  </button>
                )
              })
            ) : Object.keys(filteredBrands).length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">
                No brands match &ldquo;{query}&rdquo;
              </p>
            ) : (
              Object.entries(filteredBrands).map(([cat, items]) => (
                <div key={cat} className="space-y-0.5 pb-1.5">
                  <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/65">
                    {cat}
                  </p>
                  {items.map((brand) => {
                    const active = activeBrand?.id === brand.id
                    return (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() => {
                          setDesignSystem(brand.id)
                          onOpenChange(false)
                        }}
                        className={cn(
                          'flex w-full items-start gap-3 rounded-xl px-2.5 py-2 text-left transition-colors',
                          'hover:bg-foreground/[0.06]',
                          active && 'bg-foreground/[0.05]',
                        )}
                      >
                        <div
                          className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl ring-1 ring-foreground/15"
                          style={{ background: brand.palette.background }}
                        >
                          <div
                            className="absolute inset-2 rounded-lg"
                            style={{ background: brand.palette.primary }}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-foreground">
                              {brand.name}
                            </span>
                            {active && <Check className="h-3.5 w-3.5 shrink-0 text-primary" />}
                          </div>
                          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                            {brand.tagline}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
