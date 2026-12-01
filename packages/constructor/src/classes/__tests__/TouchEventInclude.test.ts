// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import * as functional from '@dxtmisha/functional'

import { TouchEventInclude } from '../TouchEventInclude'
import type { TouchEventClient } from '../../types/touchEventTypes'

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual<typeof import('@dxtmisha/functional')>('@dxtmisha/functional')
  return {
    ...actual,
    isDomRuntime: vi.fn().mockReturnValue(true)
  }
})

const createMouseEvent = (
  target: EventTarget | null,
  clientX: number = 0,
  clientY: number = 0
): MouseEvent => ({
  clientX,
  clientY,
  target
} as unknown as MouseEvent)

const createTouchEvent = (
  target: EventTarget | null,
  point?: { clientX: number, clientY: number }
): TouchEvent => ({
  targetTouches: point ? [point as unknown as Touch] : [],
  target
} as unknown as TouchEvent)

const flushMicrotasks = async (): Promise<void> => {
  await Promise.resolve()
  await Promise.resolve()
  await Promise.resolve()
}

describe('TouchEventInclude', () => {
  let containerElement: HTMLElement
  const instances: TouchEventInclude[] = []

  const createInstance = (
    ...args: ConstructorParameters<typeof TouchEventInclude>
  ): TouchEventInclude => {
    const instance = new TouchEventInclude(...args)
    instances.push(instance)
    return instance
  }

  beforeEach(() => {
    containerElement = document.createElement('div')
    containerElement.setAttribute('data-touch', 'true')
    document.body.appendChild(containerElement)
  })

  afterEach(() => {
    instances.splice(0).forEach(instance => instance.destroy())
    document.body.innerHTML = ''
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.mocked(functional.isDomRuntime).mockReturnValue(true)
  })

  describe('Mouse gesture lifecycle & type preservation', () => {
    it('should trigger start callback, set CSS start variables on mousedown, and preserve types', () => {
      const startCallback = vi.fn()
      const touchEventInclude = createInstance(startCallback, undefined, undefined, ref(containerElement))

      touchEventInclude.onMouse.onMousedown(createMouseEvent(containerElement, 100, 150))

      expect(startCallback).toHaveBeenCalledWith({ x: 100, y: 150 }, undefined)
      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('100px')
      expect(containerElement.style.getPropertyValue('--sys-touch-start-y')).toBe('150px')

      expectTypeOf(touchEventInclude.mouse.value).toEqualTypeOf<TouchEventClient | undefined>()
      expectTypeOf(touchEventInclude.mouseMove.value).toEqualTypeOf<TouchEventClient | undefined>()
      expectTypeOf(touchEventInclude.touche.value).toEqualTypeOf<Touch | undefined>()
      expectTypeOf(touchEventInclude.toucheMove.value).toEqualTypeOf<Touch | undefined>()
      expectTypeOf(touchEventInclude.destroy()).toEqualTypeOf<TouchEventInclude>()
    })

    it('should trigger move callback and set CSS move variables on mousemove', async () => {
      const moveCallback = vi.fn().mockReturnValue(true)
      const touchEventInclude = createInstance(undefined, moveCallback, undefined, ref(containerElement))

      touchEventInclude.onMouse.onMousedown(createMouseEvent(containerElement, 100, 100))
      touchEventInclude.onMouse.onMousemove(createMouseEvent(containerElement, 180, 200))

      await flushMicrotasks()

      expect(moveCallback).toHaveBeenCalledWith(
        'right',
        'bottom',
        80,
        100,
        { x: 100, y: 100 },
        { x: 180, y: 200 },
        undefined,
        undefined
      )
      expect(containerElement.style.getPropertyValue('--sys-touch-move-x')).toBe('80px')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('100px')
    })

    it('should skip CSS move updates when move callback returns false', async () => {
      const moveCallback = vi.fn().mockReturnValue(false)
      const touchEventInclude = createInstance(undefined, moveCallback, undefined, ref(containerElement))

      touchEventInclude.onMouse.onMousedown(createMouseEvent(containerElement, 100, 100))
      touchEventInclude.onMouse.onMousemove(createMouseEvent(containerElement, 100, 50))

      await flushMicrotasks()

      expect(moveCallback).toHaveBeenCalledWith(
        'none',
        'none',
        0,
        -50,
        { x: 100, y: 100 },
        { x: 100, y: 50 },
        undefined,
        undefined
      )
      expect(containerElement.style.getPropertyValue('--sys-touch-move-x')).toBe('')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('')
    })

    it('should ignore mousemove and touchmove when no gesture has started', async () => {
      const moveCallback = vi.fn().mockReturnValue(true)
      const touchEventInclude = createInstance(undefined, moveCallback, undefined, ref(containerElement))

      touchEventInclude.onMouse.onMousemove(createMouseEvent(containerElement, 150, 180))
      touchEventInclude.onTouch.onTouchmove(createTouchEvent(containerElement, { clientX: 150, clientY: 180 }))
      await flushMicrotasks()

      expect(moveCallback).not.toHaveBeenCalled()
      expect(touchEventInclude.mouseMove.value).toBeUndefined()
      expect(touchEventInclude.toucheMove.value).toBeUndefined()
      expect(containerElement.style.getPropertyValue('--sys-touch-move-x')).toBe('')
    })

    it('should reset properties immediately on mouseup when end callback returns true or when no move occurred', async () => {
      const endCallback = vi.fn().mockReturnValue(true)
      const touchEventInclude = createInstance(undefined, undefined, endCallback, ref(containerElement))

      touchEventInclude.onMouse.onMousedown(createMouseEvent(containerElement, 100, 100))
      touchEventInclude.onMouse.onMousemove(createMouseEvent(containerElement, 150, 150))
      await flushMicrotasks()

      touchEventInclude.onMouse.onMouseup(createMouseEvent(containerElement))
      await flushMicrotasks()

      expect(endCallback).toHaveBeenCalledTimes(1)
      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-x')).toBe('')
      expect(touchEventInclude.mouse.value).toBeUndefined()
      expect(touchEventInclude.mouseMove.value).toBeUndefined()

      // Tap without move clears start variables immediately without scheduling a 400ms delay
      touchEventInclude.onMouse.onMousedown(createMouseEvent(containerElement, 40, 60))
      touchEventInclude.onMouse.onMouseup(createMouseEvent(containerElement))
      await flushMicrotasks()

      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('')
      expect(containerElement.style.getPropertyValue('--sys-touch-start-y')).toBe('')
      expect(touchEventInclude.mouse.value).toBeUndefined()
    })
  })

  describe('Touch gestures, symmetrical thresholds, and delayed reset', () => {
    it('should detect symmetrical ±80px thresholds for left, right, top, bottom, and none', async () => {
      const moveCallback = vi.fn().mockReturnValue(true)
      const touchEventInclude = createInstance(undefined, moveCallback, undefined, ref(containerElement))

      touchEventInclude.onTouch.onTouchstart(createTouchEvent(containerElement, { clientX: 200, clientY: 200 }))

      touchEventInclude.onTouch.onTouchmove(createTouchEvent(containerElement, { clientX: 120, clientY: 120 }))
      await flushMicrotasks()
      expect(moveCallback).toHaveBeenLastCalledWith(
        'left',
        'top',
        -80,
        -80,
        { x: 200, y: 200 },
        { x: 120, y: 120 },
        expect.any(Object),
        expect.any(Object)
      )

      touchEventInclude.onTouch.onTouchmove(createTouchEvent(containerElement, { clientX: 280, clientY: 280 }))
      await flushMicrotasks()
      expect(moveCallback).toHaveBeenLastCalledWith(
        'right',
        'bottom',
        80,
        80,
        { x: 200, y: 200 },
        { x: 280, y: 280 },
        expect.any(Object),
        expect.any(Object)
      )

      touchEventInclude.onTouch.onTouchmove(createTouchEvent(containerElement, { clientX: 121, clientY: 279 }))
      await flushMicrotasks()
      expect(moveCallback).toHaveBeenLastCalledWith(
        'none',
        'none',
        -79,
        79,
        { x: 200, y: 200 },
        { x: 121, y: 279 },
        expect.any(Object),
        expect.any(Object)
      )
    })

    it('should handle touchstart, touchmove, and touchcancel cleanly', async () => {
      const startCallback = vi.fn()
      const moveCallback = vi.fn().mockReturnValue(true)
      const endCallback = vi.fn().mockReturnValue(true)
      const touchEventInclude = createInstance(startCallback, moveCallback, endCallback, ref(containerElement))

      touchEventInclude.onTouch.onTouchstart(createTouchEvent(containerElement, { clientX: 200, clientY: 200 }))
      expect(startCallback).toHaveBeenCalledWith({ x: 200, y: 200 }, expect.objectContaining({ clientX: 200, clientY: 200 }))

      touchEventInclude.onTouch.onTouchmove(createTouchEvent(containerElement, { clientX: 100, clientY: 100 }))
      await flushMicrotasks()

      touchEventInclude.onTouch.onTouchcancel(createTouchEvent(containerElement))
      await flushMicrotasks()

      expect(endCallback).toHaveBeenCalledTimes(1)
      expect(touchEventInclude.touche.value).toBeUndefined()
      expect(touchEventInclude.toucheMove.value).toBeUndefined()
    })

    it('should delay reset by 400ms when end callback returns false and clear stale move state on new gesture', async () => {
      vi.useFakeTimers()
      const endCallback = vi.fn().mockReturnValue(false)
      const touchEventInclude = createInstance(undefined, undefined, endCallback, ref(containerElement))

      touchEventInclude.onTouch.onTouchstart(createTouchEvent(containerElement, { clientX: 10, clientY: 20 }))
      touchEventInclude.onTouch.onTouchmove(createTouchEvent(containerElement, { clientX: 10, clientY: 120 }))
      await flushMicrotasks()

      touchEventInclude.onTouch.onTouchend(createTouchEvent(containerElement))
      await flushMicrotasks()

      expect(endCallback).toHaveBeenCalledTimes(1)
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('100px')

      // Starting a new gesture cancels the pending timer and clears stale move state
      vi.advanceTimersByTime(200)
      touchEventInclude.onTouch.onTouchstart(createTouchEvent(containerElement, { clientX: 30, clientY: 40 }))
      vi.advanceTimersByTime(300)

      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('30px')
      expect(containerElement.style.getPropertyValue('--sys-touch-start-y')).toBe('40px')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('')
      expect(touchEventInclude.mouseMove.value).toBeUndefined()

      // Ending immediately without moving must NOT re-trigger endCallback with stale Gesture 1 coordinates
      touchEventInclude.onTouch.onTouchend(createTouchEvent(containerElement))
      await flushMicrotasks()
      expect(endCallback).toHaveBeenCalledTimes(1)
      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('')

      // Full gesture followed by 400ms delayed reset
      touchEventInclude.onTouch.onTouchstart(createTouchEvent(containerElement, { clientX: 30, clientY: 40 }))
      touchEventInclude.onTouch.onTouchmove(createTouchEvent(containerElement, { clientX: 30, clientY: 150 }))
      await flushMicrotasks()
      touchEventInclude.onTouch.onTouchend(createTouchEvent(containerElement))
      await flushMicrotasks()

      vi.advanceTimersByTime(400)
      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('')
    })
  })

  describe('Async race safety, SVG targets, outside release, destroy(), and SSR', () => {
    it('should discard stale async move and end callbacks when gesture ends or restarts', async () => {
      let resolveMove: ((value: boolean) => void) | undefined
      let resolveEnd: ((value: boolean) => void) | undefined

      const moveCallback = vi.fn(() => new Promise<boolean>((resolve) => {
        resolveMove = resolve
      }))
      const endCallback = vi.fn(() => new Promise<boolean>((resolve) => {
        resolveEnd = resolve
      }))

      const touchEventInclude = createInstance(undefined, moveCallback, endCallback, ref(containerElement))

      // Stale move resolving after normal reset() (via mouseup) must not re-apply --sys-touch-move-*
      touchEventInclude.onMouse.onMousedown(createMouseEvent(containerElement, 10, 10))
      touchEventInclude.onMouse.onMousemove(createMouseEvent(containerElement, 120, 140))
      const staleMoveResolver = resolveMove
      touchEventInclude.onMouse.onMouseup(createMouseEvent(containerElement))
      resolveEnd?.(true)
      await flushMicrotasks()

      staleMoveResolver?.(true)
      await flushMicrotasks()
      expect(containerElement.style.getPropertyValue('--sys-touch-move-x')).toBe('')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('')

      // Stale move resolving after destroy() must not re-apply --sys-touch-move-*
      touchEventInclude.onMouse.onMousedown(createMouseEvent(containerElement, 10, 10))
      touchEventInclude.onMouse.onMousemove(createMouseEvent(containerElement, 120, 140))
      touchEventInclude.destroy()

      resolveMove?.(true)
      await flushMicrotasks()
      expect(containerElement.style.getPropertyValue('--sys-touch-move-x')).toBe('')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('')

      // Stale end from Gesture 1 resolving after Gesture 2 starts must not wipe Gesture 2
      const fastMoveTouch = createInstance(undefined, undefined, endCallback, ref(containerElement))
      fastMoveTouch.onMouse.onMousedown(createMouseEvent(containerElement, 0, 0))
      fastMoveTouch.onMouse.onMousemove(createMouseEvent(containerElement, 0, 100))
      await flushMicrotasks()
      fastMoveTouch.onMouse.onMouseup(createMouseEvent(containerElement))

      // Start Gesture 2 before Gesture 1's async end resolves
      fastMoveTouch.onMouse.onMousedown(createMouseEvent(containerElement, 50, 60))
      resolveEnd?.(true)
      await flushMicrotasks()

      expect(fastMoveTouch.mouse.value).toEqual({ x: 50, y: 60 })
      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('50px')
      expect(containerElement.style.getPropertyValue('--sys-touch-start-y')).toBe('60px')
    })

    it('should resolve closest [data-touch] ancestor for both HTML and SVG elements and reset when released outside', async () => {
      const svgElement = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      const pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      svgElement.appendChild(pathElement)
      containerElement.appendChild(svgElement)

      const outsideElement = document.createElement('div')
      document.body.appendChild(outsideElement)

      const touchEventInclude = createInstance()
      touchEventInclude.onTouch.onTouchstart(createTouchEvent(pathElement, { clientX: 12, clientY: 24 }))

      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('12px')
      expect(containerElement.style.getPropertyValue('--sys-touch-start-y')).toBe('24px')

      touchEventInclude.onTouch.onTouchmove(createTouchEvent(outsideElement, { clientX: 12, clientY: 124 }))
      await flushMicrotasks()
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('100px')

      touchEventInclude.onTouch.onTouchend(createTouchEvent(outsideElement))
      await flushMicrotasks()

      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('')
      expect(touchEventInclude.mouse.value).toBeUndefined()
      expect(touchEventInclude.mouseMove.value).toBeUndefined()
    })

    it('should ignore mousemove, duplicate end events, and empty targetTouches during 400ms delay and clear previous element styles on target switch', async () => {
      vi.useFakeTimers()
      const moveCallback = vi.fn().mockReturnValue(true)
      const endCallback = vi.fn().mockReturnValue(false)

      const secondContainer = document.createElement('div')
      secondContainer.setAttribute('data-touch', 'true')
      document.body.appendChild(secondContainer)

      const touchEventInclude = createInstance(undefined, moveCallback, endCallback)

      touchEventInclude.onTouch.onTouchstart(createTouchEvent(containerElement, { clientX: 10, clientY: 20 }))
      // Empty targetTouches during touchmove must be ignored without jumping to (0, 0)
      touchEventInclude.onTouch.onTouchmove(createTouchEvent(containerElement))
      await flushMicrotasks()
      expect(moveCallback).not.toHaveBeenCalled()
      expect(touchEventInclude.mouseMove.value).toBeUndefined()

      touchEventInclude.onTouch.onTouchmove(createTouchEvent(containerElement, { clientX: 10, clientY: 120 }))
      await flushMicrotasks()
      expect(moveCallback).toHaveBeenCalledTimes(1)

      touchEventInclude.onTouch.onTouchend(createTouchEvent(containerElement))
      await flushMicrotasks()
      expect(endCallback).toHaveBeenCalledTimes(1)

      // Mouse movement or duplicate end during 400ms reset delay must be ignored
      touchEventInclude.onMouse.onMousemove(createMouseEvent(containerElement, 90, 220))
      touchEventInclude.onTouch.onTouchcancel(createTouchEvent(containerElement))
      touchEventInclude.onMouse.onMouseup(createMouseEvent(containerElement))
      await flushMicrotasks()
      expect(moveCallback).toHaveBeenCalledTimes(1)
      expect(endCallback).toHaveBeenCalledTimes(1)

      // Starting a new gesture on a different [data-touch] element clears the previous element's CSS variables immediately
      vi.advanceTimersByTime(100)
      touchEventInclude.onTouch.onTouchstart(createTouchEvent(secondContainer, { clientX: 30, clientY: 40 }))
      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('')
      expect(secondContainer.style.getPropertyValue('--sys-touch-start-x')).toBe('30px')

      // Starting on null target clears previous activeElement styles and leaves gesture inactive
      touchEventInclude.onTouch.onTouchstart(createTouchEvent(null))
      expect(secondContainer.style.getPropertyValue('--sys-touch-start-x')).toBe('')
      expect(touchEventInclude.mouse.value).toBeUndefined()
    })

    it('should cancel pending reset timer and clear state on destroy()', async () => {
      vi.useFakeTimers()
      const endCallback = vi.fn().mockReturnValue(false)
      const touchEventInclude = createInstance(undefined, undefined, endCallback, ref(containerElement))

      touchEventInclude.onTouch.onTouchstart(createTouchEvent(containerElement, { clientX: 10, clientY: 20 }))
      touchEventInclude.onTouch.onTouchmove(createTouchEvent(containerElement, { clientX: 10, clientY: 120 }))
      await flushMicrotasks()
      touchEventInclude.onTouch.onTouchend(createTouchEvent(containerElement))
      await flushMicrotasks()

      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('100px')

      expect(touchEventInclude.destroy()).toBe(touchEventInclude)
      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('')
      expect(touchEventInclude.mouse.value).toBeUndefined()
      expect(vi.getTimerCount()).toBe(0)
    })

    it('should still clean up state and CSS variables if async end callback rejects', async () => {
      const rejectingEndCallback = vi.fn(() => Promise.reject(new Error('End failure')))
      const touchEventInclude = createInstance(undefined, undefined, rejectingEndCallback, ref(containerElement))

      touchEventInclude.onMouse.onMousedown(createMouseEvent(containerElement, 10, 20))
      touchEventInclude.onMouse.onMousemove(createMouseEvent(containerElement, 10, 120))
      await flushMicrotasks()

      touchEventInclude.onMouse.onMouseup(createMouseEvent(containerElement))
      await flushMicrotasks()

      expect(rejectingEndCallback).toHaveBeenCalledTimes(1)
      expect(containerElement.style.getPropertyValue('--sys-touch-start-x')).toBe('')
      expect(containerElement.style.getPropertyValue('--sys-touch-move-y')).toBe('')
      expect(touchEventInclude.mouse.value).toBeUndefined()
      expect(touchEventInclude.mouseMove.value).toBeUndefined()
    })

    it('should keep state isolated across independent instances and operate safely with null/text targets or SSR', async () => {
      const secondContainer = document.createElement('div')
      secondContainer.setAttribute('data-touch', 'true')
      document.body.appendChild(secondContainer)

      const firstInstance = createInstance(undefined, undefined, undefined, ref(containerElement))
      const secondInstance = createInstance(undefined, undefined, undefined, ref(secondContainer))

      firstInstance.onMouse.onMousedown(createMouseEvent(containerElement, 15, 25))
      expect(firstInstance.mouse.value).toEqual({ x: 15, y: 25 })
      expect(secondInstance.mouse.value).toBeUndefined()

      const orphanInstance = createInstance()
      const textNode = document.createTextNode('label')

      expect(() => {
        orphanInstance.onTouch.onTouchstart(createTouchEvent(null))
        orphanInstance.onTouch.onTouchmove(createTouchEvent(textNode))
        orphanInstance.onTouch.onTouchend(createTouchEvent(null))
      }).not.toThrow()

      await flushMicrotasks()
      expect(orphanInstance.mouse.value).toBeUndefined()

      vi.mocked(functional.isDomRuntime).mockReturnValue(false)
      const ssrInstance = createInstance()
      expect(() => {
        ssrInstance.onTouch.onTouchstart(createTouchEvent(containerElement, { clientX: 5, clientY: 5 }))
        ssrInstance.onTouch.onTouchend(createTouchEvent(containerElement))
        ssrInstance.destroy()
      }).not.toThrow()
    })
  })
})
