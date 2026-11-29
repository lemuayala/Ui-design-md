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
  mux: { primary: '#fb2491', secondary: '#ff5b37', accent: '#ffc700', bg: '#0e0e11', surface: '#18181d', text: '#f4f4f6', muted: '#9a9aa6', border: '#2a2a33' },
  planetscale: { primary: '#f97316', secondary: '#2563eb', accent: '#38bdf8', bg: '#0a0a0c', surface: '#141418', text: '#f5f5f7', muted: '#8e8e98', border: '#26262e' },
  cockroachdb: { primary: '#6933ff', secondary: '#00c7b7', accent: '#3b82f6', bg: '#0b0c14', surface: '#151726', text: '#f3f4f8', muted: '#9399b2', border: '#272b42' },
  clickhouse: { primary: '#facc15', secondary: '#f59e0b', accent: '#38bdf8', bg: '#111111', surface: '#1b1b1b', text: '#fafafa', muted: '#a1a1aa', border: '#2e2e2e' },
  render: { primary: '#46e3b7', secondary: '#8b5cf6', accent: '#38bdf8', bg: '#0e0f14', surface: '#171922', text: '#f5f6fa', muted: '#9499ad', border: '#272b38' },
  fly: { primary: '#7c3aed', secondary: '#a855f7', accent: '#ec4899', bg: '#110d1b', surface: '#1b152b', text: '#f6f3ff', muted: '#a39bb8', border: '#2f254a' },
  heroicons: { primary: '#8b5cf6', secondary: '#6366f1', accent: '#ec4899', bg: '#ffffff', surface: '#f8fafc', text: '#0f172a', muted: '#64748b', border: '#e2e8f0' },
  phosphor: { primary: '#c4e456', secondary: '#22c55e', accent: '#38bdf8', bg: '#141513', surface: '#1f211d', text: '#f4f6f0', muted: '#9ca396', border: '#30342d' },
  lucide: { primary: '#f56565', secondary: '#ed8936', accent: '#6366f1', bg: '#161618', surface: '#202124', text: '#f4f4f6', muted: '#9ca3af', border: '#2f3136' },
  ionic: { primary: '#3880ff', secondary: '#3dc2ff', accent: '#5260ff', bg: '#ffffff', surface: '#f4f5f8', text: '#1e2023', muted: '#666a73', border: '#e0e3e9' },
  chakra: { primary: '#319795', secondary: '#2c7a7b', accent: '#805ad5', bg: '#ffffff', surface: '#f7fafc', text: '#1a202c', muted: '#718096', border: '#e2e8f0' },
  headlessui: { primary: '#6366f1', secondary: '#0ea5e9', accent: '#8b5cf6', bg: '#ffffff', surface: '#f8fafc', text: '#0f172a', muted: '#64748b', border: '#e2e8f0' },
  'react-aria': { primary: '#e11d48', secondary: '#be123c', accent: '#2563eb', bg: '#ffffff', surface: '#f8f9fb', text: '#18181b', muted: '#52525b', border: '#e4e4e7' },
  'vercel-edge': { primary: '#0070f3', secondary: '#7928ca', accent: '#50e3c2', bg: '#000000', surface: '#111111', text: '#ededed', muted: '#888888', border: '#262626' },
  'framer-motion': { primary: '#ff0080', secondary: '#7928ca', accent: '#0070f3', bg: '#09090b', surface: '#141418', text: '#fafafa', muted: '#9ca3af', border: '#27272a' },
  wix: { primary: '#116dff', secondary: '#0057e0', accent: '#aa4dc8', bg: '#ffffff', surface: '#f4f6f9', text: '#162d3d', muted: '#597183', border: '#dfe5eb' },
  squarespace: { primary: '#111111', secondary: '#3a3a3a', accent: '#a8845e', bg: '#fbfaf8', surface: '#f2efe9', text: '#111111', muted: '#6b6760', border: '#e3ded5' },
  adobe: { primary: '#fa0f00', secondary: '#1473e6', accent: '#9256d9', bg: '#ffffff', surface: '#f5f5f5', text: '#222222', muted: '#6e6e6e', border: '#e1e1e1' },
  sketch: { primary: '#fdb300', secondary: '#ea6c00', accent: '#2563eb', bg: '#ffffff', surface: '#f9f9fb', text: '#1b1b1d', muted: '#6b6c72', border: '#e5e6eb' },
  animejs: { primary: '#ff4b4b', secondary: '#18ff92', accent: '#5a87ff', bg: '#111116', surface: '#1b1b22', text: '#f5f5f7', muted: '#9595a3', border: '#2c2c38' },
  gsap: { primary: '#0ae448', secondary: '#00b83c', accent: '#abff84', bg: '#0e100f', surface: '#171a18', text: '#fffce1', muted: '#9ca39b', border: '#292e2b' },
  threejs: { primary: '#049ef4', secondary: '#222222', accent: '#38bdf8', bg: '#0b0c10', surface: '#15171e', text: '#f3f4f6', muted: '#9ca3af', border: '#262936' },
  'react-three': { primary: '#6366f1', secondary: '#ec4899', accent: '#22d3ee', bg: '#0c0d12', surface: '#161822', text: '#f4f5f8', muted: '#9499ad', border: '#262a3b' },
  babylonjs: { primary: '#bb464b', secondary: '#e0684b', accent: '#2a9d8f', bg: '#141216', surface: '#201c24', text: '#f3f1f5', muted: '#9e97a6', border: '#332d39' },
  wordpress: { primary: '#3858e9', secondary: '#21759b', accent: '#00a32a', bg: '#ffffff', surface: '#f6f7f7', text: '#1e1e1e', muted: '#646970', border: '#dcdcde' },
  contentful: { primary: '#0059c8', secondary: '#ffd900', accent: '#ff5226', bg: '#ffffff', surface: '#f7f9fc', text: '#111b2b', muted: '#5a6577', border: '#cfd9e6' },
  strapi: { primary: '#4945ff', secondary: '#7b79ff', accent: '#0c75af', bg: '#181826', surface: '#212134', text: '#ffffff', muted: '#a5a5ba', border: '#32324d' },
  sanity: { primary: '#f03e2f', secondary: '#2276fc', accent: '#43d675', bg: '#ffffff', surface: '#f6f6f8', text: '#101112', muted: '#666b73', border: '#e3e4e8' },
  prismic: { primary: '#5163ba', secondary: '#1f2937', accent: '#2ec4b6', bg: '#ffffff', surface: '#f8f9fc', text: '#151515', muted: '#636672', border: '#e4e6ee' },
  playwright: { primary: '#2ead33', secondary: '#d65348', accent: '#1d9bf0', bg: '#101411', surface: '#19201b', text: '#f2f6f3', muted: '#8fa193', border: '#29352c' },
  cypress: { primary: '#00bf88', secondary: '#4956e3', accent: '#1b1e2e', bg: '#ffffff', surface: '#f3f5f8', text: '#1b1e2e', muted: '#5e6478', border: '#dfe3ec' },
  vitest: { primary: '#729b1b', secondary: '#fcc72b', accent: '#646cff', bg: '#161714', surface: '#20221d', text: '#f2f4ef', muted: '#9aa092', border: '#31352c' },
  storybook: { primary: '#ff4785', secondary: '#1ea7fd', accent: '#66bf3c', bg: '#ffffff', surface: '#f6f9fc', text: '#2e3438', muted: '#6c767d', border: '#e3e8ed' },
  zod: { primary: '#3068b7', secondary: '#1e3a8a', accent: '#38bdf8', bg: '#0f172a', surface: '#1e293b', text: '#f8fafc', muted: '#94a3b8', border: '#334155' },
  bitbucket: { primary: '#0052cc', secondary: '#2684ff', accent: '#36b37e', bg: '#ffffff', surface: '#f4f5f7', text: '#172b4d', muted: '#5e6c84', border: '#dfe1e6' },
  npm: { primary: '#cb3837', secondary: '#231f20', accent: '#fb3e44', bg: '#ffffff', surface: '#f7f7f7', text: '#231f20', muted: '#666666', border: '#e5e5e5' },
  webpack: { primary: '#8dd6f9', secondary: '#1c78c0', accent: '#5a9fd4', bg: '#121820', surface: '#1c2530', text: '#f0f5fa', muted: '#8ea0b2', border: '#2c3a4b' },
  rollup: { primary: '#ec4a3f', secondary: '#ff6b35', accent: '#fbbf24', bg: '#161314', surface: '#221d1f', text: '#f7f3f4', muted: '#a3989b', border: '#362e31' },
  esbuild: { primary: '#ffcf00', secondary: '#191919', accent: '#f59e0b', bg: '#141412', surface: '#1f1f1b', text: '#faf9f2', muted: '#a19f93', border: '#33322b' },
  turbo: { primary: '#ef4444', secondary: '#3b82f6', accent: '#a855f7', bg: '#09090b', surface: '#141418', text: '#fafafa', muted: '#9ca3af', border: '#27272a' },
  jest: { primary: '#99425b', secondary: '#15c213', accent: '#f59e0b', bg: '#ffffff', surface: '#f9f6f7', text: '#1f1b1d', muted: '#6b5e63', border: '#e7dfe2' },
  mocha: { primary: '#8d6748', secondary: '#a67c58', accent: '#2563eb', bg: '#ffffff', surface: '#faf7f4', text: '#241c15', muted: '#6e6055', border: '#e6ded6' },
  'testing-library': { primary: '#e33332', secondary: '#1e293b', accent: '#3b82f6', bg: '#ffffff', surface: '#f8fafc', text: '#0f172a', muted: '#64748b', border: '#e2e8f0' },
  remix: { primary: '#3992ff', secondary: '#f44250', accent: '#fecd35', bg: '#121212', surface: '#1d1d1f', text: '#f5f5f7', muted: '#9a9aa2', border: '#2e2e33' },
  deno: { primary: '#70ffaf', secondary: '#0ea5e9', accent: '#6366f1', bg: '#0c0f12', surface: '#151a20', text: '#f2f6fa', muted: '#8b98a6', border: '#252e38' },
  bun: { primary: '#fbf0df', secondary: '#f472b6', accent: '#f59e0b', bg: '#141210', surface: '#1f1c19', text: '#fbf0df', muted: '#a89d8e', border: '#332e29' },
  hono: { primary: '#ff5c13', secondary: '#ff9900', accent: '#38bdf8', bg: '#12100e', surface: '#1d1916', text: '#faf5f0', muted: '#a3978c', border: '#332c26' },
  trpc: { primary: '#398ccb', secondary: '#2563eb', accent: '#38bdf8', bg: '#0e131a', surface: '#161f2b', text: '#f1f5f9', muted: '#8fa1b5', border: '#263447' },
  drizzle: { primary: '#c5f74f', secondary: '#84cc16', accent: '#22d3ee', bg: '#10120d', surface: '#191c15', text: '#f4f7ee', muted: '#98a18c', border: '#2b3024' },
  prisma: { primary: '#5a67d8', secondary: '#16a394', accent: '#38bdf8', bg: '#0c111d', surface: '#161e2e', text: '#f1f5f9', muted: '#94a3b8', border: '#273449' },
  biome: { primary: '#60a5fa', secondary: '#f59e0b', accent: '#34d399', bg: '#0f141c', surface: '#18202c', text: '#f1f5f9', muted: '#94a3b8', border: '#2a3648' },
  eslint: { primary: '#4b32c3', secondary: '#8080f2', accent: '#38bdf8', bg: '#10101c', surface: '#19192b', text: '#f3f3fa', muted: '#9696b3', border: '#2c2c47' },
  prettier: { primary: '#f7b93e', secondary: '#ea5e5e', accent: '#56b3b4', bg: '#1a2b34', surface: '#233843', text: '#f2f6f8', muted: '#95aab5', border: '#334d5c' },
  nx: { primary: '#143055', secondary: '#0ea5e9', accent: '#38bdf8', bg: '#0b111a', surface: '#141e2d', text: '#f1f5f9', muted: '#8ea0b5', border: '#24344d' },
  kubernetes: { primary: '#326ce5', secondary: '#1d4ed8', accent: '#38bdf8', bg: '#ffffff', surface: '#f5f8fc', text: '#111827', muted: '#5b677a', border: '#dde5f0' },
  docker: { primary: '#1d63ed', secondary: '#0091e2', accent: '#0db7ed', bg: '#ffffff', surface: '#f4f8fc', text: '#0b214a', muted: '#556987', border: '#dce5f2' },
  nginx: { primary: '#009639', secondary: '#00712b', accent: '#10b981', bg: '#0d1410', surface: '#16211b', text: '#f0f7f2', muted: '#8ca393', border: '#26382e' },
  'cyber-neon': { primary: '#00f5d4', secondary: '#f15bb5', accent: '#fee440', bg: '#080710', surface: '#131122', text: '#f5f5ff', muted: '#9693b5', border: '#2b264a' },
  'glass-premium': { primary: '#0a84ff', secondary: '#38bdf8', accent: '#6366f1', bg: '#0c0e14', surface: '#171b26', text: '#f8fafc', muted: '#94a3b8', border: '#2a3142' },
  'retro-wave': { primary: '#ff2a85', secondary: '#7b2cbf', accent: '#00bbf9', bg: '#12071f', surface: '#1f0e33', text: '#fdf4ff', muted: '#b89ec9', border: '#3b1d5e' },
  'corporate-blue': { primary: '#1d4ed8', secondary: '#0f172a', accent: '#0284c7', bg: '#f8fafc', surface: '#ffffff', text: '#0f172a', muted: '#475569', border: '#e2e8f0' },
  'startup-modern': { primary: '#6366f1', secondary: '#ec4899', accent: '#14b8a6', bg: '#ffffff', surface: '#f8fafc', text: '#09090b', muted: '#52525b', border: '#e4e4e7' },
  'saas-b2b': { primary: '#2563eb', secondary: '#1e40af', accent: '#10b981', bg: '#f9fafb', surface: '#ffffff', text: '#111827', muted: '#4b5563', border: '#e5e7eb' },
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
