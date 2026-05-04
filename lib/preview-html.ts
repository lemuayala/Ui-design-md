import type { DesignPreset } from './presets'
import type { UIType } from './ui-types'
import type { PlaygroundState } from './prompt-generator'

function resolvedPalette(state: PlaygroundState) {
  const { preset, overrides } = state
  return {
    primary: overrides.primaryColor || preset.palette.primary,
    secondary: overrides.secondaryColor || preset.palette.secondary,
    accent: overrides.accentColor || preset.palette.accent,
    background: preset.palette.background,
    surface: preset.palette.surface,
    text: preset.palette.text,
    textMuted: preset.palette.textMuted,
    border: preset.palette.border,
  }
}

function resolvedFonts(state: PlaygroundState) {
  return {
    heading: state.overrides.fontHeading || state.preset.fonts.heading,
    body: state.overrides.fontBody || state.preset.fonts.body,
  }
}

function resolvedRadius(state: PlaygroundState) {
  return state.overrides.borderRadius || state.preset.borderRadius
}

function baseCSS(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  const { preset } = state
  const bg = preset.previewBg

  return `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&family=Playfair+Display:wght@700;800&family=Lora:wght@400;600;700&family=DM+Sans:wght@400;500;600;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100%; height: 100%; overflow: hidden;
      background: ${bg};
      color: ${p.text};
      font-family: ${f.body};
      font-size: 14px;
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
    }
    h1,h2,h3,h4 { font-family: var(--font-heading); font-weight: 700; }
    a { color: var(--primary); text-decoration: none; }
    button {
      cursor: pointer; border: none; outline: none;
      font-family: inherit; font-size: inherit;
      border-radius: var(--radius);
      transition: all 0.15s ease;
    }
    .btn-primary {
      background: var(--primary); color: var(--bg);
      padding: 10px 20px; font-weight: 600;
      box-shadow: var(--shadow);
      border-radius: var(--radius);
    }
    .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
    .btn-ghost {
      background: transparent; color: var(--text);
      padding: 10px 20px; font-weight: 500;
      border: 1px solid var(--border);
      border-radius: var(--radius);
    }
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 20px;
      box-shadow: var(--shadow);
    }
    .badge {
      display: inline-flex; align-items: center;
      padding: 3px 10px; border-radius: 999px;
      font-size: 11px; font-weight: 600;
      background: color-mix(in srgb, var(--primary) 15%, transparent);
      color: var(--primary);
      border: 1px solid color-mix(in srgb, var(--primary) 30%, transparent);
    }
  `
}

// ─── UI TYPE TEMPLATES ──────────────────────────────────────────────────────

function landingHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  return `
  <div style="padding:0; overflow:auto; height:100vh; font-family:${f.body};">
    <nav style="display:flex;align-items:center;justify-content:space-between;padding:14px 24px;border-bottom:1px solid ${p.border};background:${p.surface}88;">
      <div style="display:flex;align-items:center;gap:8px;">
        <div style="width:28px;height:28px;border-radius:8px;background:${p.primary};"></div>
        <span style="font-family:${f.heading};font-weight:700;font-size:15px;">Acme Inc</span>
      </div>
      <div style="display:flex;align-items:center;gap:20px;">
        <span style="font-size:12px;color:${p.textMuted};">Product</span>
        <span style="font-size:12px;color:${p.textMuted};">Pricing</span>
        <span style="font-size:12px;color:${p.textMuted};">About</span>
        <button class="btn-primary" style="font-size:12px;padding:7px 16px;">Get started</button>
      </div>
    </nav>

    <div style="text-align:center;padding:56px 24px 40px;background:${p.background};">
      <div class="badge" style="margin-bottom:16px;">Now in beta</div>
      <h1 style="font-family:${f.heading};font-size:clamp(28px,5vw,48px);font-weight:800;line-height:1.15;margin-bottom:16px;max-width:600px;margin-inline:auto;">
        The platform built for<br/><span style="color:${p.primary}">modern teams</span>
      </h1>
      <p style="color:${p.textMuted};font-size:14px;line-height:1.6;max-width:440px;margin:0 auto 28px;">
        Ship faster with tools designed for collaboration, built for scale, and optimized for your entire workflow.
      </p>
      <div style="display:flex;align-items:center;justify-content:center;gap:12px;">
        <button class="btn-primary">Start for free</button>
        <button class="btn-ghost">See demo</button>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:0 24px 32px;background:${p.background};">
      ${['Blazing fast', 'Team-first', 'Fully customizable'].map((title, i) => `
      <div class="card">
        <div style="width:36px;height:36px;border-radius:${resolvedRadius(state)};background:color-mix(in srgb,${p.primary} 15%,transparent);margin-bottom:12px;display:flex;align-items:center;justify-content:center;">
          <div style="width:16px;height:16px;background:${p.primary};border-radius:3px;opacity:0.9;"></div>
        </div>
        <h3 style="font-family:${f.heading};font-size:13px;font-weight:700;margin-bottom:6px;">${title}</h3>
        <p style="font-size:11px;color:${p.textMuted};line-height:1.5;">Designed to remove friction from your daily workflow and help your team move faster.</p>
      </div>`).join('')}
    </div>
  </div>`
}

function dashboardHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const metrics = [
    { label: 'Total Revenue', value: '$48,295', delta: '+12.4%', up: true },
    { label: 'Active Users', value: '2,840', delta: '+8.1%', up: true },
    { label: 'Conversion', value: '3.24%', delta: '-0.3%', up: false },
    { label: 'Avg. Session', value: '4m 32s', delta: '+1.2%', up: true },
  ]
  return `
  <div style="display:flex;height:100vh;overflow:hidden;background:${p.background};">
    <aside style="width:180px;background:${p.surface};border-right:1px solid ${p.border};padding:16px 12px;display:flex;flex-direction:column;gap:4px;shrink:0;">
      <div style="display:flex;align-items:center;gap:8px;padding:8px;margin-bottom:12px;">
        <div style="width:26px;height:26px;border-radius:6px;background:${p.primary};"></div>
        <span style="font-family:${f.heading};font-weight:700;font-size:13px;">Dashboard</span>
      </div>
      ${['Overview', 'Analytics', 'Users', 'Revenue', 'Settings'].map((item, i) => `
      <div style="display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:${resolvedRadius(state)};background:${i === 0 ? `color-mix(in srgb,${p.primary} 15%,transparent)` : 'transparent'};cursor:pointer;">
        <div style="width:14px;height:14px;background:${i === 0 ? p.primary : p.textMuted};border-radius:2px;opacity:${i === 0 ? 1 : 0.5};"></div>
        <span style="font-size:12px;color:${i === 0 ? p.text : p.textMuted};font-weight:${i === 0 ? 600 : 400};">${item}</span>
      </div>`).join('')}
    </aside>
    <main style="flex:1;overflow-y:auto;padding:20px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <div>
          <h1 style="font-family:${f.heading};font-size:18px;font-weight:700;">Good morning, Alex</h1>
          <p style="font-size:11px;color:${p.textMuted};margin-top:2px;">Here's what's happening today</p>
        </div>
        <button class="btn-primary" style="font-size:11px;padding:7px 14px;">+ New Report</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:16px;">
        ${metrics.map(m => `
        <div class="card" style="padding:16px;">
          <p style="font-size:10px;color:${p.textMuted};text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">${m.label}</p>
          <div style="display:flex;align-items:flex-end;justify-content:space-between;">
            <span style="font-family:${f.heading};font-size:22px;font-weight:700;">${m.value}</span>
            <span style="font-size:11px;font-weight:600;color:${m.up ? '#22c55e' : '#ef4444'};padding:2px 6px;border-radius:4px;background:${m.up ? '#22c55e22' : '#ef444422'};">${m.delta}</span>
          </div>
        </div>`).join('')}
      </div>
      <div class="card" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <h3 style="font-family:${f.heading};font-size:13px;font-weight:600;">Revenue Trend</h3>
          <span style="font-size:10px;color:${p.textMuted};">Last 7 days</span>
        </div>
        <div style="display:flex;align-items:flex-end;gap:6px;height:60px;">
          ${[35,55,40,70,60,85,65].map(h => `<div style="flex:1;background:${p.primary};border-radius:3px 3px 0 0;height:${h}%;opacity:0.8;transition:opacity 0.2s;" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.8"></div>`).join('')}
        </div>
      </div>
    </main>
  </div>`
}

function ecommerceHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const products = [
    { name: 'Minimal Chair', price: '$299', tag: 'New', color: p.primary },
    { name: 'Oak Desk Lamp', price: '$129', tag: 'Sale', color: p.accent },
    { name: 'Linen Cushion', price: '$79', tag: '', color: p.secondary },
  ]
  return `
  <div style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};">
    <nav style="display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-bottom:1px solid ${p.border};background:${p.surface};">
      <span style="font-family:${f.heading};font-weight:800;font-size:16px;letter-spacing:-0.03em;">MAISON</span>
      <div style="display:flex;align-items:center;gap:16px;">
        <span style="font-size:12px;color:${p.textMuted};">Shop</span>
        <span style="font-size:12px;color:${p.textMuted};">About</span>
        <div style="position:relative;">
          <div style="width:20px;height:20px;background:${p.border};border-radius:50%;"></div>
          <span style="position:absolute;top:-4px;right:-4px;width:12px;height:12px;border-radius:50%;background:${p.primary};font-size:8px;display:flex;align-items:center;justify-content:center;color:${p.background};">2</span>
        </div>
      </div>
    </nav>
    <div style="padding:20px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
        <div>
          <h2 style="font-family:${f.heading};font-size:16px;font-weight:700;">New Collection</h2>
          <p style="font-size:11px;color:${p.textMuted};margin-top:2px;">24 products</p>
        </div>
        <select style="font-size:11px;padding:6px 10px;border-radius:${resolvedRadius(state)};border:1px solid ${p.border};background:${p.surface};color:${p.text};cursor:pointer;">
          <option>Sort: Featured</option>
        </select>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
        ${products.map(prod => `
        <div>
          <div style="border-radius:${resolvedRadius(state)};overflow:hidden;background:${prod.color}22;height:140px;position:relative;margin-bottom:10px;display:flex;align-items:center;justify-content:center;">
            <div style="width:60px;height:60px;background:${prod.color};border-radius:50%;opacity:0.4;"></div>
            ${prod.tag ? `<span style="position:absolute;top:8px;left:8px;padding:2px 8px;border-radius:4px;background:${p.primary};color:${p.background};font-size:9px;font-weight:700;">${prod.tag}</span>` : ''}
          </div>
          <p style="font-size:12px;font-weight:600;margin-bottom:2px;">${prod.name}</p>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:13px;font-weight:700;color:${p.primary};">${prod.price}</span>
            <button style="width:26px;height:26px;border-radius:50%;background:${p.primary};border:none;cursor:pointer;font-size:14px;color:${p.background};display:flex;align-items:center;justify-content:center;font-weight:700;">+</button>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>`
}

function authHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const inputStyle = `width:100%;padding:10px 12px;border-radius:${resolvedRadius(state)};border:1px solid ${p.border};background:${p.surface};color:${p.text};font-size:13px;font-family:inherit;outline:none;`
  return `
  <div style="background:${p.background};height:100vh;display:flex;align-items:center;justify-content:center;font-family:${f.body};">
    <div class="card" style="width:300px;padding:28px;">
      <div style="text-align:center;margin-bottom:24px;">
        <div style="width:40px;height:40px;border-radius:12px;background:${p.primary};margin:0 auto 12px;"></div>
        <h2 style="font-family:${f.heading};font-size:18px;font-weight:700;">Welcome back</h2>
        <p style="font-size:12px;color:${p.textMuted};margin-top:4px;">Sign in to your account</p>
      </div>

      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;">
        <div>
          <label style="display:block;font-size:11px;font-weight:600;margin-bottom:5px;color:${p.textMuted};">Email</label>
          <input style="${inputStyle}" value="hello@example.com" readonly />
        </div>
        <div>
          <label style="display:block;font-size:11px;font-weight:600;margin-bottom:5px;color:${p.textMuted};">Password</label>
          <input type="password" style="${inputStyle}" value="password123" readonly />
        </div>
      </div>

      <button class="btn-primary" style="width:100%;font-size:13px;padding:11px;">Sign in</button>

      <div style="display:flex;align-items:center;gap:8px;margin:14px 0;">
        <div style="flex:1;height:1px;background:${p.border};"></div>
        <span style="font-size:10px;color:${p.textMuted};">or</span>
        <div style="flex:1;height:1px;background:${p.border};"></div>
      </div>

      <button class="btn-ghost" style="width:100%;font-size:12px;padding:9px;display:flex;align-items:center;justify-content:center;gap:8px;">
        <div style="width:14px;height:14px;background:${p.textMuted};border-radius:50%;"></div>
        Continue with Google
      </button>

      <p style="text-align:center;font-size:11px;color:${p.textMuted};margin-top:16px;">
        Don't have an account? <a href="#" style="color:${p.primary};font-weight:600;">Sign up</a>
      </p>
    </div>
  </div>`
}

function profileHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const inputStyle = `width:100%;padding:8px 12px;border-radius:${resolvedRadius(state)};border:1px solid ${p.border};background:${p.surface};color:${p.text};font-size:12px;font-family:inherit;`
  return `
  <div style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};padding:20px;">
    <div style="max-width:400px;margin:0 auto;">
      <h1 style="font-family:${f.heading};font-size:18px;font-weight:700;margin-bottom:4px;">Account Settings</h1>
      <p style="font-size:12px;color:${p.textMuted};margin-bottom:20px;">Manage your profile and preferences</p>

      <div class="card" style="margin-bottom:12px;">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,${p.primary},${p.accent});flex-shrink:0;display:flex;align-items:center;justify-content:center;">
            <span style="font-family:${f.heading};font-size:18px;font-weight:700;color:${p.background};">A</span>
          </div>
          <div>
            <p style="font-weight:700;font-size:14px;">Alex Johnson</p>
            <p style="font-size:11px;color:${p.textMuted};">alex@example.com</p>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div>
            <label style="display:block;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:5px;">Display Name</label>
            <input style="${inputStyle}" value="Alex Johnson" readonly />
          </div>
          <div>
            <label style="display:block;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:5px;">Bio</label>
            <textarea style="${inputStyle}resize:none;height:60px;" readonly>Product designer & developer. Building things that matter.</textarea>
          </div>
          <button class="btn-primary" style="font-size:12px;align-self:flex-start;padding:8px 16px;">Save changes</button>
        </div>
      </div>

      <div class="card" style="border:1px solid #ef444433;background:color-mix(in srgb,#ef4444 5%,${p.surface});">
        <h3 style="font-size:12px;font-weight:700;color:#ef4444;margin-bottom:6px;">Danger Zone</h3>
        <p style="font-size:11px;color:${p.textMuted};margin-bottom:12px;">Permanently delete your account and all your data.</p>
        <button style="padding:7px 14px;border-radius:${resolvedRadius(state)};background:transparent;border:1px solid #ef4444;color:#ef4444;font-size:11px;font-weight:600;cursor:pointer;">Delete account</button>
      </div>
    </div>
  </div>`
}

function pricingHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const plans = [
    { name: 'Starter', price: '$0', features: ['5 projects', '10GB storage', 'Basic analytics', 'Email support'], highlight: false },
    { name: 'Pro', price: '$29', features: ['Unlimited projects', '100GB storage', 'Advanced analytics', 'Priority support', 'Custom domains'], highlight: true },
    { name: 'Team', price: '$79', features: ['Everything in Pro', 'Team collaboration', 'SSO', 'API access', 'SLA guarantee'], highlight: false },
  ]
  return `
  <div style="background:${p.background};min-height:100vh;padding:24px 16px;font-family:${f.body};overflow:auto;">
    <div style="text-align:center;margin-bottom:28px;">
      <div class="badge" style="margin-bottom:10px;">Simple pricing</div>
      <h1 style="font-family:${f.heading};font-size:24px;font-weight:800;line-height:1.2;margin-bottom:8px;">Choose your plan</h1>
      <p style="font-size:12px;color:${p.textMuted};">Start free. Scale as you grow.</p>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:580px;margin:0 auto;">
      ${plans.map(plan => `
      <div style="border-radius:${resolvedRadius(state)};border:${plan.highlight ? `2px solid ${p.primary}` : `1px solid ${p.border}`};background:${plan.highlight ? `color-mix(in srgb,${p.primary} 8%,${p.surface})` : p.surface};padding:16px;position:relative;">
        ${plan.highlight ? `<span style="position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:${p.primary};color:${p.background};font-size:9px;font-weight:700;padding:3px 10px;border-radius:99px;">POPULAR</span>` : ''}
        <h3 style="font-family:${f.heading};font-size:13px;font-weight:700;margin-bottom:6px;">${plan.name}</h3>
        <div style="font-family:${f.heading};font-size:24px;font-weight:800;color:${plan.highlight ? p.primary : p.text};margin-bottom:14px;">${plan.price}<span style="font-size:11px;font-weight:400;color:${p.textMuted};">/mo</span></div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:16px;">
          ${plan.features.map(f => `<div style="display:flex;align-items:center;gap:6px;"><div style="width:12px;height:12px;border-radius:50%;background:${p.primary};opacity:0.8;flex-shrink:0;"></div><span style="font-size:10px;color:${p.textMuted};">${f}</span></div>`).join('')}
        </div>
        <button style="width:100%;padding:9px;border-radius:${resolvedRadius(state)};border:${plan.highlight ? 'none' : `1px solid ${p.border}`};background:${plan.highlight ? p.primary : 'transparent'};color:${plan.highlight ? p.background : p.text};font-size:11px;font-weight:600;cursor:pointer;">${plan.highlight ? 'Get started' : 'Choose plan'}</button>
      </div>`).join('')}
    </div>
  </div>`
}

function blogHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const posts = [
    { title: 'The future of product design in the age of AI', tag: 'Design', read: '5 min read', featured: true },
    { title: 'Building scalable component libraries', tag: 'Engineering', read: '4 min read', featured: false },
    { title: 'Typography systems for modern interfaces', tag: 'Design', read: '3 min read', featured: false },
  ]
  return `
  <div style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};padding:20px;">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
      <div>
        <h1 style="font-family:${f.heading};font-size:20px;font-weight:800;">The Journal</h1>
        <p style="font-size:11px;color:${p.textMuted};margin-top:2px;">Ideas, design, and craft</p>
      </div>
      <div style="display:flex;gap:8px;">
        ${['All', 'Design', 'Engineering'].map((tag, i) => `<span style="font-size:10px;padding:4px 10px;border-radius:99px;border:1px solid ${i === 0 ? p.primary : p.border};color:${i === 0 ? p.primary : p.textMuted};cursor:pointer;">${tag}</span>`).join('')}
      </div>
    </div>

    ${posts.map((post, i) => `
    <div style="display:flex;align-items:stretch;gap:12px;padding:14px 0;border-bottom:1px solid ${p.border};cursor:pointer;">
      <div style="flex:1;min-width:0;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
          <span style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:${p.primary};">${post.tag}</span>
          <span style="font-size:9px;color:${p.textMuted};">${post.read}</span>
        </div>
        <h2 style="font-family:${f.heading};font-size:${i === 0 ? '15px' : '13px'};font-weight:${i === 0 ? 700 : 600};line-height:1.35;margin-bottom:6px;">${post.title}</h2>
        <p style="font-size:11px;color:${p.textMuted};line-height:1.5;">A deep dive into how tools and workflows are shifting with the rise of intelligent assistants.</p>
      </div>
      <div style="width:${i === 0 ? '80px' : '60px'};height:${i === 0 ? '80px' : '60px'};border-radius:${resolvedRadius(state)};background:linear-gradient(135deg,${p.primary}44,${p.accent}44);flex-shrink:0;"></div>
    </div>`).join('')}
  </div>`
}

