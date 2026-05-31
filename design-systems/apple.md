# DESIGN.md — Apple HIG

## 1. Meta
- **Brand:** Apple Human Interface Guidelines
- **Direction:** Modern Minimal
- **Vibe:** "Clarity, deference, depth." iOS / macOS / visionOS unified.
- **Source:** developer.apple.com/design/human-interface-guidelines.

## 2. Color System (Light + Dark adaptive)

| Role | Light | Dark |
|------|-------|------|
| systemBackground | `#ffffff` | `#000000` |
| secondarySystemBackground | `#f2f2f7` | `#1c1c1e` |
| tertiarySystemBackground | `#ffffff` | `#2c2c2e` |
| label (text) | `#000000` | `#ffffff` |
| secondaryLabel | `rgba(60,60,67,.60)` | `rgba(235,235,245,.60)` |
| tertiaryLabel | `rgba(60,60,67,.30)` | `rgba(235,235,245,.30)` |
| systemBlue | `#007aff` | `#0a84ff` |
| systemGreen | `#34c759` | `#30d158` |
| systemRed | `#ff3b30` | `#ff453a` |
| systemOrange | `#ff9500` | `#ff9f0a` |
| separator | `rgba(60,60,67,.29)` | `rgba(84,84,88,.65)` |

OKLch values are auto-derived; HEX is the source of truth in HIG.

## 3. Typography
- **Display / Body:** SF Pro (Variable). New York for editorial.
- Dynamic Type: respects user font scale (XS → AX5).

| Role | Font | Weight | Size |
|------|------|--------|------|
| Large Title | SF Pro Display | 700 | 34 |
| Title 1 | SF Pro Display | 700 | 28 |
| Headline | SF Pro Text | 600 | 17 |
| Body | SF Pro Text | 400 | 17 |
| Caption | SF Pro Text | 400 | 12 |

## 4. Spacing
8-grid (4 inside compact). Safe areas: iPhone 44pt top, 34pt bottom. Tap target 44 × 44.

## 5. Shape & Elevation
- Radius: 4 · 8 · 12 · 16 · 22 · 28 (continuous corners, "squircle").
- Materials (visionOS / macOS): regular · thick · thin · ultraThin · chrome.
- Elevation via materials, not by drop shadows.

## 6. Components
- **Toolbar** — large title collapses to compact.
- **Tab bar** — bottom on iPhone, top on iPad.
- **Cards** — corner radius 16, no border on light background.
- **Modals** — sheet (medium / large detents) or full screen.

## 7. States
Standard 9 + system: pressed (scale .96), highlighted, selected, dragged, drop-target.

## 8. Accessibility
- Dynamic Type mandatory.
- VoiceOver labels for all interactive.
- Reduce Motion / Reduce Transparency / Differentiate Without Color: all respected.

## 9. Usage notes
**Do**
- Use systemBlue for primary actions.
- Lean on materials for layering, not shadows.
- Respect Dynamic Type scale; never lock the font.

**Don't**
- Use brand colors for interactive primitives.
- Fight platform conventions (sheet detents, tab placements).
- Mix custom rounded corners with system squircle.
