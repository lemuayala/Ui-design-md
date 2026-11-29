'use client'

import { useMemo, useState } from 'react'
import { Copy, Check, Download, FileText, Code2, Palette, Wand2 } from 'lucide-react'
import { usePlayground } from '@/lib/playground-context'
import { useT } from '@/lib/i18n/provider'
import {
  generatePrompt,
  generateShortPrompt,
  resolveTokens,
} from '@/lib/prompt-generator'
import { buildPreviewHTML } from '@/lib/preview-html'
import { getBrandSystemById } from '@/lib/brand-systems'
import { contrastRatio, ensureContrastOklch } from '@/lib/color'
import {
  buildCssVars,
  buildTailwindV4Theme,
  buildW3cTokensJson,
  type TokenExportFormat,
} from '@/lib/token-exports'
import { downloadText } from '@/lib/preview-export'
import { getWallpaperCss } from './Wallpaper'
import { CodeLineView, DesignMdLine } from './DesignMdRender'
import { cn } from '@/lib/utils'

type SpecTab = 'design-md' | 'tokens' | 'html'

function ModeTab({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'rounded-full px-2.5 py-1 text-[10px] font-medium transition-all duration-200 sm:px-3 sm:text-[11px] focus-ring',
        active
          ? 'bg-foreground/10 text-foreground shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)]'
          : 'text-muted-foreground hover:text-foreground',
      )}
    >
      {children}
    </button>
  )
}

