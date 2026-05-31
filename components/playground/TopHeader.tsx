'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Zap, Globe, FileCode2, Palette, Github, Sun, Moon } from 'lucide-react'
import { usePlayground, type CenterView } from '@/lib/playground-context'
import { cn } from '@/lib/utils'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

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
  const { view, setView, state } = usePlayground()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = mounted && resolvedTheme === 'dark'

  return (
      <header className="relative z-30 flex shrink-0 items-center justify-between gap-4 border-b border-border bg-background/90 px-4 py-2.5 backdrop-blur-none lg:bg-background/60 lg:backdrop-blur-xl xl:px-6">
        <div className="flex shrink-0 items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary shadow-sm">
            <Zap className="h-4 w-4 fill-primary-foreground text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-bold leading-none tracking-tight text-foreground">UIForge</p>
            <p className="mt-1 hidden text-[11px] leading-none text-muted-foreground sm:block">
              DESIGN.md generator · live preview
            </p>
          </div>
        </div>

        <nav
          role="tablist"
          aria-label="Vista activa del centro"
          className="hidden items-center gap-0.5 overflow-x-auto rounded-full border border-border bg-foreground/[0.03] p-1 lg:flex"
        >
          {VIEW_TABS.map((t) => {
            const Icon = t.icon
            const active = view === t.id
            return (
              <Tooltip key={t.id}>
                <TooltipTrigger asChild>
                  <button
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls={`view-${t.id}`}
                    onClick={() => setView(t.id)}
                    className={cn(
                      'group flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all focus-ring',
                      active
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground',
                    )}
                  >
                    <Icon
                      className={cn(
                        'h-3.5 w-3.5 transition-colors',
                        active ? 'text-primary-foreground' : 'group-hover:text-foreground',
                      )}
                    />
                    {t.label}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" sideOffset={8}>
                  {t.hint}
                </TooltipContent>
              </Tooltip>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            className="hidden items-center gap-2 rounded-full border border-border bg-foreground/[0.03] px-3 py-1.5 xl:flex"
            aria-label="Preset y tipo de UI activo"
          >
            <span
              className="h-2 w-2 rounded-full ring-1 ring-border"
              style={{ background: state.preset.accentColor }}
              aria-hidden
            />
            <span className="text-[11px] font-semibold tabular-nums text-foreground">{state.preset.name}</span>
            <span className="text-[11px] text-muted-foreground/50">·</span>
            <span className="text-[11px] text-muted-foreground">{state.uiType.name}</span>
          </div>

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-foreground/[0.05] hover:text-foreground focus-ring"
                aria-label={isDark ? 'Tema claro' : 'Tema oscuro'}
              >
                {mounted ? (isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />) : <Sun className="h-4 w-4 opacity-0" />}
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" sideOffset={8}>
              {isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href="https://github.com/lemuayala/glass-ui"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-foreground/[0.05] hover:text-foreground"
                aria-label="Glass UI en GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            </TooltipTrigger>
            <TooltipContent side="bottom" sideOffset={8}>
              GitHub
            </TooltipContent>
          </Tooltip>
        </div>
      </header>
  )
}
