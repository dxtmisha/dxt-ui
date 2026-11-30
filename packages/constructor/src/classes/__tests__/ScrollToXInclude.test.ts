// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as functional from '@dxtmisha/functional'
import type { ConstrBind } from '@dxtmisha/functional'

import { ScrollToXInclude } from '../ScrollToXInclude'

function createScrollableElement(
  scrollWidth = 500,
  clientWidth = 200,
  scrollLeft = 0
): HTMLElement {
  const element = document.createElement('div')

  Object.defineProperty(element, 'scrollWidth', { value: scrollWidth, configurable: true })
  Object.defineProperty(element, 'clientWidth', { value: clientWidth, configurable: true })
  element.scrollLeft = scrollLeft

  return element
}

describe('ScrollToXInclude', () => {
  let element: HTMLElement

  beforeEach(() => {
    element = createScrollableElement(500, 200, 0)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should return non-passive onWheel binds with stable handler reference and preserve types', () => {
      const elementRef = ref(element)
      const scrollToX = new ScrollToXInclude(elementRef)
      const firstBinds = scrollToX.binds
      const secondBinds = scrollToX.binds

      expect(firstBinds.onWheel).toBe(scrollToX.onScrollToX)
      expect(firstBinds.onWheel).toBe(secondBinds.onWheel)
      expect(firstBinds.onWheelPassive).toBeUndefined()
      expectTypeOf(firstBinds).toEqualTypeOf<ConstrBind>()
    })

    it('should scroll horizontally forward and backward when wheel event is triggered', () => {
      const elementRef = ref(element)
      const scrollToX = new ScrollToXInclude(elementRef)

      const forwardEvent = new WheelEvent('wheel', { deltaY: 50, cancelable: true })
      const forwardPreventSpy = vi.spyOn(forwardEvent, 'preventDefault')
      scrollToX.onScrollToX(forwardEvent)

      expect(element.scrollLeft).toBe(50)
      expect(forwardPreventSpy).toHaveBeenCalledTimes(1)

      const backwardEvent = new WheelEvent('wheel', { deltaY: -20, cancelable: true })
      const backwardPreventSpy = vi.spyOn(backwardEvent, 'preventDefault')
      scrollToX.onScrollToX(backwardEvent)

      expect(element.scrollLeft).toBe(30)
      expect(backwardPreventSpy).toHaveBeenCalledTimes(1)
    })

    it('should support direct HTMLElement and getter callback inputs in addition to Ref', () => {
      const directElement = createScrollableElement(400, 200, 10)
      const scrollDirect = new ScrollToXInclude(directElement)
      scrollDirect.onScrollToX(new WheelEvent('wheel', { deltaY: 25, cancelable: true }))
      expect(directElement.scrollLeft).toBe(35)

      let target: HTMLElement | undefined = createScrollableElement(400, 200, 0)
      const scrollGetter = new ScrollToXInclude(() => target)
      scrollGetter.onScrollToX(new WheelEvent('wheel', { deltaY: 15, cancelable: true }))
      expect(target.scrollLeft).toBe(15)

      target = undefined
      expect(() => scrollGetter.onScrollToX(new WheelEvent('wheel', { deltaY: 15, cancelable: true }))).not.toThrow()
    })
  })

  describe('Gesture guards (ctrlKey zoom, native horizontal swipe), scroll-snap, and boundaries', () => {
    it('should ignore pinch-to-zoom events when ctrlKey is true', () => {
      const scrollToX = new ScrollToXInclude(ref(element))
      const zoomEvent = new WheelEvent('wheel', { deltaY: 50, ctrlKey: true, cancelable: true })
      const preventDefaultSpy = vi.spyOn(zoomEvent, 'preventDefault')

      scrollToX.onScrollToX(zoomEvent)

      expect(element.scrollLeft).toBe(0)
      expect(preventDefaultSpy).not.toHaveBeenCalled()
    })

    it('should ignore native horizontal trackpad swipes when deltaX is non-zero', () => {
      const scrollToX = new ScrollToXInclude(ref(element))
      const swipeEvent = new WheelEvent('wheel', { deltaX: 15, deltaY: 50, cancelable: true })
      const preventDefaultSpy = vi.spyOn(swipeEvent, 'preventDefault')

      scrollToX.onScrollToX(swipeEvent)

      expect(element.scrollLeft).toBe(0)
      expect(preventDefaultSpy).not.toHaveBeenCalled()
    })

    it('should release parent vertical scroll when container has no horizontal overflow or reaches LTR boundaries', () => {
      const nonScrollable = createScrollableElement(200, 200, 0)
      const nonScrollInclude = new ScrollToXInclude(nonScrollable)
      const noOverflowEvent = new WheelEvent('wheel', { deltaY: 50, cancelable: true })
      const noOverflowPrevent = vi.spyOn(noOverflowEvent, 'preventDefault')
      nonScrollInclude.onScrollToX(noOverflowEvent)
      expect(noOverflowPrevent).not.toHaveBeenCalled()
      expect(nonScrollable.scrollLeft).toBe(0)

      const scrollToX = new ScrollToXInclude(ref(element))
      // Left boundary (scrollLeft === 0) scrolling backward (deltaY < 0)
      const leftBoundEvent = new WheelEvent('wheel', { deltaY: -30, cancelable: true })
      const leftPrevent = vi.spyOn(leftBoundEvent, 'preventDefault')
      scrollToX.onScrollToX(leftBoundEvent)
      expect(leftPrevent).not.toHaveBeenCalled()
      expect(element.scrollLeft).toBe(0)

      // Right boundary (scrollLeft === maxScrollLeft = 300) scrolling forward (deltaY > 0)
      element.scrollLeft = 300
      const rightBoundEvent = new WheelEvent('wheel', { deltaY: 30, cancelable: true })
      const rightPrevent = vi.spyOn(rightBoundEvent, 'preventDefault')
      scrollToX.onScrollToX(rightBoundEvent)
      expect(rightPrevent).not.toHaveBeenCalled()
      expect(element.scrollLeft).toBe(300)

      // Scrolling backward from right boundary still works
      const backEvent = new WheelEvent('wheel', { deltaY: -40, cancelable: true })
      const backPrevent = vi.spyOn(backEvent, 'preventDefault')
      scrollToX.onScrollToX(backEvent)
      expect(backPrevent).toHaveBeenCalledTimes(1)
      expect(element.scrollLeft).toBe(260)
    })

    it('should not scroll or preventDefault when deltaY is 0', () => {
      const scrollToX = new ScrollToXInclude(ref(element))
      const event = new WheelEvent('wheel', { deltaY: 0, cancelable: true })
      const preventDefaultSpy = vi.spyOn(event, 'preventDefault')

      scrollToX.onScrollToX(event)

      expect(element.scrollLeft).toBe(0)
      expect(preventDefaultSpy).not.toHaveBeenCalled()
    })

    it('should skip scrolling when scrollSnapType is "x mandatory" and allow non-mandatory modes', () => {
      const getComputedStyleSpy = vi.spyOn(window, 'getComputedStyle').mockReturnValue({
        scrollSnapType: 'x mandatory'
      } as CSSStyleDeclaration)

      const scrollToX = new ScrollToXInclude(ref(element))
      const mandatoryEvent = new WheelEvent('wheel', { deltaY: 50, cancelable: true })
      const mandatoryPreventSpy = vi.spyOn(mandatoryEvent, 'preventDefault')

      scrollToX.onScrollToX(mandatoryEvent)
      expect(element.scrollLeft).toBe(0)
      expect(mandatoryPreventSpy).not.toHaveBeenCalled()

      getComputedStyleSpy.mockReturnValue({
        scrollSnapType: 'x proximity'
      } as CSSStyleDeclaration)

      const proximityEvent = new WheelEvent('wheel', { deltaY: 30, cancelable: true })
      const proximityPreventSpy = vi.spyOn(proximityEvent, 'preventDefault')
      scrollToX.onScrollToX(proximityEvent)

      expect(element.scrollLeft).toBe(30)
      expect(proximityPreventSpy).toHaveBeenCalledTimes(1)
    })

    it('should safely ignore wheel events when element ref is undefined', () => {
      const elementRef = ref<HTMLElement | undefined>(undefined)
      const scrollToX = new ScrollToXInclude(elementRef)
      const event = new WheelEvent('wheel', { deltaY: 50, cancelable: true })
      const preventDefaultSpy = vi.spyOn(event, 'preventDefault')

      expect(() => scrollToX.onScrollToX(event)).not.toThrow()
      expect(preventDefaultSpy).not.toHaveBeenCalled()
    })
  })

  describe('Instance isolation and SSR isomorphism', () => {
    it('should isolate scroll state across independent instances', () => {
      const firstElement = createScrollableElement(500, 200, 0)
      const secondElement = createScrollableElement(500, 200, 0)
      const firstScroll = new ScrollToXInclude(ref(firstElement))
      const secondScroll = new ScrollToXInclude(ref(secondElement))

      firstScroll.onScrollToX(new WheelEvent('wheel', { deltaY: 60, cancelable: true }))
      secondScroll.onScrollToX(new WheelEvent('wheel', { deltaY: 15, cancelable: true }))

      expect(firstElement.scrollLeft).toBe(60)
      expect(secondElement.scrollLeft).toBe(15)
    })

    it('should skip getComputedStyle when isDomRuntime returns false and render deterministically in SSR', async () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const getComputedStyleSpy = vi.spyOn(window, 'getComputedStyle')

      const scrollToX = new ScrollToXInclude(ref(element))
      const event = new WheelEvent('wheel', { deltaY: 40, cancelable: true })

      scrollToX.onScrollToX(event)

      expect(getComputedStyleSpy).not.toHaveBeenCalled()
      expect(element.scrollLeft).toBe(40)

      const SsrScrollComponent = defineComponent({
        setup() {
          const targetRef = ref<HTMLElement | undefined>(undefined)
          const include = new ScrollToXInclude(targetRef)

          return () => h('div', { class: 'scroller', ...include.binds }, 'Items')
        }
      })

      const html = await renderToString(createSSRApp(SsrScrollComponent))
      expect(html).toBe('<div class="scroller">Items</div>')
      expect(getComputedStyleSpy).not.toHaveBeenCalled()
    })
  })
})
