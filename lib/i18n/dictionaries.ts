export const LOCALES = ['en', 'es'] as const
export type Locale = (typeof LOCALES)[number]

export const dictionaries = {
  en: {
    'brand.name': 'UIForge',
    'brand.tagline': 'Design systems for AI agents',

    // Screens
    'screen.landing': 'Landing',
    'screen.dashboard': 'Dashboard',
    'screen.ecommerce': 'E-commerce',
    'screen.auth': 'Auth',
    'screen.profile': 'Profile',
    'screen.pricing': 'Pricing',
    'screen.blog': 'Blog',
    'screen.components': 'Components',

    // Header & Actions
    'actions.share': 'Share',
    'actions.copied': 'Copied',
    'actions.copy': 'Copy',
    'actions.copyAll': 'Copy all',
    'actions.quick': 'Quick',
    'actions.reset': 'Reset',
    'actions.autoFixAa': 'Auto-Fix AA',
    'actions.shortcuts': 'Keyboard shortcuts',
    'actions.locale': 'Switch language',
    'actions.theme.light': 'Switch to light theme',
    'actions.theme.dark': 'Switch to dark theme',
    'actions.presets': 'Presets & Brands',

    // Playground Tabs & Panels
    'panel.preview': 'Preview',
    'panel.properties': 'Tokens & Props',
    'panel.code': 'DESIGN.md',
    'panel.wallpaper': 'Wallpaper',
    'panel.tokens': 'Tokens',
    'panel.html': 'HTML',
    'panel.liveTuning': 'Live Tuning',
    'panel.doubleClickReset': 'Double-click to reset',
    'panel.hueShift': 'Hue Shift',
    'panel.sectionSpacing': 'Section Spacing',
    'panel.fontScale': 'Font Scale',
    'panel.surfaceOpacity': 'Surface Opacity',
    'panel.previewTheme': 'Preview Theme',
    'panel.theme.light': 'Light',
    'panel.theme.dark': 'Dark',
    'panel.theme.system': 'System',
    'panel.density': 'Density',
    'panel.density.compact': 'Compact',
    'panel.density.normal': 'Normal',
    'panel.density.spacious': 'Spacious',
    'panel.radius': 'Radius',
    'panel.motion': 'Motion',
    'panel.palette': 'Color Tokens',
    'panel.primary': 'Primary',
    'panel.secondary': 'Secondary',
    'panel.accent': 'Accent',
    'panel.typography': 'Typography',
    'panel.heading': 'Heading',
    'panel.body': 'Body',
    'panel.brandStack': 'Brand & Stack',
    'panel.refSystem': 'Brand System',
    'panel.brandName': 'Product / Brand Name',
    'panel.framework': 'Target Stack',
    'panel.tone': 'Tone of Voice',
    'panel.icons': 'Icon Pack',
    'panel.keywords': 'Keywords',
    'panel.copyDesignMd': 'Copy DESIGN.md',
    'panel.designMdCopied': 'DESIGN.md Copied',
    'panel.specHintTitle': 'Use with Claude Code, Cursor, Antigravity, or v0',
    'panel.specHintBody':
      'Drop DESIGN.md in your repo root so your coding agent builds with exact OKLch tokens and states.',

    // Presets & Brands Menu
    'menu.presetsTab': 'Style Presets',
    'menu.brandsTab': 'Brand Systems',
    'menu.searchBrands': 'Search Linear, Stripe, Apple, Spotify…',
    'menu.noMatch': 'No brands match',

    // Shortcuts Dialog
    'shortcuts.title': 'Keyboard Shortcuts',
    'shortcuts.screens': 'Switch screen archetype',
    'shortcuts.presets': 'Presets & Brand systems',
    'shortcuts.designTheme': 'Cycle preview theme (Light / Dark / System)',
    'shortcuts.appTheme': 'Toggle playground shell theme',
    'shortcuts.locale': 'Switch language (EN / ES)',
    'shortcuts.share': 'Copy shareable URL',
    'shortcuts.close': 'Close dialog / menu',

    // Footer
    'footer.playground':
      'Tune presets & brand systems live, then drop DESIGN.md into your coding agent.',
    'footer.madeBy': 'Built by',

    // Landing Page
    'landing.nav.playground': 'Open Playground',
    'landing.badge': 'DESIGN.md Compiler · 24 Brand Systems · 9 Presets',
    'landing.headlineLead': 'Design systems',
    'landing.headlineAccent': 'your AI won’t break.',
    'landing.subhead':
      'Stop shipping generic AI-slop. Tune 24 real brand systems and 9 presets in OKLch, verify WCAG 2.1 AA contrast live, and compile a deterministic DESIGN.md for Claude Code, Cursor, Antigravity, or v0.',
    'landing.cta.play': 'Open Playground',
    'landing.cta.spec': 'Inspect DESIGN.md',
    'landing.hero.deckLabel': 'Live Brand DNA · Click to switch',
    'landing.hero.deckSync': 'Synced live with Studio & DESIGN.md below',
    'landing.scrollHint': 'Scroll to compile',

    'landing.zoom.eyebrow': 'Visual Spec Compiler',
    'landing.zoom.title': 'From raw AI chaos to a compiled Design System.',
    'landing.zoom.cardTitle': 'DESIGN.md · Glass Spec',
    'landing.zoom.cardSub': 'OKLch Gamut · WCAG 2.1 AA · 9 Sections',
    'landing.zoom.statusRaw': 'UNSCOPED PROMPT',
    'landing.zoom.statusCompiled': 'DESIGN.md LOCKED',
    'landing.zoom.sectionsLabel': 'Spec Lock',
    'landing.zoom.chip.color': '--color-primary',
    'landing.zoom.chip.contrast': 'WCAG 2.1 AA',
    'landing.zoom.chip.radius': 'Surface & Blur',
    'landing.zoom.chip.brands': 'Brand Catalog',

    'landing.statement':
      'Stop prompting “make it modern”. Ship *OKLch* *tokens*, verified *WCAG* contrast, and a 9-part *DESIGN.md* your *agent* actually obeys.',

    'landing.showcase.eyebrow': 'Multi-Brand Workbench',
    'landing.showcase.title': 'One *codebase*. Twenty-four *brand* identities.',
    'landing.showcase.desc':
      'Switch brand systems, style presets, and screen archetypes on the fly — every OKLch token, font stack, border-radius, and AA ratio recalculates live.',
    'landing.showcase.openWith': 'Open this setup in Playground',

    'landing.spec.eyebrow': '9-Section Spec Architecture',
    'landing.spec.title': 'Anatomy of a deterministic *DESIGN.md*.',
    'landing.spec.desc':
      'Every export compiles nine structured Markdown sections so coding agents never invent hex codes, spacing multiples, or interactive states.',
    'landing.spec.s1': 'Brand DNA & Visual Mood',
    'landing.spec.s2': 'Perceptual OKLch + HEX Palette',
    'landing.spec.s3': 'Fluid Typography & Scale',
    'landing.spec.s4': 'Spacing Grid & Border Radius',
    'landing.spec.s5': 'Elevation, Glass & Shadows',
    'landing.spec.s6': '9-State Interactive Matrix',
    'landing.spec.s7': 'Page Archetype Blueprint',
    'landing.spec.s8': 'Anti-Slop Guardrails',
    'landing.spec.s9': 'Copy-Paste :root CSS Tokens',

    'landing.agents.eyebrow': 'Agent-Native Workflow',
    'landing.agents.title': 'Drop into every *coding* *agent* you run.',
    'landing.agents.desc':
      'Commit DESIGN.md at the root of your Next.js, React, Vue, SvelteKit, or Tailwind v4 repo — or pull any of the 137 reference cards in design-systems/.',
    'landing.agents.c1.title': 'Claude Code & Antigravity',
    'landing.agents.c1.desc': 'Reference @DESIGN.md or load the bundled Open Design skills/ manifests.',
    'landing.agents.c2.title': 'Cursor & Windsurf',
    'landing.agents.c2.desc': 'Pin DESIGN.md and tokens.css to context so every PR stays on-brand.',
    'landing.agents.c3.title': 'v0 & UI Generators',
    'landing.agents.c3.desc': 'Copy the 1-paragraph Quick Prompt or full 9-section spec in one click.',

    'landing.final.eyebrow': 'Open Source · MIT · Zero Lock-In',
    'landing.final.title': 'Compile your *Design* *System* in 30 seconds.',
    'landing.final.desc':
      'Tune tokens in the 3-panel Playground, export DESIGN.md + :root CSS, and commit them straight to your repo.',
    'landing.footer': 'UIForge · Design System Workbench & DESIGN.md Compiler',
  },

  es: {
    'brand.name': 'UIForge',
    'brand.tagline': 'Design systems para agentes de IA',

    // Screens — standard dev terms preserved in English
    'screen.landing': 'Landing',
    'screen.dashboard': 'Dashboard',
    'screen.ecommerce': 'E-commerce',
    'screen.auth': 'Auth',
    'screen.profile': 'Profile',
    'screen.pricing': 'Pricing',
    'screen.blog': 'Blog',
    'screen.components': 'Components',

    // Header & Actions
    'actions.share': 'Share',
    'actions.copied': 'Copiado',
    'actions.copy': 'Copiar',
    'actions.copyAll': 'Copiar todo',
    'actions.quick': 'Quick',
    'actions.reset': 'Reset',
    'actions.autoFixAa': 'Auto-Fix AA',
    'actions.shortcuts': 'Shortcuts de teclado',
    'actions.locale': 'Cambiar idioma',
    'actions.theme.light': 'Cambiar a light mode',
    'actions.theme.dark': 'Cambiar a dark mode',
    'actions.presets': 'Presets & Brands',

    // Playground Tabs & Panels — natural developer terminology
    'panel.preview': 'Preview',
    'panel.properties': 'Tokens & Props',
    'panel.code': 'DESIGN.md',
    'panel.wallpaper': 'Wallpaper',
    'panel.tokens': 'Tokens',
    'panel.html': 'HTML',
    'panel.liveTuning': 'Live Tuning',
    'panel.doubleClickReset': 'Doble clic para reset',
    'panel.hueShift': 'Hue Shift',
    'panel.sectionSpacing': 'Section Spacing',
    'panel.fontScale': 'Font Scale',
    'panel.surfaceOpacity': 'Surface Opacity',
    'panel.previewTheme': 'Preview Theme',
    'panel.theme.light': 'Light',
    'panel.theme.dark': 'Dark',
    'panel.theme.system': 'System',
    'panel.density': 'Density',
    'panel.density.compact': 'Compact',
    'panel.density.normal': 'Normal',
    'panel.density.spacious': 'Spacious',
    'panel.radius': 'Radius',
    'panel.motion': 'Motion',
    'panel.palette': 'Color Tokens',
    'panel.primary': 'Primary',
    'panel.secondary': 'Secondary',
    'panel.accent': 'Accent',
    'panel.typography': 'Typography',
    'panel.heading': 'Heading',
    'panel.body': 'Body',
    'panel.brandStack': 'Brand & Stack',
    'panel.refSystem': 'Brand System',
    'panel.brandName': 'Nombre del producto / brand',
    'panel.framework': 'Target Stack',
    'panel.tone': 'Tone of Voice',
    'panel.icons': 'Icon Pack',
    'panel.keywords': 'Keywords',
    'panel.copyDesignMd': 'Copiar DESIGN.md',
    'panel.designMdCopied': 'DESIGN.md Copiado',
    'panel.specHintTitle': 'Úsalo con Claude Code, Cursor, Antigravity o v0',
    'panel.specHintBody':
      'Guarda DESIGN.md en la raíz de tu repo para que tu coding agent construya con tokens OKLch y estados exactos.',

    // Presets & Brands Menu
    'menu.presetsTab': 'Style Presets',
    'menu.brandsTab': 'Brand Systems',
    'menu.searchBrands': 'Buscar Linear, Stripe, Apple, Spotify…',
    'menu.noMatch': 'Sin resultados para',

    // Shortcuts Dialog
    'shortcuts.title': 'Keyboard Shortcuts',
    'shortcuts.screens': 'Cambiar screen archetype',
    'shortcuts.presets': 'Menú de Presets & Brand Systems',
    'shortcuts.designTheme': 'Alternar theme del preview (Light / Dark / System)',
    'shortcuts.appTheme': 'Alternar theme del playground',
    'shortcuts.locale': 'Cambiar idioma (EN / ES)',
    'shortcuts.share': 'Copiar URL compartible',
    'shortcuts.close': 'Cerrar diálogo / menú',

    // Footer
    'footer.playground':
      'Ajusta presets y brand systems en vivo, y lleva DESIGN.md directo a tu coding agent.',
    'footer.madeBy': 'Creado por',

    // Landing Page
    'landing.nav.playground': 'Abrir Playground',
    'landing.badge': 'DESIGN.md Compiler · 24 Brand Systems · 9 Presets',
    'landing.headlineLead': 'Design systems',
    'landing.headlineAccent': 'que tu IA no rompe.',
    'landing.subhead':
      'Deja atrás el AI-slop genérico. Ajusta 24 brand systems reales y 9 presets en OKLch, audita contraste WCAG 2.1 AA en vivo y compila un DESIGN.md determinista para Claude Code, Cursor, Antigravity o v0.',
    'landing.cta.play': 'Abrir Playground',
    'landing.cta.spec': 'Inspeccionar DESIGN.md',
    'landing.hero.deckLabel': 'Brand DNA en vivo · Clic para cambiar',
    'landing.hero.deckSync': 'Sincronizado con el Workbench y DESIGN.md abajo',
    'landing.scrollHint': 'Scroll para compilar',

    'landing.zoom.eyebrow': 'Compilador Visual de Specs',
    'landing.zoom.title': 'Del caos visual de la IA a un Design System real.',
    'landing.zoom.cardTitle': 'DESIGN.md · Glass Spec',
    'landing.zoom.cardSub': 'OKLch Gamut · WCAG 2.1 AA · 9 Sections',
    'landing.zoom.statusRaw': 'PROMPT AMBIGUO',
    'landing.zoom.statusCompiled': 'DESIGN.md COMPILADO',
    'landing.zoom.sectionsLabel': 'Spec Lock',
    'landing.zoom.chip.color': '--color-primary',
    'landing.zoom.chip.contrast': 'WCAG 2.1 AA',
    'landing.zoom.chip.radius': 'Surface & Blur',
    'landing.zoom.chip.brands': 'Brand Catalog',

    'landing.statement':
      'Deja de pedir “hazlo moderno”. Entrega *tokens* *OKLch*, contraste *WCAG* verificado y un *DESIGN.md* que tu *agente* sí obedece.',

    'landing.showcase.eyebrow': 'Multi-Brand Workbench',
    'landing.showcase.title': 'Un mismo *codebase*. Veinticuatro *brand* systems.',
    'landing.showcase.desc':
      'Cambia entre brand systems, presets y pantallas al vuelo: cada token OKLch, font stack, border-radius y ratio AA se recalcula al instante.',
    'landing.showcase.openWith': 'Abrir este setup en el Playground',

    'landing.spec.eyebrow': 'Arquitectura de 9 Secciones',
    'landing.spec.title': 'Anatomía de un *DESIGN.md* determinista.',
    'landing.spec.desc':
      'Cada exportación compila 9 secciones técnicas en Markdown para que tu coding agent nunca invente colores hex, escalas de spacing ni estados.',
    'landing.spec.s1': 'Brand DNA & Visual Mood',
    'landing.spec.s2': 'Paleta OKLch + HEX Perceptual',
    'landing.spec.s3': 'Fluid Typography & Escala',
    'landing.spec.s4': 'Spacing Grid & Border Radius',
    'landing.spec.s5': 'Elevation, Glass & Shadows',
    'landing.spec.s6': 'Matriz de 9 Estados UI',
    'landing.spec.s7': 'Blueprint por Screen Archetype',
    'landing.spec.s8': 'Guardrails Anti-Slop',
    'landing.spec.s9': 'Variables CSS :root listas',

    'landing.agents.eyebrow': 'Agent-Native Workflow',
    'landing.agents.title': 'Listo para cada *coding* *agent* de tu flujo.',
    'landing.agents.desc':
      'Guarda DESIGN.md en la raíz de tu repo Next.js, React, Vue, SvelteKit o Tailwind v4 — o usa cualquiera de las 137 fichas en design-systems/.',
    'landing.agents.c1.title': 'Claude Code & Antigravity',
    'landing.agents.c1.desc': 'Referencia @DESIGN.md o carga los manifiestos Open Design de skills/.',
    'landing.agents.c2.title': 'Cursor & Windsurf',
    'landing.agents.c2.desc': 'Fija DESIGN.md y tokens.css al contexto para que cada PR respete el brand.',
    'landing.agents.c3.title': 'v0 & UI Generators',
    'landing.agents.c3.desc': 'Copia el Quick Prompt de 1 párrafo o el spec completo en un clic.',

    'landing.final.eyebrow': 'Open Source · MIT · Zero Lock-In',
    'landing.final.title': 'Compila tu *Design* *System* en 30 segundos.',
    'landing.final.desc':
      'Ajusta tokens en el Playground de 3 paneles, exporta DESIGN.md + CSS :root y haz commit directo a tu repo.',
    'landing.footer': 'UIForge · Design System Workbench & DESIGN.md Compiler',
  },
} as const

export type TranslationKey = keyof typeof dictionaries.en
