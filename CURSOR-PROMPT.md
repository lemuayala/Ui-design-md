# UPGRADE PROMPT: Transform Ui-design-md Into a Premium Design Generation Tool

## Project Context

You are working on **Ui-design-md**, a Next.js project that generates professional DESIGN.md files for AI agents and developers. Currently it has:

- A MEGA-PROMPT-DEEPSEEK.md file that acts as a system prompt for generating DESIGN.md
- A README.md showing it's a Next.js v0 project
- Basic structure but needs major upgrades to match tools like Open Design

## Your Task

Upgrade this project to be a **premium design generation tool** with the following capabilities. Make ALL necessary code changes.

---

## 1. Create New SKILLS Structure

Create a `skills/` folder with this structure:

```
skills/
├── _manifest.md                    # Master list of all skills
├── design-md-generator/
│   ├── SKILL.md                    # Main skill manifest
│   └── references/
│       ├── presets.md              # 9 visual presets catalog
│       ├── ui-types.md            # 8 UI types catalog
│       ├── tech-stacks.md        # 6 tech stacks catalog
│       └── craft.md              # Brand-agnostic design principles
├── prototype/
│   ├── SKILL.md
│   └── templates/
├── deck/
│   ├── SKILL.md
│   └── templates/
└── design-system/
    ├── SKILL.md
    └── references/
        ├── linear.md
        ├── stripe.md
        ├── vercel.md
        └── (add 67 more brand systems)
```

### SKILL.md Format (follow Open Design spec)

```yaml
---
name: design-md-generator
description: "Generates premium DESIGN.md files with complete design tokens, typography systems, spacing scales, component specifications, and accessibility requirements. Use when: creating design specs, building UI components from specs, establishing design systems, or needing comprehensive design documentation."
od:
  mode: design-system              # prototype | deck | template | design-system
  preview:
    type: markdown                 # html | jsx | pptx | markdown
    entry: output/DESIGN.md
    reload: debounce-300
  design_system:
    requires: true
    sections: [color, typography, spacing, components, accessibility]
  craft:
    requires: [typography, color, anti-ai-slop]
  inputs:
    - name: brand_name
      type: string
      required: true
    - name: preset
      type: enum
      values: [glassmorphism, neobrutalism, minimalist, cyberpunk, corporate-saas, retro-80s, nature-organic, editorial, aurora-dark]
      default: minimalist
    - name: ui_type
      type: enum
      values: [landing, dashboard, ecommerce, auth, profile, pricing, blog, components]
      default: landing
    - name: tech_stack
      type: enum
      values: [html-css, react, next, tailwind, vue, svelte]
      default: next
    - name: primary_color
      type: string
      default: "#6366f1"
    - name: secondary_color
      type: string
      default: "#8b5cf6"
    - name: accent_color
      type: string
      default: "#06b6d4"
    - name: border_radius
      type: enum
      values: [0px, 4px, 8px, 12px, 16px, 24px, 9999px]
      default: 8px
    - name: heading_font
      type: string
      default: "Inter, sans-serif"
    - name: body_font
      type: string
      default: "Inter, sans-serif"
    - name: spacing_density
      type: enum
      values: [compact, normal, spacious]
      default: normal
    - name: dark_mode
      type: enum
      values: [true, false, both]
      default: "both"
    - name: animation_level
      type: enum
      values: [none, minimal, moderate, rich]
      default: moderate
    - name: content_tone
      type: enum
      values: [professional, playful, luxury, technical, minimal, startup]
      default: professional
    - name: brand_keywords
      type: array
      description: Array of brand keywords, e.g. ["innovation", "speed", "trust"]
    - name: primary_icon_library
      type: enum
      values: [lucide-react, phosphor-react, heroicons, fontawesome, material-icons]
      default: lucide-react
  parameters:                        # Live sliders for real-time tweaking
    - name: hue_shift
      type: hue
      default: 0
      range: [0, 360]
    - name: section_spacing
      type: spacing
      default: 48
      range: [16, 128]
    - name: font_scale
      type: font-scale
      default: 1.0
      range: [0.8, 1.4]
    - name: opacity_level
      type: opacity
      default: 1.0
      range: [0.3, 1.0]
  outputs:
    primary: output/DESIGN.md
    secondary: [output/preview.html, output/components.json]
```

