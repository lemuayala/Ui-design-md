/**
 * Genera ficheros design-systems/*.md (plantilla 9 secciones con OKLch calculado real
 * y paletas auténticas para marcas principales).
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

// ─── Conversión HEX -> OKLch sin dependencias ────────────────────────────────

function srgbToLinear(c) {
  const x = c / 255
  return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)
}

function hexToOklchString(hex) {
  const clean = hex.replace('#', '')
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean
  const num = parseInt(full, 16)
  if (Number.isNaN(num)) return hex
  const r = srgbToLinear((num >> 16) & 0xff)
  const g = srgbToLinear((num >> 8) & 0xff)
  const b = srgbToLinear(num & 0xff)

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s

  const C = Math.sqrt(A * A + B * B)
  let h = (Math.atan2(B, A) * 180) / Math.PI
  if (h < 0) h += 360
  return `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${h.toFixed(1)})`
}

// ─── Paletas por escuela visual + overrides reales por marca ─────────────────

const DIRECTION_PAL = {
  minimal: {
    primary: '#18181b',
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
    bg: '#090d16',
    surface: '#111827',
    text: '#f8fafc',
    muted: '#94a3b8',
    border: '#263244',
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

const BRAND_OVERRIDES = {
  supabase: { primary: '#3ecf8e', secondary: '#24b47e', accent: '#6366f1', bg: '#121212', surface: '#1c1c1c', text: '#ededed', muted: '#8b909a', border: '#2e2e2e' },
  material: { primary: '#6750a4', secondary: '#625b71', accent: '#7d5260', bg: '#fef7ff', surface: '#f3edf7', text: '#1d1b20', muted: '#49454f', border: '#cac4d0' },
  radix: { primary: '#3e63dd', secondary: '#6e56cf', accent: '#12a594', bg: '#111113', surface: '#18191b', text: '#eeeef0', muted: '#b0b4ba', border: '#2b2d30' },
  airbnb: { primary: '#ff385c', secondary: '#00a699', accent: '#fc642d', bg: '#ffffff', surface: '#f7f7f7', text: '#222222', muted: '#717171', border: '#dddddd' },
  shopify: { primary: '#008060', secondary: '#004c3f', accent: '#5c6ac4', bg: '#f6f6f7', surface: '#ffffff', text: '#202223', muted: '#6d7175', border: '#e1e3e5' },
  tesla: { primary: '#e82127', secondary: '#171a20', accent: '#3e6ae1', bg: '#ffffff', surface: '#f4f4f4', text: '#171a20', muted: '#5c5e62', border: '#e2e3e3' },
  bmw: { primary: '#1c69d4', secondary: '#0653b6', accent: '#e22718', bg: '#ffffff', surface: '#f4f6f8', text: '#16171a', muted: '#5c6168', border: '#dfe3e8' },
  spotify: { primary: '#1db954', secondary: '#1ed760', accent: '#e91429', bg: '#121212', surface: '#181818', text: '#ffffff', muted: '#b3b3b3', border: '#282828' },
  netflix: { primary: '#e50914', secondary: '#b20710', accent: '#46d369', bg: '#141414', surface: '#1f1f1f', text: '#ffffff', muted: '#a3a3a3', border: '#2f2f2f' },
  discord: { primary: '#5865f2', secondary: '#eb459e', accent: '#57f287', bg: '#313338', surface: '#2b2d31', text: '#f2f3f5', muted: '#949ba4', border: '#3f4147' },
  slack: { primary: '#4a154b', secondary: '#36c5f0', accent: '#2eb67d', bg: '#ffffff', surface: '#f8f8f8', text: '#1d1c1d', muted: '#616061', border: '#dddddd' },
  zoom: { primary: '#0b5cff', secondary: '#0050e6', accent: '#00d284', bg: '#ffffff', surface: '#f7f9fa', text: '#131619', muted: '#555b62', border: '#e1e4e8' },
  atlassian: { primary: '#0c66e4', secondary: '#1d7afc', accent: '#22a06b', bg: '#ffffff', surface: '#f7f8f9', text: '#172b4d', muted: '#44546f', border: '#dcdfe4' },
  hubspot: { primary: '#ff7a59', secondary: '#33475b', accent: '#00bda5', bg: '#ffffff', surface: '#f5f8fa', text: '#33475b', muted: '#516f90', border: '#cbd6e2' },
  salesforce: { primary: '#0176d3', secondary: '#032d60', accent: '#06a59a', bg: '#f3f3f3', surface: '#ffffff', text: '#181818', muted: '#444444', border: '#dddbda' },
  intercom: { primary: '#0057ff', secondary: '#1f242b', accent: '#ff5a00', bg: '#ffffff', surface: '#f5f7f9', text: '#14171a', muted: '#5c6670', border: '#e1e6eb' },
  twilio: { primary: '#f22f46', secondary: '#0263e0', accent: '#14b053', bg: '#ffffff', surface: '#f4f4f6', text: '#121c2d', muted: '#606b85', border: '#cacdd8' },
  neon: { primary: '#00e599', secondary: '#00b4d8', accent: '#a855f7', bg: '#0a0a0c', surface: '#131418', text: '#f4f4f6', muted: '#8e929f', border: '#24262d' },
  mongodb: { primary: '#00ed64', secondary: '#00684a', accent: '#016bf8', bg: '#001e2b', surface: '#092734', text: '#f9fbfa', muted: '#889397', border: '#1c3c49' },
  redis: { primary: '#dc382d', secondary: '#a41e11', accent: '#ffca28', bg: '#0f1419', surface: '#192129', text: '#f3f4f6', muted: '#9ca3af', border: '#2d3748' },
  aws: { primary: '#ff9900', secondary: '#232f3e', accent: '#0073bb', bg: '#f8f9fa', surface: '#ffffff', text: '#16191f', muted: '#545b64', border: '#d5dbdb' },
  gcp: { primary: '#1a73e8', secondary: '#34a853', accent: '#fbbc04', bg: '#ffffff', surface: '#f8f9fa', text: '#202124', muted: '#5f6368', border: '#dadce0' },
  azure: { primary: '#0078d4', secondary: '#005a9e', accent: '#50e6ff', bg: '#faf9f8', surface: '#ffffff', text: '#201f1e', muted: '#605e5c', border: '#edebe9' },
  cloudflare: { primary: '#f6821f', secondary: '#0051c3', accent: '#fbaf41', bg: '#ffffff', surface: '#f9fafb', text: '#1d1f20', muted: '#596168', border: '#e5e7eb' },
  netlify: { primary: '#00c7b7', secondary: '#014847', accent: '#2e51ed', bg: '#0b1215', surface: '#121d21', text: '#f3f7f8', muted: '#8ba1a7', border: '#203238' },
  railway: { primary: '#a855f7', secondary: '#ec4899', accent: '#38bdf8', bg: '#13111c', surface: '#1c1929', text: '#f8fafc', muted: '#94a3b8', border: '#2e2942' },
  digitalocean: { primary: '#0080ff', secondary: '#031b4e', accent: '#00d68f', bg: '#ffffff', surface: '#f3f5f9', text: '#031b4e', muted: '#5b6987', border: '#e5e8ed' },
  framer: { primary: '#0099ff', secondary: '#8855ff', accent: '#ff0066', bg: '#050505', surface: '#111111', text: '#ffffff', muted: '#888888', border: '#222222' },
  webflow: { primary: '#146ef5', secondary: '#4353ff', accent: '#00d722', bg: '#080808', surface: '#171717', text: '#ffffff', muted: '#a3a3a3', border: '#292929' },
  ghost: { primary: '#15171a', secondary: '#ff1a75', accent: '#30cf43', bg: '#ffffff', surface: '#f9f9fa', text: '#15171a', muted: '#738a94', border: '#e5eff5' },
  github: { primary: '#2f81f7', secondary: '#238636', accent: '#8957e5', bg: '#0d1117', surface: '#161b22', text: '#e6edf3', muted: '#7d8590', border: '#30363d' },
  gitlab: { primary: '#fc6d26', secondary: '#6b4fbb', accent: '#fca326', bg: '#1f1e24', surface: '#292831', text: '#ececef', muted: '#9997a3', border: '#3a3845' },
  openai: { primary: '#10a37f', secondary: '#ececf1', accent: '#1a7f64', bg: '#ffffff', surface: '#f7f7f8', text: '#0d0d0d', muted: '#6e6e80', border: '#e5e5e5' },
  meta: { primary: '#0064e0', secondary: '#0082fb', accent: '#00c6ff', bg: '#ffffff', surface: '#f0f2f5', text: '#1c1e21', muted: '#65676b', border: '#dadde1' },
  astro: { primary: '#ff5d01', secondary: '#bc52ee', accent: '#3245ff', bg: '#0d0f14', surface: '#171923', text: '#f4f6fb', muted: '#9499ad', border: '#272b3b' },
  vite: { primary: '#646cff', secondary: '#bd34fe', accent: '#41d1ff', bg: '#1b1b1f', surface: '#202127', text: '#dfdfd6', muted: '#98989f', border: '#2e2e32' },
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

function colorLine(role, hex, use) {
  return `| ${role} | \`${hex}\` | \`${hexToOklchString(hex)}\` | ${use} |`
}

function buildMd({ id, brand, category, direction }) {
  const pk = paletteKey(direction)
  const p = BRAND_OVERRIDES[id] ?? DIRECTION_PAL[pk]
  const curated = Boolean(BRAND_OVERRIDES[id])
  return `# DESIGN.md — ${brand}

## 1. Meta
- **Brand:** ${brand}
- **Catalog ID:** \`${id}\`
- **Category:** ${category}
- **Visual direction:** ${direction}
- **Tokens origin:** ${curated ? 'Canonical brand palette (HEX + OKLch computed)' : `${direction} reference scale (HEX + OKLch computed)`}

## 2. Color System

| Role | HEX | OKLch | Use |
|------|-----|-------|-----|
${colorLine('Primary', p.primary, 'CTA, links, focus')}
${colorLine('Secondary', p.secondary, 'Surfaces secundarias')}
${colorLine('Accent', p.accent, 'Highlights')}
${colorLine('Background', p.bg, 'Body')}
${colorLine('Surface', p.surface, 'Cards')}
${colorLine('Border', p.border, 'Divisores')}
${colorLine('Text', p.text, 'Principal')}
${colorLine('Text-muted', p.muted, 'Secundario')}
${colorLine('Success', '#22c55e', 'OK')}
${colorLine('Warning', '#f59e0b', 'Aviso')}
${colorLine('Error', '#ef4444', 'Error')}

## 3. Typography
- **Heading:** Inter / system-ui, 600–800, tracking \`-0.02em\` en display.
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
- WCAG 2.1 AA en texto normal (4.5:1) y 3:1 en texto grande o controles UI.
- Focus visible obligatorio; targets ≥ 44×44px; respetar \`prefers-reduced-motion\`.

## 9. Usage notes
**Do:** mantener pocos acentos, resolver cada token vía variables CSS, verificar contraste antes de publicar.
**Don't:** mezclar 3+ familias tipográficas; usar color como única señal de estado.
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
