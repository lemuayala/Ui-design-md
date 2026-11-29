'use client'

import { useEffect, useState } from 'react'
import { Code2, Eye, Sliders } from 'lucide-react'
import { TopHeader, ScreenSwitcherMobile } from '@/components/playground/TopHeader'
import { RightPanel } from '@/components/playground/RightPanel'
import { BrowserView } from '@/components/playground/views/BrowserView'
import { SpecPanel } from '@/components/playground/SpecPanel'
import { ShortcutsDialog } from '@/components/playground/ShortcutsDialog'
import { usePlayground, type CenterView } from '@/lib/playground-context'
import { useAppTheme } from '@/app/providers'
import { useI18n, useT } from '@/lib/i18n/provider'
import { UI_TYPES } from '@/lib/ui-types'
import { SITE } from '@/lib/config'
import { cn } from '@/lib/utils'

type MobilePanel = 'preview' | 'controls' | 'code'
type SidePanel = 'controls' | 'code'

const SEGMENT_SHELL =
  'rounded-xl border border-border bg-foreground/[0.03] p-1 shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)]'

function segmentItem(active: boolean, extra?: string) {
  return cn(
    'touch-manipulation rounded-[10px] text-[11px] font-medium transition-all duration-200 focus-ring',
    active
      ? 'bg-foreground/10 text-foreground shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)]'
      : 'text-muted-foreground hover:text-foreground',
    extra,
  )
}

function panelVisibilityClass(
  panel: MobilePanel,
  activeMobile: MobilePanel,
  activeSide: SidePanel,
): string {
  return cn(
    'flex min-h-0 flex-col overflow-hidden',
    activeMobile === panel ? 'max-lg:flex max-lg:min-h-0 max-lg:flex-1' : 'max-lg:hidden',
    'lg:flex lg:flex-1',
    panel !== 'preview' && panel !== activeSide && 'lg:max-xl:hidden',
  )
}

