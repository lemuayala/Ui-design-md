'use client'

import { usePlayground } from '@/lib/playground-context'
import { BrowserView } from './views/BrowserView'
import { MarkdownView } from './views/MarkdownView'
import { TokensView } from './views/TokensView'
import { CenterViewTabs } from './center-view-tabs'

export function CenterPanel() {
  const { view } = usePlayground()

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <CenterViewTabs className="mx-3 mt-2 mb-1" />
      <div
        id={`view-${view}`}
        role="tabpanel"
        aria-label="Vista activa"
        className="gg-scroll flex min-h-0 flex-1 flex-col overflow-hidden"
      >
        {view === 'browser' && <BrowserView />}
        {view === 'markdown' && <MarkdownView />}
        {view === 'tokens' && <TokensView />}
      </div>
    </div>
  )
}