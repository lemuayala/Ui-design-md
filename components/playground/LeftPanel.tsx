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
    <aside className="flex flex-col h-full glass-panel border-r overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-panel-border glass-header shrink-0">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-sm glow-primary">
          <Zap className="w-3.5 h-3.5 text-primary-foreground fill-primary-foreground" />
        </div>
        <div>
          <p className="text-xs font-bold text-foreground leading-none tracking-tight">Library</p>
          <p className="text-[10px] text-muted-foreground mt-1 leading-none">{PRESETS.length} presets · {UI_TYPES.length} UI types</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {/* Design Presets */}
        <div className="px-3 pt-3.5 pb-2">
          <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground/60 px-1 mb-2.5">
            Design Presets
          </p>

          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="mb-0.5">
              <p className="text-[9px] uppercase tracking-[0.1em] text-muted-foreground/40 px-2 py-1">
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
                        : 'text-muted-foreground hover:bg-white/[0.05] hover:text-foreground',
                    )}
                    aria-label={`Select ${preset.name} preset`}
                    aria-pressed={isActive}
                  >
                    {/* Gradient color swatch */}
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
                  aria-label={`Select ${uiType.name} UI type`}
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

      {/* Footer: current preset summary */}
      <div className="px-3 py-2.5 border-t border-panel-border glass-header shrink-0">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full shrink-0 ring-1 ring-white/10"
            style={{ background: state.preset.accentColor }}
            aria-hidden="true"
          />
          <p className="text-[10px] text-muted-foreground truncate leading-none">
            {state.preset.name} &middot; {state.uiType.name}
          </p>
        </div>
      </div>
    </aside>
  )
}
