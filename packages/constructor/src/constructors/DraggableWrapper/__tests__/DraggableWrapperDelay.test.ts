// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive } from 'vue'
import { DraggableWrapperDelay } from '../DraggableWrapperDelay'
import type { DraggableWrapperProps } from '../props'

describe('DraggableWrapperDelay', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path)', () => {
    it('should return default delay of 640ms when not specified', () => {
      const delay = new DraggableWrapperDelay({})
      expect(delay.delay).toBe(640)
      expectTypeOf(delay.delay).toEqualTypeOf<number>()
      expectTypeOf(delay.is()).toEqualTypeOf<boolean>()
      expectTypeOf(delay.stop()).toEqualTypeOf<boolean>()
    })

    it('should return explicit numeric and fractional delay when provided in props', () => {
      expect(new DraggableWrapperDelay({ delay: 300 }).delay).toBe(300)
      expect(new DraggableWrapperDelay({ delay: 150.5 }).delay).toBe(150.5)
    })

    it('should manage delay timer execution and status', () => {
      vi.useFakeTimers()
      const delay = new DraggableWrapperDelay({ delay: 200 })
      const callback = vi.fn()

      expect(delay.is()).toBe(false)
      delay.start(callback)
      expect(delay.is()).toBe(true)

      vi.advanceTimersByTime(199)
      expect(callback).not.toHaveBeenCalled()
      expect(delay.is()).toBe(true)

      vi.advanceTimersByTime(1)
      expect(callback).toHaveBeenCalledTimes(1)
      expect(delay.is()).toBe(false)
    })

    it('should cancel active timer and return true on stop()', () => {
      vi.useFakeTimers()
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const delay = new DraggableWrapperDelay({ delay: 200 })
      const callback = vi.fn()

      delay.start(callback)
      expect(delay.is()).toBe(true)

      const stopped = delay.stop()
      expect(stopped).toBe(true)
      expect(delay.is()).toBe(false)
      expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)
      expect(delay.stop()).toBe(false)

      vi.advanceTimersByTime(200)
      expect(callback).not.toHaveBeenCalled()
    })

    it('should read reactive props.delay dynamically on subsequent start() calls', () => {
      vi.useFakeTimers()
      const props = reactive<DraggableWrapperProps>({ delay: 100 })
      const delay = new DraggableWrapperDelay(props)
      const firstCallback = vi.fn()
      const secondCallback = vi.fn()

      delay.start(firstCallback)
      vi.advanceTimersByTime(100)
      expect(firstCallback).toHaveBeenCalledTimes(1)

      props.delay = 350
      delay.start(secondCallback)
      vi.advanceTimersByTime(349)
      expect(secondCallback).not.toHaveBeenCalled()

      vi.advanceTimersByTime(1)
      expect(secondCallback).toHaveBeenCalledTimes(1)
    })
  })

  describe('Boundary values, zero/falsy traps, and runtime input guards', () => {
    it('should parse string delay values and preserve valid 0 delay (no falsy zero trap)', () => {
      vi.useFakeTimers()

      expect(new DraggableWrapperDelay({ delay: '450' }).delay).toBe(450)
      expect(new DraggableWrapperDelay({ delay: '  450  ' }).delay).toBe(450)
      expect(new DraggableWrapperDelay({ delay: 0 }).delay).toBe(0)
      expect(new DraggableWrapperDelay({ delay: '0' }).delay).toBe(0)
      expect(new DraggableWrapperDelay({ delay: ' 0 ' }).delay).toBe(0)

      const zeroDelay = new DraggableWrapperDelay({ delay: 0 })
      const callback = vi.fn()

      zeroDelay.start(callback)
      expect(zeroDelay.is()).toBe(true)

      vi.advanceTimersByTime(0)
      expect(callback).toHaveBeenCalledTimes(1)
      expect(zeroDelay.is()).toBe(false)
    })

    it('should fall back to 640 when delay is undefined, empty/whitespace string, negative, NaN, or non-finite', () => {
      expect(new DraggableWrapperDelay({ delay: undefined }).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: '' }).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: '   ' }).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: '\t\n' }).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: -50 }).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: '-10' }).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: Number.NaN }).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: 'invalid' }).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: Number.POSITIVE_INFINITY }).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: Number.NEGATIVE_INFINITY }).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: 'Infinity' }).delay).toBe(640)
    })

    it('should fall back to 640 for non-number/non-string runtime values (null, boolean, array, object)', () => {
      expect(new DraggableWrapperDelay({ delay: null } as unknown as DraggableWrapperProps).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: false } as unknown as DraggableWrapperProps).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: true } as unknown as DraggableWrapperProps).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: [] } as unknown as DraggableWrapperProps).delay).toBe(640)
      expect(new DraggableWrapperDelay({ delay: {} } as unknown as DraggableWrapperProps).delay).toBe(640)
    })

    it('should return false on stop() when no timer is active', () => {
      const delay = new DraggableWrapperDelay({})
      expect(delay.is()).toBe(false)
      expect(delay.stop()).toBe(false)
    })

    it('should cancel prior pending timer when start() is called repeatedly and allow restart after stop()', () => {
      vi.useFakeTimers()
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const delay = new DraggableWrapperDelay({ delay: 200 })
      const callback1 = vi.fn()
      const callback2 = vi.fn()
      const callback3 = vi.fn()

      delay.start(callback1)
      vi.advanceTimersByTime(100)

      delay.start(callback2)
      expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)

      vi.advanceTimersByTime(150)
      expect(callback1).not.toHaveBeenCalled()
      expect(callback2).not.toHaveBeenCalled()

      vi.advanceTimersByTime(50)
      expect(callback1).not.toHaveBeenCalled()
      expect(callback2).toHaveBeenCalledTimes(1)

      delay.start(callback3)
      expect(delay.stop()).toBe(true)
      delay.start(callback3)
      vi.advanceTimersByTime(200)
      expect(callback3).toHaveBeenCalledTimes(1)
    })
  })

  describe('Lifecycle, SSR safety, and resource cleanup', () => {
    it('should clear active timeout on onUnmounted() and remain idempotent when inactive', () => {
      vi.useFakeTimers()
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const delay = new DraggableWrapperDelay({ delay: 300 })
      const callback = vi.fn()

      delay.start(callback)
      expect(delay.is()).toBe(true)

      delay.onUnmounted()
      expect(delay.is()).toBe(false)
      expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)

      expect(() => delay.onUnmounted()).not.toThrow()
      expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)

      vi.advanceTimersByTime(300)
      expect(callback).not.toHaveBeenCalled()
    })

    it('should clear active timeout via stopAll() and keep subsequent onUnmounted() safe', () => {
      vi.useFakeTimers()
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const delay = new DraggableWrapperDelay({ delay: 250 })
      const callback = vi.fn()

      delay.start(callback)
      expect(delay.is()).toBe(true)

      delay.stopAll()
      expect(delay.is()).toBe(false)
      expect(clearTimeoutSpy).toHaveBeenCalledTimes(1)

      expect(() => delay.onUnmounted()).not.toThrow()
      vi.advanceTimersByTime(250)
      expect(callback).not.toHaveBeenCalled()
    })

    it('should operate safely without relying on DOM globals (SSR safe)', () => {
      const delay = new DraggableWrapperDelay({ delay: 120 })

      expect(delay.delay).toBe(120)
      expect(delay.is()).toBe(false)
      expect(delay.stop()).toBe(false)
      expect(() => delay.onUnmounted()).not.toThrow()
      expect(() => delay.stopAll()).not.toThrow()
    })
  })

  describe('Statefulness and instance isolation', () => {
    it('should maintain independent timers between distinct instances', () => {
      vi.useFakeTimers()
      const delay1 = new DraggableWrapperDelay({ delay: 100 })
      const delay2 = new DraggableWrapperDelay({ delay: 300 })
      const callback1 = vi.fn()
      const callback2 = vi.fn()

      delay1.start(callback1)
      delay2.start(callback2)

      expect(delay1.is()).toBe(true)
      expect(delay2.is()).toBe(true)

      delay1.stop()
      expect(delay1.is()).toBe(false)
      expect(delay2.is()).toBe(true)

      vi.advanceTimersByTime(300)
      expect(callback1).not.toHaveBeenCalled()
      expect(callback2).toHaveBeenCalledTimes(1)
      expect(delay2.is()).toBe(false)
    })
  })
})
