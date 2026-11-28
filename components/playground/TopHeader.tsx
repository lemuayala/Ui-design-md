'use client'

import { useState } from 'react'
import { Share2, Sun, Moon, Keyboard, Github, Check } from 'lucide-react'
import { usePlayground } from '@/lib/playground-context'
import { useAppTheme } from '@/app/providers'
import { UI_TYPES } from '@/lib/ui-types'
import { PresetsBrandsMenu } from './PresetsBrandsMenu'
import { cn } from '@/lib/utils'

const SHORT_SCREEN_LABELS: Record<string, string> = {
  landing: 'Landing',
  dashboard: 'Dashboard',
  ecommerce: 'E-commerce',
  auth: 'Auth',
  profile: 'Profile',
  pricing: 'Pricing',
  blog: 'Blog',
  components: 'Components',
}

function BrandLogoMark() {
  return (
    <div
      aria-hidden
      className="relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-[9px] border border-border bg-foreground/[0.04] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18)]"
    >
      <span
        className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full opacity-90 blur-[2px]"
        style={{ background: 'linear-gradient(135deg, #0a84ff, #38f9d7)' }}
      />
      <span className="relative h-3.5 w-3.5 rounded-[4px] border border-foreground/25 bg-background/65 backdrop-blur-md" />
    </div>
  )
}

export function TopHeader() {
  const {
    state,
    setUIType,
    shareUrl,
    presetsOpen,
    setPresetsOpen,
    setShortcutsOpen,
  } = usePlayground()
  const { theme, toggleTheme } = useAppTheme()
  const [shared, setShared] = useState(false)

  async function handleShare() {
    if (!shareUrl) return
    try {
      await navigator.clipboard.writeText(shareUrl)
      setShared(true)
      window.setTimeout(() => setShared(false), 1800)
    } catch {
      /* ignore */
    }
  }

  return (
    <header className="sticky top-0 z-30 flex shrink-0 items-center justify-between gap-2 border-b border-border bg-background/90 px-3 py-2 backdrop-blur-none lg:bg-background/60 lg:backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-3 md:px-6">
      {/* Brand lockup */}
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none sm:gap-2.5">
        <BrandLogoMark />
        <div className="min-w-0 leading-tight hidden sm:block">
          <p className="truncate text-sm font-semibold tracking-tight text-foreground">UIForge</p>
          <p className="hidden truncate text-[10px] font-medium text-muted-foreground sm:block">
            Design systems for AI agents
          </p>
        </div>
      </div>

      {/* Screen pills — exact glass-ui Header pattern */}
      <nav
        aria-label="Screen archetypes"
        className="hidden max-w-[54vw] items-center gap-0.5 overflow-x-auto rounded-full border border-border bg-foreground/[0.03] p-1 [scrollbar-width:none] lg:flex xl:max-w-none [&::-webkit-scrollbar]:hidden"
      >
        {UI_TYPES.map((u, idx) => {
          const active = u.id === state.uiType.id
          return (
            <button
              key={u.id}
              type="button"
              onClick={() => setUIType(u.id)}
              title={`${u.name} (${idx + 1})`}
              className={cn(
                'relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition-all duration-200 xl:px-3.5 focus-ring',
                active
                  ? 'bg-foreground/10 text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {SHORT_SCREEN_LABELS[u.id] ?? u.name}
            </button>
          )
        })}
      </nav>

      {/* Actions — exact glass-ui pill toolbar */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
        <PresetsBrandsMenu open={presetsOpen} onOpenChange={setPresetsOpen} />

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share configuration link"
          title="Copy share link (S)"
          className={cn(
            'hidden h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors md:flex focus-ring',
            shared
              ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-500 dark:text-emerald-300'
              : 'border-border bg-foreground/[0.03] text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground',
          )}
        >
          {shared ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
          <span className="hidden xl:inline">{shared ? 'Copied' : 'Share'}</span>
        </button>

        <div className="hidden h-5 w-px bg-border lg:block" aria-hidden />

        <button
          type="button"
          onClick={() => setShortcutsOpen(true)}
          aria-label="Keyboard shortcuts"
          title="Keyboard shortcuts (?)"
          className="hidden md:flex h-8 min-w-8 items-center justify-center rounded-full border border-border bg-foreground/[0.03] px-2 text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
        >
          <Keyboard className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title="Toggle shell theme (T)"
          className="flex h-8 min-w-8 items-center justify-center rounded-full border border-border bg-foreground/[0.03] px-2 text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
        >
          {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>

        <a
          href="https://github.com/lemuayala/Ui-design-md"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub Repository"
          className="flex h-8 min-w-8 items-center justify-center rounded-full border border-border bg-foreground/[0.03] px-2 text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
        >
          <Github className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  )
}

export function ScreenSwitcherMobile() {
  const { state, setUIType } = usePlayground()
  return (
    <nav
      role="tablist"
      aria-label="Screen archetypes"
      className="flex shrink-0 flex-col gap-1 rounded-xl border border-border bg-foreground/[0.03] p-1 shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)] lg:hidden"
    >
      <div className="grid grid-cols-4 gap-1">
        {UI_TYPES.map((u) => {
          const active = u.id === state.uiType.id
          return (
            <button
              key={u.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setUIType(u.id)}
              className={cn(
                'truncate rounded-[10px] px-1.5 py-2 text-[11px] font-medium transition-all duration-200',
                active
                  ? 'bg-foreground/10 text-foreground shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)]'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {SHORT_SCREEN_LABELS[u.id] ?? u.name}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
