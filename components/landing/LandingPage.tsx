'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Code2,
  Copy,
  FileCode2,
  Github,
  Languages,
  Layers,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
} from 'lucide-react'
import { useAppTheme } from '@/app/providers'
import { useI18n, useT } from '@/lib/i18n/provider'
import { PRESETS } from '@/lib/presets'
import { BRAND_SYSTEMS, getBrandSystemById } from '@/lib/brand-systems'
import { UI_TYPES } from '@/lib/ui-types'
import { DEFAULT_BRAND, DEFAULT_LIVE } from '@/lib/parameters'
import {
  generatePrompt,
  resolveTokens,
  type PlaygroundState,
} from '@/lib/prompt-generator'
import { buildPreviewHTML } from '@/lib/preview-html'
import { contrastRatio, formatOklch, hexToOklch } from '@/lib/color'
import { prefersReducedMotion } from '@/lib/scroll-progress'
import { BrandLogoMark } from '@/components/playground/TopHeader'
import { DesignMdLine } from '@/components/playground/DesignMdRender'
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
  | { kind: 'preset'; id: string; label: string; dot: string; tag: string }
  | { kind: 'brand'; id: string; label: string; dot: string; tag: string }

const SHOWCASE_SYSTEMS: ShowcaseChoice[] = [
  { kind: 'brand', id: 'linear', label: 'Linear', dot: '#5e6ad2', tag: 'Brand' },
  { kind: 'brand', id: 'anthropic', label: 'Anthropic', dot: '#cc785c', tag: 'Brand' },
  { kind: 'preset', id: 'glassmorphism', label: 'Glassmorphism', dot: '#38bdf8', tag: 'Preset' },
  { kind: 'brand', id: 'stripe', label: 'Stripe', dot: '#635bff', tag: 'Brand' },
  { kind: 'brand', id: 'vercel', label: 'Vercel', dot: '#f59e0b', tag: 'Brand' },
  { kind: 'preset', id: 'neobrutalism', label: 'Neobrutalism', dot: '#fb923c', tag: 'Preset' },
]

