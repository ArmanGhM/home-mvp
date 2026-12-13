import { describe, expect, it } from 'vitest'
import {
  buildRevealVariants,
  computeNewBatchDelay,
  getDirectionalOffset,
  getMotionCapabilities,
} from './presets'

describe('PRISM4 motion system helpers', () => {
  it('disables ambient, parallax, and hover lift for reducedMotion and lite tier', () => {
    expect(getMotionCapabilities('high', true)).toEqual({
      allowAmbient: false,
      allowParallax: false,
      allowHoverLift: false,
      durationScale: 0,
    })

    expect(getMotionCapabilities('lite', false)).toEqual({
      allowAmbient: false,
      allowParallax: false,
      allowHoverLift: false,
      durationScale: 0,
    })

    expect(getMotionCapabilities('balanced', false)).toEqual({
      allowAmbient: false,
      allowParallax: false,
      allowHoverLift: true,
      durationScale: 0.85,
    })

    expect(getMotionCapabilities('high', false)).toEqual({
      allowAmbient: true,
      allowParallax: true,
      allowHoverLift: true,
      durationScale: 1,
    })
  })

  it('flips horizontal vector for RTL vs LTR reading order', () => {
    expect(getDirectionalOffset('ltr', 20)).toBe(20)
    expect(getDirectionalOffset('rtl', 20)).toBe(-20)
    expect(getDirectionalOffset('ltr', Number.NaN)).toBe(0)
  })

  it('returns zero delay for previously visible items and caps newly revealed items', () => {
    expect(computeNewBatchDelay(0, 6)).toBe(0)
    expect(computeNewBatchDelay(5, 6)).toBe(0)
    expect(computeNewBatchDelay(6, 6, 0.05, 0.24)).toBe(0)
    expect(computeNewBatchDelay(7, 6, 0.05, 0.24)).toBe(0.05)
    expect(computeNewBatchDelay(18, 6, 0.05, 0.24)).toBe(0.24)
  })

  it('clamps negative delays and applies direction parameter in buildRevealVariants', () => {
    const rtlSlide = buildRevealVariants('slideIn', -1, -2) as {
      hidden: { x: number; opacity: number }
      visible: { x: number; opacity: number; transition: { delay: number } }
    }
    expect(rtlSlide.hidden.x).toBe(-28)
    expect(rtlSlide.visible.x).toBe(0)
    expect(rtlSlide.visible.transition.delay).toBe(0)
  })
})
