import { cn } from '@/lib/utils'

function mdLineMeta(line: string) {
  const trimmed = line.trimStart()
  return {
    trimmed,
    isHeading: trimmed.startsWith('#'),
    isTable: trimmed.startsWith('|'),
    isFence: trimmed.startsWith('```'),
    isQuote: trimmed.startsWith('>'),
    isHr: /^---+$/.test(trimmed),
  }
}

function MdInline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter((p) => p.length > 0)
  if (parts.length === 1) return <>{text}</>

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-foreground">
              {part.slice(2, -2)}
            </strong>
          )
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <span
              key={i}
              className="rounded bg-foreground/[0.06] px-1 text-[0.95em] text-emerald-600 dark:text-emerald-400/90"
            >
              {part.slice(1, -1)}
            </span>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

export function DesignMdLine({
  line,
  lineNumber,
}: {
  line: string
  lineNumber: number
}) {
  const { isHeading, isTable, isFence, isQuote, isHr } = mdLineMeta(line)

  return (
    <div className="flex w-full min-w-0 gap-2 sm:gap-0">
      <span className="w-7 shrink-0 select-none text-right text-muted-foreground/40 tabular-nums sm:w-9 sm:pr-4">
        {lineNumber}
      </span>
      <span
        className={cn(
          'min-w-0 flex-1',
          isTable && 'block overflow-x-auto overscroll-x-contain whitespace-pre text-[10.5px] sm:text-[12px]',
          isFence && 'whitespace-pre text-[10.5px] sm:text-[12px]',
          !isTable && !isFence && 'whitespace-pre-wrap break-words',
          isHeading && 'font-semibold text-primary',
          isFence && 'text-emerald-500/90 dark:text-emerald-400/80',
          isTable && 'text-muted-foreground',
          isQuote && 'text-sky-600/90 dark:text-sky-300/85 italic',
          isHr && 'text-muted-foreground/40',
          !isHeading && !isFence && !isTable && !isQuote && !isHr && 'text-foreground/85',
        )}
      >
        {line ? <MdInline text={line} /> : '\u00A0'}
      </span>
    </div>
  )
}

export function CodeLineView({ source }: { source: string }) {
  const lines = source.trim().split('\n')
  return (
    <div className="gg-scroll h-full overflow-auto overscroll-contain px-3 py-3 sm:px-5 sm:py-4">
      <code className="block w-full min-w-0 font-mono text-[11.5px] leading-[1.65] sm:text-[12px]">
        {lines.map((line, i) => {
          const trimmed = line.trimStart()
          const isComment = trimmed.startsWith('/*') || trimmed.startsWith('<!--')
          const isVar = trimmed.startsWith('--')
          return (
            <div key={i} className="flex w-full min-w-0 gap-2 sm:gap-0">
              <span className="w-7 shrink-0 select-none text-right text-muted-foreground/40 tabular-nums sm:w-9 sm:pr-4">
                {i + 1}
              </span>
              <span
                className={cn(
                  'min-w-0 flex-1 whitespace-pre-wrap break-words',
                  isComment && 'italic text-muted-foreground/65',
                  isVar && 'text-sky-600 dark:text-sky-300/90',
                  !isComment && !isVar && 'text-foreground/85',
                )}
              >
                {line || '\u00A0'}
              </span>
            </div>
          )
        })}
      </code>
    </div>
  )
}
