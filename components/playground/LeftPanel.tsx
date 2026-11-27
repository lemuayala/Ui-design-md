'use client'

import { useMemo, useState } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { PRESETS } from '@/lib/presets'
import { BRAND_CATEGORIES, BRAND_SYSTEMS, getBrandSystemById } from '@/lib/brand-systems'
import { UI_TYPES } from '@/lib/ui-types'
import { cn } from '@/lib/utils'
import {
  Layout,
  LayoutDashboard,
  ShoppingBag,
  LogIn,
  UserCircle,
  CreditCard,
  BookOpen,
  Puzzle,
  Zap,
  Search,
  X,
  Building2,
  Sparkles,
} from 'lucide-react'

const UI_TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  landing: Layout,
  dashboard: LayoutDashboard,
  ecommerce: ShoppingBag,
  auth: LogIn,
  profile: UserCircle,
  pricing: CreditCard,
  blog: BookOpen,
  components: Puzzle,
}

const CATEGORY_ORDER = [
  'Modern',
  'Expressive',
  'Clean',
  'Futuristic',
  'Business',
  'Retro',
  'Warm',
  'Print',
  'Premium',
]

export function LeftPanel() {
  const { state, setPreset, setDesignSystem, setUIType } = usePlayground()
  const activeBrand = getBrandSystemById(state.brand.designSystem)
  const [libraryTab, setLibraryTab] = useState<'presets' | 'brands'>(
    activeBrand ? 'brands' : 'presets',
  )
  const [brandQuery, setBrandQuery] = useState('')

  const groupedPresets = useMemo(
    () =>
      CATEGORY_ORDER.reduce<Record<string, typeof PRESETS>>((acc, cat) => {
        const items = PRESETS.filter((p) => p.category === cat)
        if (items.length) acc[cat] = items
        return acc
      }, {}),
    [],
  )

  const filteredBrandsByCategory = useMemo(() => {
    const q = brandQuery.trim().toLowerCase()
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
  }, [brandQuery])

  return (
    <aside className="flex flex-col h-full glass-panel border-r overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-panel-border glass-header shrink-0">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-sm glow-primary">
          <Zap className="w-3.5 h-3.5 text-primary-foreground fill-primary-foreground" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-foreground leading-none tracking-tight">Library</p>
          <p className="text-[10px] text-muted-foreground mt-1 leading-none truncate">
            {PRESETS.length} presets · {BRAND_SYSTEMS.length} brands · {UI_TYPES.length} UIs
          </p>
        </div>
      </div>

      {/* Mode Switcher: Presets vs Brands */}
      <div className="px-3 pt-2.5 pb-2 border-b border-panel-border/60 shrink-0">
        <div
          role="tablist"
          aria-label="Modo de librería"
          className="grid grid-cols-2 gap-1 rounded-lg bg-white/[0.03] border border-white/5 p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={libraryTab === 'presets'}
            onClick={() => setLibraryTab('presets')}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-md py-1.5 text-[10.5px] font-semibold transition-all focus-ring',
              libraryTab === 'presets'
                ? 'bg-white/[0.09] text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Sparkles className="w-3 h-3" />
            Presets ({PRESETS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={libraryTab === 'brands'}
            onClick={() => setLibraryTab('brands')}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-md py-1.5 text-[10.5px] font-semibold transition-all focus-ring',
              libraryTab === 'brands'
                ? 'bg-white/[0.09] text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Building2 className="w-3 h-3" />
            Brands ({BRAND_SYSTEMS.length})
          </button>
        </div>

        {activeBrand && (
          <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-primary/30 bg-primary/10 px-2.5 py-1.5">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-white/20"
                style={{ background: activeBrand.palette.primary }}
                aria-hidden
              />
              <span className="text-[10.5px] font-semibold text-foreground truncate">
                {activeBrand.name} activo
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDesignSystem(null)}
              className="text-muted-foreground hover:text-foreground p-0.5 rounded transition-colors"
              aria-label="Quitar design system de marca"
              title="Volver al preset base"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {libraryTab === 'presets' ? (
          <div className="px-3 pt-3 pb-2">
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground/60 px-1 mb-2">
              Design Presets
            </p>

            {Object.entries(groupedPresets).map(([category, items]) => (
              <div key={category} className="mb-0.5">
                <p className="text-[9px] uppercase tracking-[0.1em] text-muted-foreground/40 px-2 py-1">
                  {category}
                </p>
                {items.map((preset) => {
                  const isActive = !activeBrand && state.preset.id === preset.id
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setPreset(preset.id)}
                      className={cn(
                        'w-full flex items-center gap-3 px-2 py-2 rounded-lg text-left transition-all duration-150 group focus-ring',
                        isActive
                          ? 'bg-primary/12 text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--primary)_30%,transparent)]'
                          : 'text-muted-foreground hover:bg-white/[0.05] hover:text-foreground',
                      )}
                      aria-label={`Seleccionar preset ${preset.name}`}
                      aria-pressed={isActive}
                    >
                      <span
                        className="w-4 h-4 rounded-full shrink-0 ring-1 ring-white/10 transition-transform duration-150 group-hover:scale-110"
                        style={{ background: preset.accentColor }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold leading-none truncate">{preset.name}</p>
                        <p className="text-[9px] text-muted-foreground/60 mt-0.5 leading-none truncate">
                          {preset.tagline}
                        </p>
                      </div>
                      {isActive && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        ) : (
          <div className="px-3 pt-3 pb-2">
            <div className="relative mb-2.5">
              <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                value={brandQuery}
                onChange={(e) => setBrandQuery(e.target.value)}
                placeholder="Buscar marca (Linear, Stripe…)"
                className="w-full text-[11px] pl-8 pr-7 py-1.5 rounded-lg border border-panel-border bg-secondary/60 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary"
                aria-label="Buscar sistema de marca"
              />
              {brandQuery && (
                <button
                  type="button"
                  onClick={() => setBrandQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="Limpiar búsqueda"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {Object.keys(filteredBrandsByCategory).length === 0 ? (
              <p className="text-[11px] text-muted-foreground text-center py-6">
                Sin coincidencias para &ldquo;{brandQuery}&rdquo;.
              </p>
            ) : (
              Object.entries(filteredBrandsByCategory).map(([category, items]) => (
                <div key={category} className="mb-1.5">
                  <p className="text-[9px] uppercase tracking-[0.1em] text-muted-foreground/45 px-2 py-1">
                    {category}
                  </p>
                  {items.map((brand) => {
                    const isActive = activeBrand?.id === brand.id
                    return (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() => setDesignSystem(brand.id)}
                        className={cn(
                          'w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-left transition-all duration-150 group focus-ring',
                          isActive
                            ? 'bg-primary/12 text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--primary)_30%,transparent)]'
                            : 'text-muted-foreground hover:bg-white/[0.05] hover:text-foreground',
                        )}
                        aria-label={`Aplicar sistema ${brand.name}`}
                        aria-pressed={isActive}
                      >
                        <span className="relative flex items-center shrink-0">
                          <span
                            className="w-4 h-4 rounded-full ring-1 ring-white/15"
                            style={{ background: brand.palette.primary }}
                            aria-hidden="true"
                          />
                          <span
                            className="w-2.5 h-2.5 rounded-full -ml-1.5 ring-1 ring-black/40"
                            style={{ background: brand.palette.background }}
                            aria-hidden="true"
                          />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold leading-none truncate">{brand.name}</p>
                          <p className="text-[9px] text-muted-foreground/60 mt-0.5 leading-none truncate">
                            {brand.tagline}
                          </p>
                        </div>
                        {isActive && (
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              ))
            )}
          </div>
        )}

        {/* UI Types */}
        <div className="px-3 pb-4">
          <div className="h-px bg-panel-border my-3" />
          <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground/60 px-1 mb-2.5">
            UI Type
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {UI_TYPES.map((uiType) => {
              const Icon = UI_TYPE_ICONS[uiType.id] || Layout
              const isActive = state.uiType.id === uiType.id
              return (
                <button
                  key={uiType.id}
                  type="button"
                  onClick={() => setUIType(uiType.id)}
                  className={cn(
                    'flex flex-col items-center gap-1.5 p-2.5 rounded-xl border text-center transition-all duration-150 group focus-ring card-interactive',
                    isActive
                      ? 'bg-primary/10 border-primary/35 text-foreground shadow-sm'
                      : 'bg-white/[0.025] border-panel-border text-muted-foreground hover:bg-white/[0.05] hover:text-foreground',
                  )}
                  aria-label={`Seleccionar tipo de UI ${uiType.name}`}
                  aria-pressed={isActive}
                >
                  <Icon
                    className={cn(
                      'w-4 h-4 transition-colors',
                      isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground',
                    )}
                  />
                  <span className="text-[10px] font-medium leading-tight">{uiType.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Footer: current system summary */}
      <div className="px-3 py-2.5 border-t border-panel-border glass-header shrink-0">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full shrink-0 ring-1 ring-white/10"
            style={{ background: activeBrand ? activeBrand.palette.primary : state.preset.accentColor }}
            aria-hidden="true"
          />
          <p className="text-[10px] text-muted-foreground truncate leading-none">
            {activeBrand ? activeBrand.name : state.preset.name} &middot; {state.uiType.name}
          </p>
        </div>
      </div>
    </aside>
  )
}
