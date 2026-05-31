'use client'

import * as React from 'react'

/** Mismo breakpoint que Glass UI playground (`lg` = 1024px). */
export const PLAYGROUND_MOBILE_MAX_WIDTH = 1023

export function usePlaygroundMobile() {
  const [isMobile, setIsMobile] = React.useState(false)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${PLAYGROUND_MOBILE_MAX_WIDTH}px)`)
    const onChange = () => setIsMobile(mql.matches)
    mql.addEventListener('change', onChange)
    onChange()
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return isMobile
}
