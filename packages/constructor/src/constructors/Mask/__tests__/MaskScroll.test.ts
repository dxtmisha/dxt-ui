// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { type Ref, ref, type ShallowRef } from 'vue'

import { MaskScroll } from '../MaskScroll'
import type { MaskElementInput } from '../basicTypes'

const createElements = (initialScrollLeft: number = 0): {
  element: Ref<MaskElementInput>
  input: HTMLInputElement
  view: HTMLSpanElement
} => {
  const input = document.createElement('input')
  const view = document.createElement('span')

  Object.defineProperty(input, 'scrollLeft', {
    value: initialScrollLeft,
    writable: true,
    configurable: true
  })

  return {
    element: ref<MaskElementInput>(input),
    input,
    view
  }
}

describe('MaskScroll', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should synchronize elementView scrollLeft immediately on onScroll and sync()', () => {
      const { element, input, view } = createElements(28)
      const scroll = new MaskScroll(element)
      scroll.elementView.value = view

      scroll.onScroll()
      expect(view.scrollLeft).toBe(28)

      input.scrollLeft = 52
      scroll.sync()
      expect(view.scrollLeft).toBe(52)
    })

    it('should schedule deferred frame sync on onMounted and sync(true), and skip scheduling on sync(false)', () => {
      let queuedCallback: FrameRequestCallback | undefined
      const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
        queuedCallback = callback
        return 321
      })

      const { element, input, view } = createElements(10)
      const scroll = new MaskScroll(element)
      scroll.elementView.value = view

      scroll.onMounted()
      expect(rafSpy).toHaveBeenCalledTimes(1)
      expect(view.scrollLeft).toBe(10)

      input.scrollLeft = 75
      queuedCallback?.(16)
      expect(view.scrollLeft).toBe(75)

      input.scrollLeft = 90
      scroll.sync(false)
      expect(rafSpy).toHaveBeenCalledTimes(1)
      expect(view.scrollLeft).toBe(90)
    })

    it('should expose expected public types and signatures', () => {
      const element = ref<MaskElementInput>(undefined)
      const scroll = new MaskScroll(element)

      expectTypeOf(scroll.elementView).toEqualTypeOf<ShallowRef<HTMLElement | undefined>>()
      expectTypeOf(scroll.sync).toEqualTypeOf<(withFrame?: boolean) => void>()
      expectTypeOf(scroll.onMounted).toEqualTypeOf<() => void>()
      expectTypeOf(scroll.onScroll).toEqualTypeOf<() => void>()
      expectTypeOf(scroll.onUnmounted).toEqualTypeOf<() => void>()
    })
  })

  describe('Boundary values, zero/falsy traps, and nullish references', () => {
    it('should handle numeric 0 and negative RTL scrollLeft values accurately', () => {
      const { element, input, view } = createElements(48)
      const scroll = new MaskScroll(element)
      scroll.elementView.value = view

      scroll.sync()
      expect(view.scrollLeft).toBe(48)

      input.scrollLeft = 0
      scroll.onScroll()
      expect(view.scrollLeft).toBe(0)

      input.scrollLeft = -24
      scroll.sync()
      expect(view.scrollLeft).toBe(-24)
    })

    it('should safely ignore when input, elementView, or both references are undefined', () => {
      const element = ref<MaskElementInput>(undefined)
      const scroll = new MaskScroll(element)

      expect(() => scroll.onScroll()).not.toThrow()
      expect(() => scroll.sync(true)).not.toThrow()
      expect(() => scroll.onUnmounted()).not.toThrow()

      const input = document.createElement('input')
      Object.defineProperty(input, 'scrollLeft', {
        value: 30,
        writable: true,
        configurable: true
      })
      element.value = input
      expect(() => scroll.sync(true)).not.toThrow()

      element.value = undefined
      const view = document.createElement('span')
      view.scrollLeft = 12
      scroll.elementView.value = view
      expect(() => scroll.sync(true)).not.toThrow()
      expect(view.scrollLeft).toBe(12)
    })

    it('should safely handle elementView or element becoming undefined before queued frame executes', () => {
      let queuedCallback: FrameRequestCallback | undefined
      vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
        queuedCallback = callback
        return 101
      })

      const { element, view } = createElements(35)
      const scroll = new MaskScroll(element)
      scroll.elementView.value = view

      scroll.sync(true)
      expect(view.scrollLeft).toBe(35)

      scroll.elementView.value = undefined
      expect(() => queuedCallback?.(16)).not.toThrow()

      scroll.elementView.value = view
      element.value = undefined
      expect(() => queuedCallback?.(32)).not.toThrow()
    })
  })

  describe('Lifecycle, instance isolation, SSR safety, and resource cleanup', () => {
    it('should cancel superseded frames and clean up pending frames on onUnmounted and stopAll', () => {
      let nextFrameId = 321
      const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => nextFrameId++)
      const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

      const { element, view } = createElements(15)
      const scroll = new MaskScroll(element)
      scroll.elementView.value = view

      scroll.sync(true)
      scroll.sync(true)
      expect(rafSpy).toHaveBeenCalledTimes(2)
      expect(cancelSpy).toHaveBeenCalledWith(321)

      scroll.onUnmounted()
      expect(cancelSpy).toHaveBeenCalledWith(322)

      scroll.onUnmounted()
      expect(cancelSpy).toHaveBeenCalledTimes(2)

      scroll.sync(true)
      scroll.stopAll()
      expect(cancelSpy).toHaveBeenCalledWith(323)
    })

    it('should not call cancelAnimationFrame on unmount after queued frame has already completed', () => {
      let queuedCallback: FrameRequestCallback | undefined
      vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
        queuedCallback = callback
        return 555
      })
      const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

      const { element, view } = createElements(20)
      const scroll = new MaskScroll(element)
      scroll.elementView.value = view

      scroll.sync(true)
      queuedCallback?.(16)
      scroll.onUnmounted()

      expect(cancelSpy).not.toHaveBeenCalled()
    })

    it('should isolate elementView and frame cleanup between separate MaskScroll instances', () => {
      let nextFrameId = 100
      vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => nextFrameId++)
      const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)

      const first = createElements(12)
      const second = createElements(64)

      const scrollFirst = new MaskScroll(first.element)
      const scrollSecond = new MaskScroll(second.element)

      scrollFirst.elementView.value = first.view
      scrollSecond.elementView.value = second.view

      scrollFirst.sync(true)
      scrollSecond.sync(true)

      expect(first.view.scrollLeft).toBe(12)
      expect(second.view.scrollLeft).toBe(64)

      scrollFirst.onUnmounted()
      expect(cancelSpy).toHaveBeenCalledTimes(1)
      expect(cancelSpy).toHaveBeenCalledWith(100)

      scrollSecond.onUnmounted()
      expect(cancelSpy).toHaveBeenCalledTimes(2)
      expect(cancelSpy).toHaveBeenCalledWith(101)
    })

    it('should skip animation frame scheduling when requestAnimationFrame or DOM globals are unavailable (SSR)', () => {
      vi.stubGlobal('requestAnimationFrame', undefined)
      const { element, view } = createElements(18)
      const scroll = new MaskScroll(element)
      scroll.elementView.value = view

      expect(() => scroll.sync(true)).not.toThrow()
      expect(view.scrollLeft).toBe(18)
      expect(() => scroll.onUnmounted()).not.toThrow()

      vi.stubGlobal('document', undefined)
      vi.stubGlobal('window', undefined)
      const ssrScroll = new MaskScroll(ref<MaskElementInput>(undefined))

      expect(() => ssrScroll.onMounted()).not.toThrow()
      expect(() => ssrScroll.onScroll()).not.toThrow()
      expect(() => ssrScroll.sync(true)).not.toThrow()
      expect(() => ssrScroll.onUnmounted()).not.toThrow()
    })
  })
})
