// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref, type EffectScope } from 'vue'
import { DesignLifecycleAbstract } from '@dxtmisha/functional'
import { ArrowEvent } from '../ArrowEvent'
import type { ArrowElementTarget } from '../ArrowElementTarget'
import type { ArrowPosition } from '../ArrowPosition'
import type { ArrowProps } from '../props'

describe('ArrowEvent', () => {
  let mockElementTarget: {
    element: ReturnType<typeof ref<HTMLElement | undefined>>
    update: ReturnType<typeof vi.fn>
    is: ReturnType<typeof vi.fn>
  }
  let mockPosition: {
    update: ReturnType<typeof vi.fn>
  }
  let nextFrameId: number
  let pendingFrames: Map<number, FrameRequestCallback>
  let cancelFrameSpy: ReturnType<typeof vi.fn>

  const flushAnimationFrames = (time = 16): void => {
    const callbacks = Array.from(pendingFrames.values())
    pendingFrames.clear()

    for (const callback of callbacks) {
      callback(time)
    }
  }

  beforeEach(() => {
    nextFrameId = 0
    pendingFrames = new Map()
    cancelFrameSpy = vi.fn((frameId: number) => {
      pendingFrames.delete(frameId)
    })

    vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => {
      const id = ++nextFrameId
      pendingFrames.set(id, callback)
      return id
    }))
    vi.stubGlobal('cancelAnimationFrame', cancelFrameSpy)

    mockElementTarget = {
      element: ref(undefined),
      update: vi.fn(),
      is: vi.fn().mockReturnValue(false)
    }
    mockPosition = {
      update: vi.fn()
    }
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Initialization, inheritance, and frame coalescing', () => {
    it('extends DesignLifecycleAbstract and preserves expected callback signatures', () => {
      const elementRef = ref<HTMLElement | undefined>(document.createElement('div'))
      const event = new ArrowEvent(
        { position: 'auto' },
        elementRef,
        () => mockElementTarget as unknown as ArrowElementTarget,
        () => mockPosition as unknown as ArrowPosition
      )

      expect(event).toBeInstanceOf(DesignLifecycleAbstract)
      expectTypeOf(event.onMounted).toEqualTypeOf<() => void>()
      expectTypeOf(event.onUnmounted).toEqualTypeOf<() => void>()
      expectTypeOf(event.update).toEqualTypeOf<() => void>()
    })

    it('coalesces repeated update() calls into a single animation frame and updates target and position', () => {
      const elementRef = ref<HTMLElement | undefined>(document.createElement('div'))
      const event = new ArrowEvent(
        { position: 'auto' },
        elementRef,
        () => mockElementTarget as unknown as ArrowElementTarget,
        () => mockPosition as unknown as ArrowPosition
      )

      event.update()
      event.update()
      event.update()

      expect(cancelFrameSpy).toHaveBeenCalledTimes(2)
      expect(pendingFrames.size).toBe(1)

      flushAnimationFrames()

      expect(mockElementTarget.update).toHaveBeenCalledTimes(1)
      expect(mockPosition.update).toHaveBeenCalledTimes(1)
    })

    it('skips elementTarget.update() when position is not auto', () => {
      const elementRef = ref<HTMLElement | undefined>(document.createElement('div'))
      const event = new ArrowEvent(
        { position: 'top' },
        elementRef,
        () => mockElementTarget as unknown as ArrowElementTarget,
        () => mockPosition as unknown as ArrowPosition
      )

      event.update()
      flushAnimationFrames()

      expect(mockElementTarget.update).not.toHaveBeenCalled()
      expect(mockPosition.update).toHaveBeenCalledTimes(1)
    })
  })

  describe('Lifecycle, reactive transitions, and listener management', () => {
    it('starts listeners on auto, pauses on static position, and resumes cleanly when returning to auto', async () => {
      const scope = effectScope()
      const targetDom = document.createElement('div')
      const arrowDom = document.createElement('div')
      document.body.append(targetDom, arrowDom)

      mockElementTarget.is.mockReturnValue(true)
      mockElementTarget.element.value = targetDom

      const addListenerSpy = vi.spyOn(window, 'addEventListener')
      const removeListenerSpy = vi.spyOn(window, 'removeEventListener')

      const elementRef = ref<HTMLElement | undefined>(arrowDom)
      const props = reactive<ArrowProps>({ position: 'auto', elementTarget: targetDom })

      const event = scope.run(() => new ArrowEvent(
        props,
        elementRef,
        () => mockElementTarget as unknown as ArrowElementTarget,
        () => mockPosition as unknown as ArrowPosition
      ))!

      const expectedOptions = { passive: true, capture: true }

      event.onMounted()
      flushAnimationFrames()

      expect(mockElementTarget.update).toHaveBeenCalledTimes(1)
      expect(mockPosition.update).toHaveBeenCalledTimes(1)
      expect(addListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), expectedOptions)
      expect(addListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function), expectedOptions)

      // Switch to static position -> listeners stop and elementTarget.update() is skipped
      mockPosition.update.mockClear()
      mockElementTarget.update.mockClear()
      addListenerSpy.mockClear()
      props.position = 'bottom'
      await nextTick()
      flushAnimationFrames()

      expect(mockPosition.update).toHaveBeenCalledTimes(1)
      expect(mockElementTarget.update).not.toHaveBeenCalled()
      expect(removeListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), expectedOptions)
      expect(removeListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function), expectedOptions)

      // Switch back to auto -> cached listeners restart cleanly
      props.position = 'auto'
      await nextTick()
      flushAnimationFrames()

      expect(mockElementTarget.update).toHaveBeenCalledTimes(1)
      expect(addListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), expectedOptions)
      expect(addListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function), expectedOptions)

      // Losing resolved target while position remains auto stops listeners
      removeListenerSpy.mockClear()
      mockElementTarget.is.mockReturnValue(false)
      props.elementTarget = undefined
      await nextTick()
      flushAnimationFrames()

      expect(removeListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), expectedOptions)

      event.onUnmounted()
      scope.stop()
      targetDom.remove()
      arrowDom.remove()
    })

    it('reacts to element ref changes and deduplicates watchers across repeated onMounted() calls', async () => {
      const scope = effectScope()
      const firstDom = document.createElement('div')
      const secondDom = document.createElement('div')
      const elementRef = ref<HTMLElement | undefined>(firstDom)
      const props = reactive<ArrowProps>({ position: 'auto' })

      const event = scope.run(() => new ArrowEvent(
        props,
        elementRef,
        () => mockElementTarget as unknown as ArrowElementTarget,
        () => mockPosition as unknown as ArrowPosition
      ))!

      event.onMounted()
      event.onMounted()
      flushAnimationFrames()

      mockPosition.update.mockClear()
      const rafSpy = vi.mocked(window.requestAnimationFrame)
      rafSpy.mockClear()

      elementRef.value = secondDom
      await nextTick()

      // Only a single watcher fired -> exactly one animation frame scheduled
      expect(rafSpy).toHaveBeenCalledTimes(1)

      flushAnimationFrames()
      expect(mockPosition.update).toHaveBeenCalledTimes(1)

      event.onUnmounted()
      scope.stop()
    })

    it('cleans up active listeners, scoped EventRef effects, and pending animation frames on unmount and scope stop', () => {
      const scope: EffectScope = effectScope()
      const targetDom = document.createElement('div')
      const arrowDom = document.createElement('div')
      document.body.append(targetDom, arrowDom)

      mockElementTarget.is.mockReturnValue(true)
      mockElementTarget.element.value = targetDom

      const removeListenerSpy = vi.spyOn(window, 'removeEventListener')
      const elementRef = ref<HTMLElement | undefined>(arrowDom)
      const props = reactive<ArrowProps>({ position: 'auto' })

      const event = scope.run(() => new ArrowEvent(
        props,
        elementRef,
        () => mockElementTarget as unknown as ArrowElementTarget,
        () => mockPosition as unknown as ArrowPosition
      ))!

      event.onMounted()
      flushAnimationFrames()

      // Schedule a pending frame and unmount before it runs
      event.update()
      expect(pendingFrames.size).toBe(1)

      event.onUnmounted()
      expect(cancelFrameSpy).toHaveBeenCalledTimes(1)
      expect(pendingFrames.size).toBe(0)
      expect(removeListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true, capture: true })
      expect(removeListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function), { passive: true, capture: true })

      scope.stop()
      targetDom.remove()
      arrowDom.remove()
    })

    it('updates position when a non-bubbling scroll event fires inside a nested scroll container', () => {
      const scope: EffectScope = effectScope()
      const scrollContainer = document.createElement('div')
      const targetDom = document.createElement('div')
      const arrowDom = document.createElement('div')
      scrollContainer.appendChild(targetDom)
      document.body.append(scrollContainer, arrowDom)

      mockElementTarget.is.mockReturnValue(true)
      mockElementTarget.element.value = targetDom

      const elementRef = ref<HTMLElement | undefined>(arrowDom)
      const props = reactive<ArrowProps>({ position: 'auto', elementTarget: targetDom })

      const event = scope.run(() => new ArrowEvent(
        props,
        elementRef,
        () => mockElementTarget as unknown as ArrowElementTarget,
        () => mockPosition as unknown as ArrowPosition
      ))!

      event.onMounted()
      flushAnimationFrames()
      mockElementTarget.update.mockClear()
      mockPosition.update.mockClear()

      scrollContainer.dispatchEvent(new Event('scroll', { bubbles: false }))
      flushAnimationFrames()

      expect(mockElementTarget.update).toHaveBeenCalledTimes(1)
      expect(mockPosition.update).toHaveBeenCalledTimes(1)

      event.onUnmounted()
      scope.stop()
      scrollContainer.remove()
      arrowDom.remove()
    })
  })

  describe('SSR isomorphism', () => {
    it('does not schedule animation frames or access window listeners when running outside DOM runtime', () => {
      const rafSpy = vi.mocked(window.requestAnimationFrame)
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)

      const elementRef = ref<HTMLElement | undefined>(undefined)
      const event = new ArrowEvent(
        { position: 'auto' },
        elementRef,
        () => mockElementTarget as unknown as ArrowElementTarget,
        () => mockPosition as unknown as ArrowPosition
      )

      expect(() => event.update()).not.toThrow()
      expect(() => event.onUnmounted()).not.toThrow()
      expect(rafSpy).not.toHaveBeenCalled()
      expect(cancelFrameSpy).not.toHaveBeenCalled()
      expect(mockElementTarget.update).not.toHaveBeenCalled()
      expect(mockPosition.update).not.toHaveBeenCalled()
    })
  })
})
