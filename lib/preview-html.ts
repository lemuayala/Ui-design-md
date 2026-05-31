import type { PlaygroundState } from './prompt-generator'
import { shiftHue } from './color'
import { SPACING_DENSITY_BASE } from './parameters'
import {
  DEVICE_SAFE_INSETS,
  PREVIEW_DEVICE_FRAMES,
  type PreviewDeviceFrame,
} from './device-frame'
import {
  harmonizePreviewAccents,
  resolvePreviewStageBackground,
} from './preview-stage'

export interface PreviewHtmlOptions {
  deviceFrame?: PreviewDeviceFrame
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Heuristic light/dark companion for any preset.
 * If user toggles Dark/Light mode we synthesise a complementary
 * neutral palette while keeping the brand chromatic colours intact.
 */
function applyMode(
  basePalette: {
    background: string
    surface: string
    text: string
    textMuted: string
    border: string
  },
  mode: 'true' | 'false' | 'both',
) {
  if (mode === 'both') return basePalette
  if (mode === 'true') {
    return {
      background: '#0a0a0c',
      surface: '#1c1c1e',
      text: '#f5f5f7',
      textMuted: 'rgba(235, 235, 245, 0.6)',
      border: 'rgba(255, 255, 255, 0.08)',
    }
  }
  return {
    background: '#f2f2f7',
    surface: '#ffffff',
    text: '#1c1c1e',
    textMuted: '#6e6e73',
    border: 'rgba(0, 0, 0, 0.08)',
  }
}

function resolvedPalette(state: PlaygroundState) {
  const { preset, overrides, brand, live } = state
  const userSetPrimary = !!(overrides.primaryColor || brand.primaryColor)
  const userSetSecondary = !!(overrides.secondaryColor || brand.secondaryColor)
  const userSetAccent = !!(overrides.accentColor || brand.accentColor)

  const raw = harmonizePreviewAccents(
    preset.id,
    {
      primary: shiftHue(
        overrides.primaryColor || brand.primaryColor || preset.palette.primary,
        live.hueShift,
      ),
      secondary: shiftHue(
        overrides.secondaryColor || brand.secondaryColor || preset.palette.secondary,
        live.hueShift,
      ),
      accent: shiftHue(
        overrides.accentColor || brand.accentColor || preset.palette.accent,
        live.hueShift,
      ),
    },
    userSetPrimary,
    userSetSecondary,
    userSetAccent,
  )

  const primary = raw.primary
  const secondary = raw.secondary
  const accent = raw.accent

  const neutral = applyMode(
    {
      background: preset.palette.background,
      surface:    preset.palette.surface,
      text:       preset.palette.text,
      textMuted:  preset.palette.textMuted,
      border:     preset.palette.border,
    },
    brand.darkMode,
  )

  return {
    primary,
    secondary,
    accent,
    ...neutral,
  }
}

function resolvedFonts(state: PlaygroundState) {
  return {
    heading:
      state.overrides.fontHeading ||
      state.brand.headingFont ||
      state.preset.fonts.heading,
    body:
      state.overrides.fontBody ||
      state.brand.bodyFont ||
      state.preset.fonts.body,
  }
}

function resolvedRadius(state: PlaygroundState) {
  return (
    state.overrides.borderRadius ||
    state.brand.borderRadius ||
    state.preset.borderRadius
  )
}

/** Drawer lateral (checkbox) para vistas compactas iPhone/iPad. */
function previewMobileDrawer(id: string, title: string, items: string[]): string {
  const drawerId = `preview-drawer-${id}`
  const links = items
    .map(
      (item) =>
        `<label for="${drawerId}" class="preview-drawer-link">${item}</label>`,
    )
    .join('')
  return `
    <input type="checkbox" id="${drawerId}" class="preview-nav-toggle" tabindex="-1" aria-hidden="true" />
    <label for="${drawerId}" class="preview-drawer-backdrop" aria-hidden="true"></label>
    <aside class="preview-drawer" role="dialog" aria-modal="true" aria-label="${title}">
      <div class="preview-drawer-header">
        <strong class="preview-drawer-title">${title}</strong>
        <label for="${drawerId}" class="preview-drawer-close" aria-label="Close menu">✕</label>
      </div>
      <nav class="preview-drawer-nav">${links}</nav>
    </aside>`
}

function previewMenuTrigger(id: string): string {
  return `<label for="preview-drawer-${id}" class="preview-menu-trigger" aria-label="Open menu">☰</label>`
}

// ─── Preset-specific extras injected into <style> ────────────────────────────

function presetExtraCSS(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const extras: Record<string, string> = {
    glassmorphism: `
      .glass {
        background: rgba(255,255,255,0.12) !important;
        backdrop-filter: blur(20px) saturate(140%);
        -webkit-backdrop-filter: blur(20px) saturate(140%);
        border: 1px solid rgba(255,255,255,0.18) !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 32px rgba(0,0,0,0.25);
      }
      .card {
        background: rgba(255,255,255,0.1) !important;
        backdrop-filter: blur(20px) saturate(140%);
        -webkit-backdrop-filter: blur(20px) saturate(140%);
        border: 1px solid rgba(255,255,255,0.16) !important;
      }
      .btn-primary {
        background: ${p.primary} !important;
        color: #fff !important;
        box-shadow: 0 4px 20px color-mix(in srgb, ${p.primary} 45%, transparent);
      }
    `,
    neobrutalism: `
      .card, button, input, select, textarea {
        border: 2px solid #1a1a1a !important;
        box-shadow: 4px 4px 0 #1a1a1a !important;
        border-radius: 4px !important;
      }
      .btn-primary {
        background: ${p.secondary} !important;
        color: #1a1a1a !important;
        border: 2px solid #1a1a1a !important;
        box-shadow: 4px 4px 0 #1a1a1a !important;
        border-radius: 4px !important;
      }
      .btn-primary:hover { transform: translate(2px, 2px) !important; box-shadow: 2px 2px 0 #1a1a1a !important; }
      .btn-ghost { border: 2px solid #1a1a1a !important; box-shadow: 4px 4px 0 #1a1a1a !important; }
    `,
    cyberpunk: `
      .card {
        border: 1px solid ${p.primary}55 !important;
        box-shadow: 0 0 18px ${p.primary}22, inset 0 1px 0 ${p.primary}22 !important;
      }
      h1, h2, h3 { text-shadow: 0 0 12px ${p.primary}88; }
      .btn-primary {
        box-shadow: 0 0 16px ${p.primary}66 !important;
        border: 1px solid ${p.primary} !important;
      }
      body::before {
        content: '';
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background: repeating-linear-gradient(0deg, transparent, transparent 3px, ${p.primary}06 3px, ${p.primary}06 4px);
        pointer-events: none;
        z-index: 9999;
      }
    `,
    'retro-80s': `
      body { background: #12001f !important; }
      body::before {
        content: '';
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background: repeating-linear-gradient(0deg, transparent, transparent 2px, ${p.primary}08 2px, ${p.primary}08 3px);
        pointer-events: none; z-index: 9999;
      }
      .card {
        border: 1px solid ${p.primary}44 !important;
        box-shadow: 0 0 24px ${p.primary}33, inset 0 1px 0 ${p.primary}22 !important;
      }
      .btn-primary { box-shadow: 0 0 20px ${p.primary}88 !important; }
      h1, h2, h3 { text-transform: uppercase; letter-spacing: 0.08em; text-shadow: 0 0 16px ${p.primary}99; }
    `,
    'aurora-dark': `
      .card {
        background: linear-gradient(135deg, ${p.surface} 0%, color-mix(in srgb, ${p.primary} 5%, ${p.surface}) 100%) !important;
        border: 1px solid color-mix(in srgb, ${p.primary} 18%, transparent) !important;
        box-shadow: 0 0 28px ${p.primary}18 !important;
      }
    `,
    editorial: `
      body { font-family: 'Libre Baskerville', Georgia, serif !important; }
      .card { border: none !important; border-top: 3px solid ${p.secondary} !important; box-shadow: none !important; border-radius: 0 !important; }
      .btn-primary { border-radius: 0 !important; text-transform: uppercase; letter-spacing: 0.06em; font-size: 11px; }
    `,
  }
  return extras[state.preset.id] || ''
}

// ─── Base CSS ─────────────────────────────────────────────────────────────────

function cssClass(state: PlaygroundState, options?: PreviewHtmlOptions): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const { preset, live, brand } = state
  const frame = options?.deviceFrame ?? 'full'
  const safe = DEVICE_SAFE_INSETS[frame]
  const isCompactFrame = frame === 'iphone' || frame === 'ipad'
  const padTop = isCompactFrame ? 0 : frame === 'full' ? 0 : safe.top
  const padBottom = isCompactFrame ? 0 : safe.bottom
  const padX = isCompactFrame ? 0 : safe.left

  const bg = resolvePreviewStageBackground(state.preset.id, brand.darkMode)
  const baseUnit = SPACING_DENSITY_BASE[brand.spacingDensity]

  const densityMult =
    brand.spacingDensity === 'compact' ? 0.78 :
    brand.spacingDensity === 'spacious' ? 1.32 :
    1

  const motionMs =
    brand.animationLevel === 'none' ? 0 :
    brand.animationLevel === 'minimal' ? 120 :
    brand.animationLevel === 'moderate' ? 240 :
    420

  const iconWeight =
    brand.iconLibrary === 'phosphor-react' ? 1.5 :
    brand.iconLibrary === 'heroicons'      ? 1.25 :
    1.75
  const iconStrokeColor = `color-mix(in srgb, ${p.text} 60%, transparent)`

  const animationsKill =
    brand.animationLevel === 'none'
      ? `*, *::before, *::after { transition: none !important; animation: none !important; }`
      : ''

