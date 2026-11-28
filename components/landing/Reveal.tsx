'use client'

import {
  Fragment,
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/utils'
import { parseMarkedWords } from '@/lib/marked-words'
import { markShown, observeReveal } from '@/lib/reveal-observer'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  as?: ElementType
  id?: string
  style?: CSSProperties
} & Record<`data-${string}`, string | boolean | undefined>

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
  style,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => (ref.current ? observeReveal(ref.current, markShown) : undefined), [])
  return (
    <Tag
      ref={ref}
      className={cn('gg-reveal', className)}
      style={{ '--d': `${delay * 70}ms`, ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function RevealWords({
  text,
  className,
  as: Tag = 'h2',
  id,
}: {
  text: string
  className?: string
  as?: ElementType
  id?: string
}) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => (ref.current ? observeReveal(ref.current, markShown) : undefined), [text])
  const words = parseMarkedWords(text)
  return (
    <Tag ref={ref} id={id} className={cn('gg-reveal-words', className)}>
      {words.map(({ text: word, key }, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="gg-word-mask">
            <span
              className={cn('gg-word', key && 'gg-text-accent')}
              style={{ '--i': i } as CSSProperties}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  )
}
