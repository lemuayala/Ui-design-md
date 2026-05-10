import type { PlaygroundState } from './prompt-generator'
import { shiftHue } from './color'
import { SPACING_DENSITY_BASE } from './parameters'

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
      background: '#0b0d12',
      surface:    '#141821',
      text:       '#f5f7fb',
      textMuted:  '#9aa3b2',
      border:     '#26303f',
    }
  }
  return {
    background: '#fafbfc',
    surface:    '#ffffff',
    text:       '#0a0c10',
    textMuted:  '#5a6373',
    border:     '#e3e7ee',
  }
}

function resolvedPalette(state: PlaygroundState) {
  const { preset, overrides, brand, live } = state
  const primary = shiftHue(
    overrides.primaryColor || brand.primaryColor || preset.palette.primary,
    live.hueShift,
  )
  const secondary = shiftHue(
    overrides.secondaryColor || brand.secondaryColor || preset.palette.secondary,
    live.hueShift,
  )
  const accent = shiftHue(
    overrides.accentColor || brand.accentColor || preset.palette.accent,
    live.hueShift,
  )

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

// ─── Preset-specific extras injected into <style> ────────────────────────────

function presetExtraCSS(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const extras: Record<string, string> = {
    glassmorphism: `
      .glass {
        background: rgba(255,255,255,0.07) !important;
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(255,255,255,0.14) !important;
      }
      .card { background: rgba(255,255,255,0.07) !important; border: 1px solid rgba(255,255,255,0.12) !important; }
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

function baseCSS(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const { preset, live, brand } = state

  // background uses the resolved background (so dark/light toggle wins
  // over the preset previewBg gradient).
  const bg = brand.darkMode === 'both' ? preset.previewBg : p.background
  const baseUnit = SPACING_DENSITY_BASE[brand.spacingDensity]

  // Density multiplier scales paddings of every section/card without
  // touching individual templates.
  const densityMult =
    brand.spacingDensity === 'compact' ? 0.78 :
    brand.spacingDensity === 'spacious' ? 1.32 :
    1

  const motionMs =
    brand.animationLevel === 'none' ? 0 :
    brand.animationLevel === 'minimal' ? 120 :
    brand.animationLevel === 'moderate' ? 240 :
    420

  // Icon library affects the visual weight of the small placeholder
  // glyphs sprinkled across the templates.
  const iconWeight =
    brand.iconLibrary === 'phosphor-react' ? 1.5 :
    brand.iconLibrary === 'heroicons'      ? 1.25 :
    1.75
  const iconStrokeColor = `color-mix(in srgb, ${p.text} 60%, transparent)`

  // When animations are disabled, kill every transition globally.
  const animationsKill =
    brand.animationLevel === 'none'
      ? `*, *::before, *::after { transition: none !important; animation: none !important; }`
      : ''

  // Rich animation level adds a fade-in and gentle hover lifts.
  const richAnimations =
    brand.animationLevel === 'rich'
      ? `
        @keyframes uiforge-fade-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        body > * { animation: uiforge-fade-in 480ms cubic-bezier(.2,.8,.2,1) both; }
        .card:hover, button:hover { transform: translateY(-2px); }
      `
      : ''

  return `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=Lora:wght@400;600;700&family=DM+Sans:wght@400;500;600;700&family=Orbitron:wght@700;900&family=Libre+Baskerville:wght@400;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html, body {
      width: 100%; height: 100%; overflow: hidden;
      background: ${bg};
      color: ${p.text};
      font-family: ${f.body};
      font-size: ${(14 * live.fontScale).toFixed(2)}px;
      line-height: ${preset.lineHeight};
      letter-spacing: ${preset.letterSpacing};
    }

    :root {
      --primary: ${p.primary};
      --secondary: ${p.secondary};
      --accent: ${p.accent};
      --bg: ${p.background};
      --surface: ${p.surface};
      --text: ${p.text};
      --text-muted: ${p.textMuted};
      --border: ${p.border};
      --radius: ${r};
      --shadow: ${preset.shadow};
      --font-heading: ${f.heading};
      --base-unit: ${baseUnit}px;
      --section-y: ${live.sectionSpacing}px;
      --surface-alpha: ${live.opacityLevel};
      --motion-ms: ${motionMs}ms;
      --density-mult: ${densityMult};
      --icon-stroke: ${iconWeight}px;
      --icon-color: ${iconStrokeColor};
    }

    h1, h2, h3, h4 { font-family: var(--font-heading); font-weight: 700; line-height: 1.2; }
    a { color: var(--primary); text-decoration: none; }
    p { color: var(--text); }

    button {
      cursor: pointer; border: none; outline: none;
      font-family: inherit; font-size: inherit;
      border-radius: var(--radius);
      transition: all var(--motion-ms) cubic-bezier(.2,.8,.2,1);
    }

    input, select, textarea {
      font-family: inherit;
      border-radius: var(--radius);
      transition: border-color var(--motion-ms);
      outline: none;
    }
    input:focus, select:focus, textarea:focus {
      border-color: var(--primary) !important;
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 22%, transparent);
    }

    .btn-primary {
      background: var(--primary);
      color: var(--bg);
      padding: calc(10px * var(--density-mult)) calc(20px * var(--density-mult));
      font-weight: 600;
      box-shadow: var(--shadow);
      border-radius: var(--radius);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }

    .btn-ghost {
      background: transparent;
      color: var(--text);
      padding: calc(10px * var(--density-mult)) calc(20px * var(--density-mult));
      font-weight: 500;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn-ghost:hover { background: color-mix(in srgb, var(--text) 8%, transparent); }

    .card {
      background: color-mix(in srgb, var(--surface) calc(var(--surface-alpha) * 100%), transparent);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: calc(18px * var(--density-mult)) !important;
      box-shadow: var(--shadow);
      transition: transform var(--motion-ms) cubic-bezier(.2,.8,.2,1),
                  box-shadow var(--motion-ms) cubic-bezier(.2,.8,.2,1),
                  border-color var(--motion-ms);
    }

    /* Section spacing slider applies vertical rhythm across every wide
       section in templates. */
    section {
      padding-top: var(--section-y) !important;
      padding-bottom: var(--section-y) !important;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      background: color-mix(in srgb, var(--primary) 15%, transparent);
      color: var(--primary);
      border: 1px solid color-mix(in srgb, var(--primary) 30%, transparent);
    }

    .tag {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    /* Mock icons used in placeholders: respect chosen library weight */
    .ui-icon {
      width: 1em;
      height: 1em;
      display: inline-block;
      border: var(--icon-stroke) solid var(--icon-color);
      border-radius: 3px;
      ${brand.iconLibrary === 'heroicons' ? 'background: var(--icon-color); border-color: transparent;' : ''}
    }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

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
  const isGlass = state.preset.id === 'glassmorphism'
  const cardClass = isGlass ? 'card glass' : 'card'

  return `
  <div style="height:100vh;overflow-y:auto;background:${p.background};">
    <!-- Nav -->
    <nav style="position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;padding:12px 28px;background:${isGlass ? 'rgba(255,255,255,0.05)' : p.surface};backdrop-filter:${isGlass ? 'blur(16px)' : 'none'};border-bottom:1px solid ${p.border};">
      <div style="display:flex;align-items:center;gap:9px;">
        <div style="width:30px;height:30px;border-radius:8px;background:${p.primary};display:flex;align-items:center;justify-content:center;">
          <div style="width:14px;height:14px;background:${p.background};border-radius:3px;opacity:0.9;"></div>
        </div>
        <span style="font-family:${f.heading};font-weight:700;font-size:15px;letter-spacing:-0.02em;">Acme</span>
      </div>
      <div style="display:flex;align-items:center;gap:22px;">
        <span style="font-size:12px;color:${p.textMuted};cursor:pointer;">Product</span>
        <span style="font-size:12px;color:${p.textMuted};cursor:pointer;">Pricing</span>
        <span style="font-size:12px;color:${p.textMuted};cursor:pointer;">Blog</span>
        <span style="font-size:12px;color:${p.textMuted};cursor:pointer;">Docs</span>
        <button class="btn-ghost" style="font-size:11px;padding:6px 14px;">Log in</button>
        <button class="btn-primary" style="font-size:11px;padding:6px 14px;">Get started</button>
      </div>
    </nav>

    <!-- Hero -->
    <section style="text-align:center;padding:60px 28px 44px;">
      <div class="badge" style="margin-bottom:18px;">
        <span style="width:6px;height:6px;border-radius:50%;background:${p.primary};display:inline-block;margin-right:5px;"></span>
        Launching v2.0 — What's new
      </div>
      <h1 style="font-family:${f.heading};font-size:clamp(30px,5vw,52px);font-weight:800;line-height:1.1;max-width:640px;margin:0 auto 18px;letter-spacing:-0.03em;">
        Build&nbsp;stunning&nbsp;UIs<br/>
        <span style="color:${p.primary};">10&times; faster</span>
      </h1>
      <p style="color:${p.textMuted};font-size:14px;line-height:1.65;max-width:420px;margin:0 auto 28px;">
        The design-to-code platform built for modern teams. Ship pixel-perfect interfaces without the overhead.
      </p>
      <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:44px;">
        <button class="btn-primary" style="font-size:13px;padding:11px 22px;">Start for free</button>
        <button class="btn-ghost" style="font-size:13px;padding:11px 22px;">Watch demo</button>
      </div>
      <!-- Hero image placeholder -->
      <div style="max-width:680px;margin:0 auto;border-radius:${r};border:1px solid ${p.border};background:${isGlass ? 'rgba(255,255,255,0.04)' : p.surface};padding:16px;box-shadow:${state.preset.shadow};">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px;">
          <div style="width:10px;height:10px;border-radius:50%;background:#ff5f57;"></div>
          <div style="width:10px;height:10px;border-radius:50%;background:#febc2e;"></div>
          <div style="width:10px;height:10px;border-radius:50%;background:#28c840;"></div>
          <div style="flex:1;height:14px;border-radius:4px;background:${p.border};margin-left:8px;"></div>
        </div>
        <div style="height:120px;border-radius:${r};background:linear-gradient(135deg,${p.primary}22,${p.accent}22);display:flex;align-items:center;justify-content:center;">
          <span style="font-family:${f.heading};font-size:13px;color:${p.textMuted};">Your product preview</span>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section style="padding:0 28px 36px;">
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">
        ${[
          { icon: '⚡', title: 'Blazing fast', desc: 'Sub-second builds with incremental compilation and smart caching baked in.' },
          { icon: '🎨', title: 'Design-first', desc: 'Import from Figma, export clean code. Zero design-developer friction.' },
          { icon: '🔒', title: 'Enterprise-ready', desc: 'SOC 2 certified. SSO, audit logs, and role-based access out of the box.' },
        ].map(({ icon, title, desc }) => `
        <div class="${cardClass}">
          <div style="font-size:22px;margin-bottom:10px;">${icon}</div>
          <h3 style="font-family:${f.heading};font-size:13px;font-weight:700;margin-bottom:6px;">${title}</h3>
          <p style="font-size:11px;color:${p.textMuted};line-height:1.55;">${desc}</p>
        </div>`).join('')}
      </div>
    </section>

    <!-- Social proof -->
    <section style="padding:0 28px 40px;text-align:center;">
      <p style="font-size:11px;color:${p.textMuted};margin-bottom:14px;text-transform:uppercase;letter-spacing:0.08em;">Trusted by teams at</p>
      <div style="display:flex;align-items:center;justify-content:center;gap:24px;flex-wrap:wrap;">
        ${['Stripe', 'Linear', 'Vercel', 'Notion', 'Figma'].map(name => `
        <span style="font-family:${f.heading};font-size:13px;font-weight:700;color:${p.textMuted};opacity:0.5;">${name}</span>`).join('')}
      </div>
    </section>
  </div>`
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────

function dashboardHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const metrics = [
    { label: 'Total Revenue', value: '$48,295', delta: '+12.4%', up: true },
    { label: 'Active Users',  value: '2,840',   delta: '+8.1%',  up: true },
    { label: 'Conversion',    value: '3.24%',   delta: '-0.3%',  up: false },
    { label: 'Avg. Session',  value: '4m 32s',  delta: '+1.2%',  up: true },
  ]
  const nav = ['Overview', 'Analytics', 'Users', 'Revenue', 'Reports', 'Settings']

  return `
  <div style="display:flex;height:100vh;overflow:hidden;background:${p.background};">
    <!-- Sidebar -->
    <aside style="width:186px;background:${p.surface};border-right:1px solid ${p.border};display:flex;flex-direction:column;flex-shrink:0;">
      <div style="padding:16px;border-bottom:1px solid ${p.border};">
        <div style="display:flex;align-items:center;gap:8px;">
          <div style="width:28px;height:28px;border-radius:7px;background:${p.primary};display:flex;align-items:center;justify-content:center;">
            <div style="width:12px;height:12px;background:${p.background};border-radius:2px;opacity:0.9;"></div>
          </div>
          <span style="font-family:${f.heading};font-weight:700;font-size:13px;">Acme&nbsp;HQ</span>
        </div>
      </div>

      <nav style="flex:1;padding:12px 8px;display:flex;flex-direction:column;gap:2px;">
        <p style="font-size:9px;font-weight:600;text-transform:uppercase;letter-spacing:0.1em;color:${p.textMuted};padding:4px 8px 6px;">Workspace</p>
        ${nav.map((item, i) => `
        <div style="display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:${r};background:${i === 0 ? `color-mix(in srgb, ${p.primary} 14%, transparent)` : 'transparent'};cursor:pointer;transition:background 0.1s;">
          <div style="width:14px;height:14px;border-radius:3px;background:${i === 0 ? p.primary : p.textMuted};opacity:${i === 0 ? 0.95 : 0.4};flex-shrink:0;"></div>
          <span style="font-size:12px;color:${i === 0 ? p.text : p.textMuted};font-weight:${i === 0 ? 600 : 400};">${item}</span>
          ${i === 2 ? `<span style="margin-left:auto;font-size:9px;font-weight:700;background:${p.primary};color:${p.background};border-radius:99px;padding:1px 6px;">12</span>` : ''}
        </div>`).join('')}
      </nav>

      <div style="padding:12px;border-top:1px solid ${p.border};">
        <div style="display:flex;align-items:center;gap:8px;">
          <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,${p.primary},${p.accent});display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <span style="font-family:${f.heading};font-size:11px;font-weight:700;color:${p.background};">AJ</span>
          </div>
          <div style="min-width:0;">
            <p style="font-size:11px;font-weight:600;truncate;">Alex Johnson</p>
            <p style="font-size:10px;color:${p.textMuted};truncate;">Pro plan</p>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main -->
    <main style="flex:1;overflow-y:auto;padding:20px 22px;min-width:0;">
      <!-- Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <div>
          <h1 style="font-family:${f.heading};font-size:18px;font-weight:700;margin-bottom:3px;">Good&nbsp;morning,&nbsp;Alex</h1>
          <p style="font-size:11px;color:${p.textMuted};">Sunday, May 4 &nbsp;·&nbsp; Here's your overview</p>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn-ghost" style="font-size:11px;padding:7px 13px;">Export</button>
          <button class="btn-primary" style="font-size:11px;padding:7px 13px;">+ New report</button>
        </div>
      </div>

      <!-- KPI grid -->
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:11px;margin-bottom:16px;">
        ${metrics.map(m => `
        <div class="card" style="padding:14px;">
          <p style="font-size:9px;color:${p.textMuted};text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;">${m.label}</p>
          <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:4px;">
            <span style="font-family:${f.heading};font-size:20px;font-weight:700;">${m.value}</span>
            <span style="font-size:10px;font-weight:600;color:${m.up ? '#22c55e' : '#ef4444'};background:${m.up ? '#22c55e1a' : '#ef44441a'};padding:2px 6px;border-radius:4px;white-space:nowrap;">${m.delta}</span>
          </div>
        </div>`).join('')}
      </div>

      <!-- Chart + recent -->
      <div style="display:grid;grid-template-columns:2fr 1fr;gap:11px;">
        <div class="card" style="padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <h3 style="font-family:${f.heading};font-size:13px;font-weight:600;">Revenue trend</h3>
            <span style="font-size:10px;color:${p.textMuted};">Last 7 days</span>
          </div>
          <div style="display:flex;align-items:flex-end;gap:5px;height:72px;">
            ${[28,45,38,62,55,80,68].map((h, i) => `
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;">
              <div style="width:100%;background:${i === 5 ? p.primary : `color-mix(in srgb, ${p.primary} 38%, transparent)`};border-radius:3px 3px 0 0;height:${h}%;transition:height 0.3s;"></div>
            </div>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:4px;">
            ${['M','T','W','T','F','S','S'].map(d => `<span style="flex:1;text-align:center;font-size:9px;color:${p.textMuted};">${d}</span>`).join('')}
          </div>
        </div>

        <div class="card" style="padding:16px;">
          <h3 style="font-family:${f.heading};font-size:13px;font-weight:600;margin-bottom:12px;">Top channels</h3>
          ${[
            { name: 'Organic', pct: 42 },
            { name: 'Referral', pct: 28 },
            { name: 'Direct', pct: 18 },
            { name: 'Social', pct: 12 },
          ].map(ch => `
          <div style="margin-bottom:9px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:3px;">
              <span style="font-size:10px;color:${p.textMuted};">${ch.name}</span>
              <span style="font-size:10px;font-weight:600;">${ch.pct}%</span>
            </div>
            <div style="height:4px;border-radius:99px;background:${p.border};overflow:hidden;">
              <div style="height:100%;width:${ch.pct}%;background:${p.primary};border-radius:99px;"></div>
            </div>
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
  const products = [
    { name: 'Minimal Chair',  price: '$299', originalPrice: '$349', tag: 'New',  stars: 5 },
    { name: 'Oak Desk Lamp',  price: '$129', originalPrice: '',      tag: 'Sale', stars: 4 },
    { name: 'Linen Cushion',  price: '$79',  originalPrice: '',      tag: '',     stars: 4 },
    { name: 'Ceramic Mug',    price: '$42',  originalPrice: '',      tag: 'Hot',  stars: 5 },
    { name: 'Walnut Tray',    price: '$89',  originalPrice: '$110',  tag: '',     stars: 4 },
    { name: 'Grid Notebook',  price: '$24',  originalPrice: '',      tag: '',     stars: 5 },
  ]
  const tagColors: Record<string, string> = { New: p.primary, Sale: '#ef4444', Hot: '#f59e0b' }

  return `
  <div style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};">
    <nav style="display:flex;align-items:center;justify-content:space-between;padding:13px 20px;border-bottom:1px solid ${p.border};background:${p.surface};position:sticky;top:0;z-index:10;">
      <span style="font-family:${f.heading};font-weight:800;font-size:15px;letter-spacing:-0.03em;">MAISON</span>
      <div style="display:flex;align-items:center;gap:6px;background:${p.border}40;border-radius:${r};padding:6px 10px;flex:0 1 200px;">
        <div style="width:12px;height:12px;border-radius:50%;border:1.5px solid ${p.textMuted};"></div>
        <span style="font-size:11px;color:${p.textMuted};">Search products…</span>
      </div>
      <div style="display:flex;align-items:center;gap:18px;">
        <span style="font-size:12px;color:${p.textMuted};cursor:pointer;">Catalog</span>
        <span style="font-size:12px;color:${p.textMuted};cursor:pointer;">About</span>
        <div style="position:relative;cursor:pointer;">
          <div style="width:24px;height:22px;background:${p.border};border-radius:3px;"></div>
          <span style="position:absolute;top:-5px;right:-5px;min-width:14px;height:14px;border-radius:99px;background:${p.primary};font-size:8px;display:flex;align-items:center;justify-content:center;color:${p.background};font-weight:700;padding:0 3px;">3</span>
        </div>
      </div>
    </nav>

    <div style="padding:16px 20px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
        <div>
          <h2 style="font-family:${f.heading};font-size:15px;font-weight:700;">New Collection</h2>
          <p style="font-size:10px;color:${p.textMuted};margin-top:2px;">42 products · Spring 2025</p>
        </div>
        <div style="display:flex;gap:8px;">
          <div style="display:flex;gap:4px;">
            ${['All','Furniture','Lighting','Decor'].map((c,i) => `<span style="font-size:10px;padding:4px 9px;border-radius:99px;cursor:pointer;border:1px solid ${i===0?p.primary:p.border};color:${i===0?p.primary:p.textMuted};">${c}</span>`).join('')}
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
        ${products.map(prod => `
        <div style="cursor:pointer;">
          <div style="border-radius:${r};background:color-mix(in srgb, ${p.primary} 8%, ${p.surface});height:130px;position:relative;margin-bottom:9px;display:flex;align-items:center;justify-content:center;overflow:hidden;">
            <div style="width:56px;height:56px;border-radius:${r};background:linear-gradient(135deg,${p.primary}44,${p.accent}33);"></div>
            ${prod.tag ? `<span style="position:absolute;top:8px;left:8px;padding:2px 7px;border-radius:4px;background:${tagColors[prod.tag]||p.primary};color:${p.background};font-size:8px;font-weight:700;">${prod.tag}</span>` : ''}
            <div style="position:absolute;top:8px;right:8px;width:24px;height:24px;border-radius:50%;background:${p.background};border:1px solid ${p.border};display:flex;align-items:center;justify-content:center;font-size:12px;">♡</div>
          </div>
          <p style="font-size:12px;font-weight:600;margin-bottom:3px;">${prod.name}</p>
          <div style="display:flex;align-items:center;gap:2px;margin-bottom:6px;">
            ${'★'.repeat(prod.stars).split('').map(() => `<span style="font-size:9px;color:${p.accent};">★</span>`).join('')}
            ${'☆'.repeat(5-prod.stars).split('').map(() => `<span style="font-size:9px;color:${p.border};">★</span>`).join('')}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:5px;">
              <span style="font-size:13px;font-weight:700;color:${p.primary};">${prod.price}</span>
              ${prod.originalPrice ? `<span style="font-size:10px;color:${p.textMuted};text-decoration:line-through;">${prod.originalPrice}</span>` : ''}
            </div>
            <button style="width:26px;height:26px;border-radius:50%;background:${p.primary};border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:${p.background};font-size:15px;font-weight:700;flex-shrink:0;">+</button>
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
  const inputStyle = `width:100%;padding:10px 12px;border-radius:${r};border:1px solid ${p.border};background:${p.surface};color:${p.text};font-size:12px;font-family:inherit;`

  return `
  <div style="background:${p.background};height:100vh;display:flex;overflow:hidden;">
    <!-- Decorative left side (desktop) -->
    <div style="flex:1;background:linear-gradient(145deg,${p.primary}22 0%,${p.accent}18 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;border-right:1px solid ${p.border};">
      <div style="width:48px;height:48px;border-radius:14px;background:${p.primary};margin-bottom:18px;display:flex;align-items:center;justify-content:center;">
        <div style="width:22px;height:22px;background:${p.background};border-radius:5px;opacity:0.9;"></div>
      </div>
      <h2 style="font-family:${f.heading};font-size:19px;font-weight:800;text-align:center;margin-bottom:10px;line-height:1.25;">The platform teams<br/>love to build with.</h2>
      <p style="font-size:12px;color:${p.textMuted};text-align:center;line-height:1.6;max-width:220px;">Ship faster, collaborate better, and scale with confidence.</p>
      <div style="display:flex;gap:-6px;margin-top:22px;">
        ${['AJ','MB','SK','LT'].map((init,i) => `<div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,${p.primary},${p.accent});border:2px solid ${p.background};margin-left:${i?'-8px':0};display:flex;align-items:center;justify-content:center;"><span style="font-size:9px;font-weight:700;color:${p.background};">${init}</span></div>`).join('')}
        <div style="width:28px;height:28px;border-radius:50%;background:${p.border};border:2px solid ${p.background};margin-left:-8px;display:flex;align-items:center;justify-content:center;"><span style="font-size:9px;color:${p.textMuted};">+48</span></div>
      </div>
    </div>

    <!-- Form -->
    <div style="width:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;background:${p.background};">
      <div style="width:100%;">
        <h2 style="font-family:${f.heading};font-size:20px;font-weight:700;margin-bottom:4px;">Welcome back</h2>
        <p style="font-size:12px;color:${p.textMuted};margin-bottom:22px;">Sign in to your account</p>

        <div style="display:flex;flex-direction:column;gap:11px;margin-bottom:14px;">
          <div>
            <label style="display:block;font-size:11px;font-weight:600;margin-bottom:5px;color:${p.text};">Email</label>
            <input style="${inputStyle}" value="hello@example.com" readonly />
          </div>
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px;">
              <label style="font-size:11px;font-weight:600;color:${p.text};">Password</label>
              <a href="#" style="font-size:10px;color:${p.primary};">Forgot?</a>
            </div>
            <input type="password" style="${inputStyle}" value="password123" readonly />
          </div>
        </div>

        <button class="btn-primary" style="width:100%;font-size:12px;padding:11px;justify-content:center;">Sign in</button>

        <div style="display:flex;align-items:center;gap:8px;margin:14px 0;">
          <div style="flex:1;height:1px;background:${p.border};"></div>
          <span style="font-size:10px;color:${p.textMuted};">or continue with</span>
          <div style="flex:1;height:1px;background:${p.border};"></div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button class="btn-ghost" style="font-size:11px;padding:8px;justify-content:center;gap:5px;">
            <div style="width:13px;height:13px;border-radius:50%;background:${p.textMuted};opacity:0.5;"></div>Google
          </button>
          <button class="btn-ghost" style="font-size:11px;padding:8px;justify-content:center;gap:5px;">
            <div style="width:13px;height:13px;border-radius:2px;background:${p.textMuted};opacity:0.5;"></div>GitHub
          </button>
        </div>

        <p style="text-align:center;font-size:11px;color:${p.textMuted};margin-top:16px;">
          No account? <a href="#" style="color:${p.primary};font-weight:600;">Sign up free</a>
        </p>
      </div>
    </div>
  </div>`
}

// ─── PROFILE / SETTINGS ───────────────────────────────────────────────────────

function profileHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const inputStyle = `width:100%;padding:8px 12px;border-radius:${r};border:1px solid ${p.border};background:${p.surface};color:${p.text};font-size:12px;font-family:inherit;`
  const tabs = ['Profile', 'Security', 'Notifications', 'Billing', 'Integrations']

  return `
  <div style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};">
    <!-- Top bar -->
    <div style="border-bottom:1px solid ${p.border};background:${p.surface};padding:12px 24px;display:flex;align-items:center;justify-content:space-between;">
      <h1 style="font-family:${f.heading};font-size:15px;font-weight:700;">Account Settings</h1>
      <button class="btn-primary" style="font-size:11px;padding:7px 14px;">Save changes</button>
    </div>

    <div style="display:flex;height:calc(100% - 49px);">
      <!-- Settings nav -->
      <aside style="width:160px;border-right:1px solid ${p.border};padding:14px 8px;background:${p.surface};flex-shrink:0;">
        ${tabs.map((t,i) => `
        <div style="padding:7px 10px;border-radius:${r};background:${i===0?`color-mix(in srgb,${p.primary} 12%,transparent)`:'transparent'};cursor:pointer;margin-bottom:2px;">
          <span style="font-size:12px;color:${i===0?p.text:p.textMuted};font-weight:${i===0?600:400};">${t}</span>
        </div>`).join('')}
      </aside>

      <!-- Content -->
      <div style="flex:1;overflow-y:auto;padding:20px 24px;">
        <!-- Avatar section -->
        <div class="card" style="margin-bottom:14px;padding:18px;">
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:18px;">
            <div style="position:relative;">
              <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,${p.primary},${p.accent});display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <span style="font-family:${f.heading};font-size:20px;font-weight:700;color:${p.background};">AJ</span>
              </div>
              <div style="position:absolute;bottom:0;right:0;width:18px;height:18px;border-radius:50%;background:${p.primary};border:2px solid ${p.background};display:flex;align-items:center;justify-content:center;cursor:pointer;">
                <div style="width:8px;height:8px;background:${p.background};border-radius:1px;"></div>
              </div>
            </div>
            <div>
              <p style="font-weight:700;font-size:14px;margin-bottom:2px;">Alex Johnson</p>
              <p style="font-size:11px;color:${p.textMuted};">alex@example.com · Pro plan</p>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label style="display:block;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:5px;">First name</label>
              <input style="${inputStyle}" value="Alex" readonly />
            </div>
            <div>
              <label style="display:block;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:5px;">Last name</label>
              <input style="${inputStyle}" value="Johnson" readonly />
            </div>
            <div style="grid-column:1/-1;">
              <label style="display:block;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:5px;">Bio</label>
              <textarea style="${inputStyle}resize:none;height:56px;" readonly>Product designer & developer. Building things that matter.</textarea>
            </div>
          </div>
        </div>

        <!-- Danger zone -->
        <div class="card" style="border-color:#ef444433;background:color-mix(in srgb,#ef4444 4%,${p.surface});">
          <h3 style="font-size:12px;font-weight:700;color:#ef4444;margin-bottom:5px;">Danger Zone</h3>
          <p style="font-size:11px;color:${p.textMuted};margin-bottom:12px;">Once you delete your account, there is no going back. Please be certain.</p>
          <button style="padding:7px 14px;border-radius:${r};background:transparent;border:1px solid #ef4444;color:#ef4444;font-size:11px;font-weight:600;cursor:pointer;">Delete account</button>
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
  const plans = [
    {
      name: 'Starter', price: '$0', period: 'forever free',
      features: ['5 projects', '10 GB storage', 'Basic analytics', 'Email support'],
      highlight: false,
    },
    {
      name: 'Pro', price: '$29', period: 'per month',
      features: ['Unlimited projects', '100 GB storage', 'Advanced analytics', 'Priority support', 'Custom domains'],
      highlight: true,
    },
    {
      name: 'Team', price: '$79', period: 'per month',
      features: ['Everything in Pro', 'Team collaboration', 'SSO & SAML', 'API access', 'SLA 99.9%'],
      highlight: false,
    },
  ]

  return `
  <div style="background:${p.background};min-height:100vh;overflow:auto;padding:28px 20px;font-family:${f.body};">
    <div style="text-align:center;margin-bottom:28px;">
      <div class="badge" style="margin-bottom:12px;">Simple, transparent pricing</div>
      <h1 style="font-family:${f.heading};font-size:26px;font-weight:800;line-height:1.15;margin-bottom:8px;letter-spacing:-0.02em;">
        Choose the right plan
      </h1>
      <p style="font-size:12px;color:${p.textMuted};margin-bottom:16px;">Start free. Upgrade when you're ready.</p>

      <!-- Toggle -->
      <div style="display:inline-flex;align-items:center;gap:10px;background:${p.surface};border:1px solid ${p.border};border-radius:99px;padding:4px 14px;">
        <span style="font-size:12px;font-weight:600;color:${p.primary};">Monthly</span>
        <div style="width:32px;height:18px;border-radius:99px;background:${p.primary};cursor:pointer;position:relative;">
          <div style="width:14px;height:14px;border-radius:50%;background:white;position:absolute;top:2px;right:2px;"></div>
        </div>
        <span style="font-size:12px;color:${p.textMuted};">Yearly <span style="color:${p.primary};font-weight:700;font-size:10px;margin-left:2px;">-20%</span></span>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:620px;margin:0 auto;">
      ${plans.map(plan => `
      <div style="border-radius:${r};border:${plan.highlight ? `2px solid ${p.primary}` : `1px solid ${p.border}`};background:${plan.highlight ? `color-mix(in srgb,${p.primary} 7%,${p.surface})` : p.surface};padding:18px;position:relative;">
        ${plan.highlight ? `
        <div style="position:absolute;top:-11px;left:50%;transform:translateX(-50%);background:${p.primary};color:${p.background};font-size:9px;font-weight:700;padding:3px 12px;border-radius:99px;white-space:nowrap;">MOST POPULAR</div>` : ''}
        <p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:8px;">${plan.name}</p>
        <div style="margin-bottom:14px;">
          <span style="font-family:${f.heading};font-size:28px;font-weight:800;color:${plan.highlight ? p.primary : p.text};">${plan.price}</span>
          <span style="font-size:10px;color:${p.textMuted};margin-left:4px;">/${plan.period}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:7px;margin-bottom:16px;">
          ${plan.features.map(feat => `
          <div style="display:flex;align-items:center;gap:7px;">
            <div style="width:13px;height:13px;border-radius:50%;background:${plan.highlight ? p.primary : p.border};flex-shrink:0;display:flex;align-items:center;justify-content:center;">
              <div style="width:5px;height:5px;border-radius:50%;background:${plan.highlight ? p.background : p.textMuted};"></div>
            </div>
            <span style="font-size:10px;color:${p.textMuted};">${feat}</span>
          </div>`).join('')}
        </div>
        <button style="width:100%;padding:9px;border-radius:${r};border:${plan.highlight ? 'none' : `1px solid ${p.border}`};background:${plan.highlight ? p.primary : 'transparent'};color:${plan.highlight ? p.background : p.text};font-size:11px;font-weight:600;cursor:pointer;font-family:inherit;">${plan.highlight ? 'Get started' : 'Choose plan'}</button>
      </div>`).join('')}
    </div>
  </div>`
}

// ─── BLOG ─────────────────────────────────────────────────────────────────────

function blogHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const posts = [
    { title: 'The future of product design in the age of AI', tag: 'Design',      read: '5 min', featured: true  },
    { title: 'Building scalable component libraries',          tag: 'Engineering', read: '4 min', featured: false },
    { title: 'Typography systems for modern interfaces',        tag: 'Design',      read: '3 min', featured: false },
    { title: 'The state of CSS in 2025',                       tag: 'Engineering', read: '6 min', featured: false },
  ]
  const tagColors: Record<string, string> = { Design: p.primary, Engineering: p.accent }

  return `
  <div style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};">
    <header style="border-bottom:1px solid ${p.border};background:${p.surface};padding:12px 22px;display:flex;align-items:center;justify-content:space-between;">
      <div>
        <h1 style="font-family:${f.heading};font-size:17px;font-weight:800;letter-spacing:-0.02em;">The Journal</h1>
        <p style="font-size:10px;color:${p.textMuted};margin-top:1px;">Ideas, design, and craft</p>
      </div>
      <div style="display:flex;gap:6px;">
        ${['All', 'Design', 'Engineering', 'Product'].map((tag,i) => `
        <span style="font-size:10px;padding:4px 10px;border-radius:99px;border:1px solid ${i===0?p.primary:p.border};color:${i===0?p.primary:p.textMuted};cursor:pointer;font-weight:${i===0?600:400};">${tag}</span>`).join('')}
      </div>
    </header>

    <!-- Featured -->
    <div style="padding:16px 22px 0;">
      <div class="card" style="display:flex;gap:16px;padding:16px;margin-bottom:14px;cursor:pointer;">
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:7px;">
            <span style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:${tagColors[posts[0].tag]};">${posts[0].tag}</span>
            <span style="font-size:9px;color:${p.textMuted};">Featured</span>
            <span style="font-size:9px;color:${p.textMuted};">· ${posts[0].read} read</span>
          </div>
          <h2 style="font-family:${f.heading};font-size:17px;font-weight:700;line-height:1.3;margin-bottom:8px;">${posts[0].title}</h2>
          <p style="font-size:11px;color:${p.textMuted};line-height:1.55;margin-bottom:12px;">A deep dive into how AI tools and generative workflows are shifting the practice of product design and what it means for the next generation of designers.</p>
          <div style="display:flex;align-items:center;gap:8px;">
            <div style="width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,${p.primary},${p.accent});"></div>
            <span style="font-size:11px;font-weight:600;">Sarah Kim</span>
            <span style="font-size:10px;color:${p.textMuted};">May 1, 2025</span>
          </div>
        </div>
        <div style="width:110px;height:90px;border-radius:${r};background:linear-gradient(135deg,${p.primary}33,${p.accent}33);flex-shrink:0;"></div>
      </div>

      <!-- Article list -->
      ${posts.slice(1).map(post => `
      <div style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid ${p.border};cursor:pointer;">
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
            <span style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:${tagColors[post.tag]||p.primary};">${post.tag}</span>
            <span style="font-size:9px;color:${p.textMuted};">· ${post.read} read</span>
          </div>
          <h3 style="font-family:${f.heading};font-size:13px;font-weight:600;line-height:1.35;">${post.title}</h3>
        </div>
        <div style="width:52px;height:44px;border-radius:${r};background:linear-gradient(135deg,${p.primary}22,${p.accent}22);flex-shrink:0;"></div>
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
  <div style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};padding:18px 20px;">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
      <h1 style="font-family:${f.heading};font-size:16px;font-weight:700;">Component Kit</h1>
      <div class="badge">v2.4.0</div>
    </div>

    <!-- Buttons -->
    <div class="card" style="margin-bottom:11px;">
      <p style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:${p.textMuted};margin-bottom:10px;">Buttons</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
        <button class="btn-primary" style="font-size:12px;padding:8px 15px;">Primary</button>
        <button class="btn-ghost" style="font-size:12px;padding:8px 15px;">Ghost</button>
        <button style="padding:8px 15px;border-radius:${r};background:transparent;border:1px solid ${p.primary};color:${p.primary};font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;">Outline</button>
        <button style="padding:8px 15px;border-radius:${r};background:#ef444418;border:1px solid #ef444440;color:#ef4444;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;">Destructive</button>
        <button style="padding:8px 15px;border-radius:${r};background:${p.border};color:${p.textMuted};font-size:12px;cursor:not-allowed;font-family:inherit;opacity:0.5;" disabled>Disabled</button>
      </div>
    </div>

    <!-- Badges + chips -->
    <div class="card" style="margin-bottom:11px;">
      <p style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:${p.textMuted};margin-bottom:10px;">Badges &amp; Status</p>
      <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
        ${[
          { label: 'Default',  color: p.primary  },
          { label: 'Success',  color: '#22c55e'  },
          { label: 'Warning',  color: '#f59e0b'  },
          { label: 'Error',    color: '#ef4444'  },
          { label: 'Info',     color: '#0ea5e9'  },
        ].map(({ label, color }) =>
          `<span style="padding:3px 10px;border-radius:99px;font-size:10px;font-weight:600;background:${color}1a;color:${color};border:1px solid ${color}33;">${label}</span>`
        ).join('')}
        <span style="display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:99px;font-size:10px;font-weight:600;background:#22c55e1a;color:#22c55e;border:1px solid #22c55e33;">
          <span style="width:6px;height:6px;border-radius:50%;background:#22c55e;"></span>Online
        </span>
      </div>
    </div>

    <!-- Form elements -->
    <div class="card" style="margin-bottom:11px;">
      <p style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:${p.textMuted};margin-bottom:10px;">Form Elements</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center;">
        <input style="padding:8px 12px;border-radius:${r};border:1px solid ${p.border};background:${p.surface};color:${p.text};font-size:12px;font-family:inherit;" placeholder="Text input" readonly />
        <input style="padding:8px 12px;border-radius:${r};border:2px solid ${p.primary};background:${p.surface};color:${p.text};font-size:12px;font-family:inherit;box-shadow:0 0 0 3px color-mix(in srgb,${p.primary} 15%,transparent);" value="Focused state" readonly />
        <div style="display:flex;align-items:center;gap:8px;">
          <div style="width:36px;height:20px;border-radius:999px;background:${p.primary};cursor:pointer;position:relative;flex-shrink:0;">
            <div style="width:16px;height:16px;border-radius:50%;background:white;position:absolute;top:2px;right:2px;box-shadow:0 1px 3px rgba(0,0,0,0.2);"></div>
          </div>
          <span style="font-size:11px;">Enabled</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <div style="width:36px;height:20px;border-radius:999px;background:${p.border};cursor:pointer;position:relative;flex-shrink:0;">
            <div style="width:16px;height:16px;border-radius:50%;background:white;position:absolute;top:2px;left:2px;box-shadow:0 1px 3px rgba(0,0,0,0.2);"></div>
          </div>
          <span style="font-size:11px;color:${p.textMuted};">Disabled</span>
        </div>
      </div>
    </div>

    <!-- Alert -->
    <div class="card">
      <p style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:${p.textMuted};margin-bottom:10px;">Alert</p>
      <div style="padding:10px 12px;border-radius:${r};background:${p.primary}18;border:1px solid ${p.primary}33;display:flex;align-items:flex-start;gap:8px;">
        <div style="width:16px;height:16px;border-radius:50%;background:${p.primary};margin-top:1px;flex-shrink:0;display:flex;align-items:center;justify-content:center;">
          <span style="font-size:9px;font-weight:900;color:${p.background};">i</span>
        </div>
        <div>
          <p style="font-size:12px;font-weight:600;margin-bottom:2px;">Heads up!</p>
          <p style="font-size:11px;color:${p.textMuted};line-height:1.4;">You can add components to your app using the CLI. Run <code style="font-size:10px;background:${p.border};padding:1px 4px;border-radius:3px;">pnpm dlx shadcn@latest add</code></p>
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

export function buildPreviewHTML(state: PlaygroundState): string {
  const template = TEMPLATES[state.uiType.id] || landingHTML
  const body = template(state)

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>${baseCSS(state)}</style>
</head>
<body>${body}</body>
</html>`
}