  const richAnimations =
    brand.animationLevel === 'rich'
      ? `
        @keyframes uiforge-fade-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        body > * { animation: uiforge-fade-in 480ms cubic-bezier(.2,.8,.2,1) both; }
        .card:hover, .btn:hover { transform: translateY(-2px); }
      `
      : ''

  return `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=Lora:wght@400;600;700&family=DM+Sans:wght@400;500;600;700&family=Orbitron:wght@700;900&family=Libre+Baskerville:wght@400;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html, body {
      width: 100%; height: 100%; overflow: hidden;
      background: ${bg};
      background-attachment: fixed;
      color: ${p.text};
      font-family: ${f.body};
      padding: var(--preview-safe-top) var(--preview-safe-right) var(--preview-safe-bottom) var(--preview-safe-left);
      box-sizing: border-box;
      font-size: ${(14 * live.fontScale).toFixed(2)}px;
      line-height: ${preset.lineHeight};
      letter-spacing: ${preset.letterSpacing};
    }

    :root {
      --primary: ${p.primary}; --primaryA: color-mix(in srgb, ${p.primary} 12%, transparent);
      --secondary: ${p.secondary}; --secondaryA: color-mix(in srgb, ${p.secondary} 12%, transparent);
      --accent: ${p.accent}; --accentA: color-mix(in srgb, ${p.accent} 12%, transparent);
      --bg: ${p.background}; --surface: ${p.surface}; --text: ${p.text}; --text-muted: ${p.textMuted};
      --border: ${p.border}; --radius: ${r}; --shadow: ${preset.shadow};
      --font-heading: ${f.heading}; --base-unit: ${baseUnit}px; --section-y: ${live.sectionSpacing}px;
      --surface-alpha: ${live.opacityLevel}; --motion-ms: ${motionMs}ms; --density-mult: ${densityMult};
      --icon-stroke: ${iconWeight}px; --icon-color: ${iconStrokeColor};
      --preview-safe-top: ${padTop}px; --preview-safe-bottom: ${padBottom}px;
      --preview-safe-left: ${padX}px; --preview-safe-right: ${padX}px;
    }

    h1,h2,h3,h4 { font-family: var(--font-heading); font-weight: 700; line-height: 1.2; }
    a { color: var(--primary); text-decoration: none; }
    p { color: var(--text); }

    button, .btn {
      cursor: pointer; border: none; outline: none; font-family: inherit; font-size: inherit;
      border-radius: var(--radius);
      transition: all var(--motion-ms) cubic-bezier(.2,.8,.2,1);
    }
    input, select, textarea {
      font-family: inherit; border-radius: var(--radius);
      transition: border-color var(--motion-ms); outline: none;
    }
    input:focus, select:focus, textarea:focus {
      border-color: var(--primary) !important;
      box-shadow: 0 0 0 3px var(--primaryA);
    }

    .btn-primary {
      background: var(--primary); color: var(--bg); font-weight: 600;
      padding: calc(10px * var(--density-mult)) calc(20px * var(--density-mult));
      box-shadow: var(--shadow); border-radius: var(--radius);
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }

    .btn-ghost {
      background: transparent; color: var(--text); font-weight: 500;
      padding: calc(10px * var(--density-mult)) calc(20px * var(--density-mult));
      border: 1px solid var(--border); border-radius: var(--radius);
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-ghost:hover { background: color-mix(in srgb, var(--text) 8%, transparent); }

    .btn-outline {
      background: transparent; font-weight: 600; font-family: inherit;
      padding: calc(10px * var(--density-mult)) calc(20px * var(--density-mult));
      border: 1px solid var(--primary); color: var(--primary); border-radius: var(--radius);
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-outline:hover { background: var(--primaryA); }

    .card {
      background: color-mix(in srgb, var(--surface) calc(var(--surface-alpha) * 100%), transparent);
      border: 1px solid var(--border); border-radius: var(--radius);
      padding: calc(18px * var(--density-mult)); box-shadow: var(--shadow);
      transition: transform var(--motion-ms) cubic-bezier(.2,.8,.2,1),
                  box-shadow var(--motion-ms) cubic-bezier(.2,.8,.2,1),
                  border-color var(--motion-ms);
    }
    .card-hover:hover { transform: translateY(-2px); border-color: var(--primaryA); }

    section {
      padding-top: var(--section-y) !important;
      padding-bottom: var(--section-y) !important;
    }

    .badge {
      display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 999px;
      font-size: 12px; font-weight: 600; background: var(--primaryA); color: var(--primary);
      border: 1px solid color-mix(in srgb, var(--primary) 30%, transparent);
    }

    .tag {
      display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 4px;
      font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em;
    }

    .ui-icon {
      width: 1em; height: 1em; display: inline-block;
      border: var(--icon-stroke) solid var(--icon-color); border-radius: 3px;
      ${brand.iconLibrary === 'heroicons' ? 'background: var(--icon-color); border-color: transparent;' : ''}
    }

    .uif-grad-placeholder {
      background: linear-gradient(135deg, var(--primaryA) 0%, var(--accentA) 50%, var(--secondaryA) 100%);
      border-radius: var(--radius);
    }

    .uif-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; flex-shrink: 0; }
    .uif-dot-green { background: #22c55e; }
    .uif-dot-amber { background: #f59e0b; }
    .uif-dot-red { background: #ef4444; }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

    /* ── Layout system ───────────────────────────────────────────────────── */
    .section { padding: 64px 28px; }
    .container { max-width: 980px; margin: 0 auto; }
    .alt-section { background: color-mix(in srgb, var(--surface) 50%, transparent);
                   border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
    .stack { display: flex; flex-direction: column; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }

    /* ── Nav ─────────────────────────────────────────────────────────────── */
    .nav {
      position: sticky; top: 0; z-index: 40; display: flex; align-items: center;
      justify-content: space-between; padding: 14px 28px; background: var(--surface);
      border-bottom: 1px solid var(--border);
    }
    .nav-logo {
      display: flex; align-items: center; gap: 9px; font-family: var(--font-heading);
      font-weight: 700; font-size: 15px; letter-spacing: -0.01em;
    }
    .logo-mark {
      display: flex; align-items: center; justify-content: center;
      width: 28px; height: 28px; border-radius: 8px; color: #fff;
      font-family: var(--font-heading); font-weight: 800; font-size: 13px;
    }
    .nav-links { display: flex; align-items: center; gap: 20px; }
    .nav-links a { font-size: 13px; color: var(--text-muted); cursor: pointer; text-decoration: none; }
    .nav-links a:hover { color: var(--text); }

    /* ── Hero ────────────────────────────────────────────────────────────── */
    .hero { padding: 80px 28px 44px; }
    .eyebrow {
      display: inline-flex; align-items: center; font-size: 12px; font-weight: 600;
      color: var(--text-muted); margin-bottom: 18px; letter-spacing: 0.02em;
    }
    h1 {
      font-family: var(--font-heading); font-size: clamp(36px, 5.5vw, 58px);
      font-weight: 800; line-height: 1.08; letter-spacing: -0.02em;
      max-width: 18ch; margin: 0 auto 20px;
    }
    h2 {
      font-family: var(--font-heading); font-size: clamp(22px, 3.2vw, 30px);
      font-weight: 800; margin: 0 0 12px; letter-spacing: -0.015em;
    }
    h3 { font-family: var(--font-heading); font-size: 15px; font-weight: 700; margin: 0 0 6px; }
    .lead { font-size: 16px; color: var(--text-muted); line-height: 1.65; max-width: 52ch; margin: 0 auto 32px; }
    .hero-cta { display: flex; align-items: center; justify-content: center; gap: 12px; margin-bottom: 48px; }
    .hero-cta .btn { font-size: 14px; padding: 12px 24px; }
    .meta { font-size: 12px; color: var(--text-muted); line-height: 1.55; }

    /* ── Buttons ─────────────────────────────────────────────────────────── */
    .btn {
      display: inline-flex; align-items: center; gap: 6px; font: inherit;
      padding: 11px 20px; border-radius: var(--radius); cursor: pointer;
      transition: all var(--motion-ms) cubic-bezier(.2,.8,.2,1);
      border: none;
    }
    .btn-primary { background: var(--primary); color: var(--bg); border: 1px solid var(--primary); font-weight: 600; box-shadow: var(--shadow); }
    .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }
    .btn-ghost { background: transparent; color: var(--text); border: 1px solid var(--border); font-weight: 500; }
    .btn-ghost:hover { background: color-mix(in srgb, var(--text) 6%, transparent); }
    .btn-arrow svg { transition: transform 0.2s; }
    .btn-arrow:hover svg { transform: translateX(3px); }
    /* Standalone btn-* (without .btn parent) still work for legacy */
    .btn-primary:not(.btn), .btn-ghost:not(.btn) {
      display: inline-flex; align-items: center; gap: 6px;
      padding: calc(10px * var(--density-mult)) calc(20px * var(--density-mult));
      border-radius: var(--radius); cursor: pointer; font: inherit;
    }

    /* ── Hero visual / mockup ────────────────────────────────────────────── */
    .hero-visual {
      background: var(--surface); border: 1px solid var(--border); padding: 18px;
    }
    .visual-toolbar {
      display: flex; align-items: center; gap: 8px; margin-bottom: 14px;
    }
    .vis-dot { width: 11px; height: 11px; border-radius: 50%; }
    .vis-url {
      flex: 1; height: 18px; border-radius: 4px; margin-left: 10px;
    }
    .visual-body {
      height: 200px; border-radius: calc(var(--radius) * 0.75);
      background: linear-gradient(135deg, var(--primaryA), var(--accentA));
      display: flex; align-items: center; justify-content: center;
      position: relative; overflow: hidden;
    }
    .vis-card {
      position: absolute; width: 22%; 
    }
    .vis-card:nth-of-type(1) { top: 20%; left: 8%; height: 55%; }
    .vis-card:nth-of-type(2) { top: 20%; left: 34%; height: 35%; }
    .vis-card:nth-of-type(3) { top: 20%; left: 60%; height: 50%; }
    .vis-bar {
      position: absolute; bottom: 12%; left: 8%; right: 8%; height: 10%;
    }
    .vis-label {
      font-family: var(--font-heading); font-size: 12px;
      color: var(--text-muted); opacity: 0.5; position: absolute;
    }

    /* ── Clients ─────────────────────────────────────────────────────────── */
    .client-row {
      display: flex; align-items: center; justify-content: center; gap: 32px;
      flex-wrap: wrap; margin-top: 16px;
    }
    .client-name {
      font-family: var(--font-heading); font-size: 14px; font-weight: 700;
      color: var(--text-muted); opacity: 0.4;
    }

    /* ── Features ────────────────────────────────────────────────────────── */
    .feature { padding: 24px 18px; }
    .card-flat {
      background: var(--surface); border: 1px solid var(--border);
    }
    .feature-mark {
      width: 36px; height: 36px; border-radius: 8px; display: flex;
      align-items: center; justify-content: center; margin-bottom: 14px;
      color: var(--primary); background: var(--primaryA);
    }
    .feature-mark svg { width: 18px; height: 18px; }
    .feature h3 { margin-bottom: 6px; }
    .feature p { font-size: 12px; color: var(--text-muted); line-height: 1.55; }

    /* ── Steps ───────────────────────────────────────────────────────────── */
    .step-num {
      width: 44px; height: 44px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 14px;
    }
    .step-num span {
      font-family: var(--font-heading); font-size: 17px; font-weight: 800; color: #fff;
    }

    /* ── Testimonials ────────────────────────────────────────────────────── */
    .testimonial { padding: 22px 18px; }
    .stars { color: #f59e0b; font-size: 14px; margin-bottom: 12px; letter-spacing: 2px; }
    .testimonial blockquote {
      font-size: 13px; color: var(--text); line-height: 1.6; margin: 0 0 14px;
      font-style: italic; border: none; padding: 0;
    }
    .quote-author { display: flex; align-items: center; gap: 10px; }
    .author-avatar {
      width: 30px; height: 30px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      flex-shrink: 0;
    }
    .quote-author strong { display: block; font-size: 12px; }
    .quote-author .meta { font-size: 11px; }

    /* ── Stats ───────────────────────────────────────────────────────────── */
    .stat-num {
      display: block; font-family: var(--font-heading); font-size: 28px;
      font-weight: 800; color: var(--primary); margin-bottom: 4px;
    }
    .stat-label { font-size: 12px; color: var(--text-muted); }

    /* ── Pricing ─────────────────────────────────────────────────────────── */
    .pricing-card { padding: 24px 18px; position: relative; text-align: left; }
    .pricing-hl { border: 2px solid var(--primary); }
    .pricing-badge {
      position: absolute; top: -11px; left: 50%; transform: translateX(-50%);
      background: var(--primary); color: var(--bg); font-size: 10px; font-weight: 700;
      padding: 3px 12px; border-radius: 99px; white-space: nowrap;
    }
    .price { font-family: var(--font-heading); font-size: 30px; font-weight: 800; margin-bottom: 8px; }
    .price-unit { font-size: 12px; color: var(--text-muted); font-weight: 400; }
    .check-row { display: flex; align-items: center; gap: 8px; }

    /* ── CTA strip ───────────────────────────────────────────────────────── */
    .cta-strip { text-align: center; border-top: 1px solid var(--border); }

    /* ── Footer ──────────────────────────────────────────────────────────── */
    .pagefoot {
      border-top: 1px solid var(--border); padding: 36px 28px 28px;
      background: var(--surface);
    }
    .footer-grid {
      max-width: 980px; margin: 0 auto; display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr; gap: 24px;
    }
    .footer-brand p { margin-top: 8px; }
    .footer-heading { font-size: 12px; font-weight: 700; margin-bottom: 10px; color: var(--text); }
    .footer-grid a { display: block; font-size: 12px; margin-bottom: 6px; cursor: pointer; }
    .rule { border-top: 1px solid var(--border); max-width: 980px; margin: 24px auto 16px; }

    /* ── Dashboard ─────────────────────────────────────────────────────────── */
    .dash-sidebar {
      width: 210px; background: var(--surface); border-right: 1px solid var(--border);
      display: flex; flex-direction: column; flex-shrink: 0; overflow: hidden;
    }
    .dash-sidebar-logo {
      padding: 18px 16px; border-bottom: 1px solid var(--border);
      display: flex; align-items: center; gap: 10px;
    }
    .dash-sidebar-brand { font-family: var(--font-heading); font-weight: 700; font-size: 14px; }
    .dash-sidebar-nav {
      flex: 1; padding: 12px 10px; display: flex; flex-direction: column; gap: 2px; overflow-y: auto;
    }
    .dash-nav-item {
      display: flex; align-items: center; gap: 10px; padding: 8px 12px; font-size: 13px;
      color: var(--text-muted); cursor: pointer; transition: background 0.15s;
    }
    .dash-nav-item.active { background: var(--primaryA); color: var(--text); font-weight: 600; }
    .dash-nav-item svg { opacity: 0.5; flex-shrink: 0; }
    .dash-nav-item.active svg { opacity: 0.9; color: var(--primary); }
    .dash-badge {
      margin-left: auto; font-size: 11px; font-weight: 700; background: var(--primary);
      color: var(--bg); border-radius: 99px; padding: 2px 7px;
    }
    .dash-sidebar-footer {
      padding: 14px 16px; border-top: 1px solid var(--border);
      display: flex; align-items: center; gap: 10px;
    }
    .dash-avatar {
      width: 32px; height: 32px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
      font-family: var(--font-heading); font-size: 12px; font-weight: 700; color: var(--bg);
    }
    .dash-sidebar-footer strong { display: block; font-size: 12px; }
    .dash-main {
      flex: 1; overflow-y: auto; padding: 22px 24px; min-width: 0;
    }
    .dash-topbar {
      display: flex; align-items: center; justify-content: space-between; margin-bottom: 22px;
    }
    .dash-topbar-actions { display: flex; gap: 8px; }
    .dash-kpis {
      display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px;
    }
    .dash-kpi-card {
      background: var(--surface); border: 1px solid var(--border); padding: 16px;
    }
    .dash-kpi-value { display: flex; align-items: flex-end; justify-content: space-between; margin-top: 8px; }
    .dash-kpi-num { font-family: var(--font-heading); font-size: 22px; font-weight: 700; }
    .dash-panels {
      display: grid; grid-template-columns: 2fr 1fr; gap: 12px;
    }
    .dash-chart { display: flex; align-items: flex-end; gap: 6px; height: 80px; }
    .dash-chart-bar { flex: 1; border-radius: 4px 4px 0 0; transition: height 0.35s ease; }
    .dash-chart-labels { display: flex; justify-content: space-between; margin-top: 6px; }
    .dash-chart-labels span { flex: 1; text-align: center; font-size: 11px; color: var(--text-muted); }
    .dash-channel { margin-bottom: 10px; }
    .dash-channel-info { display: flex; justify-content: space-between; margin-bottom: 4px; }
    .dash-channel-bar { height: 6px; border-radius: 99px; background: var(--border); overflow: hidden; }
    .dash-channel-bar div { height: 100%; border-radius: 99px; }

    /* ── Ecommerce ─────────────────────────────────────────────────────────── */
    .eco-nav {
      display: flex; align-items: center; justify-content: space-between;
      padding: 14px 22px; border-bottom: 1px solid var(--border);
      background: var(--surface); position: sticky; top: 0; z-index: 30;
    }
    .eco-brand { font-family: var(--font-heading); font-weight: 800; font-size: 17px; letter-spacing: -0.03em; }
    .eco-search {
      display: flex; align-items: center; gap: 8px; background: color-mix(in srgb, var(--border) 40%, transparent);
      border-radius: var(--radius); padding: 7px 12px; min-width: 0; flex: 0 0 220px;
      font-size: 12px; color: var(--text-muted);
    }
    .eco-links { display: flex; align-items: center; gap: 20px; font-size: 13px; color: var(--text-muted); cursor: pointer; }
    .eco-cart { position: relative; cursor: pointer; }
    .eco-cart-badge {
      position: absolute; top: -7px; right: -9px; min-width: 16px; height: 16px;
      border-radius: 99px; background: var(--primary); color: var(--bg);
      font-size: 10px; display: flex; align-items: center; justify-content: center;
      font-weight: 700; padding: 0 4px;
    }
    .eco-content { padding: 18px 22px; }
    .eco-header {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 18px; flex-wrap: wrap; gap: 10px;
    }
    .eco-filters { display: flex; gap: 6px; flex-wrap: wrap; }
    .eco-chip {
      font-size: 12px; padding: 5px 12px; border-radius: 99px; cursor: pointer;
      border: 1px solid var(--border); color: var(--text-muted); white-space: nowrap;
    }
    .eco-chip.active { border-color: var(--primary); color: var(--primary); font-weight: 600; }
    .eco-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .eco-card { cursor: pointer; }
    .eco-card-img {
      height: 160px; position: relative; margin-bottom: 10px; display: flex;
      align-items: center; justify-content: center; overflow: hidden;
      background: linear-gradient(135deg, var(--primaryA), var(--accentA));
      border: 1px solid var(--border);
    }
    .eco-card-placeholder {
      width: 80px; height: 80px; border-radius: var(--radius);
      background: linear-gradient(135deg, color-mix(in srgb, var(--primary) 30%, transparent),
      color-mix(in srgb, var(--accent) 25%, transparent)); opacity: 0.7;
    }
    .eco-tag {
      position: absolute; top: 10px; left: 10px; padding: 3px 9px; border-radius: 6px;
      color: #fff; font-size: 11px; font-weight: 700;
    }
    .eco-fav {
      position: absolute; top: 10px; right: 10px; width: 28px; height: 28px;
      border-radius: 50%; background: var(--surface); border: 1px solid var(--border);
      display: flex; align-items: center; justify-content: center;
      font-size: 13px; color: var(--text-muted); cursor: pointer;
    }
    .eco-stars { display: flex; align-items: center; gap: 1px; margin-bottom: 7px; }
    .eco-price-row { display: flex; align-items: center; justify-content: space-between; }
    .eco-price { font-size: 14px; font-weight: 700; color: var(--primary); }
    .eco-old-price { font-size: 11px; color: var(--text-muted); text-decoration: line-through; margin-left: 6px; }
    .eco-add-btn {
      width: 28px; height: 28px; border-radius: 50%; background: var(--primary);
      color: var(--bg); font-size: 16px; font-weight: 700;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }

    /* ── Auth ─────────────────────────────────────────────────────────────── */
    .auth-visual {
      flex: 1; background: linear-gradient(145deg, var(--primaryA), var(--accentA));
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 40px; border-right: 1px solid var(--border);
    }
    .auth-logo {
      width: 56px; height: 56px; border-radius: 16px;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      display: flex; align-items: center; justify-content: center; margin-bottom: 22px;
      font-family: var(--font-heading); font-weight: 800; font-size: 24px; color: var(--bg);
    }
    .auth-avatars { display: flex; margin-top: 24px; }
    .auth-avatar-chip {
      width: 32px; height: 32px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--accent));
      border: 2px solid var(--bg);
      display: flex; align-items: center; justify-content: center;
      font-size: 11px; font-weight: 700; color: var(--bg);
    }
    .auth-avatar-more {
      width: 32px; height: 32px; border-radius: 50%;
      background: var(--border); border: 2px solid var(--bg);
      margin-left: -6px; display: flex; align-items: center; justify-content: center;
      font-size: 11px; color: var(--text-muted);
    }
    .auth-form {
      width: 340px; display: flex; flex-direction: column; align-items: center;
      justify-content: center; padding: 40px 36px; background: var(--bg);
    }
    .auth-fields { display: flex; flex-direction: column; gap: 12px; margin-bottom: 16px; }
    .auth-fields label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 6px; color: var(--text); }
    .auth-label-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
    .auth-input {
      width: 100%; padding: 10px 14px; border: 1px solid var(--border);
      background: var(--surface); color: var(--text); font-size: 13px; font-family: inherit;
    }
    .auth-submit { width: 100%; font-size: 13px; padding: 12px; justify-content: center; }
    .auth-divider {
      display: flex; align-items: center; gap: 10px; margin: 18px 0;
    }
    .auth-divider::before, .auth-divider::after {
      content: ''; flex: 1; height: 1px; background: var(--border);
    }
    .auth-divider span { font-size: 12px; color: var(--text-muted); }
    .auth-social { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .auth-social-btn { font-size: 12px; padding: 9px; justify-content: center; gap: 6px; }
    .auth-switch { text-align: center; font-size: 12px; color: var(--text-muted); margin-top: 20px; }

    /* ── Responsive compact ──────────────────────────────────────────────── */
    .preview-is-compact html, .preview-is-compact body {
      background: var(--bg) !important; background-attachment: scroll;
    }
    .preview-is-compact .preview-page { height: 100% !important; min-height: 100% !important; }

    .preview-is-compact .nav { padding: 10px 14px !important; }
    .preview-is-compact .nav-links { display: none !important; }
    .preview-is-compact .section { padding: 40px 14px !important; }
    .preview-is-compact .hero { padding: 40px 14px 32px !important; }
    .preview-is-compact .hero h1 { font-size: 24px !important; }
    .preview-is-compact .lead { font-size: 13px !important; }
    .preview-is-compact .hero-cta { justify-content: center !important; flex-wrap: wrap !important; }
    .preview-is-compact .grid-3, .preview-is-compact .grid-2, .preview-is-compact .grid-4 { grid-template-columns: 1fr !important; }
    .preview-is-compact .client-row { justify-content: flex-start !important; gap: 16px !important; }
    .preview-is-compact .footer-grid { grid-template-columns: 1fr 1fr !important; }
    .preview-is-compact .visual-body { height: 140px !important; }

    .preview-frame-iphone.preview-is-compact .nav { padding-top: 48px !important; }
    .preview-frame-ipad.preview-is-compact .nav { padding-top: 32px !important; }

    /* Hide desktop-only parts in compact */
    .preview-is-compact .dash-sidebar,
    .preview-is-compact .dash-topbar-actions,
    .preview-is-compact .preview-profile-nav,
    .preview-is-compact .preview-auth-visual { display: none !important; }

    /* Dashboard responsive */
    .preview-is-compact .dash-main { padding: 14px !important; }
    .preview-is-compact .dash-topbar { flex-direction: row !important; align-items: center !important; justify-content: space-between !important; }
    .preview-frame-iphone .dash-kpis { grid-template-columns: 1fr !important; }
    .preview-frame-ipad .dash-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
    .preview-is-compact .dash-panels { grid-template-columns: 1fr !important; }

    /* Ecommerce responsive */
    .preview-is-compact .eco-nav { padding: 10px 12px !important; }
    .preview-is-compact .eco-search { display: none !important; }
    .preview-is-compact .eco-links span { display: none !important; }
    .preview-is-compact .eco-header { flex-direction: column !important; align-items: flex-start !important; gap: 10px !important; }
    .preview-frame-iphone .eco-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }
    .preview-frame-ipad .eco-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }

    /* Auth responsive */
    .preview-is-compact .auth-visual { display: none !important; }
    .preview-is-compact .auth-form { width: 100% !important; max-width: 420px !important; margin: 0 auto !important; padding: 24px !important; }

    /* Profile responsive */
    .preview-is-compact .preview-profile-layout { display: block !important; height: auto !important; }
    .preview-is-compact .preview-profile-main { padding: 14px !important; }
    .preview-is-compact .preview-profile-fields { grid-template-columns: 1fr !important; }

    /* Pricing responsive */
    .preview-frame-iphone .preview-pricing-grid { grid-template-columns: 1fr !important; max-width: none !important; }
    .preview-frame-ipad .preview-pricing-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; max-width: none !important; }

    /* Blog responsive */
    .preview-is-compact .preview-blog-header { flex-direction: column !important; align-items: flex-start !important; gap: 10px !important; }
    .preview-is-compact .preview-blog-tags { display: flex !important; overflow-x: auto !important; width: 100% !important; padding-bottom: 2px !important; scrollbar-width: none !important; }
    .preview-is-compact .preview-blog-tags::-webkit-scrollbar { display: none !important; }
    .preview-is-compact .preview-blog-featured { flex-direction: column !important; }
    .preview-is-compact .preview-blog-featured > div:last-child { width: 100% !important; height: 120px !important; }

    /* Components responsive */
    .preview-is-compact .preview-components-form-grid { grid-template-columns: 1fr !important; }

    /* ── Drawer / Mobile menu ──────────────────────────────────────────────── */
    .preview-nav-toggle { position: fixed; opacity: 0; pointer-events: none; width: 0; height: 0; margin: 0; }
    .preview-drawer-backdrop, .preview-drawer, .preview-menu-trigger { display: none; }
    .preview-is-compact .preview-drawer-backdrop { display: block; }
    .preview-is-compact .preview-drawer { display: flex; }
    .preview-is-compact .preview-menu-trigger {
      display: inline-flex; align-items: center; justify-content: center;
      width: 34px; height: 34px; flex-shrink: 0; border-radius: 999px;
      border: 1px solid var(--border); background: color-mix(in srgb, var(--surface) 88%, transparent);
      color: var(--text); font-size: 15px; font-weight: 700; line-height: 1;
      cursor: pointer; user-select: none; z-index: 30;
    }
    .preview-menu-trigger:active { background: var(--primaryA); }
    .preview-drawer-backdrop {
      position: fixed; inset: 0; z-index: 240; background: oklch(0 0 0 / 0.48);
      backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px);
      opacity: 0; pointer-events: none; transition: opacity var(--motion-ms) ease;
    }
    .preview-drawer {
      position: fixed; top: 0; right: 0; bottom: 0; z-index: 250;
      width: min(82vw, 300px); max-width: 100%; display: flex; flex-direction: column;
      background: color-mix(in srgb, var(--surface) 97%, transparent);
      border-left: 1px solid var(--border); box-shadow: -12px 0 40px oklch(0 0 0 / 0.22);
      transform: translateX(100%); transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      pointer-events: none;
    }
    .preview-nav-toggle:checked ~ .preview-drawer-backdrop { opacity: 1; pointer-events: auto; }
    .preview-nav-toggle:checked ~ .preview-drawer { transform: translateX(0); pointer-events: auto; }
    .preview-drawer-header {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding: max(16px, env(safe-area-inset-top, 16px)) 16px 12px;
      border-bottom: 1px solid var(--border);
    }
    .preview-drawer-title { font-family: var(--font-heading); font-size: 15px; font-weight: 700; }
    .preview-drawer-close {
      display: inline-flex; align-items: center; justify-content: center;
      width: 32px; height: 32px; border-radius: 999px; border: 1px solid var(--border);
      background: color-mix(in srgb, var(--text) 6%, transparent); color: var(--text);
      font-size: 14px; cursor: pointer; line-height: 1;
    }
    .preview-drawer-nav {
      display: flex; flex-direction: column; padding: 8px 10px max(16px, env(safe-area-inset-bottom, 16px));
      overflow-y: auto; flex: 1;
    }
    .preview-drawer-link {
      display: block; padding: 12px 12px; border-radius: calc(var(--radius) * 0.75);
      font-size: 14px; font-weight: 500; color: var(--text); cursor: pointer;
      border-bottom: 1px solid color-mix(in srgb, var(--border) 55%, transparent);
    }
    .preview-drawer-link:last-child { border-bottom: none; }
    .preview-drawer-link:hover, .preview-drawer-link:active { background: var(--primaryA); }

    ${presetExtraCSS(state)}
    ${richAnimations}
    ${animationsKill}
  `
}

