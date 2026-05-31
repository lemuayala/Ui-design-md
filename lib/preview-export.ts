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
  if (!doc?.body) throw new Error('Iframe no disponible para captura')

  const { default: html2canvas } = await import('html2canvas')
  const canvas = await html2canvas(doc.body, {
    useCORS: true,
    scale: 2,
    logging: false,
    backgroundColor: null,
  })
  await new Promise<void>((resolve, reject) => {
    canvas.toBlob((blob: Blob | null) => {
      if (!blob) {
        reject(new Error('No se pudo generar PNG'))
        return
      }
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      a.click()
      URL.revokeObjectURL(url)
      resolve()
    }, 'image/png')
  })
}