const SHOWCASE_SCREENS = ['dashboard', 'landing', 'pricing', 'auth'] as const

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function LandingPage() {
  const t = useT()
  const { locale, toggleLocale } = useI18n()
  const { theme, toggleTheme } = useAppTheme()

  const [selectedSys, setSelectedSys] = useState<ShowcaseChoice>(SHOWCASE_SYSTEMS[0])
  const [screenId, setScreenId] = useState<(typeof SHOWCASE_SCREENS)[number]>('dashboard')
  const [wp, setWp] = useState<Exclude<WallpaperId, 'custom'>>('aurora')
  const [copiedSpec, setCopiedSpec] = useState(false)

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
  const specExcerptLines = useMemo(() => fullSpec.trim().split('\n').slice(0, 44), [fullSpec])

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

  const playHref = useMemo(() => {
    const sp = new URLSearchParams()
    sp.set('ui', screenId)
    if (selectedSys.kind === 'brand') sp.set('brand', selectedSys.id)
    else sp.set('preset', selectedSys.id)
    if (wp !== 'aurora') sp.set('wp', wp)
    return `/play?${sp.toString()}`
  }, [screenId, selectedSys, wp])

  async function handleCopySpec() {
    try {
      await navigator.clipboard.writeText(fullSpec)
      setCopiedSpec(true)
      window.setTimeout(() => setCopiedSpec(false), 1800)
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

  const specSections = [
    t('landing.spec.s1'),
    t('landing.spec.s2'),
    t('landing.spec.s3'),
    t('landing.spec.s4'),
    t('landing.spec.s5'),
    t('landing.spec.s6'),
    t('landing.spec.s7'),
    t('landing.spec.s8'),
    t('landing.spec.s9'),
  ]

  return (
    <div className="gg-landing relative flex min-h-screen w-full flex-col overflow-x-clip text-foreground">
      {/* Architectural CAD / Token Blueprint Grid */}
      <div
        aria-hidden
        className="gg-grid-mesh pointer-events-none fixed inset-0 -z-10 hidden opacity-65 md:block"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 flex w-full items-center justify-between gap-2 border-b border-border bg-background/90 px-4 py-2.5 backdrop-blur-none md:bg-background/55 md:backdrop-blur-xl sm:px-6 sm:py-3">
        <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
          <BrandLogoMark size={28} />
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-semibold tracking-tight text-foreground">
                {t('brand.name')}
              </p>
              <span className="hidden rounded border border-border bg-foreground/[0.04] px-1.5 py-0.2 font-mono text-[9px] font-medium text-muted-foreground sm:inline-block">
                DESIGN.md
              </span>
            </div>
            <p className="hidden text-[10px] font-medium text-muted-foreground sm:block">
              {t('brand.tagline')}
            </p>
          </div>
        </Link>

        {/* Quick Anchor Nav (Editorial Studio feel) */}
        <nav className="hidden items-center gap-5 font-mono text-[11px] text-muted-foreground lg:flex">
          <a href="#zoom" className="transition-colors hover:text-foreground">
            01 · Compiler
          </a>
          <a href="#showcase" className="transition-colors hover:text-foreground">
            02 · Workbench
          </a>
          <a href="#spec" className="transition-colors hover:text-foreground">
            03 · DESIGN.md
          </a>
          <a href="#agents" className="transition-colors hover:text-foreground">
            04 · Agents
          </a>
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            href={playHref}
            className="flex h-8 items-center gap-1.5 rounded-lg border border-border bg-foreground text-background px-3 text-xs font-semibold transition-opacity hover:opacity-90 focus-ring"
          >
            <span>{t('landing.nav.playground')}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.3} />
          </Link>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t('actions.locale')}
            title={`${t('actions.locale')} (L)`}
            className="flex h-8 min-w-8 items-center justify-center gap-1 rounded-lg border border-border bg-foreground/[0.03] px-2.5 font-mono text-[11px] font-semibold uppercase text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
          >
            <Languages className="hidden h-3.5 w-3.5 sm:block" />
            <span>{locale === 'en' ? 'ES' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('actions.theme.light') : t('actions.theme.dark')}
            title="Toggle theme (T)"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-foreground/[0.03] text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <a
            href="https://github.com/lemuayala/Ui-design-md"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-foreground/[0.03] text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground focus-ring"
          >
            <Github className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        {/* 1 — Editorial Split Hero + Live Brand DNA Inspector (NOT centered glass-ui clone) */}
        <section
          id="inicio"
          className="relative mx-auto flex min-h-[calc(100dvh-4.25rem)] w-full max-w-6xl flex-col justify-center px-6 py-14 md:py-20"
        >
          {/* Warm Forge Amber + Indigo + Emerald ambient light */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-visible md:block">
            <div className="gg-inicio-beam absolute left-[6%] top-[14%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,_oklch(0.74_0.16_65_/_0.2),_transparent_70%)] blur-3xl" />
            <div className="gg-inicio-beam gg-inicio-beam-2 absolute right-[4%] top-[18%] h-[460px] w-[540px] rounded-full bg-[radial-gradient(circle,_oklch(0.62_0.2_265_/_0.24),_transparent_70%)] blur-3xl" />
          </div>

          <ScrollScene
            mode="hero"
            className="gg-hero-recede relative z-10 grid w-full items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10"
          >
            {/* Left Editorial Column */}
            <div className="flex flex-col items-start text-left">
              <span
                style={delay(0)}
                className="gg-hero-in inline-flex items-center gap-2 rounded-md border border-border bg-foreground/[0.04] px-3 py-1 font-mono text-[11px] font-medium text-muted-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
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
                  <Terminal className="h-4 w-4 text-amber-500 dark:text-amber-400" strokeWidth={2.3} />
                  <span>{t('landing.cta.play')}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </SiriCtaLink>

                <a
                  href="#spec"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/[0.08] focus-ring sm:h-14"
                >
                  <FileCode2 className="h-4 w-4 text-muted-foreground" />
                  <span>{t('landing.cta.spec')}</span>
                </a>
              </div>

              {/* Architectural Telemetry Strip */}
              <div
                style={delay(580)}
                className="gg-hero-in mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-5 font-mono text-xs sm:grid-cols-4"
              >
                <div>
                  <p className="text-base font-bold text-foreground">24</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Brand Systems
                  </p>
                </div>
                <div>
                  <p className="text-base font-bold text-foreground">9</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Style Presets
                  </p>
                </div>
                <div>
                  <p className="text-base font-bold text-foreground">OKLch</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    WCAG 2.1 AA
                  </p>
                </div>
                <div>
                  <p className="text-base font-bold text-foreground">9-Part</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    DESIGN.md Spec
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column — Interactive Live Brand DNA Card */}
            <div style={delay(260)} className="gg-hero-in relative">
              <div className="gg-glass gg-glass-inset overflow-hidden rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    {t('landing.hero.deckLabel')}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                    <ShieldCheck className="h-3 w-3" />
                    AA {textContrast.toFixed(1)}:1
                  </span>
                </div>

                {/* Brand / Preset Switcher Grid */}
                <div className="mt-3.5 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {SHOWCASE_SYSTEMS.map((sys) => {
                    const active = sys.id === selectedSys.id && sys.kind === selectedSys.kind
                    return (
                      <button
                        key={`${sys.kind}-${sys.id}`}
                        type="button"
                        onClick={() => setSelectedSys(sys)}
                        className={cn(
                          'flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2 text-left text-xs transition-all focus-ring',
                          active
                            ? 'border-foreground/25 bg-foreground/[0.09] font-semibold text-foreground shadow-sm'
                            : 'border-border bg-foreground/[0.02] text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground',
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-foreground/20"
                            style={{ background: sys.dot }}
                          />
                          <span className="truncate">{sys.label}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Live Brand Specimen Stage */}
                <div
                  className="mt-4 rounded-xl border p-4 transition-colors duration-300"
                  style={{
                    background: tokens.background,
                    color: tokens.text,
                    borderColor: tokens.border.startsWith('#')
                      ? tokens.border
                      : 'rgba(255,255,255,0.14)',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className="inline-block rounded px-2 py-0.5 font-mono text-[10px] font-semibold"
                        style={{
                          background: `${tokens.primary}22`,
                          color: tokens.primary,
                        }}
                      >
                        {selectedSys.tag.toUpperCase()} · {selectedSys.label}
                      </span>
                      <p
                        className="mt-2 text-xl font-bold tracking-tight"
                        style={{ fontFamily: tokens.fontHeading }}
                      >
                        Aa · {headingFontShort}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] opacity-75">
                        {primaryOklch} · r: {tokens.radius}
                      </p>
                    </div>
                    <span
                      className="inline-flex h-9 shrink-0 items-center px-3.5 text-xs font-semibold text-white shadow-sm"
                      style={{
                        background: tokens.primary,
                        borderRadius: tokens.radius,
                      }}
                    >
                      Primary CTA
                    </span>
                  </div>

                  {/* 5 Swatch Bar */}
                  <div className="mt-4 grid grid-cols-5 gap-1.5">
                    {activeSwatches.map((hex, i) => (
                      <div key={`${hex}-${i}`} className="space-y-1">
                        <div
                          className="h-5 w-full rounded-md ring-1 ring-black/10 dark:ring-white/15"
                          style={{ background: hex }}
                        />
                        <p className="truncate text-center font-mono text-[9px] opacity-75">
                          {hex}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live :root snippet */}
                <div className="mt-3 rounded-xl border border-border bg-foreground/[0.03] px-3 py-2.5 font-mono text-[11px] leading-relaxed text-muted-foreground">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-foreground/85">:root /* {selectedSys.label} */</span>
                    <span>DESIGN.md §09</span>
                  </div>
                  <p className="mt-1 truncate text-foreground/90">
                    --color-primary: <span style={{ color: tokens.primary }}>{tokens.primary}</span>;{' '}
                    --radius: {tokens.radius};
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px]">
                    <span className="gg-live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {t('landing.hero.deckSync')}
                  </span>
                  <button
                    type="button"
                    onClick={scrollToCompiler}
                    className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground/80 hover:text-foreground"
                  >
                    <span>{t('landing.scrollHint')}</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </ScrollScene>
        </section>

        {/* 2 — Apple-Style Pinned Zoom & Frosted Glass DESIGN.md Compiler Card */}
        <LandingSystemZoom
          systemLabel={selectedSys.label}
          primaryHex={tokens.primary}
          primaryOklch={primaryOklch}
          contrast={textContrast}
          radius={tokens.radius}
          fontName={headingFontShort}
          swatches={activeSwatches}
          options={SHOWCASE_SYSTEMS}
          activeOptionId={selectedSys.id}
          onSelectOption={handleSelectZoomOption}
        />

        {/* 3 — Interactive Multi-Brand Workbench with Parallax & Marquee */}
        <section id="showcase" className="mx-auto mt-20 w-full max-w-6xl scroll-mt-24 px-4 sm:px-6 md:mt-28">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Reveal
                as="span"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-foreground/[0.04] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
              >
                <Layers className="h-3 w-3 text-amber-500" />
                02 · {t('landing.showcase.eyebrow')}
              </Reveal>
              <RevealWords
                text={t('landing.showcase.title')}
                className="mt-4 max-w-2xl text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
              />
            </div>
            <Reveal
              as="p"
              delay={2}
              className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground"
            >
              {t('landing.showcase.desc')}
            </Reveal>
          </div>

          <Reveal delay={3} className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-foreground/[0.03] p-1">
              {SHOWCASE_SYSTEMS.map((sys) => {
                const active = sys.id === selectedSys.id && sys.kind === selectedSys.kind
                return (
                  <button
                    key={`${sys.kind}-${sys.id}`}
                    type="button"
                    onClick={() => setSelectedSys(sys)}
                    className={cn(
                      'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all focus-ring',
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
              <div className="flex items-center gap-0.5 rounded-xl border border-border bg-foreground/[0.03] p-1">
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
                        'rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-all focus-ring',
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

              <div className="flex items-center gap-1.5 rounded-xl border border-border bg-foreground/[0.03] px-2.5 py-1.5">
                {WALLPAPERS.slice(0, 4).map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWp(w.id)}
                    aria-label={w.label}
                    title={w.label}
                    className={cn(
                      'h-4 w-4 rounded-full ring-1 ring-white/20 transition-transform',
                      wp === w.id ? 'scale-125 ring-2 ring-amber-400' : 'hover:scale-110',
                    )}
                    style={{ background: w.preview }}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          <ScrollScene mode="through" className="mt-5">
            <Reveal delay={2} className="gg-parallax-rise gg-glass gg-glass-inset overflow-hidden rounded-3xl">
              <div className="relative h-[460px] w-full overflow-hidden p-3 sm:h-[540px] sm:p-6 md:h-[600px] md:p-8">
                <Wallpaper id={wp} />
                <div className="relative z-10 mx-auto flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0e0f12] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)]">
                  <div className="flex h-8 shrink-0 items-center justify-between border-b border-white/10 bg-[#15161a] px-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    </div>
                    <span className="font-mono text-[10px] text-white/55">
                      {selectedSys.label.toLowerCase()} · {screenId} · DESIGN.md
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
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-foreground/[0.04] px-2.5 py-1">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: tokens.primary }}
                    />
                    <span>{tokens.primary}</span>
                    <span className="hidden text-muted-foreground sm:inline">· {primaryOklch}</span>
                  </span>
                  <span className="rounded-md border border-border bg-foreground/[0.04] px-2.5 py-1 text-muted-foreground">
                    radius: <strong className="text-foreground">{tokens.radius}</strong>
                  </span>
                  <span className="hidden rounded-md border border-border bg-foreground/[0.04] px-2.5 py-1 text-muted-foreground md:inline-flex">
                    font: <strong className="text-foreground">{headingFontShort}</strong>
                  </span>
                  <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-600 dark:text-emerald-300">
                    WCAG AA {textContrast.toFixed(1)}:1
                  </span>
                </div>

                <Link
                  href={playHref}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-foreground hover:underline"
                >
                  <span>{t('landing.showcase.openWith')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </ScrollScene>

          {/* 24 Canonical Brand Systems Marquee */}
          <div className="relative mt-12 overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="gg-marquee flex w-max items-center gap-2.5">
              {[...BRAND_SYSTEMS, ...BRAND_SYSTEMS].map((b, idx) => (
                <Link
                  key={`${b.id}-${idx}`}
                  href={`/play?brand=${b.id}&ui=dashboard`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-foreground/[0.03] px-3 py-1.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground"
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

        {/* 4 — Apple-Style Sticky Word-Lit Editorial Statement */}
        <LandingStatement />

        {/* 5 — 9-Section DESIGN.md Anatomy Grid + Live Spec Inspector */}
        <section id="spec" className="mx-auto mt-16 w-full max-w-6xl scroll-mt-24 px-6 md:mt-24">
          <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_1.15fr]">
            <div>
              <Reveal
                as="span"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-foreground/[0.04] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
              >
                <FileCode2 className="h-3 w-3 text-amber-500" />
                03 · {t('landing.spec.eyebrow')}
              </Reveal>
              <RevealWords
                text={t('landing.spec.title')}
                className="mt-4 max-w-lg text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
              />
              <Reveal
                as="p"
                delay={2}
                className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base"
              >
                {t('landing.spec.desc')}
              </Reveal>

              {/* 3x3 Blueprint Matrix of the 9 DESIGN.md Sections */}
              <div className="mt-7 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {specSections.map((label, idx) => (
                  <Reveal
                    key={label}
                    delay={Math.min(5, (idx % 3) + 1)}
                    className="rounded-xl border border-border bg-foreground/[0.025] p-3 transition-colors hover:bg-foreground/[0.05]"
                  >
                    <span className="font-mono text-[10px] font-bold text-amber-500 dark:text-amber-400">
                      §0{idx + 1}
                    </span>
                    <p className="mt-1 text-xs font-medium leading-snug text-foreground">
                      {label}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={2} className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_center,_oklch(0.72_0.16_65_/_0.16),_transparent_70%)] blur-2xl"
              />
              <div className="gg-glass gg-glass-inset overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between border-b border-border bg-foreground/[0.03] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
                  </div>
                  <span className="font-mono text-[10px] tracking-wider text-muted-foreground">
                    DESIGN-{selectedSys.id}-{screenId}.md
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySpec}
                    className="inline-flex items-center gap-1 rounded-md border border-border bg-foreground/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {copiedSpec ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedSpec ? t('actions.copied') : t('actions.copy')}
                  </button>
                </div>
                <div className="gg-scroll max-h-[450px] overflow-auto overscroll-contain px-3 py-4 font-mono text-[11px] leading-[1.65] sm:px-5 sm:text-[12px]">
                  {specExcerptLines.map((line, i) => (
                    <DesignMdLine key={i} line={line} lineNumber={i + 1} />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6 — Counter-Sliding Technical WordBand */}
        <div className="mt-24 md:mt-32">
          <LandingWordBand />
        </div>

        {/* 7 — Coding Agents Integration + Sleek Forge Repo CTA Banner */}
        <section id="agents" className="mx-auto mt-16 w-full max-w-6xl scroll-mt-24 px-6 pb-24 md:mt-24 md:pb-32">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Reveal
                as="span"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-foreground/[0.04] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
              >
                <Bot className="h-3 w-3 text-amber-500" />
                04 · {t('landing.agents.eyebrow')}
              </Reveal>
              <RevealWords
                text={t('landing.agents.title')}
                className="mt-4 max-w-xl text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
              />
            </div>
            <Reveal
              as="p"
              delay={2}
              className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground"
            >
              {t('landing.agents.desc')}
            </Reveal>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Bot,
                title: t('landing.agents.c1.title'),
                desc: t('landing.agents.c1.desc'),
                cmd: '@DESIGN.md Build the dashboard',
              },
              {
                icon: Code2,
                title: t('landing.agents.c2.title'),
                desc: t('landing.agents.c2.desc'),
                cmd: 'styles/tokens.css + DESIGN.md',
              },
              {
                icon: Sparkles,
                title: t('landing.agents.c3.title'),
                desc: t('landing.agents.c3.desc'),
                cmd: 'Quick Prompt · 1-Click Copy',
              },
            ].map(({ icon: Icon, title, desc, cmd }, idx) => (
              <Reveal
                key={title}
                delay={idx + 1}
                className="gg-glass gg-glass-inset flex flex-col justify-between gap-4 rounded-2xl p-6"
              >
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-foreground/[0.04] text-amber-500 dark:text-amber-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
                <code className="rounded-lg border border-border bg-foreground/[0.03] px-3 py-2 font-mono text-[11px] text-foreground/85">
                  {cmd}
                </code>
              </Reveal>
            ))}
          </div>

          {/* Architectural Horizontal Compiler Banner (Distinct from glass-ui bubble) */}
          <Reveal
            delay={2}
            className="gg-glass gg-glass-inset relative mt-14 overflow-hidden rounded-3xl p-8 sm:p-10 md:p-12"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-24 hidden h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,_oklch(0.74_0.16_65_/_0.24),_transparent_70%)] blur-3xl md:block"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-md border border-border bg-foreground/[0.04] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {t('landing.final.eyebrow')}
                </span>
                <RevealWords
                  text={t('landing.final.title')}
                  className="mt-4 text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
                />
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {t('landing.final.desc')}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <SiriCtaLink href={playHref}>
                  <Terminal className="h-4 w-4 text-amber-500 dark:text-amber-400" strokeWidth={2.3} />
                  <span>{t('landing.cta.play')}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </SiriCtaLink>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex flex-col items-center justify-between gap-2 border-t border-border bg-background/85 px-6 py-5 text-center sm:flex-row md:bg-background/55 md:backdrop-blur-xl">
        <p className="font-mono text-xs text-muted-foreground">
          {t('landing.footer')} · <span>v0.4.2</span>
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
