export function downloadText(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function openHtmlInPrintableWindow(html: string): Window | null {
  const w = window.open('', '_blank')
  if (!w) return null
  w.document.write(html)
  w.document.close()
  return w
}

export async function captureIframeAsPng(
  iframe: HTMLIFrameElement,
  filename: string,
): Promise<void> {
  const doc = iframe.contentDocument
  if (!doc?.documentElement || !doc.body) {
    throw new Error('Preview iframe is not ready for capture')
  }

  const { domToBlob } = await import('modern-screenshot')
  const width = Math.max(doc.documentElement.clientWidth, iframe.clientWidth || 1280)
  const height = Math.max(
    doc.body.scrollHeight,
    doc.documentElement.scrollHeight,
    doc.documentElement.clientHeight,
    iframe.clientHeight || 800,
  )

  const blob = await domToBlob(doc.documentElement, {
    scale: 2,
    width,
    height,
    fetch: {
      requestInit: { mode: 'cors' },
      bypassingCache: true,
    },
  })

  if (!blob) {
    throw new Error('Failed to encode PNG blob')
  }

  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
