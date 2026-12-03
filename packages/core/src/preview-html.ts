import { resolveTokens, type PlaygroundState } from './prompt-generator.js'
import { SPACING_DENSITY_BASE } from './parameters.js'
import { contrastRatio } from './color.js'

// ─── Utilities ───────────────────────────────────────────────────────────────

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function svgIcon(
  name:
    | 'layers'
    | 'shield'
    | 'bolt'
    | 'chart'
    | 'users'
    | 'check'
    | 'search'
    | 'bag'
    | 'arrow'
    | 'globe'
    | 'code'
    | 'sliders'
    | 'heart',
  size = 16,
): string {
  const paths: Record<typeof name, string> = {
    layers: '<path d="m12 2 9 4.9-9 4.9-9-4.9L12 2Z"/><path d="m3 12 9 4.9 9-4.9"/><path d="m3 17 9 4.9 9-4.9"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    bolt: '<path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--icon-stroke, 1.75)" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;">${paths[name]}</svg>`
}

function resolvedViewTokens(state: PlaygroundState) {
  const t = resolveTokens(state)
  const primaryFg =
    contrastRatio('#ffffff', t.primary) >= contrastRatio('#09090b', t.primary)
      ? '#ffffff'
      : '#09090b'
  const surfaceHex =
    typeof t.surface === 'string' && t.surface.startsWith('#') ? t.surface : t.background
  const borderCss = t.border
  const isGlass =
    state.preset.id === 'glassmorphism' ||
    t.activeBrandId === 'apple' ||
    state.live.opacityLevel < 0.85

  return {
    ...t,
    surfaceHex,
    borderCss,
    primaryFg,
    isGlass,
  }
}

// ─── Preset-specific CSS ─────────────────────────────────────────────────────

function presetExtraCSS(state: PlaygroundState, v: ReturnType<typeof resolvedViewTokens>): string {
  if (v.activeBrandId) {
    return ''
  }
  const alphaPct = Math.round(state.live.opacityLevel * 100)
  const glassPct = Math.max(6, Math.round(state.live.opacityLevel * 16))

  const extras: Record<string, string> = {
    glassmorphism: `
      .uf-card {
        background: color-mix(in srgb, #ffffff ${glassPct}%, transparent);
        backdrop-filter: blur(20px) saturate(140%);
        -webkit-backdrop-filter: blur(20px) saturate(140%);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 12px 32px rgba(0, 0, 0, 0.3);
      }
      .uf-nav {
        background: rgba(15, 14, 23, 0.55);
        backdrop-filter: blur(20px) saturate(140%);
        -webkit-backdrop-filter: blur(20px) saturate(140%);
      }
    `,
    neobrutalism: `
      .uf-card, .btn-primary, .btn-ghost, .uf-input {
        border: 2px solid #1a1a1a !important;
        box-shadow: 4px 4px 0 #1a1a1a !important;
      }
      .btn-primary {
        background: ${v.secondary} !important;
        color: #1a1a1a !important;
      }
      .btn-primary:hover {
        transform: translate(2px, 2px) !important;
        box-shadow: 2px 2px 0 #1a1a1a !important;
      }
      .uf-card {
        background: color-mix(in srgb, ${v.surfaceHex} ${alphaPct}%, transparent);
      }
    `,
    cyberpunk: `
      .uf-card {
        border: 1px solid color-mix(in srgb, ${v.primary} 38%, transparent);
        box-shadow: 0 0 22px color-mix(in srgb, ${v.primary} 14%, transparent), inset 0 1px 0 color-mix(in srgb, ${v.primary} 18%, transparent);
      }
      .btn-primary {
        box-shadow: 0 0 18px color-mix(in srgb, ${v.primary} 45%, transparent);
      }
    `,
    'retro-80s': `
      .uf-card {
        border: 1px solid color-mix(in srgb, ${v.primary} 35%, transparent);
        box-shadow: 0 0 24px color-mix(in srgb, ${v.primary} 20%, transparent);
      }
      h1, h2 { letter-spacing: 0.04em; text-transform: uppercase; }
    `,
    editorial: `
      .uf-card {
        box-shadow: none;
        border-radius: 0;
        border: 1px solid var(--border);
        border-top: 2px solid var(--primary);
      }
      .btn-primary, .btn-ghost { border-radius: 0; letter-spacing: 0.04em; text-transform: uppercase; font-size: 0.75rem; }
    `,
    'aurora-dark': `
      .uf-card {
        background: color-mix(in srgb, ${v.surfaceHex} ${alphaPct}%, transparent);
        border: 1px solid color-mix(in srgb, ${v.primary} 20%, var(--border));
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35), 0 0 24px color-mix(in srgb, ${v.primary} 8%, transparent);
      }
    `,
  }
  return extras[state.preset.id] || ''
}

// ─── Base Stylesheet ─────────────────────────────────────────────────────────

function baseCSS(
  state: PlaygroundState,
  v: ReturnType<typeof resolvedViewTokens>,
  wallpaperBg?: string,
): string {
  const { preset, live, brand } = state
  const baseUnit = SPACING_DENSITY_BASE[brand.spacingDensity]
  const densityMult =
    brand.spacingDensity === 'compact' ? 0.82 : brand.spacingDensity === 'spacious' ? 1.22 : 1

  const motionMs =
    brand.animationLevel === 'none'
      ? 0
      : brand.animationLevel === 'minimal'
        ? 120
        : brand.animationLevel === 'moderate'
          ? 220
          : 380

  const iconWeight =
    brand.iconLibrary === 'phosphor-react'
      ? 1.5
      : brand.iconLibrary === 'heroicons'
        ? 1.4
        : 1.8

  const alphaPct = Math.round(live.opacityLevel * 100)
  const blurPx = live.opacityLevel < 0.95 ? Math.round((1 - live.opacityLevel) * 24 + 6) : 0

  const useStageWallpaper =
    Boolean(wallpaperBg) &&
    !v.activeBrandId &&
    (preset.id === 'glassmorphism' || live.opacityLevel < 0.78)

  const bg = useStageWallpaper
    ? wallpaperBg!
    : v.activeBrandId
      ? v.background
      : brand.darkMode === 'both'
        ? preset.previewBg
        : v.background

  const richAnimations =
    brand.animationLevel === 'rich'
      ? `
        @keyframes uf-enter { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .uf-shell > * { animation: uf-enter 380ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        .uf-card:hover { transform: translateY(-2px); }
      `
      : ''

  const killAnimations =
    brand.animationLevel === 'none'
      ? `*, *::before, *::after { transition: none !important; animation: none !important; }`
      : ''

  return `
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --primary: ${v.primary};
      --primary-fg: ${v.primaryFg};
      --secondary: ${v.secondary};
      --accent: ${v.accent};
      --bg: ${v.background};
      --surface-solid: ${v.surfaceHex};
      --text: ${v.text};
      --text-muted: ${v.textMuted};
      --border: ${v.borderCss};
      --radius: ${v.radius};
      --shadow: ${v.shadow};
      --font-heading: ${v.fontHeading};
      --font-body: ${v.fontBody};
      --font-mono: ${v.fontMono};
      --font-scale: ${live.fontScale};
      --base-unit: ${baseUnit}px;
      --section-y: ${live.sectionSpacing}px;
      --stack-gap: ${Math.max(12, Math.round(live.sectionSpacing * 0.42))}px;
      --density: ${densityMult};
      --motion-ms: ${motionMs}ms;
      --icon-stroke: ${iconWeight};
    }

    html {
      font-size: calc(15px * var(--font-scale));
      height: 100%;
    }

    body {
      min-height: 100%;
      width: 100%;
      overflow-x: hidden;
      overflow-y: auto;
      background: ${bg};
      color: var(--text);
      font-family: var(--font-body);
      line-height: ${preset.lineHeight};
      letter-spacing: ${preset.letterSpacing};
      -webkit-font-smoothing: antialiased;
    }

    .uf-ambient {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }
    .uf-orb-1 {
      position: absolute;
      top: -120px; left: -80px;
      width: 420px; height: 420px;
      border-radius: 999px;
      background: radial-gradient(circle, color-mix(in srgb, var(--primary) 28%, transparent) 0%, transparent 70%);
      filter: blur(40px);
    }
    .uf-orb-2 {
      position: absolute;
      bottom: -140px; right: -80px;
      width: 440px; height: 440px;
      border-radius: 999px;
      background: radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent) 0%, transparent 70%);
      filter: blur(44px);
    }

    .uf-shell {
      position: relative;
      z-index: 1;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .uf-container {
      width: 100%;
      max-width: 1100px;
      margin: 0 auto;
      padding-left: 1.75rem;
      padding-right: 1.75rem;
    }

    .uf-section {
      padding-top: var(--section-y);
      padding-bottom: var(--section-y);
    }

    h1, h2, h3, h4 {
      font-family: var(--font-heading);
      color: var(--text);
      line-height: 1.15;
      letter-spacing: -0.025em;
    }

    .uf-nav {
      position: sticky;
      top: 0;
      z-index: 20;
      background: color-mix(in srgb, var(--surface-solid) ${Math.min(95, alphaPct)}%, transparent);
      backdrop-filter: blur(16px) saturate(140%);
      -webkit-backdrop-filter: blur(16px) saturate(140%);
      border-bottom: 1px solid var(--border);
    }

    .uf-card {
      background: color-mix(in srgb, var(--surface-solid) ${alphaPct}%, transparent);
      ${blurPx > 0 ? `backdrop-filter: blur(${blurPx}px); -webkit-backdrop-filter: blur(${blurPx}px);` : ''}
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: calc(1.25rem * var(--density));
      box-shadow: var(--shadow);
      transition: transform var(--motion-ms) cubic-bezier(0.2, 0.8, 0.2, 1),
                  border-color var(--motion-ms),
                  box-shadow var(--motion-ms);
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      background: var(--primary);
      color: var(--primary-fg);
      border: 1px solid transparent;
      border-radius: var(--radius);
      padding: calc(0.6rem * var(--density)) calc(1.15rem * var(--density));
      font-family: inherit;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: all var(--motion-ms) cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }

    .btn-ghost {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      background: color-mix(in srgb, var(--text) 4%, transparent);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: calc(0.6rem * var(--density)) calc(1.15rem * var(--density));
      font-family: inherit;
      font-size: 0.85rem;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition: all var(--motion-ms) cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .btn-ghost:hover { background: color-mix(in srgb, var(--text) 9%, transparent); }

    .uf-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.25rem 0.7rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      background: color-mix(in srgb, var(--primary) 14%, transparent);
      color: var(--primary);
      border: 1px solid color-mix(in srgb, var(--primary) 28%, transparent);
    }

    .uf-input {
      width: 100%;
      padding: calc(0.6rem * var(--density)) 0.85rem;
      border-radius: var(--radius);
      border: 1px solid var(--border);
      background: color-mix(in srgb, var(--surface-solid) ${alphaPct}%, transparent);
      color: var(--text);
      font-family: inherit;
      font-size: 0.85rem;
      outline: none;
      transition: border-color var(--motion-ms), box-shadow var(--motion-ms);
    }
    .uf-input:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 20%, transparent);
    }

    /* Responsive Grids */
    .uf-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; }
    .uf-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.15rem; }
    .uf-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.15rem; }
    .uf-dash-split { display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr); gap: 1.15rem; }
    .uf-app-layout { display: flex; min-height: 100vh; }
    .uf-sidebar {
      width: 220px;
      flex-shrink: 0;
      border-right: 1px solid var(--border);
      background: color-mix(in srgb, var(--surface-solid) ${alphaPct}%, transparent);
      display: flex;
      flex-direction: column;
    }
    .uf-auth-layout { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(340px, 440px); min-height: 100vh; }
    .uf-hide-mobile { display: flex; }

    @media (max-width: 860px) {
      .uf-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .uf-grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .uf-dash-split { grid-template-columns: 1fr; }
      .uf-auth-layout { grid-template-columns: 1fr; }
      .uf-auth-aside { display: none !important; }
      .uf-sidebar { width: 180px; }
    }

    @media (max-width: 600px) {
      .uf-container { padding-left: 1rem; padding-right: 1rem; }
      .uf-grid-4, .uf-grid-3, .uf-grid-2 { grid-template-columns: 1fr; }
      .uf-sidebar { display: none; }
      .uf-hide-mobile { display: none !important; }
    }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 999px; }

    ${presetExtraCSS(state, v)}
    ${richAnimations}
    ${killAnimations}
  `
}

function brandMark(brandName: string): string {
  return `
    <div style="display:flex;align-items:center;gap:0.6rem;">
      <div style="width:1.75rem;height:1.75rem;border-radius:calc(var(--radius) * 0.65 + 3px);background:var(--primary);color:var(--primary-fg);display:flex;align-items:center;justify-content:center;font-family:var(--font-heading);font-weight:700;font-size:0.8rem;">
        ${esc(brandName.slice(0, 1).toUpperCase())}
      </div>
      <span style="font-family:var(--font-heading);font-weight:700;font-size:0.95rem;letter-spacing:-0.02em;">${esc(brandName)}</span>
    </div>
  `
}

// ─── 1. LANDING PAGE ─────────────────────────────────────────────────────────

function landingHTML(state: PlaygroundState, v: ReturnType<typeof resolvedViewTokens>): string {
  const kw1 = state.brand.brandKeywords[0] || 'modern'
  const kw2 = state.brand.brandKeywords[1] || 'precision'
  const features = [
    {
      icon: svgIcon('bolt', 18),
      title: 'Instant token pipeline',
      desc: 'Synchronize OKLch color scales, typography rhythm, and elevation variables across every target repository.',
    },
    {
      icon: svgIcon('layers', 18),
      title: 'Composable primitives',
      desc: 'Accessible building blocks engineered with predictable states, keyboard navigation, and zero visual drift.',
    },
    {
      icon: svgIcon('shield', 18),
      title: 'Verified WCAG contrast',
      desc: 'Automated AA contrast ratios across surfaces, muted labels, focus rings, and interactive callouts.',
    },
  ]

  return `
  <div class="uf-shell">
    <header class="uf-nav">
      <div class="uf-container" style="height:3.75rem;display:flex;align-items:center;justify-content:space-between;gap:1rem;">
        ${brandMark(v.brandName)}
        <nav class="uf-hide-mobile" style="align-items:center;gap:1.6rem;font-size:0.85rem;color:var(--text-muted);">
          <span>Features</span>
          <span>Architecture</span>
          <span>Pricing</span>
          <span>Changelog</span>
        </nav>
        <div style="display:flex;align-items:center;gap:0.6rem;">
          <button class="btn-ghost uf-hide-mobile">Sign in</button>
          <button class="btn-primary">Get started ${svgIcon('arrow', 14)}</button>
        </div>
      </div>
    </header>

    <section class="uf-section">
      <div class="uf-container" style="text-align:center;">
        <div class="uf-badge" style="margin-bottom:1.25rem;">
          <span style="width:6px;height:6px;border-radius:50%;background:var(--primary);"></span>
          Release 2.4 · Built for ${esc(kw1)} teams
        </div>
        <h1 style="font-size:clamp(2.1rem,4.5vw,3.5rem);font-weight:800;max-width:16ch;margin:0 auto 1.1rem;">
          Design interfaces with <span style="color:var(--primary);">${esc(kw2)}</span>.
        </h1>
        <p style="color:var(--text-muted);font-size:1rem;max-width:52ch;margin:0 auto 1.85rem;">
          ${esc(v.brandName)} unifies design tokens, responsive layouts, and production specs so engineering teams and AI agents ship cohesive software.
        </p>
        <div style="display:flex;align-items:center;justify-content:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:calc(var(--section-y) * 0.85);">
          <button class="btn-primary" style="padding:0.75rem 1.4rem;font-size:0.9rem;">Start building ${svgIcon('arrow', 15)}</button>
          <button class="btn-ghost" style="padding:0.75rem 1.4rem;font-size:0.9rem;">${svgIcon('code', 15)} Documentation</button>
        </div>

        <!-- Product showcase window -->
        <div class="uf-card" style="max-width:920px;margin:0 auto;text-align:left;padding:1rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:0.85rem;margin-bottom:1rem;border-bottom:1px solid var(--border);">
            <div style="display:flex;align-items:center;gap:0.4rem;">
              <span style="width:9px;height:9px;border-radius:50%;background:var(--border);"></span>
              <span style="width:9px;height:9px;border-radius:50%;background:var(--border);"></span>
              <span style="width:9px;height:9px;border-radius:50%;background:var(--border);"></span>
            </div>
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);">workspace / tokens.config.ts</span>
            <span class="uf-badge" style="font-size:0.68rem;padding:0.15rem 0.55rem;">Synced</span>
          </div>
          <div class="uf-grid-3">
            ${[
              { label: 'Deployments', val: '1,482', delta: '+18.4%' },
              { label: 'Median LCP', val: '0.64s', delta: '-24%' },
              { label: 'Token Coverage', val: '99.2%', delta: 'WCAG AA' },
            ]
              .map(
                (stat) => `
              <div style="padding:1rem;border-radius:calc(var(--radius) * 0.8);border:1px solid var(--border);background:color-mix(in srgb, var(--text) 3%, transparent);">
                <p style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.45rem;">${stat.label}</p>
                <div style="display:flex;align-items:baseline;justify-content:space-between;gap:0.5rem;">
                  <span style="font-family:var(--font-heading);font-size:1.45rem;font-weight:700;">${stat.val}</span>
                  <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--primary);font-weight:600;">${stat.delta}</span>
                </div>
              </div>`,
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="uf-section" style="padding-top:0;">
      <div class="uf-container">
        <div class="uf-grid-3">
          ${features
            .map(
              (f) => `
            <div class="uf-card">
              <div style="width:2.25rem;height:2.25rem;border-radius:calc(var(--radius) * 0.75);background:color-mix(in srgb, var(--primary) 14%, transparent);color:var(--primary);display:flex;align-items:center;justify-content:center;margin-bottom:0.9rem;">
                ${f.icon}
              </div>
              <h3 style="font-size:1rem;font-weight:700;margin-bottom:0.45rem;">${f.title}</h3>
              <p style="font-size:0.85rem;color:var(--text-muted);line-height:1.6;">${f.desc}</p>
            </div>`,
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`
}

// ─── 2. DASHBOARD ────────────────────────────────────────────────────────────

function dashboardHTML(state: PlaygroundState, v: ReturnType<typeof resolvedViewTokens>): string {
  void state
  const metrics = [
    { label: 'Net Revenue', value: '$128,430', delta: '+14.2%', up: true },
    { label: 'Active Workspaces', value: '4,912', delta: '+9.4%', up: true },
    { label: 'API Latency (p95)', value: '42 ms', delta: '-6.1%', up: true },
    { label: 'Churn Rate', value: '1.18%', delta: '+0.2%', up: false },
  ]
  const rows = [
    { id: 'INV-4092', customer: 'Linear Orbit Inc.', plan: 'Enterprise', amount: '$4,200', status: 'Paid' },
    { id: 'INV-4091', customer: 'Northstar Labs', plan: 'Scale', amount: '$1,450', status: 'Paid' },
    { id: 'INV-4090', customer: 'Atelier Studio', plan: 'Pro', amount: '$390', status: 'Pending' },
    { id: 'INV-4089', customer: 'Kinetic Cloud', plan: 'Scale', amount: '$1,450', status: 'Paid' },
  ]

  return `
  <div class="uf-app-layout">
    <aside class="uf-sidebar">
      <div style="padding:1.15rem 1.15rem;border-bottom:1px solid var(--border);">
        ${brandMark(v.brandName)}
      </div>
      <nav style="flex:1;padding:0.9rem 0.65rem;display:flex;flex-direction:column;gap:0.25rem;">
        ${[
          { name: 'Overview', icon: svgIcon('chart', 15), active: true },
          { name: 'Customers', icon: svgIcon('users', 15), active: false },
          { name: 'Deployments', icon: svgIcon('globe', 15), active: false },
          { name: 'Tokens & API', icon: svgIcon('code', 15), active: false },
          { name: 'Preferences', icon: svgIcon('sliders', 15), active: false },
        ]
          .map(
            (item) => `
          <div style="display:flex;align-items:center;gap:0.65rem;padding:0.55rem 0.75rem;border-radius:var(--radius);font-size:0.84rem;font-weight:${item.active ? 600 : 400};color:${item.active ? 'var(--text)' : 'var(--text-muted)'};background:${item.active ? 'color-mix(in srgb, var(--primary) 14%, transparent)' : 'transparent'};">
            <span style="color:${item.active ? 'var(--primary)' : 'var(--text-muted)'};display:flex;">${item.icon}</span>
            <span>${item.name}</span>
          </div>`,
          )
          .join('')}
      </nav>
      <div style="padding:0.9rem 1rem;border-top:1px solid var(--border);display:flex;align-items:center;gap:0.65rem;">
        <div style="width:2rem;height:2rem;border-radius:999px;background:color-mix(in srgb, var(--primary) 22%, var(--surface-solid));color:var(--primary);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.75rem;flex-shrink:0;">LA</div>
        <div style="min-width:0;overflow:hidden;">
          <p style="font-size:0.8rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Workspace Admin</p>
          <p style="font-size:0.7rem;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Production · v2.4</p>
        </div>
      </div>
    </aside>

    <main style="flex:1;min-width:0;padding:1.6rem 2rem;display:flex;flex-direction:column;gap:var(--stack-gap);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
        <div>
          <h1 style="font-size:1.35rem;font-weight:700;">System Overview</h1>
          <p style="font-size:0.82rem;color:var(--text-muted);margin-top:0.2rem;">Real-time telemetry across production regions.</p>
        </div>
        <div style="display:flex;align-items:center;gap:0.6rem;">
          <button class="btn-ghost">Export CSV</button>
          <button class="btn-primary">New Deployment</button>
        </div>
      </div>

      <div class="uf-grid-4">
        ${metrics
          .map(
            (m) => `
          <div class="uf-card">
            <p style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.55rem;">${m.label}</p>
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:0.5rem;">
              <span style="font-family:var(--font-heading);font-size:1.4rem;font-weight:700;font-variant-numeric:tabular-nums;">${m.value}</span>
              <span style="font-family:var(--font-mono);font-size:0.72rem;font-weight:600;padding:0.15rem 0.45rem;border-radius:6px;color:${m.up ? '#22c55e' : '#ef4444'};background:${m.up ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)'};">${m.delta}</span>
            </div>
          </div>`,
          )
          .join('')}
      </div>

      <div class="uf-dash-split">
        <div class="uf-card" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.25rem;">
            <div>
              <h2 style="font-size:0.95rem;font-weight:700;">Throughput &amp; Requests</h2>
              <p style="font-size:0.76rem;color:var(--text-muted);">Last 12 intervals · UTC</p>
            </div>
            <span class="uf-badge">99.98% uptime</span>
          </div>
          <div style="display:flex;align-items:flex-end;gap:0.5rem;height:9.5rem;padding-top:0.5rem;">
            ${[34, 48, 42, 61, 56, 74, 68, 82, 77, 92, 86, 96]
              .map(
                (h, idx) => `
              <div style="flex:1;height:100%;display:flex;align-items:flex-end;">
                <div style="width:100%;height:${h}%;border-radius:4px 4px 0 0;background:${idx >= 9 ? 'var(--primary)' : 'color-mix(in srgb, var(--primary) 32%, transparent)'};"></div>
              </div>`,
              )
              .join('')}
          </div>
        </div>

        <div class="uf-card">
          <h2 style="font-size:0.95rem;font-weight:700;margin-bottom:1rem;">Traffic Split</h2>
          <div style="display:flex;flex-direction:column;gap:0.85rem;">
            ${[
              { label: 'Edge SDK', pct: 48 },
              { label: 'MCP Agents', pct: 29 },
              { label: 'CLI Runners', pct: 15 },
              { label: 'Webhooks', pct: 8 },
            ]
              .map(
                (ch) => `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:0.35rem;">
                  <span style="color:var(--text-muted);">${ch.label}</span>
                  <span style="font-family:var(--font-mono);font-weight:600;">${ch.pct}%</span>
                </div>
                <div style="height:6px;border-radius:999px;background:color-mix(in srgb, var(--text) 10%, transparent);overflow:hidden;">
                  <div style="height:100%;width:${ch.pct}%;background:var(--primary);border-radius:999px;"></div>
                </div>
              </div>`,
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="uf-card" style="padding:0;overflow:hidden;">
        <div style="padding:1rem 1.25rem;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:0.92rem;font-weight:700;">Recent Invoices</h2>
          <span style="font-size:0.75rem;color:var(--primary);font-weight:600;">View all</span>
        </div>
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:0.82rem;">
            <thead>
              <tr style="border-bottom:1px solid var(--border);text-align:left;color:var(--text-muted);font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;">
                <th style="padding:0.7rem 1.25rem;">Invoice</th>
                <th style="padding:0.7rem 1.25rem;">Customer</th>
                <th style="padding:0.7rem 1.25rem;">Tier</th>
                <th style="padding:0.7rem 1.25rem;">Status</th>
                <th style="padding:0.7rem 1.25rem;text-align:right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) => `
                <tr style="border-bottom:1px solid var(--border);">
                  <td style="padding:0.75rem 1.25rem;font-family:var(--font-mono);font-size:0.76rem;">${r.id}</td>
                  <td style="padding:0.75rem 1.25rem;font-weight:500;">${r.customer}</td>
                  <td style="padding:0.75rem 1.25rem;color:var(--text-muted);">${r.plan}</td>
                  <td style="padding:0.75rem 1.25rem;">
                    <span style="font-size:0.72rem;font-weight:600;padding:0.15rem 0.55rem;border-radius:999px;background:${r.status === 'Paid' ? 'rgba(34,197,94,0.14)' : 'rgba(245,158,11,0.15)'};color:${r.status === 'Paid' ? '#22c55e' : '#f59e0b'};">${r.status}</span>
                  </td>
                  <td style="padding:0.75rem 1.25rem;text-align:right;font-family:var(--font-mono);font-weight:600;">${r.amount}</td>
                </tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>`
}

// ─── 3. E-COMMERCE ───────────────────────────────────────────────────────────

function ecommerceHTML(state: PlaygroundState, v: ReturnType<typeof resolvedViewTokens>): string {
  void state
  const products = [
    { name: 'Task Lamp 01', category: 'Lighting', price: '$180', tag: 'New' },
    { name: 'Modular Desk Shelf', category: 'Workspace', price: '$240', tag: 'Bestseller' },
    { name: 'Anodized Dock', category: 'Accessories', price: '$95', tag: '' },
    { name: 'Merino Desk Mat', category: 'Textiles', price: '$68', tag: '' },
    { name: 'Mechanical Keypad', category: 'Hardware', price: '$165', tag: 'Limited' },
    { name: 'Studio Monitor Stand', category: 'Workspace', price: '$210', tag: '' },
  ]

  return `
  <div class="uf-shell">
    <header class="uf-nav">
      <div class="uf-container" style="height:3.75rem;display:flex;align-items:center;justify-content:space-between;gap:1rem;">
        ${brandMark(v.brandName)}
        <div class="uf-hide-mobile" style="flex:0 1 300px;align-items:center;gap:0.5rem;padding:0.45rem 0.85rem;border-radius:var(--radius);border:1px solid var(--border);background:color-mix(in srgb, var(--text) 4%, transparent);color:var(--text-muted);font-size:0.8rem;">
          ${svgIcon('search', 14)}
          <span>Search catalog…</span>
        </div>
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <button class="btn-ghost" style="padding:0.45rem 0.85rem;">${svgIcon('bag', 15)} Cart (2)</button>
        </div>
      </div>
    </header>

    <div class="uf-container uf-section">
      <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-bottom:1.5rem;">
        <div>
          <span class="uf-badge" style="margin-bottom:0.6rem;">Autumn Collection</span>
          <h1 style="font-size:1.85rem;font-weight:800;">Engineered Essentials</h1>
        </div>
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
          ${['All', 'Workspace', 'Lighting', 'Hardware']
            .map(
              (c, i) => `
            <button class="${i === 0 ? 'btn-primary' : 'btn-ghost'}" style="padding:0.4rem 0.9rem;font-size:0.78rem;">${c}</button>`,
            )
            .join('')}
        </div>
      </div>

      <div class="uf-grid-3">
        ${products
          .map(
            (prod, idx) => `
          <div class="uf-card" style="padding:1rem;display:flex;flex-direction:column;gap:0.9rem;">
            <div style="height:10.5rem;border-radius:calc(var(--radius) * 0.75);background:linear-gradient(${120 + idx * 25}deg, color-mix(in srgb, var(--primary) 18%, var(--surface-solid)), color-mix(in srgb, var(--accent) 14%, var(--surface-solid)));border:1px solid var(--border);position:relative;display:flex;align-items:center;justify-content:center;">
              <div style="width:4rem;height:4rem;border-radius:var(--radius);border:1px solid var(--border);background:color-mix(in srgb, var(--bg) 60%, transparent);backdrop-filter:blur(8px);"></div>
              ${prod.tag ? `<span class="uf-badge" style="position:absolute;top:0.65rem;left:0.65rem;font-size:0.68rem;">${prod.tag}</span>` : ''}
              <button aria-label="Favorite" style="position:absolute;top:0.65rem;right:0.65rem;width:2rem;height:2rem;border-radius:999px;border:1px solid var(--border);background:var(--surface-solid);color:var(--text-muted);display:flex;align-items:center;justify-content:center;cursor:pointer;">
                ${svgIcon('heart', 13)}
              </button>
            </div>
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.5rem;">
              <div>
                <p style="font-size:0.72rem;color:var(--text-muted);margin-bottom:0.2rem;">${prod.category}</p>
                <h3 style="font-size:0.95rem;font-weight:700;">${prod.name}</h3>
              </div>
              <span style="font-family:var(--font-mono);font-size:0.92rem;font-weight:700;color:var(--text);">${prod.price}</span>
            </div>
            <button class="btn-ghost" style="width:100%;">Add to bag</button>
          </div>`,
          )
          .join('')}
      </div>
    </div>
  </div>`
}

// ─── 4. AUTH / ONBOARDING ────────────────────────────────────────────────────

function authHTML(state: PlaygroundState, v: ReturnType<typeof resolvedViewTokens>): string {
  void state
  return `
  <div class="uf-auth-layout">
    <div class="uf-auth-aside" style="padding:3rem;border-right:1px solid var(--border);background:linear-gradient(155deg, color-mix(in srgb, var(--primary) 14%, var(--bg)), var(--bg));display:flex;flex-direction:column;justify-content:space-between;">
      ${brandMark(v.brandName)}
      <div style="max-width:38ch;">
        <span class="uf-badge" style="margin-bottom:1rem;">Enterprise SSO Ready</span>
        <h2 style="font-size:2rem;font-weight:800;margin-bottom:0.85rem;">Ship consistent interfaces from day one.</h2>
        <p style="font-size:0.92rem;color:var(--text-muted);line-height:1.65;">
          Every token, spacing multiple, and contrast check stays synchronized between your design specs and production repository.
        </p>
      </div>
      <p style="font-size:0.78rem;color:var(--text-muted);">© 2026 ${esc(v.brandName)} Inc. · SOC2 Type II</p>
    </div>

    <div style="display:flex;align-items:center;justify-content:center;padding:2rem;">
      <div class="uf-card" style="width:100%;max-width:380px;">
        <div style="margin-bottom:1.5rem;">
          <h1 style="font-size:1.4rem;font-weight:700;margin-bottom:0.35rem;">Sign in to ${esc(v.brandName)}</h1>
          <p style="font-size:0.84rem;color:var(--text-muted);">Enter your workspace credentials below.</p>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem;margin-bottom:1.2rem;">
          <button class="btn-ghost" style="width:100%;">GitHub</button>
          <button class="btn-ghost" style="width:100%;">Google</button>
        </div>

        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1.2rem;">
          <div style="flex:1;height:1px;background:var(--border);"></div>
          <span style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">or email</span>
          <div style="flex:1;height:1px;background:var(--border);"></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.9rem;margin-bottom:1.25rem;">
          <div>
            <label for="uf-auth-email" style="display:block;font-size:0.78rem;font-weight:600;margin-bottom:0.35rem;">Work email</label>
            <input id="uf-auth-email" name="email" type="email" class="uf-input" value="alex@${esc(v.brandName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'acme')}.dev" readonly />
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:0.35rem;">
              <label for="uf-auth-password" style="font-size:0.78rem;font-weight:600;">Password</label>
              <span style="font-size:0.75rem;color:var(--primary);cursor:pointer;">Reset password</span>
            </div>
            <input id="uf-auth-password" name="password" type="password" class="uf-input" value="••••••••••••" readonly />
          </div>
        </div>

        <button class="btn-primary" style="width:100%;">Continue ${svgIcon('arrow', 14)}</button>
      </div>
    </div>
  </div>`
}

// ─── 5. PROFILE / SETTINGS ───────────────────────────────────────────────────

function profileHTML(state: PlaygroundState, v: ReturnType<typeof resolvedViewTokens>): string {
  void state
  return `
  <div class="uf-shell">
    <header class="uf-nav">
      <div class="uf-container" style="height:3.6rem;display:flex;align-items:center;justify-content:space-between;">
        ${brandMark(v.brandName)}
        <div style="display:flex;gap:0.6rem;">
          <button class="btn-ghost">Discard</button>
          <button class="btn-primary">Save changes</button>
        </div>
      </div>
    </header>

    <div class="uf-container uf-section" style="max-width:860px;display:flex;flex-direction:column;gap:var(--stack-gap);">
      <div>
        <h1 style="font-size:1.5rem;font-weight:700;">Workspace Settings</h1>
        <p style="font-size:0.85rem;color:var(--text-muted);margin-top:0.25rem;">Manage identity, domain routing, and security controls.</p>
      </div>

      <div class="uf-card" style="display:flex;flex-direction:column;gap:1.2rem;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding-bottom:1.1rem;border-bottom:1px solid var(--border);">
          <div style="display:flex;align-items:center;gap:0.9rem;">
            <div style="width:3.25rem;height:3.25rem;border-radius:999px;background:color-mix(in srgb, var(--primary) 20%, var(--surface-solid));color:var(--primary);display:flex;align-items:center;justify-content:center;font-family:var(--font-heading);font-weight:700;font-size:1.1rem;">
              ${esc(v.brandName.slice(0, 2).toUpperCase())}
            </div>
            <div>
              <p style="font-weight:700;font-size:0.95rem;">${esc(v.brandName)} Design Team</p>
              <p style="font-size:0.78rem;color:var(--text-muted);">team@${esc(v.brandName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'acme')}.app · Scale Plan</p>
            </div>
          </div>
          <button class="btn-ghost">Upload avatar</button>
        </div>

        <div class="uf-grid-2">
          <div>
            <label for="uf-org-name" style="display:block;font-size:0.76rem;font-weight:600;color:var(--text-muted);margin-bottom:0.35rem;">Organization Name</label>
            <input id="uf-org-name" name="orgName" class="uf-input" value="${esc(v.brandName)}" readonly />
          </div>
          <div>
            <label for="uf-primary-domain" style="display:block;font-size:0.76rem;font-weight:600;color:var(--text-muted);margin-bottom:0.35rem;">Primary Domain</label>
            <input id="uf-primary-domain" name="primaryDomain" class="uf-input" value="${esc(v.brandName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'acme')}.app" readonly />
          </div>
        </div>
      </div>

      <div class="uf-card" style="border-color:rgba(239,68,68,0.35);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
          <div>
            <h3 style="font-size:0.95rem;font-weight:700;color:#ef4444;margin-bottom:0.25rem;">Danger Zone</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);">Permanently remove this workspace and revoke all active tokens.</p>
          </div>
          <button class="btn-ghost" style="border-color:#ef4444;color:#ef4444;">Delete workspace</button>
        </div>
      </div>
    </div>
  </div>`
}

// ─── 6. PRICING ──────────────────────────────────────────────────────────────

function pricingHTML(state: PlaygroundState, v: ReturnType<typeof resolvedViewTokens>): string {
  void state
  const plans = [
    {
      name: 'Starter',
      price: '$0',
      desc: 'For solo builders and rapid prototypes.',
      features: ['Up to 3 projects', 'Core DESIGN.md export', 'WCAG AA contrast checks', 'Community presets'],
      featured: false,
    },
    {
      name: 'Pro',
      price: '$29',
      desc: 'For product teams shipping production apps.',
      features: ['Unlimited projects', '24 Brand design systems', 'MCP agent integration', 'Custom CSS & JSON tokens', 'Priority support'],
      featured: true,
    },
    {
      name: 'Enterprise',
      price: '$99',
      desc: 'For multi-brand organizations at scale.',
      features: ['Private token registry', 'SSO / SAML enforcement', 'Audit logs & SLA 99.9%', 'Dedicated design architect'],
      featured: false,
    },
  ]

  return `
  <div class="uf-shell">
    <header class="uf-nav">
      <div class="uf-container" style="height:3.6rem;display:flex;align-items:center;justify-content:space-between;">
        ${brandMark(v.brandName)}
        <button class="btn-primary">Start free trial</button>
      </div>
    </header>

    <section class="uf-section">
      <div class="uf-container">
        <div style="text-align:center;max-width:54ch;margin:0 auto 2.5rem;">
          <span class="uf-badge" style="margin-bottom:0.9rem;">Predictable Pricing</span>
          <h1 style="font-size:clamp(1.9rem,3.8vw,2.8rem);font-weight:800;margin-bottom:0.75rem;">Scale your design system</h1>
          <p style="font-size:0.95rem;color:var(--text-muted);">Start free and upgrade as your team and component library grow.</p>
        </div>

        <div class="uf-grid-3" style="align-items:stretch;">
          ${plans
            .map(
              (plan) => `
            <div class="uf-card" style="display:flex;flex-direction:column;justify-content:space-between;${plan.featured ? 'border:2px solid var(--primary);position:relative;' : ''}">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.65rem;">
                  <h3 style="font-size:1.05rem;font-weight:700;">${plan.name}</h3>
                  ${plan.featured ? `<span class="uf-badge" style="font-size:0.68rem;">Most Popular</span>` : ''}
                </div>
                <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:1.25rem;">${plan.desc}</p>
                <div style="display:flex;align-items:baseline;gap:0.35rem;margin-bottom:1.4rem;">
                  <span style="font-family:var(--font-heading);font-size:2.35rem;font-weight:800;">${plan.price}</span>
                  <span style="font-size:0.8rem;color:var(--text-muted);">/ month</span>
                </div>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:0.65rem;margin-bottom:1.6rem;">
                  ${plan.features
                    .map(
                      (feat) => `
                    <li style="display:flex;align-items:center;gap:0.55rem;font-size:0.83rem;color:var(--text);">
                      <span style="color:var(--primary);display:flex;">${svgIcon('check', 15)}</span>
                      <span>${feat}</span>
                    </li>`,
                    )
                    .join('')}
                </ul>
              </div>
              <button class="${plan.featured ? 'btn-primary' : 'btn-ghost'}" style="width:100%;">
                ${plan.featured ? 'Upgrade to Pro' : 'Choose ' + plan.name}
              </button>
            </div>`,
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`
}

// ─── 7. BLOG / EDITORIAL ─────────────────────────────────────────────────────

function blogHTML(state: PlaygroundState, v: ReturnType<typeof resolvedViewTokens>): string {
  void state
  const posts = [
    {
      tag: 'Design Systems',
      read: '6 min read',
      title: 'Why perceptual OKLch tokens outperform legacy RGB palettes',
      excerpt: 'Uniform lightness lets you rotate brand hues and generate accessible dark surfaces without manual eye-balling.',
      date: 'Nov 2026',
    },
    {
      tag: 'AI Workflows',
      read: '4 min read',
      title: 'Structuring DESIGN.md specs so coding agents stop hallucinating UI',
      excerpt: 'Explicit spacing scales, component state matrices, and anti-slop constraints keep generated interfaces cohesive.',
      date: 'Oct 2026',
    },
    {
      tag: 'Engineering',
      read: '5 min read',
      title: 'Zero-runtime theme switching with CSS custom properties',
      excerpt: 'How modern teams ship multi-brand interfaces across web and native targets from a single token source.',
      date: 'Oct 2026',
    },
  ]

  return `
  <div class="uf-shell">
    <header class="uf-nav">
      <div class="uf-container" style="height:3.6rem;display:flex;align-items:center;justify-content:space-between;">
        ${brandMark(v.brandName + ' Editorial')}
        <button class="btn-ghost">Subscribe</button>
      </div>
    </header>

    <div class="uf-container uf-section" style="max-width:880px;display:flex;flex-direction:column;gap:var(--stack-gap);">
      <div class="uf-card" style="padding:calc(1.75rem * var(--density));">
        <div style="display:flex;align-items:center;gap:0.65rem;margin-bottom:0.85rem;">
          <span class="uf-badge">${posts[0].tag}</span>
          <span style="font-size:0.78rem;color:var(--text-muted);">${posts[0].read} · Featured</span>
        </div>
        <h1 style="font-size:clamp(1.5rem,3vw,2.2rem);font-weight:800;margin-bottom:0.75rem;">${posts[0].title}</h1>
        <p style="font-size:0.95rem;color:var(--text-muted);line-height:1.65;margin-bottom:1.25rem;">${posts[0].excerpt}</p>
        <button class="btn-primary">Read article ${svgIcon('arrow', 14)}</button>
      </div>

      <div class="uf-grid-2">
        ${posts
          .slice(1)
          .map(
            (post) => `
          <article class="uf-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
            <div>
              <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.75rem;color:var(--text-muted);margin-bottom:0.6rem;">
                <span style="color:var(--primary);font-weight:600;">${post.tag}</span>
                <span>·</span>
                <span>${post.read}</span>
              </div>
              <h2 style="font-size:1.1rem;font-weight:700;margin-bottom:0.5rem;line-height:1.3;">${post.title}</h2>
              <p style="font-size:0.84rem;color:var(--text-muted);line-height:1.6;">${post.excerpt}</p>
            </div>
            <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted);">${post.date}</span>
          </article>`,
          )
          .join('')}
      </div>
    </div>
  </div>`
}

// ─── 8. COMPONENT KIT ────────────────────────────────────────────────────────

function componentsHTML(state: PlaygroundState, v: ReturnType<typeof resolvedViewTokens>): string {
  void state
  return `
  <div class="uf-shell">
    <div class="uf-container uf-section" style="max-width:960px;display:flex;flex-direction:column;gap:var(--stack-gap);">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;">
        <div>
          <h1 style="font-size:1.45rem;font-weight:800;">${esc(v.brandName)} · Primitives</h1>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-top:0.2rem;">Interactive states, form controls, badges, and callouts.</p>
        </div>
        <span class="uf-badge">WCAG 2.1 AA</span>
      </div>

      <div class="uf-grid-2">
        <div class="uf-card">
          <p style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:0.9rem;">Buttons</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;">
            <button class="btn-primary">Primary CTA ${svgIcon('arrow', 14)}</button>
            <button class="btn-ghost">Secondary</button>
            <button class="btn-ghost" style="border-color:var(--primary);color:var(--primary);">Outline</button>
            <button class="btn-ghost" style="opacity:0.45;cursor:not-allowed;" disabled>Disabled</button>
          </div>
        </div>

        <div class="uf-card">
          <p style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:0.9rem;">Status Badges</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
            <span class="uf-badge">Brand Active</span>
            <span style="padding:0.25rem 0.7rem;border-radius:999px;font-size:0.75rem;font-weight:600;background:rgba(34,197,94,0.14);color:#22c55e;border:1px solid rgba(34,197,94,0.3);">Deployed</span>
            <span style="padding:0.25rem 0.7rem;border-radius:999px;font-size:0.75rem;font-weight:600;background:rgba(245,158,11,0.14);color:#f59e0b;border:1px solid rgba(245,158,11,0.3);">Building</span>
            <span style="padding:0.25rem 0.7rem;border-radius:999px;font-size:0.75rem;font-weight:600;background:rgba(239,68,68,0.14);color:#ef4444;border:1px solid rgba(239,68,68,0.3);">Revoked</span>
          </div>
        </div>

        <div class="uf-card">
          <p style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);margin-bottom:0.9rem;">Inputs &amp; Focus Ring</p>
          <div style="display:flex;flex-direction:column;gap:0.75rem;">
            <input id="uf-demo-input" name="demoInput" aria-label="Standard input" class="uf-input" placeholder="Standard input…" readonly />
            <input id="uf-demo-input-focus" name="demoInputFocus" aria-label="Focused token input" class="uf-input" style="border-color:var(--primary);box-shadow:0 0 0 3px color-mix(in srgb, var(--primary) 20%, transparent);" value="Focused token state" readonly />
          </div>
        </div>

        <div class="uf-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;">
          <p style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);">Callout Surface</p>
          <div style="padding:0.95rem;border-radius:calc(var(--radius) * 0.8);border:1px solid color-mix(in srgb, var(--primary) 30%, transparent);background:color-mix(in srgb, var(--primary) 10%, transparent);display:flex;gap:0.75rem;align-items:flex-start;">
            <span style="color:var(--primary);margin-top:0.1rem;">${svgIcon('shield', 17)}</span>
            <div>
              <p style="font-size:0.85rem;font-weight:600;margin-bottom:0.2rem;">Deterministic Spec Ready</p>
              <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.5;">Export DESIGN.md or CSS variables directly into your agent workspace.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`
}

// ─── Router ───────────────────────────────────────────────────────────────────

const TEMPLATES: Record<
  string,
  (state: PlaygroundState, v: ReturnType<typeof resolvedViewTokens>) => string
> = {
  landing: landingHTML,
  dashboard: dashboardHTML,
  ecommerce: ecommerceHTML,
  auth: authHTML,
  profile: profileHTML,
  pricing: pricingHTML,
  blog: blogHTML,
  components: componentsHTML,
}

export function buildPreviewHTML(state: PlaygroundState, wallpaperBg?: string): string {
  const v = resolvedViewTokens(state)
  const template = TEMPLATES[state.uiType.id] || landingHTML
  const body = template(state, v)
  const ambient = v.isGlass
    ? `<div class="uf-ambient" aria-hidden="true"><div class="uf-orb-1"></div><div class="uf-orb-2"></div></div>`
    : ''

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Playfair+Display:wght@600;700;800&family=Lora:wght@400;600;700&family=DM+Sans:wght@400;500;600;700&family=Orbitron:wght@600;700;800&family=Libre+Baskerville:wght@400;700&display=swap" crossorigin="anonymous" />
<style>${baseCSS(state, v, wallpaperBg)}</style>
</head>
<body>${ambient}${body}</body>
</html>`
}
