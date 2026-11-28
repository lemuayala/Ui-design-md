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
    'actions.shortcuts': 'Keyboard shortcuts',
    'actions.locale': 'Switch language',
    'actions.theme.light': 'Switch to light theme',
    'actions.theme.dark': 'Switch to dark theme',
    'actions.presets': 'Presets & Brands',

    // Playground Tabs & Panels
    'panel.preview': 'Preview',
    'panel.properties': 'Properties',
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
    'panel.palette': 'Palette',
    'panel.primary': 'Primary',
    'panel.secondary': 'Secondary',
    'panel.accent': 'Accent',
    'panel.typography': 'Typography',
    'panel.heading': 'Heading',
    'panel.body': 'Body',
    'panel.brandStack': 'Brand & Stack',
    'panel.refSystem': 'Reference System',
    'panel.brandName': 'Product / Brand Name',
    'panel.framework': 'Target Framework',
    'panel.tone': 'Voice Tone',
    'panel.icons': 'Icons',
    'panel.keywords': 'Keywords',
    'panel.copyDesignMd': 'Copy DESIGN.md',
    'panel.designMdCopied': 'DESIGN.md Copied',
    'panel.specHintTitle': 'Use with Claude Code, Cursor, Antigravity, or v0',
    'panel.specHintBody':
      'Drop DESIGN.md in your repo root so your coding agent builds with exact OKLch tokens and states.',

    // Presets & Brands Menu
    'menu.presetsTab': 'Style Presets',
    'menu.brandsTab': 'Brands',
    'menu.searchBrands': 'Search Linear, Stripe, Apple, Spotify…',
    'menu.noMatch': 'No brands match',

    // Shortcuts Dialog
    'shortcuts.title': 'Keyboard Shortcuts',
    'shortcuts.screens': 'Switch screen archetype',
    'shortcuts.presets': 'Presets & Brand systems',
    'shortcuts.designTheme': 'Cycle design theme (Light / Dark / System)',
    'shortcuts.appTheme': 'Toggle playground shell theme',
    'shortcuts.locale': 'Switch language (EN / ES)',
    'shortcuts.share': 'Copy shareable URL',
    'shortcuts.close': 'Close dialog / menu',

    // Footer
    'footer.playground':
      'Tune presets & brand systems live, then drop DESIGN.md into your AI coding agent.',
    'footer.madeBy': 'Built by',

    // Landing Page
    'landing.nav.playground': 'Open Playground',
    'landing.badge': '9 presets · 24 brand systems · DESIGN.md v0.4',
    'landing.headlineLead': 'Design systems',
    'landing.headlineAccent': 'your AI won’t break.',
    'landing.subhead':
      'Explore 9 visual directions and 24 canonical brand systems in a live multi-device playground. Verify WCAG 2.1 AA contrast in OKLch and export a deterministic DESIGN.md for Claude Code, Cursor, Antigravity, or v0.',
    'landing.cta.play': 'Open Playground',
    'landing.cta.spec': 'Explore DESIGN.md',
    'landing.live': 'Interactive live preview below',
    'landing.scrollHint': 'Explore live',

    'landing.zoom.eyebrow': 'Perceptual Tokens',
    'landing.zoom.title': 'Scroll, and watch raw chaos become a system.',
    'landing.zoom.cardTitle': 'UIForge Design Spec',
    'landing.zoom.cardSub': 'OKLch · WCAG 2.1 AA · 9 Sections',
    'landing.zoom.chip.color': 'OKLch Primary',
    'landing.zoom.chip.contrast': 'WCAG Contrast',
    'landing.zoom.chip.radius': 'Shape & Blur',
    'landing.zoom.chip.brands': 'Brand Catalog',

    'landing.statement':
      'Nine *presets*. Twenty-four *brand* systems. Eight *screens* ready for any AI *agent*.',

    'landing.showcase.eyebrow': 'Interactive Studio',
    'landing.showcase.title': 'One *product*. Any visual *language*.',
    'landing.showcase.desc':
      'Switch between canonical brand systems and style presets below — every OKLch token, radius, font, and WCAG ratio updates live.',
    'landing.showcase.openWith': 'Open this exact setup in Playground',

    'landing.spec.eyebrow': 'Deterministic Spec',
    'landing.spec.title': 'Stop AI-slop with a 9-section *DESIGN.md*.',
    'landing.spec.desc':
      'Instead of vague prompts like “make it modern”, hand your coding agent exact HEX + OKLch palettes, fluid typography, spacing multiples, 9-state matrices, and copy-paste CSS custom properties.',
    'landing.spec.b1': 'Perceptual OKLch color system + live WCAG 2.1 AA contrast verification',
    'landing.spec.b2': '8 responsive page archetypes (Landing, Dashboard, E-commerce, Auth, Pricing…)',
    'landing.spec.b3': 'Export DESIGN.md, :root CSS variables, standalone HTML, or PNG mockups',

    'landing.agents.eyebrow': 'Built for AI Agents',
    'landing.agents.title': 'Works with every *coding* *agent* you use.',
    'landing.agents.desc':
      'Drop DESIGN.md at the root of your Next.js, React, Vue, SvelteKit, or Tailwind v4 repository — or reference any of the 137 brand cards in design-systems/.',
    'landing.agents.c1.title': 'Claude Code & Antigravity',
    'landing.agents.c1.desc': 'Reference @DESIGN.md or load the bundled Open Design skills/ manifests.',
    'landing.agents.c2.title': 'Cursor & Windsurf',
    'landing.agents.c2.desc': 'Pin DESIGN.md and tokens.css to context so every component matches.',
    'landing.agents.c3.title': 'v0 & Frontend Builders',
    'landing.agents.c3.desc': 'Copy the 1-paragraph Quick Prompt or full 9-section spec in one click.',

    'landing.steps.eyebrow': 'Workflow',
    'landing.steps.title': 'From idea to production tokens in 30 seconds.',
    'landing.steps.s1.title': '1. Pick a preset or brand',
    'landing.steps.s1.desc': 'Start from Linear, Stripe, Apple HIG, Anthropic, Glassmorphism, or Neobrutalism.',
    'landing.steps.s2.title': '2. Tune live & check WCAG',
    'landing.steps.s2.desc': 'Rotate OKLch hue, adjust spacing, font scale, and surface translucency across devices.',
    'landing.steps.s3.title': '3. Drop DESIGN.md in your repo',
    'landing.steps.s3.desc': 'Copy DESIGN.md or tokens.css and let your AI build cohesive, accessible UI.',

    'landing.final.eyebrow': 'Free & Open Source',
    'landing.final.title': 'Design your *system* once. Ship everywhere.',
    'landing.final.desc':
      'Open the full 3-panel playground to test all 8 screen archetypes, 24 brand systems, and live OKLch sliders.',
    'landing.footer': 'UIForge · Design System Playground & DESIGN.md Generator',
  },

  es: {
    'brand.name': 'UIForge',
    'brand.tagline': 'Sistemas de diseño para agentes IA',

    // Screens
    'screen.landing': 'Landing',
    'screen.dashboard': 'Dashboard',
    'screen.ecommerce': 'E-commerce',
    'screen.auth': 'Auth',
    'screen.profile': 'Perfil',
    'screen.pricing': 'Precios',
    'screen.blog': 'Blog',
    'screen.components': 'Componentes',

    // Header & Actions
    'actions.share': 'Compartir',
    'actions.copied': 'Copiado',
    'actions.copy': 'Copiar',
    'actions.copyAll': 'Copiar todo',
    'actions.quick': 'Rápido',
    'actions.reset': 'Resetear',
    'actions.shortcuts': 'Atajos de teclado',
    'actions.locale': 'Cambiar idioma',
    'actions.theme.light': 'Cambiar a tema claro',
    'actions.theme.dark': 'Cambiar a tema oscuro',
    'actions.presets': 'Presets y Marcas',

    // Playground Tabs & Panels
    'panel.preview': 'Vista previa',
    'panel.properties': 'Propiedades',
    'panel.code': 'DESIGN.md',
    'panel.wallpaper': 'Fondo',
    'panel.tokens': 'Tokens',
    'panel.html': 'HTML',
    'panel.liveTuning': 'Ajuste en Vivo',
    'panel.doubleClickReset': 'Doble clic resetea',
    'panel.hueShift': 'Rotación de matiz',
    'panel.sectionSpacing': 'Espaciado secciones',
    'panel.fontScale': 'Escala tipográfica',
    'panel.surfaceOpacity': 'Opacidad superficie',
    'panel.previewTheme': 'Tema del diseño',
    'panel.theme.light': 'Claro',
    'panel.theme.dark': 'Oscuro',
    'panel.theme.system': 'Sistema',
    'panel.density': 'Densidad',
    'panel.density.compact': 'Compacta',
    'panel.density.normal': 'Normal',
    'panel.density.spacious': 'Amplia',
    'panel.radius': 'Radio',
    'panel.motion': 'Animación',
    'panel.palette': 'Paleta',
    'panel.primary': 'Primario',
    'panel.secondary': 'Secundario',
    'panel.accent': 'Acento',
    'panel.typography': 'Tipografía',
    'panel.heading': 'Títulos',
    'panel.body': 'Cuerpo',
    'panel.brandStack': 'Marca y Stack',
    'panel.refSystem': 'Sistema de referencia',
    'panel.brandName': 'Nombre de marca / producto',
    'panel.framework': 'Framework destino',
    'panel.tone': 'Tono de voz',
    'panel.icons': 'Iconos',
    'panel.keywords': 'Palabras clave',
    'panel.copyDesignMd': 'Copiar DESIGN.md',
    'panel.designMdCopied': 'DESIGN.md Copiado',
    'panel.specHintTitle': 'Úsalo con Claude Code, Cursor, Antigravity o v0',
    'panel.specHintBody':
      'Coloca DESIGN.md en la raíz de tu repo para que tu agente construya con tokens OKLch y estados exactos.',

    // Presets & Brands Menu
    'menu.presetsTab': 'Presets visuales',
    'menu.brandsTab': 'Marcas',
    'menu.searchBrands': 'Buscar Linear, Stripe, Apple, Spotify…',
    'menu.noMatch': 'Sin resultados para',

    // Shortcuts Dialog
    'shortcuts.title': 'Atajos de teclado',
    'shortcuts.screens': 'Cambiar tipo de pantalla',
    'shortcuts.presets': 'Menú de Presets y Marcas',
    'shortcuts.designTheme': 'Alternar tema del diseño (Claro / Oscuro / Sistema)',
    'shortcuts.appTheme': 'Alternar tema del playground',
    'shortcuts.locale': 'Cambiar idioma (EN / ES)',
    'shortcuts.share': 'Copiar enlace compartible',
    'shortcuts.close': 'Cerrar diálogo / menú',

    // Footer
    'footer.playground':
      'Ajusta presets y marcas en vivo, y lleva DESIGN.md directo a tu agente de código.',
    'footer.madeBy': 'Creado por',

    // Landing Page
    'landing.nav.playground': 'Abrir Playground',
    'landing.badge': '9 presets · 24 marcas · DESIGN.md v0.4',
    'landing.headlineLead': 'Sistemas de diseño',
    'landing.headlineAccent': 'que tu IA respeta.',
    'landing.subhead':
      'Explora 9 direcciones visuales y 24 sistemas de marca reales en un playground multi-dispositivo. Verifica contraste WCAG 2.1 AA en OKLch y exporta un DESIGN.md determinista para Claude Code, Cursor, Antigravity o v0.',
    'landing.cta.play': 'Abrir Playground',
    'landing.cta.spec': 'Ver DESIGN.md',
    'landing.live': 'Prueba interactiva en vivo abajo',
    'landing.scrollHint': 'Explorar en vivo',

    'landing.zoom.eyebrow': 'Tokens Perceptuales',
    'landing.zoom.title': 'Haz scroll y mira cómo nace un sistema real.',
    'landing.zoom.cardTitle': 'UIForge Design Spec',
    'landing.zoom.cardSub': 'OKLch · WCAG 2.1 AA · 9 Secciones',
    'landing.zoom.chip.color': 'Primario OKLch',
    'landing.zoom.chip.contrast': 'Contraste WCAG',
    'landing.zoom.chip.radius': 'Forma y Blur',
    'landing.zoom.chip.brands': 'Marcas Reales',

    'landing.statement':
      'Nueve *presets*. Veinticuatro *marcas* reales. Ocho *pantallas* listas para tu *agente* IA.',

    'landing.showcase.eyebrow': 'Estudio Interactivo',
    'landing.showcase.title': 'Un mismo *producto*. Cualquier lenguaje *visual*.',
    'landing.showcase.desc':
      'Cambia entre sistemas de marca reales y presets visuales aquí mismo: cada token OKLch, radio, fuente y contraste WCAG se recalcula al instante.',
    'landing.showcase.openWith': 'Abrir esta configuración en el Playground',

    'landing.spec.eyebrow': 'Especificación Determinista',
    'landing.spec.title': 'Cero estética genérica con *DESIGN.md*.',
    'landing.spec.desc':
      'En lugar de prompts ambiguos como “hazlo moderno”, entrégale a tu agente paletas exactas HEX + OKLch, tipografía fluida, escala de espaciado, matriz de 9 estados y variables CSS listas para pegar.',
    'landing.spec.b1': 'Sistema de color perceptual OKLch + auditoría WCAG 2.1 AA en tiempo real',
    'landing.spec.b2': '8 arquetipos responsivos (Landing, Dashboard, E-commerce, Auth, Precios…)',
    'landing.spec.b3': 'Exporta DESIGN.md, variables CSS :root, HTML autónomo o capturas PNG',

    'landing.agents.eyebrow': 'Para Agentes de IA',
    'landing.agents.title': 'Funciona con cada *agente* que ya usas.',
    'landing.agents.desc':
      'Guarda DESIGN.md en la raíz de tu proyecto Next.js, React, Vue, SvelteKit o Tailwind v4 — o usa cualquiera de las 137 fichas en design-systems/.',
    'landing.agents.c1.title': 'Claude Code y Antigravity',
    'landing.agents.c1.desc': 'Referencia @DESIGN.md o carga los manifiestos Open Design de skills/.',
    'landing.agents.c2.title': 'Cursor y Windsurf',
    'landing.agents.c2.desc': 'Fija DESIGN.md y tokens.css en el contexto para mantener coherencia total.',
    'landing.agents.c3.title': 'v0 y Generadores UI',
    'landing.agents.c3.desc': 'Copia el Quick Prompt de 1 párrafo o la especificación completa en un clic.',

    'landing.steps.eyebrow': 'Flujo de trabajo',
    'landing.steps.title': 'De idea a tokens de producción en 30 segundos.',
    'landing.steps.s1.title': '1. Elige un preset o marca',
    'landing.steps.s1.desc': 'Parte desde Linear, Stripe, Apple HIG, Anthropic, Glassmorphism o Neobrutalism.',
    'landing.steps.s2.title': '2. Ajusta en vivo y valida WCAG',
    'landing.steps.s2.desc': 'Rota el matiz OKLch, ajusta espaciado, escala de fuente y translucidez en cada marco.',
    'landing.steps.s3.title': '3. Lleva DESIGN.md a tu repo',
    'landing.steps.s3.desc': 'Copia DESIGN.md o tokens.css y deja que tu IA construya interfaces cohesivas.',

    'landing.final.eyebrow': 'Gratis y Open Source',
    'landing.final.title': 'Diseña tu *sistema* una vez. Despliega en todo.',
    'landing.final.desc':
      'Abre el playground de 3 paneles para probar las 8 pantallas, las 24 marcas y los sliders OKLch en tiempo real.',
    'landing.footer': 'UIForge · Playground de Sistemas de Diseño y Generador DESIGN.md',
  },
} as const

export type TranslationKey = keyof typeof dictionaries.en
