import type { Metadata } from 'next'
import { PlaygroundLayout } from '@/components/playground/PlaygroundLayout'
import { PLAY_METADATA } from '@/lib/seo'

export const metadata: Metadata = PLAY_METADATA

export default function PlayPage() {
  return <PlaygroundLayout />
}