export function SpecPanel({ initialTab = 'design-md' }: { initialTab?: SpecTab }) {
  const { state, wallpaper, customWallpaper, setOverride, setLive } = usePlayground()
  const t = useT()
  const activeBrand = getBrandSystemById(state.brand.designSystem)
  const [tab, setTab] = useState<SpecTab>(initialTab)
  const [tokenFormat, setTokenFormat] = useState<TokenExportFormat>('css')
  const [copiedMain, setCopiedMain] = useState(false)
  const [copiedQuick, setCopiedQuick] = useState(false)

  const tokens = useMemo(() => resolveTokens(state), [state])
  const md = useMemo(() => generatePrompt(state), [state])
  const shortPrompt = useMemo(() => generateShortPrompt(state), [state])
  const cssVars = useMemo(
    () => buildCssVars(state.brand.brandName, state.brand.darkMode, tokens),
    [state.brand.brandName, state.brand.darkMode, tokens],
  )
  const tailwindV4Vars = useMemo(
    () => buildTailwindV4Theme(state.brand.brandName, state.brand.darkMode, tokens),
    [state.brand.brandName, state.brand.darkMode, tokens],
  )
  const w3cJson = useMemo(
    () => buildW3cTokensJson(state.brand.brandName, tokens),
    [state.brand.brandName, tokens],
  )
  const htmlCode = useMemo(
    () => buildPreviewHTML(state, getWallpaperCss(wallpaper, customWallpaper)),
    [state, wallpaper, customWallpaper],
  )

  const activeTokenContent =
    tokenFormat === 'css'
      ? cssVars
      : tokenFormat === 'tailwind-v4'
        ? tailwindV4Vars
        : w3cJson

  const activeContent =
    tab === 'design-md' ? md : tab === 'tokens' ? activeTokenContent : htmlCode
  const mdLines = useMemo(() => md.trim().split('\n'), [md])

  async function copyText(text: string, setter: (v: boolean) => void) {
    try {
      await navigator.clipboard.writeText(text)
      setter(true)
      window.setTimeout(() => setter(false), 1800)
    } catch {
      /* ignore */
    }
  }

  function handleDownload() {
    const slug = `${activeBrand ? activeBrand.id : state.preset.id}-${state.uiType.id}`
    if (tab === 'design-md') {
      downloadText(`DESIGN-${slug}.md`, md, 'text/markdown;charset=utf-8')
    } else if (tab === 'tokens') {
      if (tokenFormat === 'w3c-json') {
        downloadText(`tokens-${slug}.json`, w3cJson, 'application/json;charset=utf-8')
      } else if (tokenFormat === 'tailwind-v4') {
        downloadText(`tailwind-theme-${slug}.css`, tailwindV4Vars, 'text/css;charset=utf-8')
      } else {
        downloadText(`tokens-${slug}.css`, cssVars, 'text/css;charset=utf-8')
      }
    } else {
      downloadText(`preview-${slug}.html`, htmlCode, 'text/html;charset=utf-8')
    }
  }

  const textBgRatio = contrastRatio(tokens.text, tokens.background)
  const primaryBgRatio = contrastRatio(tokens.primary, tokens.background)
  const ctaFg =
    contrastRatio('#ffffff', tokens.primary) >= contrastRatio('#09090b', tokens.primary)
      ? '#ffffff'
      : '#09090b'
  const ctaRatio = contrastRatio(ctaFg, tokens.primary)

  function handleAutoFixPrimary() {
    const fixed = ensureContrastOklch(tokens.primary, tokens.background, 4.5)
    setLive('hueShift', 0)
    setOverride('primaryColor', fixed)
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* Header */}
      <div className="flex shrink-0 flex-col gap-2 border-b border-border px-3 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4 sm:py-3">
        <div className="flex min-w-0 items-center gap-2">
          {tab === 'design-md' ? (
            <FileText className="hidden h-3.5 w-3.5 shrink-0 text-muted-foreground sm:block" />
          ) : tab === 'tokens' ? (
            <Palette className="hidden h-3.5 w-3.5 shrink-0 text-muted-foreground sm:block" />
          ) : (
            <Code2 className="hidden h-3.5 w-3.5 shrink-0 text-muted-foreground sm:block" />
          )}
          <div className="flex min-w-0 items-center gap-0.5 rounded-full border border-border bg-foreground/[0.03] p-0.5">
            <ModeTab active={tab === 'design-md'} onClick={() => setTab('design-md')}>
              DESIGN.md
            </ModeTab>
            <ModeTab active={tab === 'tokens'} onClick={() => setTab('tokens')}>
              Tokens
            </ModeTab>
            <ModeTab active={tab === 'html'} onClick={() => setTab('html')}>
              HTML
            </ModeTab>
          </div>
          <span className="hidden font-mono text-[10px] tabular-nums text-muted-foreground/60 2xl:inline">
            {activeContent.length.toLocaleString('en-US')} chars
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleDownload}
            aria-label="Download file"
            title="Download file"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-foreground/[0.04] text-muted-foreground transition-all hover:bg-foreground/[0.08] hover:text-foreground focus-ring"
          >
            <Download className="h-3.5 w-3.5" />
          </button>

          {tab === 'design-md' && (
            <button
              type="button"
              onClick={() => copyText(shortPrompt, setCopiedQuick)}
              className="flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-foreground/[0.04] px-2.5 text-xs font-medium text-muted-foreground transition-all hover:bg-foreground/[0.08] hover:text-foreground focus-ring"
              title="Copy concise 1-paragraph prompt"
            >
              {copiedQuick ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">{t('actions.quick')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => copyText(activeContent, setCopiedMain)}
            className="flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-2.5 text-xs font-medium text-primary transition-all hover:bg-primary/20 focus-ring"
          >
            {copiedMain ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedMain ? t('actions.copied') : t('actions.copyAll')}</span>
          </button>
        </div>
      </div>

      {/* Sub-toolbar on Tokens tab for CSS :root / Tailwind v4 / W3C JSON */}
      {tab === 'tokens' && (
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border/60 bg-foreground/[0.015] px-3.5 py-1.5">
          <div className="flex items-center gap-1">
            {(
              [
                ['css', ':root CSS'],
                ['tailwind-v4', 'Tailwind v4 @theme'],
                ['w3c-json', 'W3C JSON'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTokenFormat(id)}
                className={cn(
                  'rounded-md px-2 py-0.5 font-mono text-[10px] font-medium transition-colors',
                  tokenFormat === id
                    ? 'bg-foreground/12 text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">
            {tokenFormat === 'w3c-json' ? '.json' : '.css'}
          </span>
        </div>
      )}

      {/* Body */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {tab === 'design-md' ? (
          <div className="gg-scroll h-full overflow-auto overscroll-contain px-3 py-3 sm:px-4 sm:py-4">
            <code className="block w-full min-w-0 font-mono text-[11.5px] leading-[1.65] sm:text-[12px]">
              {mdLines.map((line, i) => (
                <DesignMdLine key={i} line={line} lineNumber={i + 1} />
              ))}
            </code>
          </div>
        ) : (
          <CodeLineView source={activeContent} />
        )}
      </div>

      {/* Footer — WCAG contrast badges + Auto-Fix AA on Tokens tab */}
      {tab === 'tokens' ? (
        <div className="shrink-0 border-t border-border/60 bg-foreground/[0.02] px-4 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-2">
              <span className="font-medium uppercase tracking-wider text-muted-foreground">
                WCAG 2.1 AA
              </span>
              {primaryBgRatio < 4.5 && (
                <button
                  type="button"
                  onClick={handleAutoFixPrimary}
                  className="inline-flex items-center gap-1 rounded-full border border-primary/35 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary transition-colors hover:bg-primary/20"
                  title="Adjust primary lightness in OKLch to reach 4.5:1 AA contrast"
                >
                  <Wand2 className="h-2.5 w-2.5" />
                  <span>{t('actions.autoFixAa')}</span>
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
              <ContrastPill label="Text/Bg" ratio={textBgRatio} min={4.5} />
              <ContrastPill label="Primary/Bg" ratio={primaryBgRatio} min={4.5} />
              <ContrastPill label="CTA" ratio={ctaRatio} min={4.5} />
            </div>
          </div>
        </div>
      ) : (
        <div className="shrink-0 border-t border-border/60 bg-foreground/[0.02] px-4 py-2.5">
          <p className="text-[11px] font-medium text-muted-foreground">
            {t('panel.specHintTitle')}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground/80">
            {t('panel.specHintBody')}
          </p>
        </div>
      )}
    </div>
  )
}

function ContrastPill({
  label,
  ratio,
  min,
}: {
  label: string
  ratio: number
  min: number
}) {
  const pass = ratio >= min
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold tabular-nums',
        pass
          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
          : 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
      )}
    >
      <span>{label}</span>
      <span>{ratio.toFixed(1)}:1</span>
    </span>
  )
}