// ─── LANDING PAGE ────────────────────────────────────────────────────────────

function landingHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const brand = state.brand.brandName || 'Acme'
  const kw = state.brand.brandKeywords.length
    ? state.brand.brandKeywords.slice(0, 3).join(' · ')
    : 'Design · Build · Ship'

  return `
  <div class="preview-page preview-landing" style="height:100vh;overflow-y:auto;background:var(--bg);">
    ${previewMobileDrawer('landing', brand, ['Features', 'Pricing', 'Docs', 'Blog'])}
    <header class="nav" data-od-id="topnav">
      <span class="nav-logo">
        <span class="logo-mark" style="background:linear-gradient(135deg,var(--primary),var(--accent));">${brand.charAt(0).toUpperCase()}</span>
        ${brand}
      </span>
      ${previewMenuTrigger('landing')}
      <nav class="nav-links">
        <a>Features</a><a>Pricing</a><a>Docs</a><a>Blog</a>
        <button class="btn btn-ghost" style="font-size:12px;padding:6px 14px;">Sign in</button>
        <button class="btn btn-primary">Get started</button>
      </nav>
    </header>

    <main id="landing-content">
      <!-- Hero -->
      <section class="section hero" style="text-align:center;" data-od-id="hero">
        <div class="container" style="max-width:720px;">
          <p class="eyebrow"><span class="uif-dot uif-dot-green" style="margin-right:6px;"></span>${kw}</p>
          <h1 style="font-family:${f.heading};">Design that ships <span style="background:linear-gradient(135deg,var(--primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">faster than you type</span></h1>
          <p class="lead">The platform that turns design decisions into production code. No handoff, no waiting, no meetings about meetings.</p>
          <div class="hero-cta">
            <button class="btn btn-primary">Start building free</button>
            <button class="btn btn-ghost btn-arrow">See how it works <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></button>
          </div>
        </div>
      </section>

      <!-- Hero visual -->
      <section class="section" style="padding-top:0;">
        <div class="container" style="max-width:800px;">
          <div class="hero-visual" style="border-radius:${r};box-shadow:var(--shadow);">
            <div class="visual-toolbar">
              <span class="vis-dot" style="background:#ff5f57;"></span><span class="vis-dot" style="background:#febc2e;"></span><span class="vis-dot" style="background:#28c840;"></span>
              <span class="vis-url" style="background:var(--border);">app.${brand.toLowerCase().replace(/\\s+/g,'')}.dev</span>
            </div>
            <div class="visual-body">
              <div class="vis-card" style="border-radius:${r};background:var(--surface);border:1px solid var(--border);opacity:0.55;"></div>
              <div class="vis-card" style="border-radius:${r};background:var(--surface);border:1px solid var(--border);opacity:0.45;height:58%;"></div>
              <div class="vis-card" style="border-radius:${r};background:var(--surface);border:1px solid var(--border);opacity:0.5;"></div>
              <div class="vis-bar" style="border-radius:99px;background:linear-gradient(90deg,var(--primary),var(--accent));opacity:0.5;"></div>
              <span class="vis-label">Dashboard preview</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Clients -->
      <section class="section" style="text-align:center;" data-od-id="clients">
        <div class="container">
          <p class="meta" style="text-transform:uppercase;letter-spacing:0.08em;">Trusted by teams at</p>
          <div class="client-row">
            ${['Stripe','Linear','Vercel','Notion','Figma','GitHub'].map(name =>
              `<span class="client-name">${name}</span>`).join('')}
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="section" data-od-id="features">
        <div class="container stack" style="gap:48px;">
          <div style="max-width:40ch;">
            <p class="eyebrow">WHAT YOU GET</p>
            <h2>Six things you'll notice in the first ten minutes.</h2>
          </div>
          <div class="grid-3">
            ${[
              { svg: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>', t: 'Lightning fast builds', d: 'Incremental compilation with parallel caching. Ship in seconds, not minutes.' },
              { svg: '<path d="M4 7h16M4 12h10M4 17h16"/>', t: 'Design system built in', d: 'Components, tokens, and themes that work together. No assembly required.' },
              { svg: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', t: 'Enterprise security', d: 'SOC 2 Type II. SSO, audit logs, and role-based access out of the box.' },
              { svg: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>', t: 'Real-time collaboration', d: 'Your team edits together. Changes sync instantly. No merge conflicts on design.' },
              { svg: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>', t: 'Dark mode by default', d: 'Every component ships with light and dark variants. Respects system preference.' },
              { svg: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>', t: 'Edge network included', d: '35 regions. Your users get sub-50ms latency anywhere in the world.' },
            ].map(({ svg, t, d }) => `
            <div class="feature card-flat" style="border-radius:${r};">
              <div class="feature-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${svg}</svg></div>
              <h3>${t}</h3><p>${d}</p>
            </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- How it works -->
      <section class="section alt-section" data-od-id="how-it-works">
        <div class="container stack" style="gap:40px;text-align:center;">
          <div>
            <p class="eyebrow">HOW IT WORKS</p>
            <h2>Three steps. Five minutes.</h2>
          </div>
          <div class="grid-3" style="gap:28px;">
            ${[
              { n: '01', t: 'Connect your repo', d: 'Link GitHub or GitLab. We detect your framework and configure everything.' },
              { n: '02', t: 'Design and preview', d: 'Build with live previews across devices. See every change in real-time.' },
              { n: '03', t: 'Deploy to the world', d: 'Push to production. Automatic CI/CD. Instant rollback if you need it.' },
            ].map(({ n, t, d }) => `
            <div style="text-align:center;">
              <div class="step-num"><span>${n}</span></div>
              <h3 style="margin-bottom:6px;">${t}</h3><p class="meta">${d}</p>
            </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- Testimonials -->
      <section class="section" data-od-id="testimonials">
        <div class="container stack" style="gap:36px;">
          <div style="max-width:40ch;">
            <p class="eyebrow">TESTIMONIALS</p>
            <h2>Loved by product teams.</h2>
          </div>
          <div class="grid-3">
            ${[
              { name: 'Sarah Chen', role: 'VP Product, Stripe', q: 'The best developer experience we\'ve seen. Our team shipped 40% faster.' },
              { name: 'Marcus Rivera', role: 'CTO, Linear', q: 'Went from idea to deployed in an afternoon. The design tools are unmatched.' },
              { name: 'Elena Park', role: 'Engineering Lead, Figma', q: 'Finally a platform that gets both designers and engineers. Zero friction.' },
            ].map(({ name, role, q }) => `
            <div class="testimonial card-flat" style="border-radius:${r};">
              <div class="stars">★★★★★</div>
              <blockquote>"${q}"</blockquote>
              <div class="quote-author">
                <div class="author-avatar"></div>
                <div><strong>${name}</strong><span class="meta">${role}</span></div>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- Stats -->
      <section class="section alt-section" data-od-id="stats">
        <div class="container">
          <div class="grid-4">
            ${[
              { v: '10K+', l: 'Teams shipping' },{ v: '99.99%', l: 'Uptime SLA' },
              { v: '4.9/5', l: 'Developer rating' },{ v: '<50ms', l: 'Edge latency' },
            ].map(({ v, l }) => `
            <div class="stat"><span class="stat-num">${v}</span><span class="stat-label">${l}</span></div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Pricing -->
      <section class="section" data-od-id="pricing" style="text-align:center;">
        <div class="container stack" style="gap:36px;">
          <div><p class="eyebrow">PRICING</p><h2>Simple, transparent pricing.</h2></div>
          <div class="grid-3" style="align-items:start;">
            ${[
              { n: 'Starter', p: 'Free', d: 'For side projects', fs: ['5 projects','Community support','Basic analytics'] },
              { n: 'Pro', p: '$29', d: 'For growing teams', fs: ['Unlimited projects','Priority support','Custom domains','Team collaboration'], hl: true },
              { n: 'Enterprise', p: 'Custom', d: 'For organizations', fs: ['Everything in Pro','SSO & SAML','SLA 99.99%','Dedicated support'] },
            ].map(plan => `
            <div class="pricing-card card-flat${plan.hl ? ' pricing-hl' : ''}" style="border-radius:${r};">
              ${plan.hl ? '<span class="pricing-badge">Most popular</span>' : ''}
              <p class="meta" style="text-transform:uppercase;font-weight:600;">${plan.n}</p>
              <p class="price">${plan.p}${plan.p !== 'Custom' ? '<span class="price-unit">/mo</span>' : ''}</p>
              <p class="meta" style="margin-bottom:18px;">${plan.d}</p>
              <div class="stack" style="gap:8px;margin-bottom:18px;">
                ${plan.fs.map(f => `
                <div class="check-row"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="${plan.hl ? 'var(--primary)' : '#22c55e'}" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg><span class="meta">${f}</span></div>
                `).join('')}
              </div>
              <button class="btn ${plan.hl ? 'btn-primary' : 'btn-ghost'}" style="width:100%;justify-content:center;">${plan.hl ? 'Get started' : 'Start free'}</button>
            </div>`).join('')}
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="section cta-strip" data-od-id="closing">
        <div class="container" style="text-align:center;">
          <h2 style="font-family:${f.heading};">Ready to build something great?</h2>
          <p class="lead" style="margin-bottom:28px;">Join 10,000+ teams already shipping with ${brand}.</p>
          <div class="hero-cta">
            <button class="btn btn-primary">Start for free</button>
            <button class="btn btn-ghost">Talk to sales</button>
          </div>
        </div>
      </section>
    </main>

    <footer class="pagefoot" data-od-id="footer">
      <div class="footer-grid">
        <div class="footer-brand">
          <span class="nav-logo">${brand}</span>
          <p class="meta">The platform for teams who ship.</p>
        </div>
        ${[
          { t: 'Product', l: ['Features','Pricing','Changelog','Docs'] },
          { t: 'Company', l: ['About','Blog','Careers','Contact'] },
          { t: 'Legal', l: ['Privacy','Terms','Security'] },
        ].map(c => `
        <div><p class="footer-heading">${c.t}</p>${c.l.map(l => `<a class="meta">${l}</a>`).join('')}</div>`).join('')}
      </div>
      <div class="rule"></div>
      <p class="meta" style="text-align:center;">© 2025 ${brand}. All rights reserved.</p>
    </footer>
  </div>`
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────

function dashboardHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const brand = state.brand.brandName || 'Acme'
  const nav = ['Overview', 'Analytics', 'Users', 'Revenue', 'Reports']
  const kpis = [
    { l: 'Total Revenue', v: '$48,295', d: '+12.4%', up: true },
    { l: 'Active Users',  v: '2,840',   d: '+8.1%',  up: true },
    { l: 'Conversion',    v: '3.24%',   d: '-0.3%',  up: false },
    { l: 'Avg Session',   v: '4m 32s',  d: '+1.2%',  up: true },
  ]
  const bars = [35,48,42,65,55,82,70]
  const channels = [
    { n: 'Organic', p: 42 }, { n: 'Referral', p: 28 }, { n: 'Direct', p: 18 }, { n: 'Social', p: 12 },
  ]

  return `
  <div class="preview-page preview-dashboard" style="display:flex;height:100vh;overflow:hidden;background:var(--bg);font-family:var(--font-body);">
    ${previewMobileDrawer('dashboard', brand, [...nav, 'Settings', 'Export'])}
    <aside class="dash-sidebar">
      <div class="dash-sidebar-logo">
        <span class="logo-mark" style="background:linear-gradient(135deg,var(--primary),var(--accent));">${brand.charAt(0).toUpperCase()}</span>
        <span class="dash-sidebar-brand">${brand} HQ</span>
      </div>
      <nav class="dash-sidebar-nav">
        ${nav.map((item, i) => `
        <span class="dash-nav-item${i === 0 ? ' active' : ''}" style="border-radius:${r};">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="12" y2="17"/></svg>
          ${item}
          ${i === 2 ? '<span class="dash-badge">12</span>' : ''}
        </span>`).join('')}
      </nav>
      <div class="dash-sidebar-footer">
        <span class="dash-avatar">AJ</span>
        <div><strong>Alex Johnson</strong><span class="meta">Pro plan</span></div>
      </div>
    </aside>

    <main class="dash-main">
      <div class="dash-topbar">
        <div>
          <h1 style="font-family:var(--font-heading);font-size:20px;font-weight:700;">Good morning, Alex</h1>
          <p class="meta">Here's your overview</p>
        </div>
        ${previewMenuTrigger('dashboard')}
        <div class="dash-topbar-actions">
          <button class="btn btn-ghost" style="font-size:12px;padding:8px 14px;">Export</button>
          <button class="btn btn-primary" style="font-size:12px;padding:8px 14px;">+ New report</button>
        </div>
      </div>

      <div class="dash-kpis">
        ${kpis.map(k => `
        <div class="dash-kpi-card" style="border-radius:${r};">
          <span class="meta" style="text-transform:uppercase;letter-spacing:0.05em;font-weight:600;">${k.l}</span>
          <div class="dash-kpi-value">
            <span class="dash-kpi-num">${k.v}</span>
            <span style="font-size:12px;font-weight:600;padding:3px 8px;border-radius:6px;color:${k.up ? '#22c55e' : '#ef4444'};background:${k.up ? '#22c55e15' : '#ef444415'};">${k.d}</span>
          </div>
        </div>`).join('')}
      </div>

      <div class="dash-panels">
        <div class="card-flat" style="border-radius:${r};padding:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
            <h3>Revenue trend</h3><span class="meta">Last 7 days</span>
          </div>
          <div class="dash-chart">
            ${bars.map((h, i) => `
            <div class="dash-chart-bar" style="height:${h}%;background:${i === 5 ? 'var(--primary)' : 'color-mix(in srgb, var(--primary) 45%, transparent)'};"></div>
            `).join('')}
          </div>
          <div class="dash-chart-labels">${['M','T','W','T','F','S','S'].map(d => `<span>${d}</span>`).join('')}</div>
        </div>

        <div class="card-flat" style="border-radius:${r};padding:20px;">
          <h3 style="margin-bottom:16px;">Top channels</h3>
          ${channels.map(ch => `
          <div class="dash-channel">
            <div class="dash-channel-info"><span class="meta">${ch.n}</span><span style="font-size:12px;font-weight:600;">${ch.p}%</span></div>
            <div class="dash-channel-bar"><div style="width:${ch.p}%;background:var(--primary);"></div></div>
          </div>`).join('')}
        </div>
      </div>
    </main>
  </div>`
}

// ─── E-COMMERCE ──────────────────────────────────────────────────────────────

function ecommerceHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const brand = state.brand.brandName || 'MAISON'
  const products = [
    { n: 'Minimal Chair',  pr: '$299', op: '$349', tag: 'New' },
    { n: 'Oak Desk Lamp',  pr: '$129', op: '',      tag: 'Sale' },
    { n: 'Linen Cushion',  pr: '$79',  op: '',      tag: '' },
    { n: 'Ceramic Mug',    pr: '$42',  op: '',      tag: 'Hot' },
    { n: 'Walnut Tray',    pr: '$89',  op: '$110',  tag: '' },
    { n: 'Grid Notebook',  pr: '$24',  op: '',      tag: '' },
  ]
  const tagCls: Record<string, string> = { New: 'var(--primary)', Sale: '#ef4444', Hot: '#f59e0b' }
  const stars = (n: number) => Array.from({length:5}, (_,i) =>
    `<svg width="11" height="11" viewBox="0 0 24 24"><polygon points="12,2 15,9 22,9 16,14 18,21 12,17 6,21 8,14 2,9 9,9" fill="${i < n ? 'var(--accent)' : 'var(--border)'}"/></svg>`
  ).join('')

  return `
  <div class="preview-page preview-ecommerce" style="background:var(--bg);height:100vh;overflow:auto;font-family:var(--font-body);">
    ${previewMobileDrawer('ecommerce', brand, ['Catalog','Furniture','Lighting','Decor','About'])}
    <nav class="eco-nav">
      <span class="eco-brand">${brand}</span>
      ${previewMenuTrigger('ecommerce')}
      <div class="eco-search">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <span>Search products…</span>
      </div>
      <div class="eco-links">
        <span>Catalog</span><span>About</span>
        <span class="eco-cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.8"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span class="eco-cart-badge">3</span>
        </span>
      </div>
    </nav>

    <div class="eco-content">
      <div class="eco-header">
        <div><h2 style="font-family:var(--font-heading);font-size:18px;font-weight:700;">New Collection</h2><p class="meta">42 products · Spring 2025</p></div>
        <div class="eco-filters">
          ${['All','Furniture','Lighting','Decor'].map((c,i) => `<span class="eco-chip${i===0?' active':''}">${c}</span>`).join('')}
        </div>
      </div>
      <div class="eco-grid">
        ${products.map(prod => `
        <div class="eco-card">
          <div class="eco-card-img" style="border-radius:${r};">
            <div class="eco-card-placeholder"></div>
            ${prod.tag ? `<span class="eco-tag" style="background:${tagCls[prod.tag]||'var(--primary)'};">${prod.tag}</span>` : ''}
            <span class="eco-fav">♡</span>
          </div>
          <p style="font-size:13px;font-weight:600;">${prod.n}</p>
          <div class="eco-stars">${stars(prod.tag === 'Hot' ? 5 : 4)}</div>
          <div class="eco-price-row">
            <span class="eco-price">${prod.pr}</span>${prod.op ? `<span class="eco-old-price">${prod.op}</span>` : ''}
            <button class="eco-add-btn">+</button>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>`
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────

function authHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const brand = state.brand.brandName || 'Acme'

  return `
  <div class="preview-page preview-auth" style="background:var(--bg);height:100vh;display:flex;overflow:hidden;font-family:var(--font-body);">
    ${previewMobileDrawer('auth', 'Account', ['Sign in','Sign up','Help'])}
    <div class="auth-visual">
      <span class="auth-logo">${brand.charAt(0).toUpperCase()}</span>
      <h2 style="font-family:var(--font-heading);font-size:20px;font-weight:800;text-align:center;margin-bottom:12px;line-height:1.25;">The platform teams<br/>love to build with.</h2>
      <p style="font-size:13px;color:var(--text-muted);text-align:center;line-height:1.6;max-width:230px;">Ship faster, collaborate better, scale with confidence.</p>
      <div class="auth-avatars">
        ${['AJ','MB','SK','LT'].map((init,i) => `<span class="auth-avatar-chip" style="margin-left:${i?-6:0}px;">${init}</span>`).join('')}
        <span class="auth-avatar-more">+48</span>
      </div>
    </div>
    <div class="auth-form">
      <div style="width:100%;">
        ${previewMenuTrigger('auth')}
        <h2 style="font-family:var(--font-heading);font-size:22px;font-weight:700;margin-bottom:6px;margin-top:8px;">Welcome back</h2>
        <p class="meta" style="margin-bottom:24px;">Sign in to ${brand}</p>
        <div class="auth-fields">
          <label>Email</label>
          <input class="auth-input" style="border-radius:${r};" value="hello@example.com" readonly />
          <div class="auth-label-row"><label>Password</label><a style="font-size:12px;color:var(--primary);">Forgot?</a></div>
          <input class="auth-input" type="password" style="border-radius:${r};" value="password123" readonly />
        </div>
        <button class="btn btn-primary auth-submit">Sign in</button>
        <div class="auth-divider"><span>or continue with</span></div>
        <div class="auth-social">
          <button class="btn btn-ghost auth-social-btn">
            <svg width="14" height="14" viewBox="0 0 24 24"><path fill="var(--text-muted)" fill-opacity="0.5" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="var(--text-muted)" fill-opacity="0.3" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="var(--text-muted)" fill-opacity="0.15" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="var(--text-muted)" fill-opacity="0.4" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Google
          </button>
          <button class="btn btn-ghost auth-social-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--text-muted)" fill-opacity="0.5"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12 24 5.37 18.63 0 12 0z"/></svg>
            GitHub
          </button>
        </div>
        <p class="auth-switch">No account? <a style="color:var(--primary);font-weight:600;">Sign up free</a></p>
      </div>
    </div>
  </div>`
}

// ─── PROFILE / SETTINGS ───────────────────────────────────────────────────────

function profileHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const inputStyle = `width:100%;padding:9px 14px;border-radius:${r};border:1px solid ${p.border};background:${p.surface};color:${p.text};font-size:13px;font-family:inherit;`
  const tabs = ['Profile', 'Security', 'Notifications', 'Billing', 'Integrations']

  return `
  <div class="preview-page preview-profile" style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};">
    ${previewMobileDrawer('profile', 'Settings', tabs)}
    <div class="preview-profile-topbar" style="border-bottom:1px solid ${p.border};background:${p.surface};padding:14px 24px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z:30;">
      <h1 style="font-family:${f.heading};font-size:16px;font-weight:700;">Account Settings</h1>
      ${previewMenuTrigger('profile')}
      <button class="btn-primary" style="font-size:12px;padding:8px 16px;">Save changes</button>
    </div>

    <div class="preview-profile-layout" style="display:flex;height:calc(100% - 52px);">
      <aside class="preview-profile-nav" style="width:170px;border-right:1px solid ${p.border};padding:16px 10px;background:${p.surface};flex-shrink:0;">
        ${tabs.map((t,i) => `
        <div style="padding:9px 12px;border-radius:${r};background:${i===0?`color-mix(in srgb,${p.primary} 12%,transparent)`:'transparent'};cursor:pointer;margin-bottom:3px;font-size:13px;color:${i===0?p.text:p.textMuted};font-weight:${i===0?600:400};transition:background 0.15s;">
          ${t}
          ${i === 3 ? `<span class="badge" style="margin-left:auto;font-size:11px;padding:1px 7px;">Pro</span>` : ''}
        </div>`).join('')}
      </aside>

      <div class="preview-profile-main" style="flex:1;overflow-y:auto;padding:22px 26px;">
        <div class="card" style="margin-bottom:16px;padding:20px;">
          <div style="display:flex;align-items:center;gap:18px;margin-bottom:20px;">
            <div style="position:relative;flex-shrink:0;">
              <div style="width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,${p.primary},${p.accent});display:flex;align-items:center;justify-content:center;">
                <span style="font-family:${f.heading};font-size:22px;font-weight:700;color:${p.background};">AJ</span>
              </div>
              <div style="position:absolute;bottom:0;right:0;width:22px;height:22px;border-radius:50%;background:${p.primary};border:2px solid ${p.background};display:flex;align-items:center;justify-content:center;cursor:pointer;">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="${p.background}" stroke-width="2.5"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
              </div>
            </div>
            <div>
              <p style="font-weight:700;font-size:15px;margin-bottom:2px;">Alex Johnson</p>
              <p style="font-size:12px;color:${p.textMuted};">alex@example.com · Pro plan</p>
            </div>
          </div>
          <div class="preview-profile-fields" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div>
              <label style="display:block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:6px;">First name</label>
              <input style="${inputStyle}" value="Alex" readonly />
            </div>
            <div>
              <label style="display:block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:6px;">Last name</label>
              <input style="${inputStyle}" value="Johnson" readonly />
            </div>
            <div style="grid-column:1/-1;">
              <label style="display:block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:6px;">Bio</label>
              <textarea style="${inputStyle}resize:none;height:60px;" readonly>Product designer & developer. Building things that matter.</textarea>
            </div>
          </div>
        </div>

        <div class="card" style="border-color:color-mix(in srgb,#ef4444,var(--border));background:color-mix(in srgb,#ef4444 4%,${p.surface});">
          <h3 style="font-size:13px;font-weight:700;color:#ef4444;margin-bottom:6px;">Danger Zone</h3>
          <p style="font-size:12px;color:${p.textMuted};margin-bottom:14px;">Once you delete your account, there is no going back. Please be certain.</p>
          <button class="btn-outline" style="border-color:#ef4444;color:#ef4444;font-size:12px;padding:8px 16px;">Delete account</button>
        </div>
      </div>
    </div>
  </div>`
}

// ─── PRICING ─────────────────────────────────────────────────────────────────

function pricingHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const brand = state.brand.brandName || 'Acme'
  const plans = [
    { name: 'Starter', price: '$0', period: 'forever free',
      features: ['5 projects', '10 GB storage', 'Basic analytics', 'Email support'], highlight: false },
    { name: 'Pro', price: '$29', period: 'per month',
      features: ['Unlimited projects', '100 GB storage', 'Advanced analytics', 'Priority support', 'Custom domains'], highlight: true },
    { name: 'Team', price: '$79', period: 'per month',
      features: ['Everything in Pro', 'Team collaboration', 'SSO & SAML', 'API access', 'SLA 99.9%'], highlight: false },
  ]
  const checkSvg = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>'

  return `
  <div class="preview-page preview-pricing" style="background:${p.background};min-height:100vh;overflow:auto;padding:32px 22px;font-family:${f.body};">
    ${previewMobileDrawer('pricing', 'Plans', ['Starter', 'Pro', 'Team', 'Compare plans', 'FAQ'])}
    <div class="preview-pricing-toolbar" style="display:flex;justify-content:flex-end;max-width:660px;margin:0 auto 14px;">${previewMenuTrigger('pricing')}</div>
    <div style="text-align:center;margin-bottom:32px;">
      <div class="badge" style="margin-bottom:14px;">Simple, transparent pricing</div>
      <h1 style="font-family:${f.heading};font-size:28px;font-weight:800;line-height:1.15;margin-bottom:8px;letter-spacing:-0.02em;">
        Choose the right plan for ${brand}
      </h1>
      <p style="font-size:13px;color:${p.textMuted};margin-bottom:18px;">Start free. Upgrade when you're ready.</p>
      <div style="display:inline-flex;align-items:center;gap:12px;background:${p.surface};border:1px solid ${p.border};border-radius:99px;padding:5px 16px;">
        <span style="font-size:13px;font-weight:700;color:${p.primary};">Monthly</span>
        <div style="width:34px;height:20px;border-radius:99px;background:${p.primary};cursor:pointer;position:relative;">
          <div style="width:16px;height:16px;border-radius:50%;background:white;position:absolute;top:2px;right:2px;box-shadow:0 1px 3px rgba(0,0,0,0.2);"></div>
        </div>
        <span style="font-size:13px;color:${p.textMuted};">Yearly <span style="color:${p.primary};font-weight:700;font-size:11px;">-20%</span></span>
      </div>
    </div>

    <div class="preview-pricing-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:660px;margin:0 auto;align-items:start;">
      ${plans.map(plan => `
      <div style="border-radius:${r};border:${plan.highlight ? `2px solid ${p.primary}` : `1px solid ${p.border}`};background:${plan.highlight ? `color-mix(in srgb,${p.primary} 7%,${p.surface})` : p.surface};padding:22px 18px;position:relative;overflow:visible;">
        ${plan.highlight ? `<div style="position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:${p.primary};color:${p.background};font-size:11px;font-weight:700;padding:4px 14px;border-radius:99px;white-space:nowrap;">MOST POPULAR</div>` : ''}
        <p style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:10px;">${plan.name}</p>
        <div style="margin-bottom:16px;">
          <span style="font-family:${f.heading};font-size:32px;font-weight:800;color:${plan.highlight ? p.primary : p.text};">${plan.price}</span>
          <span style="font-size:12px;color:${p.textMuted};margin-left:4px;">${plan.period}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:18px;">
          ${plan.features.map(feat => `
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="color:${plan.highlight ? p.primary : '#22c55e'};display:flex;align-items:center;flex-shrink:0;">${checkSvg}</span>
            <span style="font-size:12px;color:${p.textMuted};">${feat}</span>
          </div>`).join('')}
        </div>
        <button class="${plan.highlight ? 'btn-primary' : 'btn-ghost'}" style="width:100%;font-size:12px;padding:10px;justify-content:center;">${plan.highlight ? 'Get started' : 'Choose plan'}</button>
      </div>`).join('')}
    </div>
  </div>`
}

// ─── BLOG ─────────────────────────────────────────────────────────────────────

function blogHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const brand = state.brand.brandName || 'The Journal'
  const posts = [
    { title: 'The future of product design in the age of AI', tag: 'Design', read: '5 min', featured: true },
    { title: 'Building scalable component libraries',          tag: 'Engineering', read: '4 min', featured: false },
    { title: 'Typography systems for modern interfaces',        tag: 'Design', read: '3 min', featured: false },
    { title: 'The state of CSS in 2025',                       tag: 'Engineering', read: '6 min', featured: false },
  ]
  const tagColors: Record<string, string> = { Design: p.primary, Engineering: p.accent }

  return `
  <div class="preview-page preview-blog" style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};">
    ${previewMobileDrawer('blog', brand, ['All', 'Design', 'Engineering', 'Product'])}
    <header class="preview-blog-header" style="border-bottom:1px solid ${p.border};background:${p.surface};padding:14px 24px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z:30;">
      <div>
        <h1 style="font-family:${f.heading};font-size:18px;font-weight:800;letter-spacing:-0.02em;">${brand}</h1>
        <p style="font-size:11px;color:${p.textMuted};margin-top:2px;">Ideas, design, and craft</p>
      </div>
      ${previewMenuTrigger('blog')}
      <div class="preview-blog-tags" style="display:flex;gap:6px;flex-wrap:wrap;">
        ${['All', 'Design', 'Engineering', 'Product'].map((tag,i) => `
        <span style="font-size:12px;padding:5px 12px;border-radius:99px;border:1px solid ${i===0?p.primary:p.border};color:${i===0?p.primary:p.textMuted};cursor:pointer;font-weight:${i===0?600:400};white-space:nowrap;">${tag}</span>`).join('')}
      </div>
    </header>

    <div style="padding:18px 24px 0;">
      <div class="card preview-blog-featured card-hover" style="display:flex;gap:18px;padding:18px;margin-bottom:16px;cursor:pointer;">
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap;">
            <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:${tagColors[posts[0].tag]};background:${tagColors[posts[0].tag]}15;padding:2px 8px;border-radius:4px;">${posts[0].tag}</span>
            <span class="badge" style="font-size:11px;">Featured</span>
            <span style="font-size:11px;color:${p.textMuted};">· ${posts[0].read} read</span>
          </div>
          <h2 style="font-family:${f.heading};font-size:18px;font-weight:700;line-height:1.3;margin-bottom:10px;">${posts[0].title}</h2>
          <p style="font-size:12px;color:${p.textMuted};line-height:1.6;margin-bottom:14px;">A deep dive into how AI tools and generative workflows are shifting the practice of product design.</p>
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,${p.primary},${p.accent});flex-shrink:0;"></div>
            <span style="font-size:12px;font-weight:600;">Sarah Kim</span>
            <span style="font-size:11px;color:${p.textMuted};">May 1, 2025</span>
          </div>
        </div>
        <div style="width:140px;height:110px;border-radius:${r};background:linear-gradient(135deg,${p.primary}28,${p.accent}22,${p.secondary}18);flex-shrink:0;overflow:hidden;"></div>
      </div>

      ${posts.slice(1).map(post => `
      <div style="display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid ${p.border};cursor:pointer;transition:background 0.15s;" class="card-hover">
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:5px;">
            <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:${tagColors[post.tag]||p.primary};background:${tagColors[post.tag]||p.primary}15;padding:2px 7px;border-radius:4px;">${post.tag}</span>
            <span style="font-size:11px;color:${p.textMuted};">· ${post.read} read</span>
          </div>
          <h3 style="font-family:${f.heading};font-size:14px;font-weight:600;line-height:1.35;">${post.title}</h3>
        </div>
        <div style="width:60px;height:50px;border-radius:calc(${r} * 0.7);background:linear-gradient(135deg,${p.primary}20,${p.accent}18);flex-shrink:0;"></div>
      </div>`).join('')}
    </div>
  </div>`
}

// ─── COMPONENT KIT ────────────────────────────────────────────────────────────

function componentsHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)

  return `
  <div class="preview-page preview-components" style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};padding:20px 22px;">
    ${previewMobileDrawer('components', 'Component Kit', ['Buttons', 'Badges & Status', 'Form Elements', 'Alert'])}
    <div class="preview-components-nav" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
      <h1 style="font-family:${f.heading};font-size:17px;font-weight:700;">Component Kit</h1>
      ${previewMenuTrigger('components')}
      <div class="badge">v2.4.0</div>
    </div>

    <div class="card" style="margin-bottom:12px;">
      <p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:${p.textMuted};margin-bottom:12px;">Buttons</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
        <button class="btn-primary" style="font-size:12px;padding:9px 16px;">Primary</button>
        <button class="btn-ghost" style="font-size:12px;padding:9px 16px;">Ghost</button>
        <button class="btn-outline" style="font-size:12px;padding:9px 16px;">Outline</button>
        <button style="padding:9px 16px;border-radius:${r};background:color-mix(in srgb,#ef4444 10%,transparent);border:1px solid #ef444440;color:#ef4444;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;">Destructive</button>
        <button style="padding:9px 16px;border-radius:${r};background:${p.border};color:${p.textMuted};font-size:12px;cursor:not-allowed;font-family:inherit;opacity:0.6;" disabled>Disabled</button>
      </div>
    </div>

    <div class="card" style="margin-bottom:12px;">
      <p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:${p.textMuted};margin-bottom:12px;">Badges &amp; Status</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
        ${[
          { label: 'Default', color: p.primary },
          { label: 'Success', color: '#22c55e' },
          { label: 'Warning', color: '#f59e0b' },
          { label: 'Error',   color: '#ef4444' },
          { label: 'Info',    color: '#0ea5e9' },
        ].map(({ label, color }) =>
          `<span style="padding:4px 12px;border-radius:99px;font-size:12px;font-weight:600;background:${color}18;color:${color};border:1px solid ${color}33;">${label}</span>`
        ).join('')}
        <span style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:600;background:#22c55e18;color:#22c55e;border:1px solid #22c55e33;">
          <span class="uif-dot uif-dot-green"></span>Online
        </span>
      </div>
    </div>

    <div class="card" style="margin-bottom:12px;">
      <p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:${p.textMuted};margin-bottom:12px;">Form Elements</p>
      <div class="preview-components-form-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;">
        <input style="padding:9px 14px;border-radius:${r};border:1px solid ${p.border};background:${p.surface};color:${p.text};font-size:13px;font-family:inherit;" placeholder="Text input" readonly />
        <input style="padding:9px 14px;border-radius:${r};border:2px solid ${p.primary};background:${p.surface};color:${p.text};font-size:13px;font-family:inherit;box-shadow:0 0 0 3px color-mix(in srgb,${p.primary} 15%,transparent);" value="Focused state" readonly />
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:38px;height:22px;border-radius:999px;background:${p.primary};cursor:pointer;position:relative;flex-shrink:0;">
            <div style="width:18px;height:18px;border-radius:50%;background:white;position:absolute;top:2px;right:2px;box-shadow:0 1px 3px rgba(0,0,0,0.2);"></div>
          </div>
          <span style="font-size:12px;">Enabled</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:38px;height:22px;border-radius:999px;background:${p.border};cursor:pointer;position:relative;flex-shrink:0;">
            <div style="width:18px;height:18px;border-radius:50%;background:white;position:absolute;top:2px;left:2px;box-shadow:0 1px 3px rgba(0,0,0,0.2);"></div>
          </div>
          <span style="font-size:12px;color:${p.textMuted};">Disabled</span>
        </div>
      </div>
    </div>

    <div class="card">
      <p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:${p.textMuted};margin-bottom:12px;">Alert</p>
      <div style="padding:12px 14px;border-radius:${r};background:${p.primary}18;border:1px solid ${p.primary}40;display:flex;align-items:flex-start;gap:10px;">
        <div style="width:18px;height:18px;border-radius:50%;background:${p.primary};margin-top:1px;flex-shrink:0;display:flex;align-items:center;justify-content:center;">
          <span style="font-size:11px;font-weight:900;color:${p.background};">!</span>
        </div>
        <div>
          <p style="font-size:12px;font-weight:600;margin-bottom:3px;">Heads up!</p>
          <p style="font-size:12px;color:${p.textMuted};line-height:1.4;">You can add components to your app using the CLI. Run <code style="font-size:11px;background:${p.border};padding:2px 6px;border-radius:4px;">pnpm dlx shadcn@latest add</code></p>
        </div>
      </div>
    </div>
  </div>`
}

// ─── Router ───────────────────────────────────────────────────────────────────

const TEMPLATES: Record<string, (state: PlaygroundState) => string> = {
  landing:    landingHTML,
  dashboard:  dashboardHTML,
  ecommerce:  ecommerceHTML,
  auth:       authHTML,
  profile:    profileHTML,
  pricing:    pricingHTML,
  blog:       blogHTML,
  components: componentsHTML,
}

export function buildPreviewHTML(state: PlaygroundState, options?: PreviewHtmlOptions): string {
  const frame = options?.deviceFrame ?? 'full'
  const frameClass = `preview-frame-${frame}`
  const compactClass = frame === 'full' ? 'preview-is-desktop' : 'preview-is-compact'
  const template = TEMPLATES[state.uiType.id] || landingHTML
  const body = template(state)

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<style>${cssClass(state, options)}</style>
</head>
<body class="${frameClass} ${compactClass}">${body}</body>
</html>`
}
