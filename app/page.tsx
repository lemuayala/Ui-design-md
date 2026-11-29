'use client'

import { useEffect } from 'react'
import { LandingPage } from '@/components/landing/LandingPage'

function LegacyShareRedirect() {
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search)
    if (sp.has('ui') || sp.has('preset') || sp.has('brand')) {
      window.location.replace(`/play?${sp.toString()}`)
    }
  }, [])
  return null
}

export default function HomePage() {
  return (
    <>
      <LegacyShareRedirect />
      <LandingPage />
    </>
  )
}
