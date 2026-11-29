import { ImageResponse } from 'next/og'
import { SITE } from '@/lib/config'

export const alt = 'UIForge — Design System Playground & DESIGN.md Compiler'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'radial-gradient(circle at 18% 20%, #172554 0%, #090b10 58%, #050608 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'linear-gradient(135deg, #0a84ff, #38f9d7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '7px',
                  background: 'rgba(10,12,18,0.75)',
                  border: '1px solid rgba(255,255,255,0.35)',
                }}
              />
            </div>
            <span style={{ fontSize: '30px', fontWeight: 700, letterSpacing: '-0.02em' }}>
              {SITE.name}
            </span>
          </div>

          <div
            style={{
              padding: '8px 18px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.16)',
              background: 'rgba(255,255,255,0.06)',
              fontSize: '18px',
              color: '#94a3b8',
            }}
          >
            24 Brand Systems · 9 Presets · OKLch · WCAG AA
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '74px',
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
            }}
          >
            Design systems your AI won’t break.
          </div>
          <div style={{ fontSize: '26px', color: '#94a3b8', lineHeight: 1.4 }}>
            Tune real brand palettes in OKLch, verify WCAG 2.1 AA contrast, and export a 9-section DESIGN.md spec.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {['#0a84ff', '#5e6ad2', '#635bff', '#cc785c', '#1db954', '#3ecf8e'].map((hex) => (
            <div
              key={hex}
              style={{
                width: '44px',
                height: '16px',
                borderRadius: '999px',
                background: hex,
              }}
            />
          ))}
          <span style={{ marginLeft: 'auto', fontSize: '20px', color: '#cbd5e1' }}>
            DESIGN.md · :root CSS · Tailwind v4 · W3C JSON
          </span>
        </div>
      </div>
    ),
    { ...size },
  )
}