export function PlaygroundLayout({ initialView }: { initialView?: CenterView } = {}) {
  const {
    state,
    setUIType,
    setBrand,
    shareUrl,
    presetsOpen,
    setPresetsOpen,
    shortcutsOpen,
    setShortcutsOpen,
  } = usePlayground()
  const { toggleTheme } = useAppTheme()
  const { toggleLocale } = useI18n()
  const t = useT()

  const [mobilePanel, setMobilePanel] = useState<MobilePanel>(
    initialView === 'markdown' ? 'code' : 'preview',
  )
  const [sidePanel, setSidePanel] = useState<SidePanel>(
    initialView === 'markdown' ? 'code' : 'controls',
  )

  // Global keyboard shortcuts — matching glass-ui
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null
      const tag = target?.tagName
      const isEditable =
        tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPresetsOpen(!presetsOpen)
        return
      }

      if (isEditable || e.metaKey || e.ctrlKey || e.altKey) return

      const num = Number(e.key)
      if (num >= 1 && num <= UI_TYPES.length) {
        e.preventDefault()
        setUIType(UI_TYPES[num - 1].id)
        return
      }

      switch (e.key) {
        case '?':
          e.preventDefault()
          setShortcutsOpen(!shortcutsOpen)
          break
        case 'p':
        case 'P':
          e.preventDefault()
          setPresetsOpen(!presetsOpen)
          break
        case 't':
        case 'T':
          e.preventDefault()
          toggleTheme()
          break
        case 'l':
        case 'L':
          e.preventDefault()
          toggleLocale()
          break
        case 'd':
        case 'D': {
          e.preventDefault()
          const order: ('false' | 'true' | 'both')[] = ['false', 'true', 'both']
          const next = order[(order.indexOf(state.brand.darkMode) + 1) % order.length]
          setBrand('darkMode', next)
          break
        }
        case 's':
        case 'S':
          if (shareUrl) {
            e.preventDefault()
            navigator.clipboard.writeText(shareUrl).catch(() => {})
          }
          break
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    presetsOpen,
    setPresetsOpen,
    shortcutsOpen,
    setShortcutsOpen,
    setUIType,
    toggleTheme,
    toggleLocale,
    state.brand.darkMode,
    setBrand,
    shareUrl,
  ])

  return (
    <div className="flex h-dvh max-h-dvh flex-col overflow-hidden text-foreground font-sans">
      <TopHeader />

      {/* Main grid — exact glass-ui Generator responsive grid */}
      <main className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-5 lg:gap-4">
        <div className="mx-auto grid min-h-0 w-full max-w-[1640px] flex-1 grid-cols-1 gap-3 max-lg:flex max-lg:flex-col max-lg:gap-2 lg:grid-cols-[330px_minmax(0,1fr)] lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-4 xl:grid-cols-[296px_minmax(0,1fr)_460px] xl:grid-rows-[minmax(0,1fr)] 2xl:grid-cols-[316px_minmax(0,1.1fr)_520px]">
          {/* Mobile 3-tab switcher (<lg) */}
          <div className={cn('order-1 grid shrink-0 grid-cols-3 gap-1 lg:hidden', SEGMENT_SHELL)} role="tablist">
            {(
              [
                { id: 'preview' as const, label: t('panel.preview'), Icon: Eye },
                { id: 'controls' as const, label: t('panel.properties'), Icon: Sliders },
                { id: 'code' as const, label: t('panel.code'), Icon: Code2 },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = mobilePanel === id
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobilePanel(id)}
                  className={segmentItem(active, 'flex items-center justify-center gap-1.5 px-2 py-2.5')}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
                  <span className="truncate">{label}</span>
                </button>
              )
            })}
          </div>

          {/* Mid-width side panel switch (lg -> xl) */}
          <div className={cn('hidden lg:col-start-1 lg:row-start-1 lg:grid lg:grid-cols-2 lg:gap-1 xl:hidden', SEGMENT_SHELL)} role="tablist">
            {(
              [
                { id: 'controls' as const, label: t('panel.properties'), Icon: Sliders },
                { id: 'code' as const, label: t('panel.code'), Icon: Code2 },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = sidePanel === id
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSidePanel(id)}
                  className={segmentItem(active, 'flex items-center justify-center gap-1.5 px-2 py-2')}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
                  <span className="truncate">{label}</span>
                </button>
              )
            })}
          </div>

          {/* Center Preview Stage */}
          <section
            id="playground-preview"
            aria-label={t('panel.preview')}
            className={cn(
              'gg-glass gg-glass-inset order-2 rounded-2xl max-lg:min-h-[min(52dvh,100%)] max-lg:flex-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 xl:row-span-1',
              panelVisibilityClass('preview', mobilePanel, sidePanel),
            )}
          >
            <BrowserView />
          </section>

          {/* Left Column: Properties */}
          <section
            aria-label={t('panel.properties')}
            className={cn(
              'gg-glass gg-glass-inset order-2 rounded-2xl lg:col-start-1 lg:row-start-2 xl:row-start-1',
              panelVisibilityClass('controls', mobilePanel, sidePanel),
            )}
          >
            <RightPanel />
          </section>

          {/* Right Column: DESIGN.md / Tokens / HTML */}
          <section
            aria-label={t('panel.code')}
            className={cn(
              'gg-glass gg-glass-inset order-2 rounded-2xl lg:col-start-1 lg:row-start-2 xl:col-start-3 xl:row-start-1',
              panelVisibilityClass('code', mobilePanel, sidePanel),
            )}
          >
            <SpecPanel initialTab={initialView === 'tokens' ? 'tokens' : 'design-md'} />
          </section>

          {/* Mobile bottom screen switcher (<lg) */}
          <div className="order-3 shrink-0 lg:hidden">
            <ScreenSwitcherMobile />
          </div>
        </div>
      </main>

      {/* Footer — matching glass-ui */}
      <footer className="hidden shrink-0 border-t border-border px-4 py-2.5 sm:px-6 lg:block">
        <div className="mx-auto flex max-w-[1640px] items-center justify-between gap-2">
          <p className="text-[11px] text-muted-foreground">
            {t('footer.playground')}
            {' · '}
            {t('footer.madeBy')}{' '}
            <a
              href="https://github.com/lemuayala"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground/85 underline-offset-2 hover:text-foreground hover:underline"
            >
              lemuayala
            </a>
          </p>
          <p className="font-mono text-[11px] text-muted-foreground">
            @lemuayala/ui-forge-core · v{SITE.version}
          </p>
        </div>
      </footer>

      <ShortcutsDialog open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </div>
  )
}
