'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Share2, Sun, Moon, Keyboard, Github, Check, Languages } from 'lucide-react'
import { usePlayground } from '@/lib/playground-context'
import { useAppTheme } from '@/app/providers'
import { useI18n, useT } from '@/lib/i18n/provider'
import type { TranslationKey } from '@/lib/i18n/dictionaries'
import { UI_TYPES } from '@/lib/ui-types'
import { PresetsBrandsMenu } from './PresetsBrandsMenu'
import { cn } from '@/lib/utils'

const SCREEN_LABEL_KEYS: Record<string, TranslationKey> = {
  landing: 'screen.landing',
  dashboard: 'screen.dashboard',
  ecommerce: 'screen.ecommerce',
  auth: 'screen.auth',
  profile: 'screen.profile',
  pricing: 'screen.pricing',
  blog: 'screen.blog',
  components: 'screen.components',
}

export function BrandLogoMark({ size = 28 }: { size?: number }) {
  return (
    <div
      aria-hidden
      style={{ width: size, height: size }}
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-[9px] border border-border bg-foreground/[0.05] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)]"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[72%] w-[72%]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Bottom token plate — Forge Amber */}
        <path
          d="M12 15.2L4.5 11.4L12 7.6L19.5 11.4L12 15.2Z"
          fill="#f59e0b"
          fillOpacity="0.88"
          transform="translate(0 3.6)"
        />
        {/* Middle token plate — Linear Indigo */}
        <path
          d="M12 15.2L4.5 11.4L12 7.6L19.5 11.4L12 15.2Z"
          fill="#6366f1"
          fillOpacity="0.9"
          transform="translate(0 0.4)"
        />
        {/* Top frosted glass spec plate */}
        <path
          d="M12 12.2L4.5 8.4L12 4.6L19.5 8.4L12 12.2Z"
          fill="currentColor"
          fillOpacity="0.92"
        />
      </svg>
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
  const { locale, toggleLocale } = useI18n()
  const t = useT()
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
      {/* Brand lockup — links back to Landing `/` just like glass-ui */}
      <Link
        href="/"
        className="flex min-w-0 flex-1 items-center gap-2 transition-opacity hover:opacity-90 sm:flex-none sm:gap-2.5 focus-ring rounded-lg"
      >
        <BrandLogoMark />
        <div className="min-w-0 leading-tight hidden sm:block">
          <p className="truncate text-sm font-semibold tracking-tight text-foreground">
            {t('brand.name')}
          </p>
          <p className="hidden truncate text-[10px] font-medium text-muted-foreground sm:block">
            {t('brand.tagline')}
          </p>
        </div>
      </Link>

      {/* Screen pills */}
      <nav
        aria-label="Screen archetypes"
        className="hidden max-w-[52vw] items-center gap-0.5 overflow-x-auto rounded-full border border-border bg-foreground/[0.03] p-1 [scrollbar-width:none] lg:flex xl:max-w-none [&::-webkit-scrollbar]:hidden"
      >
        {UI_TYPES.map((u, idx) => {
          const active = u.id === state.uiType.id
          const label = SCREEN_LABEL_KEYS[u.id] ? t(SCREEN_LABEL_KEYS[u.id]) : u.name
          return (
            <button
              key={u.id}
              type="button"
              onClick={() => setUIType(u.id)}
              title={`${label} (${idx + 1})`}
              className={cn(
                'relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition-all duration-200 xl:px-3.5 focus-ring',
                active
                  ? 'bg-foreground/10 text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {label}
            </button>
          )
        })}
      </nav>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
        <PresetsBrandsMenu open={presetsOpen} onOpenChange={setPresetsOpen} />

        <button
          type="button"
          onClick={handleShare}
          aria-label={t('actions.share')}
          title={`${t('actions.share')} (S)`}
          className={cn(
            'hidden h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors md:flex focus-ring',
            shared
              ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-500 dark:text-emerald-300'
              : 'border-border bg-foreground/[0.03] text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground',
          )}
        >
          {shared ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
          <span className="hidden xl:inline">
            {shared ? t('actions.copied') : t('actions.share')}
          </span>
        </button>

        <div className="hidden h-5 w-px bg-border lg:block" aria-hidden />

        <button
          type="button"
          onClick={() => setShortcutsOpen(true)}
          aria-label={t('actions.shortcuts')}
          title={`${t('actions.shortcuts')} (?)`}
          className="hidden md:flex h-8 min-w-8 items-center justify-center rounded-full border border-border bg-foreground/[0.03] px-2 text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
        >
          <Keyboard className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={toggleLocale}
          aria-label={t('actions.locale')}
          title={`${t('actions.locale')} (L)`}
          className="flex h-8 min-w-8 items-center justify-center gap-1 rounded-full border border-border bg-foreground/[0.03] px-2.5 text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
        >
          <Languages className="hidden h-3.5 w-3.5 sm:block" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">{locale}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? t('actions.theme.light') : t('actions.theme.dark')}
          title={`${theme === 'dark' ? t('actions.theme.light') : t('actions.theme.dark')} (T)`}
          className="flex h-8 min-w-8 items-center justify-center rounded-full border border-border bg-foreground/[0.03] px-2 text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
        >
          {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>

        <a
          href="https://github.com/lemuayala/Ui-design-md"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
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
  const t = useT()
  return (
    <nav
      role="tablist"
      aria-label="Screen archetypes"
      className="flex shrink-0 flex-col gap-1 rounded-xl border border-border bg-foreground/[0.03] p-1 shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)] lg:hidden"
    >
      <div className="grid grid-cols-4 gap-1">
        {UI_TYPES.map((u) => {
          const active = u.id === state.uiType.id
          const label = SCREEN_LABEL_KEYS[u.id] ? t(SCREEN_LABEL_KEYS[u.id]) : u.name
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
              {label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
