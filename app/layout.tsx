import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Providers } from './providers'
import { AppBackground } from '@/components/playground/AppBackground'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'UIForge — Design System Playground for AI Agents',
  description:
    'Tune presets and canonical brand design systems in a live playground, inspect WCAG contrast, and export DESIGN.md specs for coding agents.',
  keywords: ['UI design', 'design system', 'DESIGN.md', 'AI coding agent', 'OKLch', 'playground'],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0c' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <AppBackground />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
