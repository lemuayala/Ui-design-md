"use client"

import { animate, utils } from "animejs"
import type { TargetsParam, DOMTarget } from "animejs"

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function setHidden(targets: TargetsParam) {
  utils.set(targets, { opacity: 0, scale: 0.96 })
}

export function reveal(targets: TargetsParam) {
  utils.set(targets, { opacity: 1, scale: 1 })
}

export function animateFrameEnter(el: DOMTarget, onComplete?: () => void) {
  if (prefersReducedMotion()) {
    reveal(el)
    onComplete?.()
    return
  }
  animate(el, {
    opacity: [0, 1],
    scale: [0.96, 1],
    translateY: [6, 0],
    duration: 420,
    ease: "out(4)",
    onComplete,
  })
}
