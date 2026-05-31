export interface UIType {
  id: string
  name: string
  icon: string
  description: string
  components: string[]
}

export const UI_TYPES: UIType[] = [
  {
    id: 'landing',
    name: 'Landing Page',
    icon: 'Layout',
    description: 'Hero, features, pricing, CTA sections',
    components: ['Hero', 'Features Grid', 'Pricing Table', 'Testimonials', 'CTA', 'Footer'],
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    icon: 'LayoutDashboard',
    description: 'Sidebar, metrics, charts, data tables',
    components: ['Sidebar Nav', 'KPI Cards', 'Line Chart', 'Data Table', 'Activity Feed'],
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    icon: 'ShoppingBag',
    description: 'Product cards, cart, checkout flow',
    components: ['Product Grid', 'Product Card', 'Cart Drawer', 'Checkout Form', 'Order Summary'],
  },
  {
    id: 'auth',
    name: 'Auth / Onboarding',
    icon: 'LogIn',
    description: 'Sign in, sign up, forgot password',
    components: ['Login Form', 'Sign Up Form', 'OAuth Buttons', 'Email OTP', 'Profile Setup'],
  },
  {
    id: 'profile',
    name: 'Profile / Settings',
    icon: 'UserCircle',
    description: 'User profile, settings panels',
    components: ['Avatar Upload', 'Bio Section', 'Settings Form', 'Danger Zone', 'Notification Prefs'],
  },
  {
    id: 'pricing',
    name: 'Pricing',
    icon: 'CreditCard',
    description: 'Pricing tiers, feature comparison',
    components: ['Billing Toggle', 'Pricing Cards', 'Feature List', 'FAQ Accordion', 'CTA Banner'],
  },
  {
    id: 'blog',
    name: 'Blog / Content',
    icon: 'BookOpen',
    description: 'Article list, post page, categories',
    components: ['Article Card', 'Featured Post', 'Tag Filters', 'Reading Progress', 'Author Card'],
  },
  {
    id: 'components',
    name: 'Component Kit',
    icon: 'Puzzle',
    description: 'Buttons, forms, modals, cards',
    components: ['Button Variants', 'Form Elements', 'Modal Dialog', 'Toast / Alert', 'Data Card'],
  },
]
