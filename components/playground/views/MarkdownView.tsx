'use client'

import { useMemo, useState } from 'react'
import { usePlayground } from '@/lib/playground-context'
import { generatePrompt, generateShortPrompt } from '@/lib/prompt-generator'
import { getBrandSystemById } from '@/lib/brand-systems'
import { downloadText } from '@/lib/preview-export'
import { Copy, Check, Download } from 'lucide-react'
import { cn } from '@/lib/utils'

export function MarkdownView() {
  const { state } = usePlayground()
  const activeBrand = getBrandSystemById(state.brand.designSystem)
  const [copied, setCopied] = useState(false)
  const [copiedShort, setCopiedShort] = useState(false)

  const md = useMemo(() => generatePrompt(state), [state])
  const short = useMemo(() => generateShortPrompt(state), [state])

  async function copy(text: string, set: (v: boolean) => void) {
    try {
      await navigator.clipboard.writeText(text)
      set(true)
      window.setTimeout(() => set(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-panel-border glass-header shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">DESIGN.md</span>
          <span className="text-[10px] text-muted-foreground/50 tabular-nums">
            {md.length.toLocaleString()} chars
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => copy(short, setCopiedShort)}
            className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors"
          >
            {copiedShort ? (
              <Check className="w-3 h-3 text-emerald-400" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            Quick prompt
          </button>
          <button
            type="button"
            onClick={() =>
              downloadText(
                `DESIGN-${activeBrand ? activeBrand.id : state.preset.id}-${state.uiType.id}.md`,
                md,
                'text/markdown',
              )
            }
            className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors"
          >
            <Download className="w-3 h-3" />
            Descargar .md
          </button>
          <button
            type="button"
            onClick={() => copy(md, setCopied)}
            className={cn(
              'flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[10px] font-bold transition-opacity',
              copied
                ? 'bg-emerald-500/15 text-emerald-300'
                : 'bg-primary text-primary-foreground hover:opacity-90',
            )}
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copiado' : 'Copiar todo'}
          </button>
        </div>
      </div>

      <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[1fr_minmax(280px,360px)]">
        <pre className="overflow-auto px-5 py-4 font-mono text-[11px] leading-relaxed text-foreground/90 whitespace-pre-wrap break-words border-r border-panel-border bg-black/20">
          {md}
        </pre>

        <aside className="overflow-auto p-4 space-y-4 glass-header">
          <section>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
              Quick prompt
            </p>
            <p className="text-[11px] text-muted-foreground leading-relaxed bg-secondary/40 rounded-lg p-2.5 border border-panel-border line-clamp-[12]">
              {short}
            </p>
          </section>

          <section>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
              Cómo usar
            </p>
            <ol className="space-y-1 text-[11px] text-muted-foreground leading-relaxed">
              <li>1. Ajusta los controles del panel derecho.</li>
              <li>2. El DESIGN.md se actualiza al instante.</li>
              <li>3. Copia o descarga y pásaselo a tu agente.</li>
            </ol>
          </section>

          <section>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
              Stack actual
            </p>
            <ul className="text-[11px] text-muted-foreground space-y-0.5">
              {activeBrand && <li>Brand · {activeBrand.name}</li>}
              <li>Preset · {state.preset.name}</li>
              <li>UI · {state.uiType.name}</li>
              <li>Tech · {state.techStack}</li>
              <li>Tone · {state.brand.contentTone}</li>
              <li>Density · {state.brand.spacingDensity}</li>
              <li>Dark · {state.brand.darkMode}</li>
              <li>Anim · {state.brand.animationLevel}</li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  )
}
