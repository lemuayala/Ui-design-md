export type TechStack = 'html-css' | 'react' | 'next' | 'vue' | 'svelte' | 'tailwind'

export interface ColorPalette {
  primary: string
  secondary: string
  accent: string
  background: string
  surface: string
  text: string
  textMuted: string
  border: string
}

export interface DesignPreset {
  id: string
  name: string
  tagline: string
  category: string
  palette: ColorPalette
  overridePalette?: Partial<ColorPalette>
  fonts: {
    heading: string
    body: string
    mono?: string
  }
  borderRadius: string
  shadow: string
  letterSpacing: string
  lineHeight: string
  keywords: string[]
  description: string
  accentColor: string // hex for the sidebar swatch
  previewBg: string   // css color for iframe body
}

export const PRESETS: DesignPreset[] = [
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    tagline: 'Frosted glass. Depth and blur.',
    category: 'Modern',
    accentColor: '#6366f1',
    previewBg: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)',
    palette: {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      accent: '#06b6d4',
      background: '#0f0e17',
      surface: 'rgba(255,255,255,0.08)',
      text: '#ffffff',
      textMuted: 'rgba(255,255,255,0.55)',
      border: 'rgba(255,255,255,0.15)',
    },
    fonts: {
      heading: 'Inter, sans-serif',
      body: 'Inter, sans-serif',
      mono: 'JetBrains Mono, monospace',
    },
    borderRadius: '16px',
    shadow: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)',
    letterSpacing: '-0.01em',
    lineHeight: '1.6',
    keywords: ['glass', 'blur', 'backdrop', 'translucent', 'depth', 'frosted', 'modern'],
    description:
      'Frosted glass panels with backdrop-blur, translucent surfaces, and subtle inner borders. Works best on dark, colorful backgrounds.',
  },
  {
    id: 'neobrutalism',
    name: 'Neobrutalism',
    tagline: 'Bold. Loud. Unapologetic.',
    category: 'Expressive',
    accentColor: '#f59e0b',
    previewBg: '#fefce8',
    palette: {
      primary: '#1a1a1a',
      secondary: '#f59e0b',
      accent: '#ef4444',
      background: '#fafaf9',
      surface: '#ffffff',
      text: '#1a1a1a',
      textMuted: '#525252',
      border: '#1a1a1a',
    },
    fonts: {
      heading: 'Space Grotesk, sans-serif',
      body: 'Space Grotesk, sans-serif',
      mono: 'Space Mono, monospace',
    },
    borderRadius: '4px',
    shadow: '4px 4px 0px #1a1a1a',
    letterSpacing: '-0.02em',
    lineHeight: '1.4',
    keywords: ['brutal', 'bold', 'outline', 'thick border', 'offset shadow', 'flat', 'retro'],
    description:
      'Thick black borders, flat offset shadows, and bold typography. Inspired by brutalist architecture. Makes interfaces scream personality.',
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    tagline: 'Less, but better.',
    category: 'Clean',
    accentColor: '#3b82f6',
    previewBg: '#ffffff',
    palette: {
      primary: '#171717',
      secondary: '#f5f5f5',
      accent: '#3b82f6',
      background: '#ffffff',
      surface: '#fafafa',
      text: '#171717',
      textMuted: '#737373',
      border: '#e5e5e5',
    },
    fonts: {
      heading: 'Inter, sans-serif',
      body: 'Inter, sans-serif',
      mono: 'IBM Plex Mono, monospace',
    },
    borderRadius: '8px',
    shadow: '0 1px 3px rgba(0,0,0,0.08)',
    letterSpacing: '-0.01em',
    lineHeight: '1.6',
    keywords: ['clean', 'white space', 'simple', 'elegant', 'sans-serif', 'restrained'],
    description:
      'Maximum white space, minimal color, clean grid. Typography does all the work. Every pixel has a purpose.',
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    tagline: 'Neon. Grit. The future is dark.',
    category: 'Futuristic',
    accentColor: '#22d3ee',
    previewBg: '#040f1a',
    palette: {
      primary: '#22d3ee',
      secondary: '#f0abfc',
      accent: '#facc15',
      background: '#040f1a',
      surface: '#0f1f30',
      text: '#e2f8ff',
      textMuted: '#64748b',
      border: '#22d3ee44',
    },
    fonts: {
      heading: 'Rajdhani, Orbitron, sans-serif',
      body: 'Share Tech Mono, monospace',
      mono: 'Share Tech Mono, monospace',
    },
    borderRadius: '2px',
    shadow: '0 0 20px rgba(34,211,238,0.4), 0 0 60px rgba(34,211,238,0.15)',
    letterSpacing: '0.05em',
    lineHeight: '1.5',
    keywords: ['neon', 'glow', 'dark', 'techno', 'glitch', 'matrix', 'sci-fi', 'hacker'],
    description:
      'Neon glows, dark surfaces, and monospace typography. Inspired by Blade Runner and Ghost in the Shell. For apps that live in the future.',
  },
  {
    id: 'corporate-saas',
    name: 'Corporate SaaS',
    tagline: 'Trusted. Scalable. Professional.',
    category: 'Business',
    accentColor: '#2563eb',
    previewBg: '#f8fafc',
    palette: {
      primary: '#2563eb',
      secondary: '#dbeafe',
      accent: '#0ea5e9',
      background: '#f8fafc',
      surface: '#ffffff',
      text: '#0f172a',
      textMuted: '#64748b',
      border: '#e2e8f0',
    },
    fonts: {
      heading: 'Inter, sans-serif',
      body: 'Inter, sans-serif',
      mono: 'Fira Code, monospace',
    },
    borderRadius: '8px',
    shadow: '0 1px 3px rgba(15,23,42,0.1), 0 1px 2px rgba(15,23,42,0.06)',
    letterSpacing: '-0.01em',
    lineHeight: '1.6',
    keywords: ['professional', 'enterprise', 'dashboard', 'saas', 'blue', 'trusted'],
    description:
      'Clean blue-and-white palette with consistent spacing. The language of enterprise software. Conveys trust, scalability, and reliability.',
  },
  {
    id: 'retro-80s',
    name: 'Retro 80s',
    tagline: 'Synthwave. CRT glow. Nostalgia.',
    category: 'Retro',
    accentColor: '#e879f9',
    previewBg: '#12001f',
    palette: {
      primary: '#e879f9',
      secondary: '#818cf8',
      accent: '#fb923c',
      background: '#12001f',
      surface: '#1e0635',
      text: '#f0e6ff',
      textMuted: '#9d7ec9',
      border: '#e879f944',
    },
    fonts: {
      heading: 'Orbitron, VT323, sans-serif',
      body: 'VT323, monospace',
      mono: 'VT323, monospace',
    },
    borderRadius: '0px',
    shadow: '0 0 30px rgba(232,121,249,0.5), 0 0 80px rgba(232,121,249,0.2)',
    letterSpacing: '0.08em',
    lineHeight: '1.5',
    keywords: ['synthwave', 'retrowave', 'neon', 'pink', 'purple', '80s', 'vaporwave', 'CRT'],
    description:
      'Hot pink and purple neon on near-black. Grid lines, scan-line textures, and pixel fonts. Fully vaporwave vibes for brands that dare.',
  },
  {
    id: 'nature-organic',
    name: 'Nature / Organic',
    tagline: 'Earth tones. Warmth. Alive.',
    category: 'Warm',
    accentColor: '#65a30d',
    previewBg: '#fafaf7',
    palette: {
      primary: '#65a30d',
      secondary: '#d6a469',
      accent: '#dc8a50',
      background: '#fafaf7',
      surface: '#f5f0e8',
      text: '#1c160d',
      textMuted: '#7c6d56',
      border: '#e2d9c8',
    },
    fonts: {
      heading: 'Lora, Georgia, serif',
      body: 'Source Sans Pro, sans-serif',
      mono: 'Courier Prime, monospace',
    },
    borderRadius: '12px',
    shadow: '0 2px 12px rgba(28,22,13,0.08)',
    letterSpacing: '0em',
    lineHeight: '1.7',
    keywords: ['organic', 'earth', 'green', 'warm', 'serif', 'natural', 'sustainable'],
    description:
      'Earthy greens, terracotta accents, and cream backgrounds. Serif headings bring warmth. Perfect for wellness, food, and eco brands.',
  },
  {
    id: 'editorial',
    name: 'Editorial',
    tagline: 'Typographic. High contrast. Print.',
    category: 'Print',
    accentColor: '#dc2626',
    previewBg: '#fffef5',
    palette: {
      primary: '#111111',
      secondary: '#dc2626',
      accent: '#dc2626',
      background: '#fffef5',
      surface: '#f9f9f0',
      text: '#111111',
      textMuted: '#666666',
      border: '#e0ddd0',
    },
    fonts: {
      heading: 'Playfair Display, Georgia, serif',
      body: 'Libre Baskerville, serif',
      mono: 'Courier Prime, monospace',
    },
    borderRadius: '0px',
    shadow: 'none',
    letterSpacing: '-0.01em',
    lineHeight: '1.65',
    keywords: ['magazine', 'editorial', 'serif', 'print', 'typographic', 'bold', 'red accent'],
    description:
      'Magazine-style layout with serif type, dramatic headlines, and a single red accent. Inspired by print journalism. For content-first products.',
  },
  {
    id: 'aurora-dark',
    name: 'Aurora Dark',
    tagline: 'Deep space. Iridescent light.',
    category: 'Premium',
    accentColor: '#34d399',
    previewBg: 'linear-gradient(160deg, #020617 0%, #0f172a 60%, #020617 100%)',
    palette: {
      primary: '#34d399',
      secondary: '#818cf8',
      accent: '#f472b6',
      background: '#020617',
      surface: '#0f172a',
      text: '#f8fafc',
      textMuted: '#64748b',
      border: '#1e293b',
    },
    fonts: {
      heading: 'DM Sans, sans-serif',
      body: 'DM Sans, sans-serif',
      mono: 'Fira Code, monospace',
    },
    borderRadius: '12px',
    shadow: '0 0 30px rgba(52,211,153,0.2)',
    letterSpacing: '-0.02em',
    lineHeight: '1.6',
    keywords: ['dark', 'aurora', 'emerald', 'premium', 'midnight', 'luxury', 'deep space'],
    description:
      'Near-black navy backgrounds with emerald, violet, and rose iridescence. Inspired by the northern lights. Premium and sophisticated.',
  },
]

export const PRESET_CATEGORIES = [...new Set(PRESETS.map((p) => p.category))]
