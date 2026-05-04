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

const CATEGORY_ORDER = ['Modern', 'Expressive', 'Clean', 'Futuristic', 'Business', 'Retro', 'Warm', 'Print', 'Premium']

export function LeftPanel() {
  const { state, setPreset, setUIType } = usePlayground()

  const grouped = CATEGORY_ORDER.reduce<Record<string, typeof PRESETS>>((acc, cat) => {
    const items = PRESETS.filter((p) => p.category === cat)
    if (items.length) acc[cat] = items
    return acc
  }, {})

  return (
    <aside className="flex flex-col h-full bg-panel-bg border-r border-panel-border overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-panel-border bg-panel-header shrink-0">
        <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5 text-primary-foreground" />
        </div>
        <div>
          <p className="text-xs font-semibold text-foreground leading-none">UIForge</p>
          <p className="text-[10px] text-muted-foreground mt-0.5 leading-none">Design Playground</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {/* Design Presets */}
        <div className="px-3 pt-4 pb-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground px-1 mb-3">
            Design Presets
          </p>
          <div className="flex flex-col gap-1">
            {Object.entries(grouped).map(([category, items]) => (
              <div key={category}>
                <p className="text-[9px] uppercase tracking-widest text-muted-foreground/60 px-2 py-1">
                  {category}
                </p>
                {items.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => setPreset(preset.id)}
                    className={cn(
                      'w-full flex items-center gap-3 px-2 py-2.5 rounded-lg text-left transition-all duration-150 group',
                      state.preset.id === preset.id
                        ? 'bg-primary/10 text-foreground'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                    )}
                    aria-label={`Select ${preset.name} preset`}
                  >
                    {/* Color swatch */}
                    <span
                      className="w-4 h-4 rounded-full shrink-0 ring-1 ring-white/10 transition-transform group-hover:scale-110"
                      style={{ background: preset.accentColor }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium leading-none truncate">{preset.name}</p>
                      <p className="text-[10px] text-muted-foreground/70 mt-0.5 leading-none truncate">
                        {preset.tagline}
                      </p>
                    </div>
                    {state.preset.id === preset.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* UI Types */}
        <div className="px-3 pt-2 pb-4">
          <div className="h-px bg-panel-border my-3" />
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground px-1 mb-3">
            UI Type
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {UI_TYPES.map((uiType) => {
              const Icon = UI_TYPE_ICONS[uiType.id] || Layout
              const isActive = state.uiType.id === uiType.id
              return (
                <button
                  key={uiType.id}
                  onClick={() => setUIType(uiType.id)}
                  className={cn(
                    'flex flex-col items-center gap-1.5 p-2.5 rounded-lg border text-center transition-all duration-150 group',
                    isActive
                      ? 'bg-primary/10 border-primary/40 text-foreground'
                      : 'bg-secondary/40 border-panel-border text-muted-foreground hover:bg-secondary hover:border-border hover:text-foreground',
                  )}
                  aria-label={`Select ${uiType.name} UI type`}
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
    </aside>
  )
}
