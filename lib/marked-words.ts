export interface MarkedWord {
  text: string
  key: boolean
}

export function parseMarkedWords(sentence: string): MarkedWord[] {
  let inKey = false
  return sentence
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => {
      const opens = raw.startsWith('*')
      const closes = /\*[^\w]*$/.test(raw) && (raw.length > 1 || !opens)
      const key = inKey || opens
      if (opens) inKey = true
      if (closes) inKey = false
      return { text: raw.replace(/\*/g, ''), key }
    })
}
