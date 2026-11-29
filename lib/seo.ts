import type { Metadata } from 'next'
import { SITE, SITE_AUTHOR, SITE_URL } from './config'

const DEFAULT_TITLE =
  'UIForge — Design System Playground & DESIGN.md Compiler for AI Agents'

const DEFAULT_DESCRIPTION =
  'Tune 24 canonical brand design systems and 9 presets in OKLch, verify WCAG 2.1 AA contrast live, and export deterministic DESIGN.md + Tailwind v4 + W3C tokens for Claude Code, Cursor, Antigravity, and v0.'

export const SEO_KEYWORDS = [
  'design system',
  'DESIGN.md',
  'UIForge',
  'OKLch',
  'WCAG contrast',
  'Tailwind v4 tokens',
  'W3C design tokens',
  'Claude Code',
  'Cursor',
  'Antigravity',
  'v0',
  'design playground',
]

export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: SITE.name,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    creator: {
      '@type': 'Person',
      name: SITE_AUTHOR.name,
      url: SITE_AUTHOR.github,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  }
}

export function rootMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: DEFAULT_TITLE,
      template: `%s · ${SITE.name}`,
    },
    description: DEFAULT_DESCRIPTION,
    keywords: SEO_KEYWORDS,
    authors: [{ name: SITE_AUTHOR.name, url: SITE_AUTHOR.github }],
    creator: SITE_AUTHOR.name,
    robots: { index: true, follow: true },
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      locale: 'es_ES',
      alternateLocale: ['en_US'],
      url: '/',
      siteName: SITE.name,
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
    },
    twitter: {
      card: 'summary_large_image',
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
    },
  }
}

export const PLAY_METADATA: Metadata = {
  title: 'Playground',
  description:
    'Live multi-device design system workbench with 24 brand systems, OKLch hue tuning, WCAG 2.1 AA auto-fix, and DESIGN.md export.',
  alternates: { canonical: '/play' },
  openGraph: {
    title: 'Playground · UIForge',
    description:
      'Tune presets & brand systems live across iPhone, iPad, and Desktop frames, then export DESIGN.md and :root CSS.',
    url: '/play',
  },
}
