/**
 * Genera ficheros design-systems/*.md (plantilla compacta 9 secciones).
 * No sobrescribe los 9 sistemas "premium" ya curados a mano.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const outDir = path.join(root, 'design-systems')

const PREMIUM = new Set([
  'linear',
  'stripe',
  'vercel',
  'anthropic',
  'apple',
  'figma',
  'notion',
  'tailwind',
  'shadcn',
])

/** @type {Record<string, { primary: string; secondary: string; accent: string; bg: string; surface: string; text: string; muted: string; border: string }>} */
const PAL = {
  minimal: {
    primary: '#171717',
    secondary: '#f4f4f5',
    accent: '#2563eb',
    bg: '#ffffff',
    surface: '#fafafa',
    text: '#09090b',
    muted: '#71717a',
    border: '#e4e4e7',
  },
  tech: {
    primary: '#0ea5e9',
    secondary: '#1e293b',
    accent: '#22d3ee',
    bg: '#020617',
    surface: '#0f172a',
    text: '#f8fafc',
    muted: '#94a3b8',
    border: '#334155',
  },
  brutal: {
    primary: '#1a1a1a',
    secondary: '#f59e0b',
    accent: '#ef4444',
    bg: '#fafaf9',
    surface: '#ffffff',
    text: '#1a1a1a',
    muted: '#525252',
    border: '#1a1a1a',
  },
  soft: {
    primary: '#65a30d',
    secondary: '#d6a469',
    accent: '#dc8a50',
    bg: '#fafaf7',
    surface: '#f5f0e8',
    text: '#1c160d',
    muted: '#7c6d56',
    border: '#e2d9c8',
  },
  editorial: {
    primary: '#111111',
    secondary: '#dc2626',
    accent: '#dc2626',
    bg: '#fffef5',
    surface: '#f9f9f0',
    text: '#111111',
    muted: '#666666',
    border: '#e0ddd0',
  },
}

function paletteKey(direction) {
  const d = direction.toLowerCase()
  if (d.includes('editorial')) return 'editorial'
  if (d.includes('brutalist')) return 'brutal'
  if (d.includes('soft')) return 'soft'
  if (d.includes('tech')) return 'tech'
  return 'minimal'
}

