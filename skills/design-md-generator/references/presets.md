# References · Presets (9)

The 9 visual presets shipped with `design-md-generator`. Each one defines the *baseline* tokens; user overrides and `design_system` injection take priority.

> Tokens are also kept programmatically in `lib/presets.ts` — keep them in sync.

---

## 1. Glassmorphism — *Modern · Frosted glass. Depth and blur.*

| Token | Value |
|-------|-------|
| Primary | `#6366f1` |
| Secondary | `#8b5cf6` |
| Accent | `#06b6d4` |
| Background | `#0f0e17` |
| Surface | `rgba(255,255,255,.08)` |
| Border | `rgba(255,255,255,.15)` |
| Heading font | Inter |
| Body font | Inter |
| Mono | JetBrains Mono |
| Radius | 16px |
| Shadow | `0 8px 32px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.15)` |

**Rules**
- `backdrop-filter: blur(16px)` on cards.
- Translucent surfaces (~7% white) over vivid gradient backgrounds.
- Inner highlight border `1px solid rgba(255,255,255,.15)`.
- No fully opaque colored blocks.

---

## 2. Neobrutalism — *Expressive · Bold. Loud. Unapologetic.*

| Token | Value |
|-------|-------|
| Primary | `#1a1a1a` |
| Secondary | `#f59e0b` |
| Accent | `#ef4444` |
| Background | `#fafaf9` |
| Surface | `#ffffff` |
| Border | `#1a1a1a` |
| Heading font | Space Grotesk |
| Body font | Space Grotesk |
| Mono | Space Mono |
| Radius | 4px |
| Shadow | `4px 4px 0 #1a1a1a` |

**Rules**
- 2–4px solid black borders on every interactive.
- Offset shadows without blur.
- Hover "press": shift to `2px 2px 0 #000` + translate(2px,2px).
- One vibrant CTA fill (yellow/orange/pink).
- No gradients. Border-radius ≤ 4px.

---

## 3. Minimalist — *Clean · Less, but better.*

| Token | Value |
|-------|-------|
| Primary | `#171717` |
| Secondary | `#f5f5f5` |
| Accent | `#3b82f6` |
| Background | `#ffffff` |
| Surface | `#fafafa` |
| Border | `#e5e5e5` |
| Heading font | Inter |
| Body font | Inter |
| Mono | IBM Plex Mono |
| Radius | 8px |
| Shadow | `0 1px 3px rgba(0,0,0,.08)` |

**Rules**
- Whitespace is the most important element.
- 2–3 colors, typography carries the weight.
- Borders 1px solid `#e5e5e5`.
- Animations: 150ms fade-in only.

---

## 4. Cyberpunk — *Futuristic · Neon. Grit. The future is dark.*

| Token | Value |
|-------|-------|
| Primary | `#22d3ee` |
| Secondary | `#f0abfc` |
| Accent | `#facc15` |
| Background | `#040f1a` |
| Surface | `#0f1f30` |
| Border | `rgba(34,211,238,.27)` |
| Heading font | Rajdhani / Orbitron |
| Body font | Share Tech Mono |
| Mono | Share Tech Mono |
| Radius | 2px |
| Shadow | `0 0 20px rgba(34,211,238,.4), 0 0 60px rgba(34,211,238,.15)` |

**Rules**
- `text-shadow` glow on primary text.
- Borders at ~30% primary opacity.
- Cards & focused inputs glow (`0 0 20px primary`).
- Monospace throughout.

---

## 5. Corporate SaaS — *Business · Trusted. Scalable. Professional.*

| Token | Value |
|-------|-------|
| Primary | `#2563eb` |
| Secondary | `#dbeafe` |
| Accent | `#0ea5e9` |
| Background | `#f8fafc` |
| Surface | `#ffffff` |
| Border | `#e2e8f0` |
| Heading font | Inter |
| Body font | Inter |
| Mono | Fira Code |
| Radius | 8px |
| Shadow | `0 1px 3px rgba(15,23,42,.1), 0 1px 2px rgba(15,23,42,.06)` |

**Rules**
- Strict 8px grid.
- Primary blue only for CTAs/links/active states.
- Tables: alternating rows, sticky header.
- Empty states: illustration + message + primary CTA.

---

## 6. Retro 80s — *Retro · Synthwave. CRT glow. Nostalgia.*

| Token | Value |
|-------|-------|
| Primary | `#e879f9` |
| Secondary | `#818cf8` |
| Accent | `#fb923c` |
| Background | `#12001f` |
| Surface | `#1e0635` |
| Border | `rgba(232,121,249,.27)` |
| Heading font | Orbitron / VT323 |
| Body font | VT323 |
| Mono | VT323 |
| Radius | 0px |
| Shadow | `0 0 30px rgba(232,121,249,.5), 0 0 80px rgba(232,121,249,.2)` |

**Rules**
- Scanline / grid overlay on hero.
- Borders & glows in primary pink/purple.
- Headings ALL CAPS · letter-spacing ≥ 0.1em.
- Backgrounds: deep purple → near-black gradient.

---

## 7. Nature / Organic — *Warm · Earth tones. Warmth. Alive.*

| Token | Value |
|-------|-------|
| Primary | `#65a30d` |
| Secondary | `#d6a469` |
| Accent | `#dc8a50` |
| Background | `#fafaf7` |
| Surface | `#f5f0e8` |
| Border | `#e2d9c8` |
| Heading font | Lora / Georgia |
| Body font | Source Sans Pro |
| Mono | Courier Prime |
| Radius | 12px |
| Shadow | `0 2px 12px rgba(28,22,13,.08)` |

**Rules**
- Humanist serif for headings.
- Decorative SVG (leaf/plant/texture).
- No neon, no sharp corners.
- Warm, slightly muted imagery.

---

## 8. Editorial — *Print · Typographic. High contrast. Print.*

| Token | Value |
|-------|-------|
| Primary | `#111111` |
| Secondary | `#dc2626` |
| Accent | `#dc2626` |
| Background | `#fffef5` |
| Surface | `#f9f9f0` |
| Border | `#e0ddd0` |
| Heading font | Playfair Display |
| Body font | Libre Baskerville |
| Mono | Courier Prime |
| Radius | 0px |
| Shadow | `none` |

**Rules**
- Hero `clamp(3rem, 10vw, 8rem)` in serif.
- Single red accent for links, highlights, pullquotes.
- No decorative shadows.
- Drop-cap on long articles.
- Newspaper grid: columns, rules.

---

## 9. Aurora Dark — *Premium · Deep space. Iridescent light.*

| Token | Value |
|-------|-------|
| Primary | `#34d399` |
| Secondary | `#818cf8` |
| Accent | `#f472b6` |
| Background | `#020617` |
| Surface | `#0f172a` |
| Border | `#1e293b` |
| Heading font | DM Sans |
| Body font | DM Sans |
| Mono | Fira Code |
| Radius | 12px |
| Shadow | `0 0 30px rgba(52,211,153,.2)` |

**Rules**
- Subtle gradient borders via pseudo-elements.
- Glowing card halos in accent at 5–10%.
- 3-color palette used sparingly.
- Background: deep navy, NOT pure black.
- Smooth entrance animations.
