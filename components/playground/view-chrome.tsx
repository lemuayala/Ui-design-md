'use client'

import { cn } from '@/lib/utils'

/** Barra superior compartida por vistas del panel central (estilo Glass UI). */
export function ViewChrome({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-between gap-2 border-b border-border/60 bg-background/90 px-2 py-2 backdrop-blur-none max-lg:bg-background/90 sm:px-3 lg:bg-background/55 lg:backdrop-blur-md',
        className,
      )}
    >
      {children}
    </div>
  )
}