/** id|Brand|Category|Direction */
const RAW = `
supabase|Supabase|Backend|Tech Utility
material|Material 3|Cross-platform|Modern Minimal
radix|Radix UI|Headless library|Modern Minimal
airbnb|Airbnb|Marketplace|Modern Minimal
shopify|Shopify|E-commerce|Soft Warm
tesla|Tesla|Automotive|Modern Minimal
bmw|BMW|Automotive|Modern Minimal
spotify|Spotify|Media|Modern Minimal
netflix|Netflix|Media|Modern Minimal
discord|Discord|Social|Tech Utility
slack|Slack|Productivity|Modern Minimal
zoom|Zoom|Comms|Modern Minimal
atlassian|Atlassian|Productivity|Modern Minimal
hubspot|HubSpot|CRM|Modern Minimal
salesforce|Salesforce|CRM|Modern Minimal
intercom|Intercom|Support|Modern Minimal
twilio|Twilio|Comms|Tech Utility
mux|Mux|Video|Tech Utility
planetscale|PlanetScale|Database|Tech Utility
neon|Neon|Database|Tech Utility
cockroachdb|CockroachDB|Database|Tech Utility
clickhouse|ClickHouse|Database|Tech Utility
mongodb|MongoDB|Database|Tech Utility
redis|Redis|Database|Tech Utility
aws|AWS|Cloud|Tech Utility
gcp|GCP|Cloud|Tech Utility
azure|Azure|Cloud|Tech Utility
cloudflare|Cloudflare|Cloud|Tech Utility
netlify|Netlify|Hosting|Modern Minimal
render|Render|Hosting|Tech Utility
railway|Railway|Hosting|Tech Utility
fly|Fly.io|Hosting|Tech Utility
digitalocean|DigitalOcean|Cloud|Tech Utility
heroicons|Heroicons|Icons|Modern Minimal
phosphor|Phosphor|Icons|Modern Minimal
lucide|Lucide|Icons|Modern Minimal
ionic|Ionic|Mobile UI|Modern Minimal
chakra|Chakra UI|Library|Modern Minimal
headlessui|Headless UI|Library|Modern Minimal
react-aria|React Aria|Library|Modern Minimal
vercel-edge|Vercel Edge|Edge|Tech Utility
framer|Framer|Tool|Modern Minimal
framer-motion|Framer Motion|Animation|Modern Minimal
webflow|Webflow|No-code|Modern Minimal
wix|Wix|No-code|Modern Minimal
squarespace|Squarespace|No-code|Soft Warm
adobe|Adobe Spectrum|Creative|Modern Minimal
sketch|Sketch|Creative|Modern Minimal
animejs|Anime.js|Animation|Tech Utility
gsap|GSAP|Animation|Tech Utility
threejs|Three.js|3D|Tech Utility
react-three|R3F|3D|Tech Utility
babylonjs|Babylon.js|3D|Tech Utility
wordpress|WordPress|CMS|Modern Minimal
ghost|Ghost|CMS|Editorial Monocle
contentful|Contentful|Headless CMS|Modern Minimal
strapi|Strapi|Headless CMS|Tech Utility
sanity|Sanity|Headless CMS|Modern Minimal
prismic|Prismic|Headless CMS|Modern Minimal
playwright|Playwright|Testing|Tech Utility
cypress|Cypress|Testing|Modern Minimal
vitest|Vitest|Testing|Tech Utility
storybook|Storybook|Tool|Modern Minimal
zod|Zod|Validation|Tech Utility
tailwind-merge|tailwind-merge|Utility|Modern Minimal
clsx|clsx|Utility|Modern Minimal
class-variance|CVA|Utility|Modern Minimal
dark-minimal|Dark Minimal|Theme|Tech Utility
light-minimal|Light Minimal|Theme|Modern Minimal
brutalist-bw|Brutalist B&W|Theme|Brutalist
cyber-neon|Cyber Neon|Theme|Tech Utility
glass-premium|Glass Premium|Theme|Modern Minimal
retro-wave|Retro Wave|Theme|Brutalist
nature-earth|Nature Earth|Theme|Soft Warm
editorial-press|Editorial Press|Theme|Editorial Monocle
corporate-blue|Corporate Blue|Theme|Modern Minimal
startup-modern|Startup Modern|Theme|Modern Minimal
saas-b2b|SaaS B2B|Theme|Modern Minimal
marketplace|Marketplace|Theme|Modern Minimal
social-app|Social App|Theme|Modern Minimal
mobile-native|Mobile Native|Theme|Modern Minimal
desktop-app|Desktop App|Theme|Modern Minimal
chrome-extension|Chrome Extension|Theme|Modern Minimal
slack-app|Slack App|Theme|Modern Minimal
discord-bot|Discord Bot|Theme|Tech Utility
api-docs|API Docs|Theme|Tech Utility
dashboard-pro|Dashboard Pro|Theme|Modern Minimal
analytics|Analytics|Theme|Tech Utility
accessibility|Accessibility|Foundation|Modern Minimal
wcag|WCAG|Foundation|Modern Minimal
schema|Schema.org|Foundation|Modern Minimal
opengraph|OpenGraph|Foundation|Modern Minimal
vercel-og|Vercel OG|Edge|Tech Utility
shopify-liquid|Shopify Liquid|E-commerce|Soft Warm
shadcn-tailwind|shadcn + Tailwind|Cookbook|Modern Minimal
radix-ui|Radix Primitives|Library|Modern Minimal
webflow-blue|Webflow Blue|Variant|Modern Minimal
stripe-atlantic|Stripe Atlantic|Variant|Modern Minimal
vagalume|Vagalume|Editorial|Editorial Monocle
github|GitHub|Devtools|Tech Utility
gitlab|GitLab|Devtools|Tech Utility
bitbucket|Bitbucket|Devtools|Tech Utility
npm|npm|Registry|Tech Utility
openai|OpenAI|AI|Modern Minimal
meta|Meta|Social|Modern Minimal
vite|Vite|Build|Tech Utility
webpack|Webpack|Build|Tech Utility
rollup|Rollup|Build|Tech Utility
esbuild|esbuild|Build|Tech Utility
turbo|Turborepo|Build|Tech Utility
jest|Jest|Testing|Modern Minimal
mocha|Mocha|Testing|Modern Minimal
testing-library|Testing Library|Testing|Modern Minimal
remix|Remix|Framework|Tech Utility
astro|Astro|Framework|Modern Minimal
deno|Deno|Runtime|Tech Utility
bun|Bun|Runtime|Tech Utility
hono|Hono|Server|Tech Utility
trpc|tRPC|API|Tech Utility
drizzle|Drizzle|ORM|Tech Utility
prisma|Prisma|ORM|Tech Utility
biome|Biome|Toolchain|Tech Utility
eslint|ESLint|Linting|Tech Utility
prettier|Prettier|Formatting|Tech Utility
nx|Nx|Monorepo|Tech Utility
kubernetes|Kubernetes|Infra|Tech Utility
docker|Docker|Infra|Tech Utility
nginx|nginx|Infra|Tech Utility
`

