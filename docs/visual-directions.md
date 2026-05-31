# Direcciones visuales (5 escuelas)

Referencia rápida alineada con `design-systems/_visual-directions.md` y `lib/parameters.ts` (`VISUAL_DIRECTIONS`).

| Dirección | Colores | Tipografía | Vibe |
|-----------|---------|------------|------|
| **Editorial Monocle** | Negro, rojo, crema | Serif (Playfair Display) | Revista, largo aliento, alto contraste |
| **Modern Minimal** | Negro, blanco, gris + 1 acento | Sans (Inter, DM Sans) | Limpio, premium silencioso |
| **Tech Utility** | Azul, slate, blanco, cian | Mono (JetBrains) + sans | Desarrollador, denso, futurista |
| **Brutalist** | Negro, naranja, crema | Bold (Space Grotesk) | Crudo, ruidoso, seguro |
| **Soft Warm** | Tierra, terracota, arena | Humanista (Lora, Source Sans) | Cercano, orgánico, vivo |

## Uso en la herramienta

- El **preset** del playground empuja hacia una escuela (p. ej. `editorial` → Editorial Monocle).
- El **tono de contenido** y las **keywords** refinan copy y jerarquía sin romper la escuela.
- Si eliges un **`design_system`** del catálogo, sus tokens tienen prioridad sobre el preset (los colores que pongas en el panel siguen ganando).

## Relación con DESIGN.md

El generador (`lib/prompt-generator.ts` y `MEGA-PROMPT-DEEPSEEK.md`) exige **9 secciones**; la escuela visual orienta §1 Meta, §5 Shape y §9 Usage notes (do/don't).
