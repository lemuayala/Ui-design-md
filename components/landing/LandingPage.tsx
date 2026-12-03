'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  FileCode2,
  FolderTree,
  Github,
  Languages,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react'
import { useAppTheme } from '@/app/providers'
import { useI18n, useT } from '@/lib/i18n/provider'
import { PRESETS } from '@/lib/presets'
import { BRAND_SYSTEMS, getBrandSystemById } from '@/lib/brand-systems'
import { UI_TYPES } from '@/lib/ui-types'
import { DEFAULT_BRAND, DEFAULT_LIVE } from '@/lib/parameters'
import {
  generatePrompt,
   generateShortPrompt,
  resolveTokens,
  type PlaygroundState,
} from '@/lib/prompt-generator'
import { buildPreviewHTML } from '@/lib/preview-html'
import { contrastRatio, formatOklch, hexToOklch } from '@/lib/color'
import { prefersReducedMotion } from '@/lib/scroll-progress'
import { BrandLogoMark } from '@/components/playground/TopHeader'
import { CodeLineView, DesignMdLine } from '@/components/playground/DesignMdRender'
import {
  Wallpaper,
  WALLPAPERS,
  getWallpaperCss,
  type WallpaperId,
} from '@/components/playground/Wallpaper'
import { ScrollScene } from './ScrollScene'
import { Reveal, RevealWords } from './Reveal'
import { SiriCtaLink } from './SiriCtaLink'
import { LandingSystemZoom } from './LandingSystemZoom'
import { LandingStatement } from './LandingStatement'
import { LandingWordBand } from './LandingWordBand'
import { cn } from '@/lib/utils'

type ShowcaseChoice =
  | { kind: 'preset'; id: string; label: string; dot: string }
  | { kind: 'brand'; id: string; label: string; dot: string }

const SHOWCASE_SYSTEMS: ShowcaseChoice[] = [
  { kind: 'preset', id: 'glassmorphism', label: 'Glassmorphism', dot: '#38bdf8' },
  { kind: 'brand', id: 'linear', label: 'Linear', dot: '#5e6ad2' },
  { kind: 'brand', id: 'stripe', label: 'Stripe', dot: '#635bff' },
  { kind: 'brand', id: 'anthropic', label: 'Anthropic', dot: '#cc785c' },
  { kind: 'brand', id: 'apple', label: 'Apple HIG', dot: '#0071e3' },
  { kind: 'preset', id: 'minimalist', label: 'Minimalist', dot: '#94a3b8' },
]

