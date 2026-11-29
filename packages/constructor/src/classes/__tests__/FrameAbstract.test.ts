// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import * as functional from '@dxtmisha/functional'
import { DesignLifecycleAbstract } from '@dxtmisha/functional'
import { FrameAbstract } from '../FrameAbstract'

class TestFrame extends FrameAbstract {
  start(callback: FrameRequestCallback): void {
    this.startFrame(callback)
  }

  stop(): void {
    this.stopFrame()
  }

  getFrameId(): number | undefined {
    return this.frameId
  }

  setFrameId(value: number | undefined): void {
    this.frameId = value
  }
}

describe('FrameAbstract', () => {
  let originalRaf: typeof requestAnimationFrame
  let originalCancelRaf: typeof cancelAnimationFrame

  beforeEach(() => {
    originalRaf = window.requestAnimationFrame
    originalCancelRaf = window.cancelAnimationFrame
  })

  afterEach(() => {
    window.requestAnimationFrame = originalRaf
    window.cancelAnimationFrame = originalCancelRaf
    vi.restoreAllMocks()
  })

  describe('Lifecycle and inheritance contract', () => {
    it('extends DesignLifecycleAbstract and exposes bound onUnmounted handler', () => {
      const instance = new TestFrame()

      expect(instance).toBeInstanceOf(DesignLifecycleAbstract)
      expectTypeOf(instance.onUnmounted).toEqualTypeOf<() => void>()

      const detachedUnmount = instance.onUnmounted
      expect(() => detachedUnmount()).not.toThrow()
    })

    it('cancels pending frame on onUnmounted and ignores repeated calls', () => {
      const cancelSpy = vi.fn()

      window.requestAnimationFrame = () => 7
      window.cancelAnimationFrame = cancelSpy

      const instance = new TestFrame()
      instance.start(vi.fn())
      expect(instance.getFrameId()).toBe(7)

      const detachedUnmount = instance.onUnmounted
      detachedUnmount()

      expect(cancelSpy).toHaveBeenCalledTimes(1)
      expect(cancelSpy).toHaveBeenCalledWith(7)
      expect(instance.getFrameId()).toBeUndefined()

      instance.stop()
      instance.onUnmounted()
      expect(cancelSpy).toHaveBeenCalledTimes(1)
    })
  })

  describe('Standard frame scheduling and cancellation (Happy path)', () => {
    it('schedules frame callback, cancels previous pending frame, and clears frameId on execution', () => {
      const callbacks: FrameRequestCallback[] = []
      const cancelSpy = vi.fn()

      window.requestAnimationFrame = (callback) => {
        callbacks.push(callback)
        return callbacks.length
      }
      window.cancelAnimationFrame = cancelSpy

      const instance = new TestFrame()
      const firstCallback = vi.fn()
      const secondCallback = vi.fn()

      instance.start(firstCallback)
      expect(instance.getFrameId()).toBe(1)
      expect(cancelSpy).not.toHaveBeenCalled()

      instance.start(secondCallback)
      expect(cancelSpy).toHaveBeenCalledWith(1)
      expect(instance.getFrameId()).toBe(2)

      callbacks[1]?.(16.5)
      expect(secondCallback).toHaveBeenCalledWith(16.5)
      expect(firstCallback).not.toHaveBeenCalled()
      expect(instance.getFrameId()).toBeUndefined()
    })

    it('cancels pending frame manually via stopFrame and safely ignores noop stop calls', () => {
      const cancelSpy = vi.fn()

      window.requestAnimationFrame = () => 42
      window.cancelAnimationFrame = cancelSpy

      const instance = new TestFrame()

      instance.stop()
      expect(cancelSpy).not.toHaveBeenCalled()

      instance.start(vi.fn())
      expect(instance.getFrameId()).toBe(42)

      instance.stop()
      expect(cancelSpy).toHaveBeenCalledTimes(1)
      expect(cancelSpy).toHaveBeenCalledWith(42)
      expect(instance.getFrameId()).toBeUndefined()

      instance.stop()
      expect(cancelSpy).toHaveBeenCalledTimes(1)
    })
  })

  describe('Boundary traps, re-entrancy, and error resilience', () => {
    it('treats frameId === 0 as a valid active frame ID and cancels it properly', () => {
      const cancelSpy = vi.fn()

      window.requestAnimationFrame = () => 0
      window.cancelAnimationFrame = cancelSpy

      const instance = new TestFrame()
      instance.start(vi.fn())

      expect(instance.getFrameId()).toBe(0)

      instance.stop()
      expect(cancelSpy).toHaveBeenCalledTimes(1)
      expect(cancelSpy).toHaveBeenCalledWith(0)
      expect(instance.getFrameId()).toBeUndefined()

      instance.start(vi.fn())
      instance.onUnmounted()
      expect(cancelSpy).toHaveBeenCalledTimes(2)
      expect(cancelSpy).toHaveBeenLastCalledWith(0)
    })

    it('preserves newly scheduled frameId when callback calls startFrame re-entrantly', () => {
      const callbacks: FrameRequestCallback[] = []
      const cancelSpy = vi.fn()

      window.requestAnimationFrame = (callback) => {
        callbacks.push(callback)
        return callbacks.length
      }
      window.cancelAnimationFrame = cancelSpy

      const instance = new TestFrame()
      const innerCallback = vi.fn()

      instance.start(() => {
        expect(instance.getFrameId()).toBeUndefined()
        instance.start(innerCallback)
      })

      expect(instance.getFrameId()).toBe(1)

      callbacks[0]?.(16)
      expect(cancelSpy).not.toHaveBeenCalled()
      expect(instance.getFrameId()).toBe(2)

      callbacks[1]?.(32)
      expect(innerCallback).toHaveBeenCalledWith(32)
      expect(instance.getFrameId()).toBeUndefined()
    })

    it('clears frameId before invoking callback even if callback throws', () => {
      const callbacks: FrameRequestCallback[] = []
      const cancelSpy = vi.fn()

      window.requestAnimationFrame = (callback) => {
        callbacks.push(callback)
        return 9
      }
      window.cancelAnimationFrame = cancelSpy

      const instance = new TestFrame()
      instance.start(() => {
        throw new Error('Frame callback failure')
      })

      expect(instance.getFrameId()).toBe(9)
      expect(() => callbacks[0]?.(16)).toThrow('Frame callback failure')
      expect(instance.getFrameId()).toBeUndefined()

      instance.onUnmounted()
      expect(cancelSpy).not.toHaveBeenCalled()
    })
  })

  describe('SSR safety and instance isolation', () => {
    it('skips requestAnimationFrame and cancelAnimationFrame when isDomRuntime returns false', () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const rafSpy = vi.fn()
      const cancelSpy = vi.fn()

      window.requestAnimationFrame = rafSpy
      window.cancelAnimationFrame = cancelSpy

      const instance = new TestFrame()
      const callback = vi.fn()

      instance.start(callback)
      expect(rafSpy).not.toHaveBeenCalled()
      expect(callback).not.toHaveBeenCalled()
      expect(instance.getFrameId()).toBeUndefined()

      instance.setFrameId(15)
      instance.stop()
      expect(cancelSpy).not.toHaveBeenCalled()
      expect(instance.getFrameId()).toBeUndefined()
    })

    it('isolates frameId state across separate instances', () => {
      let nextFrameId = 100
      const cancelSpy = vi.fn()

      window.requestAnimationFrame = () => ++nextFrameId
      window.cancelAnimationFrame = cancelSpy

      const first = new TestFrame()
      const second = new TestFrame()

      first.start(vi.fn())
      second.start(vi.fn())

      expect(first.getFrameId()).toBe(101)
      expect(second.getFrameId()).toBe(102)

      first.onUnmounted()
      expect(cancelSpy).toHaveBeenCalledTimes(1)
      expect(cancelSpy).toHaveBeenCalledWith(101)
      expect(first.getFrameId()).toBeUndefined()
      expect(second.getFrameId()).toBe(102)
    })
  })
})