function componentsHTML(state: PlaygroundState): string {
  const p = resolvedPalette(state)
  const f = resolvedFonts(state)
  const r = resolvedRadius(state)
  return `
  <div style="background:${p.background};height:100vh;overflow:auto;font-family:${f.body};padding:20px;">
    <h1 style="font-family:${f.heading};font-size:16px;font-weight:700;margin-bottom:16px;">Component Kit</h1>

    <div class="card" style="margin-bottom:12px;">
      <p style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:10px;">Buttons</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
        <button class="btn-primary" style="font-size:12px;padding:8px 16px;">Primary</button>
        <button class="btn-ghost" style="font-size:12px;padding:8px 16px;">Ghost</button>
        <button style="padding:8px 16px;border-radius:${r};background:transparent;border:1px solid ${p.primary};color:${p.primary};font-size:12px;font-weight:600;cursor:pointer;">Outline</button>
        <button style="padding:8px 16px;border-radius:${r};background:#ef444422;border:1px solid #ef444444;color:#ef4444;font-size:12px;font-weight:600;cursor:pointer;">Destructive</button>
      </div>
    </div>

    <div class="card" style="margin-bottom:12px;">
      <p style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:10px;">Badges</p>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${['Default', 'Success', 'Warning', 'Error', 'Info'].map((label, i) => {
          const colors = [p.primary, '#22c55e', '#f59e0b', '#ef4444', '#0ea5e9']
          return `<span style="padding:3px 10px;border-radius:99px;font-size:10px;font-weight:600;background:${colors[i]}22;color:${colors[i]};border:1px solid ${colors[i]}44;">${label}</span>`
        }).join('')}
      </div>
    </div>

    <div class="card" style="margin-bottom:12px;">
      <p style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:10px;">Form Elements</p>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <input style="padding:8px 12px;border-radius:${r};border:1px solid ${p.border};background:${p.surface};color:${p.text};font-size:12px;font-family:inherit;" placeholder="Text input" readonly />
        <div style="display:flex;align-items:center;gap:8px;">
          <div style="width:36px;height:20px;border-radius:999px;background:${p.primary};cursor:pointer;position:relative;">
            <div style="width:16px;height:16px;border-radius:50%;background:white;position:absolute;top:2px;right:2px;"></div>
          </div>
          <span style="font-size:12px;">Toggle (on)</span>
        </div>
      </div>
    </div>

    <div class="card">
      <p style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${p.textMuted};margin-bottom:10px;">Alert</p>
      <div style="padding:10px 12px;border-radius:${r};background:${p.primary}22;border:1px solid ${p.primary}44;display:flex;align-items:flex-start;gap:8px;">
        <div style="width:14px;height:14px;background:${p.primary};border-radius:50%;margin-top:1px;flex-shrink:0;"></div>
        <div>
          <p style="font-size:12px;font-weight:600;margin-bottom:2px;">Heads up!</p>
          <p style="font-size:11px;color:${p.textMuted};">You can add components to your app using the CLI.</p>
        </div>
      </div>
    </div>
  </div>`
}

// ─── Router ─────────────────────────────────────────────────────────────────

const TEMPLATES: Record<string, (state: PlaygroundState) => string> = {
  landing: landingHTML,
  dashboard: dashboardHTML,
  ecommerce: ecommerceHTML,
  auth: authHTML,
  profile: profileHTML,
  pricing: pricingHTML,
  blog: blogHTML,
  components: componentsHTML,
}

export function buildPreviewHTML(state: PlaygroundState): string {
  const template = TEMPLATES[state.uiType.id] || landingHTML
  const body = template(state)

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>${baseCSS(state)}</style>
</head>
<body>${body}</body>
</html>`
}
