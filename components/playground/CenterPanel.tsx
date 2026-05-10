'use client'

import { usePlayground } from '@/lib/playground-context'
import { BrowserView } from './views/BrowserView'
import { MarkdownView } from './views/MarkdownView'
import { TokensView } from './views/TokensView'

export function CenterPanel() {
  const { view } = usePlayground()

  return (
    <div
      id={`view-${view}`}
      role="tabpanel"
      aria-label="Vista activa"
      className="flex h-full flex-col overflow-hidden glass-panel border-l border-r"
    >
      {view === 'browser' && <BrowserView />}
      {view === 'markdown' && <MarkdownView />}
      {view === 'tokens' && <TokensView />}
    </div>
  )
}
