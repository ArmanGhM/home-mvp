import { useMemo, useSyncExternalStore } from 'react'
import { useMediaQuery, usePrefersReducedMotion } from './useMediaQuery'

export type PerformanceTier = 'high' | 'balanced' | 'lite'

export interface PerformanceProfile {
  tier: PerformanceTier
  reducedMotion: boolean
  isDesktop: boolean
  isTablet: boolean
  isMobile: boolean
  saveData: boolean
}

interface NavigatorHints {
  hardwareConcurrency?: number
  deviceMemory?: number
  connection?: {
    saveData?: boolean
    effectiveType?: string
  }
}

const DEFAULT_SIGNALS = {
  lowCpu: false,
  modestCpu: false,
  lowMem: false,
  modestMem: false,
  saveData: false,
}

const noopSubscribe = () => () => {}

function readHardwareSignals() {
  if (typeof navigator === 'undefined') {
    return DEFAULT_SIGNALS
  }
  const nav = navigator as Navigator & NavigatorHints
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : undefined
  const mem = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined
  const conn = nav.connection
  const slowNet = conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g'
  const saveData = Boolean(conn?.saveData || slowNet)

  return {
    lowCpu: cores !== undefined && cores <= 2,
    modestCpu: cores !== undefined && cores <= 4,
    lowMem: mem !== undefined && mem <= 2,
    modestMem: mem !== undefined && mem <= 4,
    saveData,
  }
}

/**
 * Adaptive, non-blocking rendering profile tailored for desktop, standard tablets,
 * and low-powered devices without delaying initial Hero paint or causing hydration mismatches.
 */
export function usePerformanceProfile(): PerformanceProfile {
  const isHydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
  const reducedMotion = usePrefersReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const isTabletUp = useMediaQuery('(min-width: 768px)')
  const isTablet = isTabletUp && !isDesktop
  const isMobile = !isTabletUp

  return useMemo(() => {
    const { lowCpu, modestCpu, lowMem, modestMem, saveData } = isHydrated
      ? readHardwareSignals()
      : DEFAULT_SIGNALS

    let tier: PerformanceTier = 'high'
    if (reducedMotion || saveData || lowCpu || lowMem || isMobile) {
      tier = 'lite'
    } else if (isTablet) {
      tier = modestCpu || modestMem ? 'lite' : 'balanced'
    } else if (modestCpu && modestMem) {
      tier = 'balanced'
    }

    return {
      tier,
      reducedMotion,
      isDesktop,
      isTablet,
      isMobile,
      saveData,
    }
  }, [isDesktop, isHydrated, isMobile, isTablet, reducedMotion])
}
