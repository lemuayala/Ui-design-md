'use client'

import { usePlayground } from '@/lib/playground-context'
import { PRESETS } from '@/lib/presets'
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
} from 'lucide-react'

const UI_TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  landing:    Layout,
  dashboard:  LayoutDashboard,
  ecommerce:  ShoppingBag,
  auth:       LogIn,
  profile:    UserCircle,
  pricing:    CreditCard,
  blog:       BookOpen,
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
  const { state, setPreset, setUIType } = usePlayground()

  const grouped = CATEGORY_ORDER.reduce<Record<string, typeof PRESETS>>((acc, cat) => {
    const items = PRESETS.filter((p) => p.category === cat)
    if (items.length) acc[cat] = items
    return acc
  }, {})

  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden">
      {/* Header */}
      <div className="flex shrink-0 items-center gap-2.5 border-b border-border px-4 py-3.5">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary shadow-sm">
          <Zap className="w-3.5 h-3.5 text-primary-foreground fill-primary-foreground" />
        </div>
        <div>
          <p className="text-xs font-bold text-foreground leading-none tracking-tight">Library</p>
          <p className="text-[11px] text-muted-foreground mt-1 leading-none">{PRESETS.length} presets · {UI_TYPES.length} UI types</p>
        </div>
      </div>

      <div className="gg-scroll min-h-0 flex-1 overflow-y-auto">
        {/* Design Presets */}
        <div className="px-3 pt-3.5 pb-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground/60 px-1 mb-2.5">
            Design Presets
          </p>

          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="mb-0.5">
              <p className="px-2 py-1 text-[11px] uppercase tracking-wider text-muted-foreground/70">
                {category}
              </p>
              {items.map((preset) => {
                const isActive = state.preset.id === preset.id
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setPreset(preset.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-2 py-2 rounded-lg text-left transition-all duration-150 group focus-ring',
                      isActive
                        ? 'bg-primary/12 text-foreground shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--primary)_30%,transparent)]'
                        : 'text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground',
                    )}
                    aria-label={`Select ${preset.name} preset`}
                    aria-pressed={isActive}
                  >
                    {/* Gradient color swatch */}
                    <span
                      className="h-4 w-4 shrink-0 rounded-full ring-1 ring-border transition-transform duration-150 group-hover:scale-110"
                      style={{ background: preset.accentColor }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold leading-none truncate">{preset.name}</p>
                      <p className="text-[11px] text-muted-foreground/60 mt-0.5 leading-none truncate">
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

        {/* UI Types */}
        <div className="px-3 pb-4">
          <div className="my-3 h-px bg-border" />
          <p className="mb-2.5 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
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
                      : 'border-border bg-foreground/[0.03] text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground',
                  )}
                  aria-label={`Select ${uiType.name} UI type`}
                  aria-pressed={isActive}
                >
                  <Icon
                    className={cn(
                      'w-4 h-4 transition-colors',
                      isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground',
                    )}
                  />
                  <span className="text-[11px] font-medium leading-tight">{uiType.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Footer: current preset summary */}
      <div className="shrink-0 border-t border-border px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full shrink-0 ring-1 ring-white/10"
            style={{ background: state.preset.accentColor }}
            aria-hidden="true"
          />
          <p className="text-[11px] text-muted-foreground truncate leading-none">
            {state.preset.name} &middot; {state.uiType.name}
          </p>
        </div>
      </div>
    </aside>
  )
}
