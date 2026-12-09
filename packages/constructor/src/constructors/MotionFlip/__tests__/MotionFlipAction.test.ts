// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, beforeEach, afterEach, vi } from 'vitest'
import { MotionFlipAction } from '../MotionFlipAction'
import type { MotionFlipCallback } from '../basicTypes'
import type { MotionFlipElement } from '../MotionFlipElement'
import type { MotionFlipItems } from '../MotionFlipItems'
import type { MotionFlipProps } from '../props'

describe('MotionFlipAction', () => {
  let rafCallbacks: Map<number, FrameRequestCallback>
  let nextFrameId: number

  const flushNextFrame = (): void => {
    const entries = Array.from(rafCallbacks.entries())
    rafCallbacks.clear()

    for (const [, callback] of entries) {
      callback(performance.now())
    }
  }

  const createDependencies = (props: MotionFlipProps = { auto: true }, enabled = true) => {
    const elementManager = {
      isEnable: vi.fn(() => enabled),
      addClassFreeze: vi.fn(),
      addClassGo: vi.fn(),
      resetStatus: vi.fn()
    } as unknown as MotionFlipElement

    const items = {
      init: vi.fn(),
      update: vi.fn(),
      reset: vi.fn(),
      resetItem: vi.fn(() => false)
    } as unknown as MotionFlipItems

    const action = new MotionFlipAction(
      props,
      () => elementManager,
      () => items
    )

    return { action, elementManager, items }
  }

  beforeEach(() => {
    vi.useFakeTimers()
    rafCallbacks = new Map()
    nextFrameId = 1

    vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => {
      const id = nextFrameId++
      rafCallbacks.set(id, callback)
      return id
    }))

    vi.stubGlobal('cancelAnimationFrame', vi.fn((id: number) => {
      rafCallbacks.delete(id)
    }))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should not invoke dependency getters during construction', () => {
      const elementGetter = vi.fn()
      const itemsGetter = vi.fn()

      new MotionFlipAction({}, elementGetter, itemsGetter)

      expect(elementGetter).not.toHaveBeenCalled()
      expect(itemsGetter).not.toHaveBeenCalled()
    })

    it('should expose exact public method signatures', () => {
      const { action } = createDependencies()

      expectTypeOf(action.isActive).returns.toEqualTypeOf<boolean>()
      expectTypeOf(action.isEnable).returns.toEqualTypeOf<boolean>()
      expectTypeOf(action.update).parameters.toEqualTypeOf<[MotionFlipCallback]>()
      expectTypeOf(action.update).returns.toEqualTypeOf<Promise<void>>()
      expectTypeOf(action.reset).returns.toEqualTypeOf<void>()
      expectTypeOf(action.go).returns.toEqualTypeOf<void>()
      expectTypeOf(action.onTransition).parameters.toEqualTypeOf<[TransitionEvent]>()
      expectTypeOf(action.onTransition).returns.toEqualTypeOf<void>()
      expectTypeOf(action.onUnmounted).returns.toEqualTypeOf<void>()
      expectTypeOf(action.stop).returns.toEqualTypeOf<void>()
    })

    it('should evaluate isEnable based on disabled prop and element availability without calling elementManager when disabled', () => {
      expect(createDependencies({}, true).action.isEnable()).toBe(true)
      expect(createDependencies({ disabled: false }, true).action.isEnable()).toBe(true)
      expect(createDependencies({ disabled: false }, false).action.isEnable()).toBe(false)

      const elementGetter = vi.fn(() => ({
        isEnable: vi.fn(() => true)
      } as unknown as MotionFlipElement))
      const disabledAction = new MotionFlipAction(
        { disabled: true },
        elementGetter,
        vi.fn()
      )

      expect(disabledAction.isEnable()).toBe(false)
      expect(elementGetter).not.toHaveBeenCalled()
    })

    it('should run full two-frame FLIP cycle on update and reset after fallback timeout', async () => {
      const { action, elementManager, items } = createDependencies({ auto: true }, true)
      const order: string[] = []
      vi.mocked(items.init).mockImplementation(() => order.push('init'))

      await action.update(async () => {
        order.push('callback')
      })

      expect(order).toEqual(['init', 'callback'])
      expect(elementManager.resetStatus).toHaveBeenCalledTimes(1)
      expect(items.reset).toHaveBeenCalledTimes(1)
      expect(rafCallbacks.size).toBe(1)

      // Frame 1: update items & add freeze
      flushNextFrame()
      expect(items.update).toHaveBeenCalledTimes(1)
      expect(elementManager.addClassFreeze).toHaveBeenCalledTimes(1)
      expect(elementManager.addClassGo).not.toHaveBeenCalled()
      expect(rafCallbacks.size).toBe(1)

      // Frame 2: add go & schedule 1024ms timeout
      flushNextFrame()
      expect(elementManager.addClassGo).toHaveBeenCalledTimes(1)
      expect(rafCallbacks.size).toBe(0)
      expect(vi.getTimerCount()).toBe(1)

      // Before timeout threshold
      vi.advanceTimersByTime(1023)
      expect(rafCallbacks.size).toBe(0)

      // At 1024ms fallback timeout
      vi.advanceTimersByTime(1)
      expect(rafCallbacks.size).toBe(1)

      flushNextFrame()
      expect(elementManager.resetStatus).toHaveBeenCalledTimes(2)
      expect(items.reset).toHaveBeenCalledTimes(2)
      expect(items.init).toHaveBeenCalledTimes(2)
      expect(vi.getTimerCount()).toBe(0)
    })

    it('should support synchronous update callbacks', async () => {
      const { action, items } = createDependencies({ auto: false }, true)
      const callback = vi.fn()

      await action.update(callback)

      expect(callback).toHaveBeenCalledTimes(1)
      expect(items.init).toHaveBeenCalledTimes(1)
      expect(rafCallbacks.size).toBe(1)
    })

    it('should handle onTransition only when resetItem matches and clear fallback timer on early reset', () => {
      const { action, elementManager, items } = createDependencies({ auto: true }, true)
      const event = {} as TransitionEvent

      action.go()
      flushNextFrame()
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(1)

      vi.mocked(items.resetItem).mockReturnValueOnce(false)
      action.onTransition(event)
      expect(rafCallbacks.size).toBe(0)
      expect(vi.getTimerCount()).toBe(1)

      vi.mocked(items.resetItem).mockReturnValueOnce(true)
      action.onTransition(event)
      expect(rafCallbacks.size).toBe(1)

      // Completing reset frame clears fallback timer so 1024ms timeout will not fire later
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(0)
      expect(elementManager.resetStatus).toHaveBeenCalledTimes(2)
      expect(items.reset).toHaveBeenCalledTimes(2)
      expect(items.init).toHaveBeenCalledTimes(1)

      vi.advanceTimersByTime(1024)
      expect(rafCallbacks.size).toBe(0)
      expect(elementManager.resetStatus).toHaveBeenCalledTimes(2)
    })

    it('should coalesce multiple simultaneous onTransition matches and concurrent fallback timeout into a single reset frame', () => {
      const { action, elementManager, items } = createDependencies({ auto: true }, true)
      const event = {} as TransitionEvent

      action.go()
      flushNextFrame()
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(1)

      // Multiple items finishing transform transition in the same frame trigger reset() only once
      vi.mocked(items.resetItem).mockReturnValue(true)
      action.onTransition(event)
      action.onTransition(event)
      action.onTransition(event)
      expect(rafCallbacks.size).toBe(1)
      expect(globalThis.requestAnimationFrame).toHaveBeenCalledTimes(3)

      // Even if fallback timeout fires before the reset frame runs, it does not reschedule RAF
      vi.advanceTimersByTime(1024)
      expect(rafCallbacks.size).toBe(1)
      expect(globalThis.requestAnimationFrame).toHaveBeenCalledTimes(3)

      flushNextFrame()
      expect(elementManager.resetStatus).toHaveBeenCalledTimes(2)
      expect(items.reset).toHaveBeenCalledTimes(2)
      expect(items.init).toHaveBeenCalledTimes(1)
      expect(vi.getTimerCount()).toBe(0)
    })

    it('should accurately track isActive across update, go, reset, stop, error, disabled, and unmount transitions', async () => {
      const { action } = createDependencies({ auto: true }, true)
      expect(action.isActive()).toBe(false)

      let activeDuringCallback = false
      await action.update(async () => {
        activeDuringCallback = action.isActive()
      })

      expect(activeDuringCallback).toBe(true)
      expect(action.isActive()).toBe(true)

      // Active across Frame 1, Frame 2, and fallback timeout until reset frame completes
      flushNextFrame()
      expect(action.isActive()).toBe(true)

      flushNextFrame()
      expect(action.isActive()).toBe(true)

      vi.advanceTimersByTime(1024)
      expect(action.isActive()).toBe(true)

      flushNextFrame()
      expect(action.isActive()).toBe(false)

      // Resets to false on stop() and onUnmounted()
      action.go()
      expect(action.isActive()).toBe(true)
      action.stop()
      expect(action.isActive()).toBe(false)

      action.go()
      expect(action.isActive()).toBe(true)
      action.onUnmounted()
      expect(action.isActive()).toBe(false)

      // Resets to false if callback throws
      await expect(
        action.update(async () => {
          expect(action.isActive()).toBe(true)
          throw new Error('Callback failure')
        })
      ).rejects.toThrow('Callback failure')
      expect(action.isActive()).toBe(false)

      // Resets to false if disabled during async callback
      const props: MotionFlipProps = { auto: false, disabled: false }
      const toggleDeps = createDependencies(props, true)
      await toggleDeps.action.update(async () => {
        expect(toggleDeps.action.isActive()).toBe(true)
        props.disabled = true
      })
      expect(toggleDeps.action.isActive()).toBe(false)
    })
  })

  describe('Boundary values, disabled states, and error handling', () => {
    it('should execute callback without starting FLIP when disabled or element missing', async () => {
      const disabledDeps = createDependencies({ disabled: true }, true)
      const disabledCallback = vi.fn(async () => undefined)

      await disabledDeps.action.update(disabledCallback)

      expect(disabledCallback).toHaveBeenCalledTimes(1)
      expect(disabledDeps.items.init).not.toHaveBeenCalled()
      expect(rafCallbacks.size).toBe(0)

      const missingElementDeps = createDependencies({ disabled: false }, false)
      const missingElementCallback = vi.fn(async () => undefined)

      await missingElementDeps.action.update(missingElementCallback)

      expect(missingElementCallback).toHaveBeenCalledTimes(1)
      expect(missingElementDeps.items.init).not.toHaveBeenCalled()
      expect(rafCallbacks.size).toBe(0)
    })

    it('should skip starting FLIP animation if component becomes disabled or element detaches during async update callback', async () => {
      const props: MotionFlipProps = { auto: false, disabled: false }
      const { action, items } = createDependencies(props, true)

      await action.update(async () => {
        props.disabled = true
      })

      expect(items.init).toHaveBeenCalledTimes(1)
      expect(rafCallbacks.size).toBe(0)

      let isElementAvailable = true
      const detachedElementManager = {
        isEnable: vi.fn(() => isElementAvailable),
        addClassFreeze: vi.fn(),
        addClassGo: vi.fn(),
        resetStatus: vi.fn()
      } as unknown as MotionFlipElement
      const detachedItems = {
        init: vi.fn(),
        update: vi.fn(),
        reset: vi.fn(),
        resetItem: vi.fn(() => false)
      } as unknown as MotionFlipItems
      const detachedAction = new MotionFlipAction(
        { auto: false, disabled: false },
        () => detachedElementManager,
        () => detachedItems
      )

      await detachedAction.update(async () => {
        isElementAvailable = false
      })

      expect(detachedItems.init).toHaveBeenCalledTimes(1)
      expect(rafCallbacks.size).toBe(0)
      expect(detachedElementManager.resetStatus).not.toHaveBeenCalled()
    })

    it('should propagate errors from update callback without triggering FLIP animation', async () => {
      const { action, items } = createDependencies({ auto: true }, true)
      const expectedError = new Error('DOM update failed')

      await expect(
        action.update(async () => {
          throw expectedError
        })
      ).rejects.toThrow(expectedError)

      expect(items.init).toHaveBeenCalledTimes(1)
      expect(rafCallbacks.size).toBe(0)
      expect(vi.getTimerCount()).toBe(0)
    })

    it('should not re-initialize items on reset when auto is false or omitted', () => {
      const { action, items } = createDependencies({ auto: false }, true)

      action.reset()
      expect(rafCallbacks.size).toBe(1)

      // Deduplicate consecutive reset calls while transitioning
      action.reset()
      expect(rafCallbacks.size).toBe(1)

      flushNextFrame()
      expect(items.reset).toHaveBeenCalledTimes(1)
      expect(items.init).not.toHaveBeenCalled()

      const defaultPropsDeps = createDependencies({}, true)
      defaultPropsDeps.action.reset()
      flushNextFrame()
      expect(defaultPropsDeps.items.reset).toHaveBeenCalledTimes(1)
      expect(defaultPropsDeps.items.init).not.toHaveBeenCalled()
    })

    it('should allow subsequent reset cycles after stop or completed reset frame', () => {
      const { action, items } = createDependencies({ auto: false }, true)

      action.reset()
      expect(rafCallbacks.size).toBe(1)
      flushNextFrame()
      expect(items.reset).toHaveBeenCalledTimes(1)

      // isTransitioning is cleared, so another reset schedules a new frame
      action.reset()
      expect(rafCallbacks.size).toBe(1)
      action.stop()
      expect(rafCallbacks.size).toBe(0)
      expect(items.reset).toHaveBeenCalledTimes(2)

      // And after stop(), reset() can run again
      action.reset()
      expect(rafCallbacks.size).toBe(1)
      flushNextFrame()
      expect(items.reset).toHaveBeenCalledTimes(3)
    })
  })

  describe('Lifecycle, concurrency, SSR isolation, and resource cleanup', () => {
    it('should cancel pending reset frame when stop is called before reset frame runs', () => {
      const { action, items } = createDependencies({ auto: true }, true)

      action.reset()
      expect(rafCallbacks.size).toBe(1)

      action.stop()
      expect(rafCallbacks.size).toBe(0)
      expect(items.init).not.toHaveBeenCalled()
    })

    it('should cancel active fallback timeout and reset status when go() is called again mid-animation', () => {
      const { action, elementManager, items } = createDependencies({ auto: false }, true)

      action.go()
      flushNextFrame()
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(1)

      // Restarting animation clears the active fallback timer and resets prior status
      action.go()
      expect(vi.getTimerCount()).toBe(0)
      expect(elementManager.resetStatus).toHaveBeenCalledTimes(2)
      expect(items.reset).toHaveBeenCalledTimes(2)
      expect(rafCallbacks.size).toBe(1)

      flushNextFrame()
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(1)
    })

    it('should cancel all active RAFs and timers on unmount at any animation phase', () => {
      const { action, elementManager, items } = createDependencies({ auto: true }, true)

      // Unmount during Frame 1 prevents freeze/go/timeout scheduling
      action.go()
      expect(rafCallbacks.size).toBe(1)
      action.onUnmounted()
      expect(rafCallbacks.size).toBe(0)
      expect(elementManager.addClassFreeze).not.toHaveBeenCalled()
      expect(vi.getTimerCount()).toBe(0)

      // Unmount between Frame 1 and Frame 2 prevents go/timeout scheduling
      action.go()
      flushNextFrame()
      expect(elementManager.addClassFreeze).toHaveBeenCalledTimes(1)
      expect(rafCallbacks.size).toBe(1)
      action.onUnmounted()
      expect(rafCallbacks.size).toBe(0)
      expect(elementManager.addClassGo).not.toHaveBeenCalled()
      expect(vi.getTimerCount()).toBe(0)

      // Unmount during active fallback timeout clears timer and resets DOM/items
      action.go()
      flushNextFrame()
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(1)

      action.onUnmounted()

      expect(vi.getTimerCount()).toBe(0)
      expect(rafCallbacks.size).toBe(0)
      expect(elementManager.resetStatus).toHaveBeenCalledTimes(6)
      expect(items.reset).toHaveBeenCalledTimes(6)
    })

    it('should handle overlapping async update() calls without leaking animation frames or timers', async () => {
      const { action, elementManager, items } = createDependencies({ auto: false }, true)
      let resolveFirst!: () => void
      const firstPromise = new Promise<void>((resolve) => {
        resolveFirst = resolve
      })

      const updateOne = action.update(() => firstPromise)
      const updateTwo = action.update(async () => undefined)

      await updateTwo
      expect(rafCallbacks.size).toBe(1)
      flushNextFrame()
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(1)

      // Resolving the earlier async callback restarts cleanly via go() -> stop() without leaking old timers
      resolveFirst()
      await updateOne

      expect(vi.getTimerCount()).toBe(0)
      expect(rafCallbacks.size).toBe(1)
      expect(items.init).toHaveBeenCalledTimes(2)

      flushNextFrame()
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(1)

      vi.advanceTimersByTime(1024)
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(0)
      expect(rafCallbacks.size).toBe(0)
      expect(elementManager.addClassGo).toHaveBeenCalledTimes(2)
    })

    it('should cancel pending animation frame on consecutive go() calls and via DesignLifecycleAbstract.stopAll()', () => {
      const { action } = createDependencies({ auto: false }, true)

      action.go()
      expect(rafCallbacks.size).toBe(1)

      // Calling go() again cancels the first pending frame before scheduling a new one
      action.go()
      expect(rafCallbacks.size).toBe(1)
      expect(globalThis.cancelAnimationFrame).toHaveBeenCalledWith(1)

      // stopAll() cancels active frame directly through DesignLifecycleDelayAbstract
      action.stopAll()
      expect(rafCallbacks.size).toBe(0)
      expect(globalThis.cancelAnimationFrame).toHaveBeenCalledWith(2)

      // stopAll() also cancels pending fallback timeout managed by DesignLifecycleDelayAbstract
      action.go()
      flushNextFrame()
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(1)

      action.stopAll()
      expect(vi.getTimerCount()).toBe(0)
      vi.advanceTimersByTime(2000)
      expect(rafCallbacks.size).toBe(0)
    })

    it('should isolate timers and state across independent instances', () => {
      const first = createDependencies({ auto: false }, true)
      const second = createDependencies({ auto: false }, true)

      first.action.go()
      flushNextFrame()
      flushNextFrame()
      expect(vi.getTimerCount()).toBe(1)

      second.action.stop()
      expect(vi.getTimerCount()).toBe(1)
      expect(first.elementManager.resetStatus).toHaveBeenCalledTimes(1)
      expect(second.elementManager.resetStatus).toHaveBeenCalledTimes(1)

      first.action.onUnmounted()
      expect(vi.getTimerCount()).toBe(0)
    })

    it('should execute safely in non-DOM SSR environments without scheduling frames or timers', async () => {
      vi.stubGlobal('window', undefined)
      const { action, items } = createDependencies({ auto: true }, false)
      const callback = vi.fn(async () => undefined)

      await action.update(callback)
      action.go()
      action.stop()
      action.onUnmounted()

      expect(callback).toHaveBeenCalledTimes(1)
      expect(items.init).not.toHaveBeenCalled()
      expect(globalThis.requestAnimationFrame).not.toHaveBeenCalled()
      expect(vi.getTimerCount()).toBe(0)
    })
  })
})
