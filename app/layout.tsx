import type { Metadata, Viewport } from 'next'
import { Space_Grotesk } from 'next/font/google'
import { Providers } from './providers'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'UIForge — Design Playground for AI Agents',
  description:
    'Generate stunning UI prompts and design systems. Explore 9 design styles, preview on any device, and export DESIGN.md files for AI coding agents.',
  generator: 'v0.app',
  keywords: ['UI design', 'design system', 'AI agent', 'prompt generator', 'design playground'],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0f0f0f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${spaceGrotesk.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
