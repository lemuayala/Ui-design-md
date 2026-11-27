'use client'

import { Zap, Globe, FileCode2, Palette, Github, X } from 'lucide-react'
import { usePlayground, type CenterView } from '@/lib/playground-context'
import { getBrandSystemById } from '@/lib/brand-systems'
import { cn } from '@/lib/utils'

const VIEW_TABS: {
  id: CenterView
  label: string
  hint: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: 'browser', label: 'Browser', hint: 'Live preview en marco activo', icon: Globe },
  { id: 'markdown', label: 'DESIGN.md', hint: 'Prompt premium para tu agente', icon: FileCode2 },
  { id: 'tokens', label: 'Tokens', hint: 'CSS vars + paleta + WCAG', icon: Palette },
]

export function TopHeader() {
  const { view, setView, state, setDesignSystem } = usePlayground()
  const activeBrand = getBrandSystemById(state.brand.designSystem)

  return (
    <header className="hidden lg:flex items-center justify-between gap-4 px-5 py-2.5 border-b border-panel-border glass-header shrink-0 relative z-10">
      <div className="flex items-center gap-3 shrink-0">
        <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-sm glow-primary">
          <Zap className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
        </div>
        <div>
          <p className="text-sm font-bold text-foreground tracking-tight leading-none">UIForge</p>
          <p className="text-[10px] text-muted-foreground mt-1 leading-none">
            Premium DESIGN.md generator · live preview
          </p>
        </div>
      </div>

      <nav
        role="tablist"
        aria-label="Vista activa del centro"
        className="flex items-center gap-1 rounded-xl border border-white/5 bg-white/[0.04] p-1 backdrop-blur"
      >
        {VIEW_TABS.map((t) => {
          const Icon = t.icon
          const active = view === t.id
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls={`view-${t.id}`}
              title={t.hint}
              onClick={() => setView(t.id)}
              className={cn(
                'group flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all focus-ring',
                active
                  ? 'bg-foreground/[0.08] text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.04]',
              )}
            >
              <Icon
                className={cn(
                  'w-3.5 h-3.5 transition-colors',
                  active ? 'text-primary' : 'group-hover:text-foreground',
                )}
              />
              {t.label}
            </button>
          )
        })}
      </nav>

      <div className="flex items-center gap-2.5 shrink-0">
        {activeBrand && (
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-primary/30 bg-primary/10">
            <span
              className="w-2 h-2 rounded-full ring-1 ring-white/20"
              style={{ background: activeBrand.palette.primary }}
              aria-hidden
            />
            <span className="text-[11px] font-semibold text-foreground">{activeBrand.name}</span>
            <button
              type="button"
              onClick={() => setDesignSystem(null)}
              className="text-muted-foreground hover:text-foreground ml-0.5"
              aria-label="Quitar marca activa"
              title="Quitar sistema de marca"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <div
          className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.03] backdrop-blur-sm"
          aria-label="Preset y tipo de UI activo"
        >
          <span
            className="w-2 h-2 rounded-full ring-1 ring-white/15"
            style={{ background: activeBrand ? activeBrand.palette.primary : state.preset.accentColor }}
            aria-hidden
          />
          <span className="text-[11px] font-semibold text-foreground tabular-nums">
            {state.preset.name}
          </span>
          <span className="text-[10px] text-muted-foreground/50">·</span>
          <span className="text-[11px] text-muted-foreground">{state.uiType.name}</span>
        </div>

        <a
          href="https://github.com/lemuayala/Ui-design-md"
          target="_blank"
          rel="noreferrer"
          className="p-2 rounded-lg border border-white/5 bg-white/[0.03] text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors"
          aria-label="GitHub"
        >
          <Github className="w-4 h-4" />
        </a>
      </div>
    </header>
  )
}
