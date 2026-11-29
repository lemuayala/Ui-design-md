/**
 * Centralized project metadata & canonical URLs (aligned with glass-ui).
 */

export const SITE = {
  name: 'UIForge',
  tagline: 'Design Systems & DESIGN.md Compiler for AI Agents',
  version: '0.6.0',
} as const

export const NPM_PACKAGES = {
  core: '@lemuayala/ui-forge-core',
  mcp: '@lemuayala/ui-forge-mcp',
} as const

/** Canonical site URL for SEO, Open Graph, and sitemap. Override via NEXT_PUBLIC_SITE_URL in Vercel. */
export const SITE_URL =
  (typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_SITE_URL : undefined)?.replace(
    /\/$/,
    '',
  ) || 'https://ui-forge-play.vercel.app'

export const GITHUB_REPO_URL =
  (typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_GITHUB_URL : undefined) ||
  'https://github.com/lemuayala/Ui-design-md'

export const SITE_AUTHOR = {
  name: 'lemuayala',
  github: 'https://github.com/lemuayala',
} as const
