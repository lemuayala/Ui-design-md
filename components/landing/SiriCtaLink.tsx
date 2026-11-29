'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'

export function SiriCtaLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <span className="siri-glow inline-flex rounded-full">
      <Link
        href={href}
        className={cn(
          'group relative z-10 inline-flex items-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background sm:px-8 sm:py-4 sm:text-base',
          'shadow-[0_10px_30px_-12px_oklch(0.7_0.18_250_/_0.45)] transition-[transform,box-shadow] duration-300 hover:shadow-[0_12px_36px_-10px_oklch(0.65_0.22_250_/_0.55)]',
          'active:scale-[0.97] focus-ring',
          className,
        )}
      >
        {children}
      </Link>
    </span>
  )
}