---

## 2. Expand Design Systems Library

Create `design-systems/` folder with 136 brand-grade design systems:

```
design-systems/
├── _catalog.md                       # Index of all systems
├── _visual-directions.md            # 5 curated schools
├── linear.md                      # Brand tokens
├── stripe.md
├── vercel.md
├── anthropic.md
├── apple.md
├── notion.md
├── figma.md
├── tailwind.md
├── shadcn.md
├── airbnb.md
├── shopify.md
├── tesla.md
├── bmw.md
├── spotify.md
├── netflix.md
├── discord.md
├── slack.md
├── zoom.md
├── atlassian.md
├── hubspot.md
├── salesforce.md
├── intercom.md
├── twilio.md
├── stripe-atlantic.md
├── vagalume.md
├── mux.md
├── planetscale.md
├── supabase.md
├── neon.md
├── cockroachdb.md
├── clickhouse.md
├── mongo-db.md
├── redis.md
├── aws.md
├── gcp.md
├── azure.md
├── cloudflare.md
├── vercel-edge.md
├── netlify.md
├── render.md
├── railway.md
├── fly.md
├── digitalocean.md
├── heroicons.md
├── phosphor.md
├── ionic.md
├──material.md
├── chakra.md
├── radix.md
├── headlessui.md
├── react-aria.md
├── adobe.md
├── sketch.md
├── framer.md
├── webflow.md
├── wix.md
├── squarespace.md
├── shopify-liquid.md
├── wordpress.md
├── ghost.md
├── contentful.md
├── strapi.md
├── sanity.md
├── prismic.md
├── webflow-blue.md
├── framer-motion.md
├── animejs.md
├── GS.md
├── threejs.md
├── react-three.md
├── babylonjs.md
├── playwright.md
├── cypress.md
├── vitest.md
├── storybook.md
├── chroma.md
├── zod.md
├── tailwind-merge.md
├── clsx.md
├── class-variance.md
├── radix-ui.md
├── shadcn-tailwind.md
├── vercel-og.md
├── opengraph.md
├── schema.md
├── accessibility.md
├── wcag.md
├── dark-minimal.md
├── light-minimal.md
├── brutalist-bw.md
├── cyber-neon.md
├── glass-premium.md
├── retro-wave.md
├── nature-earth.md
├── editorial-press.md
├── corporate-blue.md
├── startup-modern.md
├── saas-b2b.md
├── marketplace.md
├── social-app.md
├── mobile-native.md
├── desktop-app.md
├── chrome-extension.md
├── slack-app.md
├── discord-bot.md
├── api-docs.md
├── dashboard-pro.md
└── analytics.md
```

### Each DESIGN.md includes (9 sections per Open Design spec):

```markdown
# DESIGN.md — [brand_name] · [category]

## Meta
- **Brand:** [brand name]
- **Preset:** [preset name]
- **Style:** [visual direction]
- **Colors:** [signature 4-color palette with OKLch values]
- **Typography:** [font stack]
- **Spacing:** [base unit system]
- **Radius:** [corner treatment]
- **Shadow:** [elevation system]
- **Animation:** [default easing and duration]

## Color System
Primary / Secondary / Accent / Neutral with full OKLch values

## Typography
- Heading: font, weight, size, line-height, letter-spacing
- Body: font, weight, size, line-height, letter-spacing
- Mono: font, weight, size, line-height, letter-spacing

## Spacing Scale
4px / 8px / 12px / 16px / 24px / 32px / 48px / 64px / 96px base units

## Components
Button / Input / Card / Modal / Dropdown / Toast / etc.

## States
Default / Hover / Focus / Active / Disabled / Loading / Empty / Error / Success

## Accessibility
WCAG 2.1 AA compliance rules

## Usage Notes
Do's and Don'ts for this brand system
```

---

## 3. Create Live Preview System

Create a Next.js page that renders previews:

