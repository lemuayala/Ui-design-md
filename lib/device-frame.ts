/** Viewports alineados con Glass UI playground. */
export const IPHONE_17_PRO_MAX = {
  width: 440,
  height: 956,
  radius: '3rem',
  label: 'iPhone',
} as const

export const IPAD_PRO_11 = {
  width: 834,
  height: 1194,
  radius: '2.5rem',
  label: 'iPad',
} as const

export const DESKTOP_PREVIEW_FRAME = {
  width: 1280,
  height: 800,
  radius: '0.75rem',
  label: 'Full',
  titlebar: 28,
} as const

export type PreviewDeviceFrame = 'iphone' | 'ipad' | 'full'

export const PREVIEW_DEVICE_FRAMES: Record<
  PreviewDeviceFrame,
  {
    width: number
    height: number
    radius: string
    label: string
    titlebar?: number
  }
> = {
  iphone: IPHONE_17_PRO_MAX,
  ipad: IPAD_PRO_11,
  full: DESKTOP_PREVIEW_FRAME,
}

/**
 * Logical frame insets (simulate iOS safe area inside the device).
 * iPhone 17 Pro Max: status + Dynamic Island ~59px arriba, home ~34px abajo.
 */
export interface DeviceSafeInsets {
  top: number
  bottom: number
  left: number
  right: number
}

export const DEVICE_SAFE_INSETS: Record<PreviewDeviceFrame, DeviceSafeInsets> = {
  iphone: { top: 59, bottom: 34, left: 0, right: 0 },
  ipad: { top: 24, bottom: 20, left: 0, right: 0 },
  full: { top: 0, bottom: 0, left: 0, right: 0 },
}

export function safeInsetsForFrame(frame: PreviewDeviceFrame): DeviceSafeInsets {
  return DEVICE_SAFE_INSETS[frame]
}
