import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockMatchMedia } from '@/test/setup'
import { useTypewriter } from './useTypewriter'

describe('useTypewriter', () => {
  beforeEach(() => {
    mockMatchMedia()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('types character by character, pauses, deletes, and advances to the next phrase', () => {
    const { result } = renderHook(() =>
      useTypewriter({
        phrases: ['Hi.', 'Go.'],
        typeSpeedMs: 50,
        deleteSpeedMs: 25,
        pauseAfterTypeMs: 200,
        pauseBeforeNextMs: 100,
      }),
    )

    expect(result.current.displayText).toBe('')
    expect(result.current.activeFullPhrase).toBe('Hi.')

    // Step through typing 'H', 'i', '.'
    act(() => vi.advanceTimersByTime(50))
    expect(result.current.displayText).toBe('H')

    act(() => vi.advanceTimersByTime(50))
    expect(result.current.displayText).toBe('Hi')

    act(() => vi.advanceTimersByTime(150))
    expect(result.current.displayText).toBe('Hi.')

    // Pause, then delete back character by character
    act(() => vi.advanceTimersByTime(200))
    act(() => vi.advanceTimersByTime(25))
    expect(result.current.displayText).toBe('Hi')

    act(() => vi.advanceTimersByTime(25))
    expect(result.current.displayText).toBe('H')

    act(() => vi.advanceTimersByTime(25))
    expect(result.current.displayText).toBe('')

    // Gap before next phrase, then type 'G'
    act(() => vi.advanceTimersByTime(100))
    act(() => vi.advanceTimersByTime(50))
    expect(result.current.displayText).toBe('G')
    expect(result.current.activeFullPhrase).toBe('Go.')
  })

  it('merges Persian ZWNJ joiners cleanly without empty frames', () => {
    const { result } = renderHook(() =>
      useTypewriter({
        phrases: ['ذهن‌های'],
        typeSpeedMs: 50,
      }),
    )

    act(() => vi.advanceTimersByTime(50))
    expect(result.current.displayText).toBe('ذ')
    act(() => vi.advanceTimersByTime(50))
    expect(result.current.displayText).toBe('ذه')
    act(() => vi.advanceTimersByTime(50))
    // The 3rd visible cluster includes 'ن' + ZWNJ ('\u200C')
    expect(result.current.displayText).toBe('ذهن\u200C')
  })

  it('shows the first phrase statically when prefers-reduced-motion is enabled', () => {
    mockMatchMedia((query) => query.includes('prefers-reduced-motion'))
    const { result } = renderHook(() =>
      useTypewriter({
        phrases: ['Creative Minds.', 'Digital Innovators.'],
      }),
    )

    expect(result.current.isStatic).toBe(true)
    expect(result.current.displayText).toBe('Creative Minds.')

    act(() => vi.advanceTimersByTime(5000))
    expect(result.current.displayText).toBe('Creative Minds.')
  })
})