function buildMd({ id, brand, category, direction }) {
  const pk = paletteKey(direction)
  const p = PAL[pk]
  return `# DESIGN.md — ${brand}

## 1. Meta
- **Brand:** ${brand}
- **Catalog ID:** \`${id}\`
- **Category:** ${category}
- **Visual direction:** ${direction}
- **Source:** plantilla generada Ui-design-md (tokens de referencia; validar con marca).

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
| Primary | \`${p.primary}\` | *(derivar)* | CTA, links, focus |
| Secondary | \`${p.secondary}\` | *(derivar)* | Surfaces secundarias |
| Accent | \`${p.accent}\` | *(derivar)* | Highlights |
| Background | \`${p.bg}\` | *(derivar)* | Body |
| Surface | \`${p.surface}\` | *(derivar)* | Cards |
| Border | \`${p.border}\` | *(derivar)* | Divisores |
| Text | \`${p.text}\` | *(derivar)* | Principal |
| Text-muted | \`${p.muted}\` | *(derivar)* | Secundario |
| Success | \`#22c55e\` | *(derivar)* | OK |
| Warning | \`#f59e0b\` | *(derivar)* | Aviso |
| Error | \`#ef4444\` | *(derivar)* | Error |

> Sustituye *(derivar)* por valores \`oklch()\` reales (ver \`lib/color.ts\` en el repo).

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking ligeramente negativo en display.
- **Body:** Inter / system-ui, 400–500, 14–16px, line-height 1.55–1.65.
- **Mono:** JetBrains Mono / ui-monospace para código y atajos.

## 4. Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (base 8 recomendado para ${category}).

## 5. Shape & Elevation
- Radius: \`xs:2 · sm:4 · md:8 · lg:12 · xl:16 · full:9999\`
- Sombras: escala \`sm / md / lg\`; evitar sombras pesadas si la dirección es minimal.

## 6. Components
- **Primarios:** botón CTA, input, card, modal/drawer, toast, navegación.
- Documentar variantes y props mínimas al implementar.

## 7. States
Matriz de 9 estados: Default, Hover, Focus-visible, Active, Disabled, Loading, Empty, Error, Success.

## 8. Accessibility
- WCAG 2.1 AA en texto normal (4.5:1).
- Focus visible; targets ≥ 44×44px; \`prefers-reduced-motion\`.

## 9. Usage notes
**Do:** mantener pocos acentos, tokens en variables CSS, contraste verificado.
**Don't:** mezclar 3+ familias tipográficas; usar color como única señal.
`
}

const entries = RAW.trim()
  .split('\n')
  .map((line) => line.trim())
  .filter(Boolean)
  .map((line) => {
    const [id, brand, category, direction] = line.split('|')
    return { id, brand, category, direction }
  })

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

let written = 0
let skipped = 0
for (const e of entries) {
  const fp = path.join(outDir, `${e.id}.md`)
  if (PREMIUM.has(e.id)) {
    skipped++
    continue
  }
  fs.writeFileSync(fp, buildMd(e), 'utf8')
  written++
}

const allMd = fs.readdirSync(outDir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
console.log(`Design systems: ${written} generados, ${skipped} premium omitidos, ${allMd.length} .md totales en carpeta.`)
