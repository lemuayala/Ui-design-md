'use client'

import { ScrollScene } from './ScrollScene'

const TOP = ['OKLch', 'Tokens', 'Presets', 'WCAG AA', 'DESIGN.md']
const BOTTOM = ['Next.js', 'Tailwind v4', 'Claude Code', 'Cursor', 'Antigravity']

function Row({ words, className }: { words: string[]; className: string }) {
  const all = [...words, ...words, ...words]
  return (
    <div className={`flex w-max gap-[0.45em] whitespace-nowrap ${className}`}>
      {all.map((word, i) => (
        <span key={i} className="flex items-center gap-[0.45em]">
          {word}
          <span className="gg-band-dot" />
        </span>
      ))}
    </div>
  )
}

export function LandingWordBand() {
  return (
    <ScrollScene mode="through" className="gg-band">
      <div aria-hidden="true">
        <Row words={TOP} className="gg-band-row-a" />
        <Row words={BOTTOM} className="gg-band-row-b" />
      </div>
    </ScrollScene>
  )
}
