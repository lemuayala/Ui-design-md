'use client'

import { Zap, Layers, Cpu, Sparkles } from 'lucide-react'
import { PRESETS } from '@/lib/presets'
import { UI_TYPES } from '@/lib/ui-types'

const STATS = [
  { icon: Layers, value: `${PRESETS.length}`, label: 'Presets' },
  { icon: Cpu, value: `${UI_TYPES.length}`, label: 'UI Types' },
  { icon: Sparkles, value: '6', label: 'Tech Stacks' },
]

export function TopHeader() {
  return (
    <header className="hidden lg:flex items-center justify-between px-5 py-2.5 border-b border-panel-border bg-panel-header shrink-0">
      {/* Logo + tagline */}
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-sm glow-primary">
          <Zap className="w-3.5 h-3.5 text-primary-foreground fill-primary-foreground" />
        </div>
        <div>
          <p className="text-sm font-bold text-foreground tracking-tight leading-none">UIForge</p>
          <p className="text-[10px] text-muted-foreground mt-0.5 leading-none">
            Design system playground &mdash; pick a preset, pick a UI type, get a prompt.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-5">
        {STATS.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <Icon className="w-3.5 h-3.5 text-muted-foreground/60" aria-hidden="true" />
            <span className="text-xs font-semibold text-foreground tabular-nums">{value}</span>
            <span className="text-[10px] text-muted-foreground/60">{label}</span>
          </div>
        ))}
      </div>
    </header>
  )
}
