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
  | { kind: 'preset'; id: string; label: string; dot: string }
  | { kind: 'brand'; id: string; label: string; dot: string }

const SHOWCASE_SYSTEMS: ShowcaseChoice[] = [
  { kind: 'preset', id: 'glassmorphism', label: 'Glassmorphism', dot: '#38bdf8' },
  { kind: 'brand', id: 'linear', label: 'Linear', dot: '#5e6ad2' },
  { kind: 'brand', id: 'stripe', label: 'Stripe', dot: '#635bff' },
  { kind: 'brand', id: 'anthropic', label: 'Anthropic', dot: '#cc785c' },
  { kind: 'preset', id: 'neobrutalism', label: 'Neobrutalism', dot: '#f59e0b' },
  { kind: 'brand', id: 'spotify', label: 'Spotify', dot: '#1db954' },
]

const SHOWCASE_SCREENS = ['dashboard', 'landing', 'pricing'] as const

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
  const specExcerptLines = useMemo(() => fullSpec.trim().split('\n').slice(0, 42), [fullSpec])

  const primaryOklch = useMemo(() => {
    const ok = hexToOklch(tokens.primary)
    return ok ? formatOklch(ok) : tokens.primary
  }, [tokens.primary])
  const textContrast = useMemo(
    () => contrastRatio(tokens.text, tokens.background),
    [tokens.text, tokens.background],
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

  function scrollToShowcase() {
    document
      .querySelector('#zoom')
      ?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="gg-landing relative flex min-h-screen w-full flex-col overflow-x-clip text-foreground">
      {/* Subtle grid mesh */}
      <div
        aria-hidden
        className="gg-grid-mesh pointer-events-none fixed inset-0 -z-10 hidden opacity-55 md:block"
      />

      {/* Sticky Header — matching glass-ui LandingPage */}
      <header className="sticky top-0 z-30 flex w-full items-center justify-between gap-2 border-b border-border bg-background/90 px-4 py-2.5 backdrop-blur-none md:bg-background/45 md:backdrop-blur-xl sm:px-6 sm:py-3">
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
            href="/play"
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
        {/* 1 — Hero with Apple-style Recede on scroll & Baseline Masked Words */}
        <section
          id="inicio"
          className="relative flex min-h-[calc(100dvh-4.25rem)] w-full flex-col items-center justify-center px-6 py-16 text-center md:py-20"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-visible md:block">
            <div className="gg-inicio-beam absolute left-1/2 top-[12%] h-[min(500px,68vh)] w-[min(100vw,860px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_oklch(0.62_0.22_265_/_0.35),_transparent_68%)] blur-3xl" />
            <div className="gg-inicio-beam gg-inicio-beam-2 absolute -left-[10%] top-[36%] h-[min(320px,45vh)] w-[min(55vw,420px)] rounded-full bg-[radial-gradient(circle,_oklch(0.72_0.2_320_/_0.28),_transparent_70%)] blur-3xl" />
            <div className="gg-inicio-beam gg-inicio-beam-3 absolute -right-[8%] top-[22%] h-[min(360px,48vh)] w-[min(50vw,400px)] rounded-full bg-[radial-gradient(circle,_oklch(0.75_0.18_195_/_0.24),_transparent_70%)] blur-3xl" />
          </div>

          <ScrollScene
            mode="hero"
            className="gg-hero-recede relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center"
          >
            <span
              style={delay(0)}
              className="gg-hero-in inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground md:backdrop-blur-md"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 hidden animate-ping rounded-full bg-primary opacity-60 md:block" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              {t('landing.badge')}
            </span>

            <h1 className="mt-7 max-w-[20ch] text-balance text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-foreground sm:text-6xl md:max-w-[16ch] md:text-7xl md:leading-[0.96] lg:text-[84px]">
              <span className="gg-word-mask">
                <span style={delay(90)} className="gg-hero-word inline-block">
                  {t('landing.headlineLead')}
                </span>
              </span>{' '}
              <span className="gg-word-mask">
                <span
                  style={delay(240)}
                  className="gg-hero-word gg-text-accent inline-block"
                >
                  {t('landing.headlineAccent')}
                </span>
              </span>
            </h1>

            <p
              style={delay(360)}
              className="gg-hero-in mt-7 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
            >
              {t('landing.subhead')}
            </p>

            <div
              style={delay(480)}
              className="gg-hero-in mt-11 flex flex-wrap items-center justify-center gap-4"
            >
              <SiriCtaLink href="/play">
                <Sparkles
                  className="h-4 w-4 transition-transform duration-500 group-hover:rotate-12"
                  strokeWidth={2.5}
                />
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

            <div
              style={delay(620)}
              className="gg-hero-in mt-10 inline-flex items-center gap-2 text-[11px] text-muted-foreground/85"
            >
              <span className="gg-live-dot inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
              <span className="font-mono uppercase tracking-wider">{t('landing.live')}</span>
            </div>

            <button
              type="button"
              style={delay(720)}
              onClick={scrollToShowcase}
              className="gg-hero-in mt-9 inline-flex flex-col items-center gap-1.5 text-muted-foreground/80 transition-colors hover:text-foreground"
            >
              <ChevronDown className="h-4 w-4 md:animate-bounce" strokeWidth={2.2} />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                {t('landing.scrollHint')}
              </span>
            </button>
          </ScrollScene>
        </section>

        {/* 2 — Apple-style Pinned Zoom & Frosted Token Reveal Scene */}
        <LandingSystemZoom />

        {/* 3 — Apple-style Pinned Word-by-Word Statement Scene */}
        <LandingStatement />

        {/* 4 — Interactive Multi-System Live Showcase with Parallax & Reveal */}
        <section id="showcase" className="mx-auto mt-16 w-full max-w-6xl scroll-mt-24 px-4 sm:px-6 md:mt-24">
          <div className="text-center">
            <Reveal
              as="span"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground"
            >
              <Layers className="h-3 w-3 text-primary" />
              {t('landing.showcase.eyebrow')}
            </Reveal>
            <RevealWords
              text={t('landing.showcase.title')}
              className="mx-auto mt-5 max-w-2xl text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
            />
            <Reveal
              as="p"
              delay={2}
              className="mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              {t('landing.showcase.desc')}
            </Reveal>
          </div>

          <Reveal delay={3} className="mt-9 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-border bg-foreground/[0.03] p-1">
              {SHOWCASE_SYSTEMS.map((sys) => {
                const active = sys.id === selectedSys.id && sys.kind === selectedSys.kind
                return (
                  <button
                    key={`${sys.kind}-${sys.id}`}
                    type="button"
                    onClick={() => setSelectedSys(sys)}
                    className={cn(
                      'flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-all focus-ring',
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
                        : t('screen.pricing')
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setScreenId(id)}
                      className={cn(
                        'rounded-full px-3 py-1 text-xs font-medium transition-all focus-ring',
                        active
                          ? 'bg-foreground/10 text-foreground'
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
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: tokens.primary }}
                    />
                    <span>{tokens.primary}</span>
                    <span className="hidden text-muted-foreground sm:inline">· {primaryOklch}</span>
                  </span>
                  <span className="rounded-full border border-border bg-foreground/[0.04] px-2.5 py-1 text-muted-foreground">
                    r: <strong className="text-foreground">{tokens.radius}</strong>
                  </span>
                  <span className="hidden rounded-full border border-border bg-foreground/[0.04] px-2.5 py-1 text-muted-foreground md:inline-flex">
                    font: <strong className="text-foreground">{tokens.fontHeading.split(',')[0]}</strong>
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-600 dark:text-emerald-300">
                    AA {textContrast.toFixed(1)}:1
                  </span>
                </div>

                <Link
                  href={playHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <span>{t('landing.showcase.openWith')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </ScrollScene>

          {/* Brand Systems Marquee Strip */}
          <div className="relative mt-14 overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="gg-marquee flex w-max items-center gap-3">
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

        {/* 5 — DESIGN.md Spec Split Section */}
        <section id="spec" className="mx-auto mt-32 w-full max-w-6xl scroll-mt-24 px-6 md:mt-44">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Reveal
                as="span"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground"
              >
                <FileCode2 className="h-3 w-3 text-primary" />
                {t('landing.spec.eyebrow')}
              </Reveal>
              <RevealWords
                text={t('landing.spec.title')}
                className="mt-5 max-w-md text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
              />
              <Reveal
                as="p"
                delay={2}
                className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground"
              >
                {t('landing.spec.desc')}
              </Reveal>
              <ul className="mt-7 space-y-3 text-sm text-muted-foreground">
                {[t('landing.spec.b1'), t('landing.spec.b2'), t('landing.spec.b3')].map((item, i) => (
                  <Reveal as="li" key={item} delay={3 + i} className="flex items-start gap-2.5">
                    <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-primary to-pink-400" />
                    <span>{item}</span>
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal delay={2} className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-8 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_center,_oklch(0.7_0.18_250_/_0.22),_transparent_70%)] blur-2xl"
              />
              <div className="gg-glass gg-glass-inset overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between border-b border-border bg-foreground/[0.03] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    DESIGN-{selectedSys.id}-{screenId}.md
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySpec}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-foreground/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {copiedSpec ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedSpec ? t('actions.copied') : t('actions.copy')}
                  </button>
                </div>
                <div className="gg-scroll max-h-[430px] overflow-auto overscroll-contain px-3 py-4 font-mono text-[11px] leading-[1.65] sm:px-5 sm:text-[12px]">
                  {specExcerptLines.map((line, i) => (
                    <DesignMdLine key={i} line={line} lineNumber={i + 1} />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6 — Counter-Sliding Scroll WordBand */}
        <div className="mt-24 md:mt-36">
          <LandingWordBand />
        </div>

        {/* 7 — AI Agents & Workflow */}
        <section id="agents" className="mx-auto mt-20 w-full max-w-6xl scroll-mt-24 px-6 md:mt-28">
          <div className="text-center">
            <Reveal
              as="span"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground"
            >
              <Bot className="h-3 w-3 text-primary" />
              {t('landing.agents.eyebrow')}
            </Reveal>
            <RevealWords
              text={t('landing.agents.title')}
              className="mx-auto mt-5 max-w-2xl text-balance text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-4xl md:text-5xl"
            />
            <Reveal
              as="p"
              delay={2}
              className="mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              {t('landing.agents.desc')}
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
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
                cmd: '1-Click Quick Prompt export',
              },
            ].map(({ icon: Icon, title, desc, cmd }, idx) => (
              <Reveal
                key={title}
                delay={idx + 1}
                className="gg-glass gg-glass-inset flex flex-col justify-between gap-4 rounded-2xl p-6"
              >
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-foreground/[0.04] text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
                <code className="rounded-xl border border-border bg-foreground/[0.03] px-3 py-2 font-mono text-[11px] text-foreground/85">
                  {cmd}
                </code>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              { title: t('landing.steps.s1.title'), desc: t('landing.steps.s1.desc') },
              { title: t('landing.steps.s2.title'), desc: t('landing.steps.s2.desc') },
              { title: t('landing.steps.s3.title'), desc: t('landing.steps.s3.desc') },
            ].map((s, idx) => (
              <Reveal
                key={s.title}
                delay={idx + 2}
                className="rounded-2xl border border-border bg-foreground/[0.02] p-5"
              >
                <h3 className="text-sm font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 8 — Final Siri-Glow Glass CTA */}
        <section className="mx-auto mt-32 w-full max-w-5xl px-6 pb-24 md:mt-44 md:pb-32">
          <Reveal className="gg-glass gg-glass-inset relative overflow-visible rounded-[2.5rem] px-6 py-20 text-center">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-32 left-1/2 hidden h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_oklch(0.7_0.18_250_/_0.32),_transparent_70%)] blur-3xl md:block"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-36 -right-10 hidden h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,_oklch(0.75_0.18_340_/_0.22),_transparent_70%)] blur-3xl md:block"
            />
            <div className="relative">
              <Reveal
                as="span"
                delay={1}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground"
              >
                <Sparkles className="h-3 w-3 text-primary" />
                {t('landing.final.eyebrow')}
              </Reveal>
              <RevealWords
                text={t('landing.final.title')}
                className="mx-auto mt-6 max-w-2xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.025em] sm:text-5xl md:text-6xl"
              />
              <Reveal
                as="p"
                delay={3}
                className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                {t('landing.final.desc')}
              </Reveal>
              <Reveal delay={4} className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <SiriCtaLink href="/play">
                  <Sparkles
                    className="h-4 w-4 transition-transform duration-500 group-hover:rotate-12"
                    strokeWidth={2.5}
                  />
                  <span>{t('landing.cta.play')}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </SiriCtaLink>
              </Reveal>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex flex-col items-center gap-1.5 border-t border-border bg-background/85 px-6 py-6 text-center md:bg-background/45 md:backdrop-blur-xl">
        <p className="text-xs text-muted-foreground">
          {t('landing.footer')} · <span className="font-mono">v0.4.1</span>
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
