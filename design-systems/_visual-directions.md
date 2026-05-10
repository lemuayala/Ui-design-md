# Visual Directions · 5 Curated Schools

The 5 schools used by `design-md-generator` to map presets and brand systems to a coherent aesthetic.

| Direction | Colors | Typography | Vibe | Presets | Brand systems |
|-----------|--------|------------|------|---------|---------------|
| **Editorial Monocle** | Black, Red, Cream | Serif (Playfair, Libre Baskerville) | Magazine, long-form, high contrast | `editorial` | anthropic · vagalume · ghost |
| **Modern Minimal** | Black, White, Gray + 1 accent | Sans (Inter, DM Sans) | Quiet, refined, premium | `minimalist`, `corporate-saas`, `aurora-dark` | linear · stripe · apple · notion · figma · tailwind · shadcn · airbnb · radix |
| **Tech Utility** | Blue, Slate, Cyan, Black | Mono + Sans (JetBrains, Inter) | Developer-first, dense, futuristic | `cyberpunk`, `aurora-dark`, `glassmorphism` | vercel · supabase · planetscale · neon · cockroachdb · cloudflare · railway · fly |
| **Brutalist** | Black, Cream, one neon | Bold (Space Grotesk, Archivo) | Raw, loud, confident | `neobrutalism`, `retro-80s` | brutalist-bw · cyber-neon · retro-wave |
| **Soft Warm** | Earth, Terracotta, Sand, Cream | Humanist (Lora, Source Sans) | Friendly, earthy, alive | `nature-organic` | nature-earth · soft-warm |

The generator picks one school based on `(preset, content_tone, brand_keywords)`.

## How a school is chosen

Heuristic order:

1. If `design_system` is set, use the school of that brand.
2. Else if `preset` ∈ {editorial}, → Editorial Monocle.
3. Else if `preset` ∈ {neobrutalism, retro-80s}, → Brutalist.
4. Else if `preset` ∈ {nature-organic} or `content_tone` ∈ {luxury}, → Soft Warm.
5. Else if `preset` ∈ {cyberpunk, glassmorphism, aurora-dark} or stack ∈ {next, react} with `keywords ⊃ {api, dev, edge, deploy}`, → Tech Utility.
6. Else → Modern Minimal.

## Why 5 schools?

Five buckets cover ~95% of credible product systems while remaining mutually exclusive. Adding more would dilute the contract; fewer would force unnatural pairings.
