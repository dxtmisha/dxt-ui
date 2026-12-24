import { effectScope } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useTimerRef } from '../useTimerRef'

describe('useTimerRef', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('starts inactive and counts down with formatted output', () => {
    const onFinish = vi.fn()
    const timer = useTimerRef({ onFinish })

    expect(timer.isActive.value).toBe(false)
    expect(timer.remaining.value).toBe(0)
    expect(timer.seconds.value).toBe(0)
    expect(timer.format.value).toBe('')

    timer.start(65_000)
    expect(timer.isActive.value).toBe(true)
    expect(timer.seconds.value).toBe(65)
    expect(timer.format.value).toBe('01:05')

    vi.advanceTimersByTime(5_000)
    expect(timer.seconds.value).toBe(60)
    expect(timer.format.value).toBe('01:00')
    expect(onFinish).not.toHaveBeenCalled()

    vi.advanceTimersByTime(60_000)
    expect(timer.isActive.value).toBe(false)
    expect(timer.seconds.value).toBe(0)
    expect(timer.format.value).toBe('')
    expect(onFinish).toHaveBeenCalledTimes(1)
  })

  it('supports HH:MM:SS format via hasHour option', () => {
    const timer = useTimerRef({ hasHour: true })

    timer.start(3_661_000)
    expect(timer.format.value).toBe('01:01:01')
  })

  it('stops cleanly on stop and non-positive start delays', () => {
    const onFinish = vi.fn()
    const timer = useTimerRef({ onFinish })

    timer.start(10_000)
    timer.stop()
    expect(timer.isActive.value).toBe(false)
    expect(timer.format.value).toBe('')

    vi.advanceTimersByTime(15_000)
    expect(onFinish).not.toHaveBeenCalled()

    timer.start(0)
    expect(timer.isActive.value).toBe(false)
  })

  it('cleans up interval on effectScope dispose', () => {
    const onFinish = vi.fn()
    const scope = effectScope()

    scope.run(() => {
      const timer = useTimerRef({ onFinish })
      timer.start(5_000)
    })

    scope.stop()
    vi.advanceTimersByTime(10_000)
    expect(onFinish).not.toHaveBeenCalled()
  })

  it('ignores non-finite delays without leaking intervals', () => {
    const onFinish = vi.fn()
    const timer = useTimerRef({ onFinish })

    timer.start(Number.NaN)
    expect(timer.isActive.value).toBe(false)
    expect(timer.remaining.value).toBe(0)

    timer.start(Number.POSITIVE_INFINITY)
    expect(timer.isActive.value).toBe(false)
    expect(timer.remaining.value).toBe(0)

    vi.advanceTimersByTime(10_000)
    expect(onFinish).not.toHaveBeenCalled()
  })

  it('realigns interval cadence on restart and allows restarting inside onFinish', () => {
    let rounds = 0
    const timer = useTimerRef({
      interval: 1_000,
      onFinish: () => {
        rounds += 1
        if (rounds === 1) {
          timer.start(3_000)
        }
      }
    })

    timer.start(2_000)
    vi.advanceTimersByTime(700)
    timer.start(2_000)

    vi.advanceTimersByTime(500)
    expect(timer.isActive.value).toBe(true)
    expect(timer.seconds.value).toBe(2)

    vi.advanceTimersByTime(1_500)
    expect(rounds).toBe(1)
    expect(timer.isActive.value).toBe(true)
    expect(timer.seconds.value).toBe(3)

    vi.advanceTimersByTime(3_000)
    expect(rounds).toBe(2)
    expect(timer.isActive.value).toBe(false)
  })

  it('falls back to default interval for non-positive or non-finite interval options', () => {
    const onFinish = vi.fn()
    const timerZero = useTimerRef({ interval: 0, onFinish })
    const timerNegative = useTimerRef({ interval: -100, onFinish })
    const timerNan = useTimerRef({ interval: Number.NaN, onFinish })

    timerZero.start(1_000)
    timerNegative.start(1_000)
    timerNan.start(1_000)

    vi.advanceTimersByTime(999)
    expect(onFinish).not.toHaveBeenCalled()

    vi.advanceTimersByTime(1)
    expect(onFinish).toHaveBeenCalledTimes(3)
  })
})