### `app/preview/page.tsx`

- Text input for requesting a design
- Form controls for all 18 parameters
- Live sliders for hue/spacing/font-scale/opacity
- Real-time preview iframe showing rendered HTML
- Device frame selector (iPhone 15 Pro, MacBook, iPad, Pixel)
- Export buttons: HTML / PDF / PNG / Markdown

### `components/Preview.tsx`

```tsx
'use client'

import { useState, useEffect } from 'react'

interface PreviewProps {
  preset: string
  uiType: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  borderRadius: string
  headingFont: string
  bodyFont: string
  spacingDensity: 'compact' | 'normal' | 'spacious'
  darkMode: boolean
  animationLevel: 'none' | 'minimal' | 'moderate' | 'rich'
  contentTone: 'professional' | 'playful' | 'luxury' | 'technical' | 'minimal' | 'startup'
}

export function LivePreview(params: PreviewProps) {
  // Renders a sample component based on params
  // Updates in real-time as params change
}
```

---

## 4. Add Parameter Controls

Create `components/ParameterControls.tsx`:

```tsx
interface ControlsProps {
  values: {
    brand_name: string
    preset: string
    ui_type: string
    tech_stack: string
    primary_color: string
    secondary_color: string
    accent_color: string
    border_radius: string
    heading_font: string
    body_font: string
    spacing_density: string
    dark_mode: string
    animation_level: string
    content_tone: string
    brand_keywords: string[]
    primary_icon_library: string
  }
  onChange: (key: string, value: any) => void
}
```

- Color pickers for primary/secondary/accent
- Dropdown selects for preset, ui_type, tech_stack
- Slider for border_radius (visual)
- Font preview dropdowns
- Toggle switches for dark_mode
- Array input for brand_keywords (add/remove tags)
- Icon library preview selector

---

## 5. Create Visual Directions

Add `docs/visual-directions.md`:

| Direction | Colors | Typography | Vibe |
|-----------|--------|-------------|------|
| Editorial Monocle | Black, Red, Cream | Serif (Playfair) | Magazine |
| Modern Minimal | Black, White, Gray | Sans (Inter) | Clean |
| Tech Utility | Blue, Slate, White | Mono (JetBrains) | Developer |
| Brutalist | Black, Orange, Cream | Bold (Space Grotesk) | Raw |
| Soft Warm | Earth, Terracotta, Sand | Humanist | Friendly |

---

## 6. Better MEGA-PROMPT-DEEPSEEK.md

Upgrade the existing MEGA-PROMPT-DEEPSEEK.md to be more comprehensive:

- Add "Think Step by Step" reasoning
- Add "Self-Correction" 5-dimension critique
- Add "Quality Checklist" verification
- Add "Anti-Patterns" detection
- Add "Live Parameters" support
- Add "Design System Injection" from active system

---

## 7. Implementation Requirements

All changes must:

1. **Follow Next.js 16 App Router** patterns
2. **Use TypeScript** everywhere
3. **Use Tailwind CSS** for styling
4. **Be responsive** (mobile-first)
5. **Follow accessibility** (WCAG 2.1 AA)
6. **Include loading states** and error handling
7. **Use proper TypeScript types** (no `any`)
8. **Include documentation** for each new feature

---

## 8. Acceptance Criteria

After your changes, the project should:

- [ ] Have 136+ design systems in `design-systems/`
- [ ] Have skills in `skills/` with proper SKILL.md format
- [ ] Have Live Preview page at `/preview` with iframe
- [ ] Have parameter controls at `/generator` page
- [ ] Support all 18 editing parameters
- [ ] Support live sliders for real-time tweaking
- [ ] Support device frames in preview
- [ ] Export to HTML, PDF, Markdown formats
- [ ] Have 5 visual directions defined
- [ ] Run `npm run dev` without errors
- [ ] Be fully type-checked with no TypeScript errors
- [ ] Pass accessibility audit

---

## Output Requirements

Create all files in the project. After completing:

1. Run `npm run dev` and verify it starts
2. Run `npx tsc --noEmit` and fix any errors
3. Provide a summary of what you created and where