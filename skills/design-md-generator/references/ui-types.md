# References · UI Types (8)

Each `ui_type` declares the minimum components a generated DESIGN.md must specify.

| ui_type | Label | Mandatory components |
|---------|-------|---------------------|
| `landing` | Landing Page | Nav · Hero · Social proof · Features grid (3) · Pricing teaser · CTA · Footer |
| `dashboard` | Dashboard | Sidebar · Topbar · 4 KPI cards · Chart · Data table · Empty state · Toast |
| `ecommerce` | E-commerce | Nav + search · Filters · Product grid · Product card · Cart drawer · Checkout · Order summary |
| `auth` | Auth / Onboarding | Split layout · Form (email + password) · OAuth buttons · OTP · Forgot password · Sign-up CTA |
| `profile` | Profile / Settings | Tabs nav · Avatar uploader · Bio form · Notification prefs · Danger zone |
| `pricing` | Pricing | Header · Toggle (mensual/anual) · 3 planes · Feature comparison · FAQ accordion · CTA |
| `blog` | Blog / Content | Header · Featured post · Article list · Tags · Reading progress · Author card |
| `components` | Component Kit | Buttons (5 variantes) · Inputs · Selects · Toggles · Badges · Alerts · Modals · Toasts |

For every component, the generated DESIGN.md includes:

- **Anatomy** — labelled parts.
- **Variants/props** — minimum 3.
- **9-state matrix** — Default, Hover, Focus-visible, Active, Disabled, Loading, Empty, Error, Success.
- **Accessibility notes** — labels, focus, target size, ARIA.

Reference implementation per UI type lives in `lib/preview-html.ts`.