const SHOWCASE_SCREENS = ['dashboard', 'landing', 'pricing', 'auth'] as const
type AgentTabId = 'cli' | 'mcp' | 'claude' | 'cursor' | 'antigravity' | 'v0'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function LandingPage() {
  const t = useT()
  const { locale, toggleLocale } = useI18n()
  const { theme, toggleTheme } = useAppTheme()

  const [selectedSys, setSelectedSys] = useState<ShowcaseChoice>(SHOWCASE_SYSTEMS[0])
  const [screenId, setScreenId] = useState<(typeof SHOWCASE_SCREENS)[number]>('dashboard')
  const [wp, setWp] = useState<Exclude<WallpaperId, 'custom'>>('aurora')
  const [specTab, setSpecTab] = useState<'design-md' | 'tokens'>('design-md')
  const [agentTab, setAgentTab] = useState<AgentTabId>('cli')
  const [copiedSpec, setCopiedSpec] = useState(false)
  const [copiedAgent, setCopiedAgent] = useState(false)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'l' || e.key === 'L') toggleLocale()
      if (e.key === 't' || e.key === 'T') toggleTheme()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggleLocale, toggleTheme])

  const demoState: PlaygroundState = useMemo(() => {
    const uiType = UI_TYPES.find((u) => u.id === screenId) ?? UI_TYPES[0]
    if (selectedSys.kind === 'brand') {
      const b = getBrandSystemById(selectedSys.id)
      const basePreset = PRESETS.find((p) => p.id === b?.basePresetId) ?? PRESETS[0]
      return {
        preset: basePreset,
        uiType,
        techStack: 'next',
        overrides: {
          primaryColor: '',
          secondaryColor: '',
          accentColor: '',
          borderRadius: '',
          fontHeading: '',
          fontBody: '',
        },
        brand: {
          ...DEFAULT_BRAND,
          brandName: b?.name ?? 'Acme',
          designSystem: b?.id ?? null,
          darkMode: b?.defaultDarkMode ?? 'both',
          spacingDensity: b?.defaultDensity ?? 'normal',
        },
        live: { ...DEFAULT_LIVE },
      }
    }

    const preset = PRESETS.find((p) => p.id === selectedSys.id) ?? PRESETS[0]
    return {
      preset,
      uiType,
      techStack: 'next',
      overrides: {
        primaryColor: '',
        secondaryColor: '',
        accentColor: '',
        borderRadius: '',
        fontHeading: '',
        fontBody: '',
      },
      brand: { ...DEFAULT_BRAND, brandName: 'Acme' },
      live: { ...DEFAULT_LIVE },
    }
  }, [selectedSys, screenId])

  const tokens = useMemo(() => resolveTokens(demoState), [demoState])
  const previewHtml = useMemo(
    () => buildPreviewHTML(demoState, getWallpaperCss(wp)),
    [demoState, wp],
  )
  const fullSpec = useMemo(() => generatePrompt(demoState), [demoState])
  const quickPrompt = useMemo(() => generateShortPrompt(demoState), [demoState])
  const specExcerptLines = useMemo(() => fullSpec.trim().split('\n').slice(0, 38), [fullSpec])

  const primaryOklch = useMemo(() => {
    const ok = hexToOklch(tokens.primary)
    return ok ? formatOklch(ok) : tokens.primary
  }, [tokens.primary])

  const textContrast = useMemo(
    () => contrastRatio(tokens.text, tokens.background),
    [tokens.text, tokens.background],
  )

  const activeSwatches = useMemo(() => {
    const surfaceHex = tokens.surface.startsWith('#') ? tokens.surface : '#1e2433'
    return [tokens.primary, tokens.secondary, tokens.accent, surfaceHex, tokens.background]
  }, [tokens])

  const headingFontShort = useMemo(
    () => tokens.fontHeading.split(',')[0].replace(/['"]/g, '').trim(),
    [tokens.fontHeading],
  )

  const cssTokensPreview = useMemo(() => {
    const surfaceHex = tokens.surface.startsWith('#') ? tokens.surface : tokens.background
    const borderHex = tokens.border.startsWith('#') ? tokens.border : '#26303f'
    return `:root {
  /* ${selectedSys.label} · UIForge */
  --color-primary: ${tokens.primary};
  --color-primary-oklch: ${primaryOklch};
  --color-secondary: ${tokens.secondary};
  --color-accent: ${tokens.accent};
  --color-bg: ${tokens.background};
  --color-surface: ${surfaceHex};
  --color-border: ${borderHex};
  --color-fg: ${tokens.text};

  --radius: ${tokens.radius};
  --space-base: ${tokens.baseUnit}px;
  --section-y: ${tokens.sectionSpacing}px;
  --font-heading: ${tokens.fontHeading};
  --font-body: ${tokens.fontBody};
}`
  }, [selectedSys.label, tokens, primaryOklch])

  const playHref = useMemo(() => {
    const sp = new URLSearchParams()
    sp.set('ui', screenId)
    if (selectedSys.kind === 'brand') sp.set('brand', selectedSys.id)
    else sp.set('preset', selectedSys.id)
    if (wp !== 'aurora') sp.set('wp', wp)
    return `/play?${sp.toString()}`
  }, [screenId, selectedSys, wp])

  const agentSnippet = useMemo(() => {
    const sysFlag =
      selectedSys.kind === 'brand'
        ? `--brand ${selectedSys.id}`
        : `--preset ${selectedSys.id}`
    if (agentTab === 'cli') {
      return `# Zero-Config CLI — detects framework & writes DESIGN.md + tokens.css
npx @lemuayala/ui-forge-core init ${sysFlag} --ui ${screenId} --tokens tailwind-v4 --auto-fix-aa --agent-rules`
    }
    if (agentTab === 'mcp') {
      return `# Official MCP Server (@lemuayala/ui-forge-mcp)
claude mcp add ui-forge -- npx -y @lemuayala/ui-forge-mcp

# Or add to .cursor/mcp.json / mcp_config.json:
{ "mcpServers": { "ui-forge": { "command": "npx", "args": ["-y", "@lemuayala/ui-forge-mcp"] } } }`
    }
    if (agentTab === 'claude') {
      return `# Terminal — Claude Code
claude "Read @DESIGN.md and build the ${screenId} view in app/${screenId}/page.tsx using exact OKLch tokens (${tokens.primary}), ${headingFontShort} typography, and ${tokens.radius} radius."`
    }
    if (agentTab === 'cursor') {
      return `# .cursor/rules/design-system.mdc
Always follow @DESIGN.md and @app/tokens.css.
Primary token: ${tokens.primary} (${primaryOklch})
Radius: ${tokens.radius} · Contrast floor: WCAG AA (${textContrast.toFixed(1)}:1)`
    }
    if (agentTab === 'antigravity') {
      return `# AGENTS.md / Prompt
Usa @DESIGN.md (${selectedSys.label}) y @lemuayala/ui-forge-mcp como fuente de verdad.
Respeta tokens semánticos (:root), matriz de 9 estados y contraste AA.`
    }
    return quickPrompt
  }, [
    agentTab,
    selectedSys,
    screenId,
    tokens.primary,
    tokens.radius,
    headingFontShort,
    primaryOklch,
    textContrast,
    quickPrompt,
  ])

  async function handleCopySpec() {
    try {
      await navigator.clipboard.writeText(specTab === 'design-md' ? fullSpec : cssTokensPreview)
      setCopiedSpec(true)
      window.setTimeout(() => setCopiedSpec(false), 1800)
    } catch {
      /* ignore */
    }
  }

  async function handleCopyAgent() {
    try {
      await navigator.clipboard.writeText(agentSnippet)
      setCopiedAgent(true)
      window.setTimeout(() => setCopiedAgent(false), 1800)
    } catch {
      /* ignore */
    }
  }

  function handleSelectZoomOption(id: string) {
    const match = SHOWCASE_SYSTEMS.find((s) => s.id === id)
    if (match) setSelectedSys(match)
  }

  function scrollToCompiler() {
    document
      .querySelector('#zoom')
      ?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="gg-landing relative flex min-h-screen w-full flex-col overflow-x-clip text-foreground">
      {/* Subtle monochrome grid */}
      <div
        aria-hidden
        className="gg-grid-mesh pointer-events-none fixed inset-0 -z-10 hidden opacity-50 md:block"
      />

      {/* Sticky Header — identical chrome & rounded-full pills as /play TopHeader */}
      <header className="sticky top-0 z-30 flex w-full items-center justify-between gap-2 border-b border-border bg-background/90 px-4 py-2.5 backdrop-blur-none md:bg-background/60 md:backdrop-blur-xl sm:px-6 sm:py-3">
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
          <BrandLogoMark size={28} />
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-tight text-foreground">
              {t('brand.name')}
            </p>
            <p className="hidden text-[10px] font-medium text-muted-foreground sm:block">
              {t('brand.tagline')}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-1.5">
          <Link
            href={playHref}
            className="flex h-8 items-center gap-1.5 rounded-full border border-border bg-foreground/[0.04] px-3 text-xs font-medium text-foreground transition-colors hover:bg-foreground/[0.08] focus-ring"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
            <span>{t('landing.nav.playground')}</span>
          </Link>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t('actions.locale')}
            title={`${t('actions.locale')} (L)`}
            className="flex h-8 min-w-8 items-center justify-center gap-1 rounded-full border border-border bg-foreground/[0.03] px-2.5 text-[11px] font-semibold uppercase text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
          >
            <Languages className="hidden h-3.5 w-3.5 sm:block" />
            <span>{locale === 'en' ? 'ES' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('actions.theme.light') : t('actions.theme.dark')}
            title="Toggle theme (T)"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-foreground/[0.03] text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <a
            href="https://github.com/lemuayala/Ui-design-md"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-foreground/[0.03] text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
          >
            <Github className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        {/* 1 — Editorial Split Hero with Playground-Native Token Panel */}
        <section
          id="inicio"
          className="relative mx-auto flex min-h-[calc(100dvh-4.25rem)] w-full max-w-6xl flex-col justify-center px-6 py-14 md:py-20"
        >
          {/* Single-hue calm blue ambient glow matching AppBackground */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-visible md:block">
            <div className="gg-inicio-beam absolute left-1/3 top-[12%] h-[460px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_oklch(0.65_0.18_250_/_0.18),_transparent_70%)] blur-3xl" />
          </div>

          <ScrollScene
            mode="hero"
            className="gg-hero-recede relative z-10 grid w-full items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10"
          >
            {/* Left Column */}
            <div className="flex flex-col items-start text-left">
              <span
                style={delay(0)}
                className="gg-hero-in inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {t('landing.badge')}
              </span>

              <h1 className="mt-6 text-balance text-5xl font-bold leading-[0.98] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[72px]">
                <span className="gg-word-mask block">
                  <span style={delay(80)} className="gg-hero-word inline-block">
                    {t('landing.headlineLead')}
                  </span>
                </span>
                <span className="gg-word-mask mt-1 block">
                  <span
                    style={delay(220)}
                    className="gg-hero-word gg-text-accent inline-block"
                  >
                    {t('landing.headlineAccent')}
                  </span>
                </span>
              </h1>

              <p
                style={delay(340)}
                className="gg-hero-in mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                {t('landing.subhead')}
              </p>

              <div
                style={delay(460)}
                className="gg-hero-in mt-9 flex flex-wrap items-center gap-3.5"
              >
                <SiriCtaLink href={playHref}>
                  <Sparkles className="h-4 w-4 text-primary" strokeWidth={2.3} />
                  <span>{t('landing.cta.play')}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </SiriCtaLink>

                <a
                  href="#spec"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-6 text-sm font-medium text-foreground transition-colors hover:bg-foreground/[0.08] focus-ring sm:h-14"
                >
                  <FileCode2 className="h-4 w-4 text-muted-foreground" />
                  <span>{t('landing.cta.spec')}</span>
                </a>
              </div>

              <button
                type="button"
                style={delay(580)}
                onClick={scrollToCompiler}
                className="gg-hero-in mt-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>{t('landing.scrollHint')}</span>
                <ChevronDown className="h-3.5 w-3.5" strokeWidth={2.2} />
              </button>
            </div>

            {/* Right Column — Mini Playground Inspector using exact /play gg-glass conventions */}
            <div style={delay(240)} className="gg-hero-in relative">
              <div className="gg-glass gg-glass-inset overflow-hidden rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {t('landing.hero.deckLabel')}
                  </span>
                  <span className="rounded-full border border-border bg-foreground/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-medium text-foreground/85">
                    AA {textContrast.toFixed(1)}:1
                  </span>
                </div>

                {/* Exact /play Segmented pill style */}
                <div className="mt-3 flex flex-wrap items-center gap-1 rounded-2xl border border-border bg-foreground/[0.03] p-1">
                  {SHOWCASE_SYSTEMS.map((sys) => {
                    const active = sys.id === selectedSys.id && sys.kind === selectedSys.kind
                    return (
                      <button
                        key={`${sys.kind}-${sys.id}`}
                        type="button"
                        onClick={() => setSelectedSys(sys)}
                        className={cn(
                          'flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors focus-ring',
                          active
                            ? 'bg-foreground/12 text-foreground shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)]'
                            : 'text-muted-foreground hover:text-foreground',
                        )}
                      >
                        <span
                          className="h-2 w-2 rounded-full ring-1 ring-foreground/20"
                          style={{ background: sys.dot }}
                        />
                        <span>{sys.label}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Clean Specimen Preview */}
                <div
                  className="mt-3.5 rounded-xl border p-4 transition-colors duration-300"
                  style={{
                    background: tokens.background,
                    color: tokens.text,
                    borderColor: tokens.border.startsWith('#')
                      ? tokens.border
                      : 'rgba(255,255,255,0.12)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider opacity-60">
                        {selectedSys.label} · {headingFontShort}
                      </p>
                      <p
                        className="mt-1 truncate text-xl font-semibold tracking-tight"
                        style={{ fontFamily: tokens.fontHeading }}
                      >
                        Aa Bb Cc · 0123
                      </p>
                    </div>
                    <span
                      className="inline-flex h-8 shrink-0 items-center px-3 text-xs font-medium text-white"
                      style={{
                        background: tokens.primary,
                        borderRadius: tokens.radius,
                      }}
                    >
                      Button
                    </span>
                  </div>

                  {/* Continuous 5-swatch strip */}
                  <div className="mt-4 flex h-5 w-full overflow-hidden rounded-md ring-1 ring-black/10 dark:ring-white/15">
                    {activeSwatches.map((hex, i) => (
                      <div
                        key={`${hex}-${i}`}
                        title={hex}
                        className="h-full flex-1 transition-colors duration-300"
                        style={{ background: hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Quiet token footer */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                  <span className="truncate">{primaryOklch}</span>
                  <span>radius: {tokens.radius}</span>
                </div>
              </div>
            </div>
          </ScrollScene>
        </section>

        {/* 2 — Apple-Style Pinned Zoom over Playground Wallpaper */}
        <LandingSystemZoom
          systemLabel={selectedSys.label}
          primaryOklch={primaryOklch}
          contrast={textContrast}
          radius={tokens.radius}
          fontName={headingFontShort}
          swatches={activeSwatches}
          wallpaper={wp}
          options={SHOWCASE_SYSTEMS}
          activeOptionId={selectedSys.id}
          onSelectOption={handleSelectZoomOption}
        />

        {/* 3 — Live Multi-Brand Stage (identical controls & chrome to /play) */}
        <section id="showcase" className="mx-auto mt-20 w-full max-w-6xl scroll-mt-24 px-4 sm:px-6 md:mt-28">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal
              as="span"
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground"
            >
              {t('landing.showcase.eyebrow')}
            </Reveal>
            <RevealWords
              text={t('landing.showcase.title')}
              className="mt-3 text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
            />
            <Reveal
              as="p"
              delay={2}
              className="mt-4 text-balance text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              {t('landing.showcase.desc')}
            </Reveal>
          </div>

          <Reveal delay={3} className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-foreground/[0.03] p-1">
              {SHOWCASE_SYSTEMS.map((sys) => {
                const active = sys.id === selectedSys.id && sys.kind === selectedSys.kind
                return (
                  <button
                    key={`${sys.kind}-${sys.id}`}
                    type="button"
                    onClick={() => setSelectedSys(sys)}
                    className={cn(
                      'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors focus-ring',
                      active
                        ? 'bg-foreground/12 text-foreground shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)]'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span
                      className="h-2 w-2 rounded-full ring-1 ring-foreground/20"
                      style={{ background: sys.dot }}
                      aria-hidden
                    />
                    {sys.label}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-0.5 rounded-full border border-border bg-foreground/[0.03] p-1">
                {SHOWCASE_SCREENS.map((id) => {
                  const active = screenId === id
                  const label =
                    id === 'dashboard'
                      ? t('screen.dashboard')
                      : id === 'landing'
                        ? t('screen.landing')
                        : id === 'pricing'
                          ? t('screen.pricing')
                          : t('screen.auth')
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setScreenId(id)}
                      className={cn(
                        'rounded-full px-3 py-1 text-xs font-medium transition-colors focus-ring',
                        active
                          ? 'bg-foreground/12 text-foreground'
                          : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {label}
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center gap-1.5 rounded-full border border-border bg-foreground/[0.03] px-2.5 py-1.5">
                {WALLPAPERS.slice(0, 4).map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWp(w.id)}
                    aria-label={w.label}
                    title={w.label}
                    className={cn(
                      'h-4 w-4 rounded-full ring-1 ring-white/20 transition-transform',
                      wp === w.id ? 'scale-125 ring-2 ring-primary' : 'hover:scale-110',
                    )}
                    style={{ background: w.preview }}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          <ScrollScene mode="through" className="mt-5">
            <Reveal delay={2} className="gg-parallax-rise gg-glass gg-glass-inset overflow-hidden rounded-2xl">
              <div className="relative h-[460px] w-full overflow-hidden p-3 sm:h-[540px] sm:p-6 md:h-[600px] md:p-8">
                <Wallpaper id={wp} />
                <div className="relative z-10 mx-auto flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0e0f12] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)]">
                  <div className="flex h-8 shrink-0 items-center justify-between border-b border-white/10 bg-[#15161a] px-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    </div>
                    <span className="font-mono text-[10px] text-white/55">
                      {selectedSys.label.toLowerCase()} · {screenId}
                    </span>
                    <div className="w-10" />
                  </div>
                  <iframe
                    srcDoc={previewHtml}
                    title={`${selectedSys.label} ${screenId} showcase`}
                    className="block h-full w-full flex-1 border-0 bg-transparent"
                    sandbox="allow-scripts allow-same-origin"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-background/60 px-4 py-3 backdrop-blur-xl sm:px-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-foreground/[0.04] px-2.5 py-1">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: tokens.primary }}
                    />
                    <span>{tokens.primary}</span>
                    <span className="hidden text-muted-foreground sm:inline">· {primaryOklch}</span>
                  </span>
                  <span className="rounded-full border border-border bg-foreground/[0.04] px-2.5 py-1 text-muted-foreground">
                    radius <strong className="text-foreground">{tokens.radius}</strong>
                  </span>
                  <span className="rounded-full border border-border bg-foreground/[0.04] px-2.5 py-1 text-muted-foreground">
                    AA <strong className="text-foreground">{textContrast.toFixed(1)}:1</strong>
                  </span>
                </div>

                <Link
                  href={playHref}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-opacity hover:opacity-75"
                >
                  <span>{t('landing.showcase.openWith')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </ScrollScene>

          {/* Quiet Brand Marquee */}
          <div className="relative mt-12 overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="gg-marquee flex w-max items-center gap-2.5">
              {[...BRAND_SYSTEMS, ...BRAND_SYSTEMS].map((b, idx) => (
                <Link
                  key={`${b.id}-${idx}`}
                  href={`/play?brand=${b.id}&ui=dashboard`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.03] px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground"
                >
                  <span
                    className="h-2 w-2 rounded-full ring-1 ring-foreground/20"
                    style={{ background: b.palette.primary }}
                  />
                  <span>{b.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4 — Apple-Style Sticky Word-Lit Statement */}
        <LandingStatement />

        {/* 5 — Live Playground SpecPanel Preview (DESIGN.md / :root CSS Tabs — zero AI box grids) */}
        <section id="spec" className="mx-auto mt-16 w-full max-w-6xl scroll-mt-24 px-6 md:mt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Reveal
                as="span"
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground"
              >
                {t('landing.spec.eyebrow')}
              </Reveal>
              <RevealWords
                text={t('landing.spec.title')}
                className="mt-3 max-w-md text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
              />
              <Reveal
                as="p"
                delay={2}
                className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground"
              >
                {t('landing.spec.desc')}
              </Reveal>

              {/* Quiet editorial hairline list instead of generic cards */}
              <div className="mt-8 divide-y divide-border border-y border-border text-sm">
                {[
                  ['01–03', `${t('landing.spec.s1')} · ${t('landing.spec.s2')} · ${t('landing.spec.s3')}`],
                  ['04–06', `${t('landing.spec.s4')} · ${t('landing.spec.s5')} · ${t('landing.spec.s6')}`],
                  ['07–09', `${t('landing.spec.s7')} · ${t('landing.spec.s8')} · ${t('landing.spec.s9')}`],
                ].map(([range, text], idx) => (
                  <Reveal
                    key={range}
                    delay={idx + 2}
                    className="flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <span className="font-mono text-xs text-muted-foreground">{range}</span>
                    <span className="text-right text-xs font-medium text-foreground/90 sm:text-sm">
                      {text}
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Exact SpecPanel replica from /play */}
            <Reveal delay={2} className="gg-glass gg-glass-inset overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2.5">
                <div className="flex items-center gap-1 rounded-full border border-border bg-foreground/[0.03] p-0.5">
                  <button
                    type="button"
                    onClick={() => setSpecTab('design-md')}
                    className={cn(
                      'rounded-full px-3 py-1 text-xs font-medium transition-colors',
                      specTab === 'design-md'
                        ? 'bg-foreground/12 text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    DESIGN.md
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpecTab('tokens')}
                    className={cn(
                      'rounded-full px-3 py-1 text-xs font-medium transition-colors',
                      specTab === 'tokens'
                        ? 'bg-foreground/12 text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    Tokens (:root)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopySpec}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-foreground/[0.04] px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {copiedSpec ? (
                    <Check className="h-3.5 w-3.5 text-primary" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedSpec ? t('actions.copied') : t('actions.copy')}
                </button>
              </div>

              <div className="gg-scroll max-h-[420px] overflow-auto overscroll-contain px-3 py-4 font-mono text-[11px] leading-[1.65] sm:px-5 sm:text-[12px]">
                {specTab === 'design-md' ? (
                  specExcerptLines.map((line, i) => (
                    <DesignMdLine key={i} line={line} lineNumber={i + 1} />
                  ))
                ) : (
                  <CodeLineView source={cssTokensPreview} />
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6 — Counter-Sliding Monochrome WordBand */}
        <div className="mt-24 md:mt-32">
          <LandingWordBand />
        </div>

        {/* 7 — Unified Agent Workspace Panel (replaces generic 3-column AI icon cards) */}
        <section id="agents" className="mx-auto mt-16 w-full max-w-5xl scroll-mt-24 px-6 md:mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal
              as="span"
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground"
            >
              {t('landing.agents.eyebrow')}
            </Reveal>
            <RevealWords
              text={t('landing.agents.title')}
              className="mt-3 text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
            />
            <Reveal
              as="p"
              delay={2}
              className="mt-4 text-balance text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              {t('landing.agents.desc')}
            </Reveal>
          </div>

          <Reveal delay={2} className="gg-glass gg-glass-inset mt-9 overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
              <div className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-foreground/[0.03] p-1">
                {(
                  [
                    ['cli', 'CLI'],
                    ['mcp', 'MCP Server'],
                    ['claude', 'Claude Code'],
                    ['cursor', 'Cursor'],
                    ['antigravity', 'Antigravity'],
                    ['v0', 'v0'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setAgentTab(id)}
                    className={cn(
                      'rounded-full px-3 py-1 text-xs font-medium transition-colors',
                      agentTab === id
                        ? 'bg-foreground/12 text-foreground shadow-[inset_0_1px_0_0_var(--gg-glass-inset-light)]'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopyAgent}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-foreground/[0.04] px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {copiedAgent ? (
                  <Check className="h-3.5 w-3.5 text-primary" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedAgent ? t('actions.copied') : t('actions.copy')}
              </button>
            </div>

            <div className="grid divide-y divide-border md:grid-cols-[230px_1fr] md:divide-x md:divide-y-0">
              {/* Repo tree */}
              <div className="p-4 font-mono text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  <FolderTree className="h-3.5 w-3.5" />
                  <span>your-repo/</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-[11px]">
                  <li className="rounded-lg bg-foreground/[0.07] px-2.5 py-1 font-medium text-foreground">
                    ├── DESIGN.md
                  </li>
                  <li className="px-2.5 py-1">├── app/tokens.css</li>
                  <li className="px-2.5 py-1">├── design-systems/</li>
                  <li className="px-2.5 py-1">└── skills/_manifest.md</li>
                </ul>
              </div>

              {/* Prompt / rule preview */}
              <div className="p-4 sm:p-5">
                <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-foreground/90">
                  {agentSnippet}
                </pre>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 8 — Quiet Glass Closing CTA */}
        <section className="mx-auto mt-24 w-full max-w-5xl px-6 pb-24 md:mt-32 md:pb-32">
          <Reveal className="gg-glass gg-glass-inset relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-28 left-1/2 hidden h-[340px] w-[420px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_oklch(0.65_0.18_250_/_0.2),_transparent_70%)] blur-3xl md:block"
            />
            <div className="relative">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {t('landing.final.eyebrow')}
              </span>
              <RevealWords
                text={t('landing.final.title')}
                className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
              />
              <p className="mx-auto mt-4 max-w-xl text-balance text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t('landing.final.desc')}
              </p>
              <div className="mt-8 flex justify-center">
                <SiriCtaLink href={playHref}>
                  <Sparkles className="h-4 w-4 text-primary" strokeWidth={2.3} />
                  <span>{t('landing.cta.play')}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </SiriCtaLink>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex flex-col items-center justify-between gap-2 border-t border-border bg-background/85 px-6 py-5 text-center sm:flex-row md:bg-background/60 md:backdrop-blur-xl">
        <p className="text-xs text-muted-foreground">
          {t('landing.footer')} · <span className="font-mono">v0.6.1</span>
        </p>
        <p className="text-[11px] text-muted-foreground">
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
      </footer>
    </div>
  )
}
