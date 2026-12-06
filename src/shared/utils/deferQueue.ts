import { whenIdle } from '@/shared/hooks/useIdle'

/**
 * Progressive mounting: below-the-fold sections render one at a time on idle
 * callbacks after the first paint, so startup never pays for the whole page in
 * a single long task. `flushDeferred()` mounts everything at once (hash links).
 */
const queue: Array<() => void> = []
let pumping = false
let flushed = false

function pump() {
  pumping = false
  queue.shift()?.()
  schedule()
}

function schedule() {
  if (pumping || flushed || queue.length === 0) return
  pumping = true
  whenIdle(pump, { timeout: 700 })
}

export function enqueueDeferred(task: () => void): () => void {
  if (flushed) {
    task()
    return () => {}
  }
  queue.push(task)
  // Start after the first paint
  requestAnimationFrame(() => window.setTimeout(schedule, 0))
  return () => {
    const i = queue.indexOf(task)
    if (i !== -1) queue.splice(i, 1)
  }
}

/** True after a hash link forced everything to mount: from then on, mounts are urgent, not time-sliced. */
export function isDeferFlushed(): boolean {
  return flushed
}

export function flushDeferred(): void {
  flushed = true
  queue.splice(0).forEach((task) => task())
}
