// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import { DesignName, ScrollbarWidthRef } from '@dxtmisha/functional'

import { ScrollStickyScroll } from '../ScrollStickyScroll'
import type { ScrollStickyProps } from '../props'

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('ScrollStickyScroll (isolated class)', () => {
  describe('Lifecycle, watchers, and cleanup', () => {
    it('does not attach DOM listeners until onMounted and cleans up watchers and listeners on onUnmounted', async () => {
      const element = ref<HTMLDivElement | undefined>()
      const scrollElement = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.scrollSticky')
      const widthRef = new ScrollbarWidthRef()
      widthRef.width.value = 18

      const mainElement = document.createElement('div')
      Object.defineProperty(mainElement, 'scrollWidth', { value: 960, configurable: true })
      mainElement.scrollLeft = 45

      const scrollElementNode = document.createElement('div')
      const addMainSpy = vi.spyOn(mainElement, 'addEventListener')
      const removeMainSpy = vi.spyOn(mainElement, 'removeEventListener')
      const addScrollSpy = vi.spyOn(scrollElementNode, 'addEventListener')
      const removeScrollSpy = vi.spyOn(scrollElementNode, 'removeEventListener')

      const props: ScrollStickyProps = { visible: true }
      const helper = new ScrollStickyScroll(
        props,
        element,
        naming,
        () => widthRef,
        scrollElement
      )

      expectTypeOf(ScrollStickyScroll.is).returns.toEqualTypeOf<boolean>()
      expectTypeOf(helper.onMain).returns.toEqualTypeOf<void>()
      expectTypeOf(helper.onResize).returns.toEqualTypeOf<void>()
      expectTypeOf(helper.onScroll).returns.toEqualTypeOf<void>()
      expectTypeOf(helper.update).returns.toEqualTypeOf<void>()

      element.value = mainElement
      scrollElement.value = scrollElementNode
      await nextTick()

      // No watchers registered in constructor
      expect(addMainSpy).not.toHaveBeenCalled()
      expect(addScrollSpy).not.toHaveBeenCalled()

      const scope = effectScope()
      scope.run(() => {
        helper.onMounted()
      })

      expect(addMainSpy).toHaveBeenCalled()
      expect(addScrollSpy).toHaveBeenCalled()
      expect(scrollElementNode.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('960px')
      expect(scrollElementNode.style.getPropertyValue('--d1-scrollSticky-sys-scrollHeight')).toBe('18px')
      expect(scrollElementNode.scrollLeft).toBe(45)

      scrollElementNode.scrollLeft = 120
      helper.onScroll()
      expect(mainElement.scrollLeft).toBe(120)

      mainElement.scrollLeft = 200
      helper.onMain()
      expect(scrollElementNode.scrollLeft).toBe(200)

      widthRef.width.value = 24
      await nextTick()
      expect(scrollElementNode.style.getPropertyValue('--d1-scrollSticky-sys-scrollHeight')).toBe('24px')

      helper.onUnmounted()
      scope.stop()

      expect(removeMainSpy).toHaveBeenCalled()
      expect(removeScrollSpy).toHaveBeenCalled()
    })

    it('pauses events when scrollElement becomes undefined and resumes on a new element without redundant resize calls', async () => {
      const element = ref<HTMLDivElement | undefined>()
      const scrollElement = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.scrollSticky')
      const widthRef = new ScrollbarWidthRef()
      widthRef.width.value = 16

      const mainElement = document.createElement('div')
      Object.defineProperty(mainElement, 'scrollWidth', { value: 800, configurable: true })
      const scrollElementFirst = document.createElement('div')
      const scrollElementSecond = document.createElement('div')

      const removeFirstSpy = vi.spyOn(scrollElementFirst, 'removeEventListener')
      const addSecondSpy = vi.spyOn(scrollElementSecond, 'addEventListener')

      const helper = new ScrollStickyScroll(
        { visible: true },
        element,
        naming,
        () => widthRef,
        scrollElement
      )

      const onResizeSpy = vi.spyOn(helper, 'onResize')
      element.value = mainElement
      scrollElement.value = scrollElementFirst

      const scope = effectScope()
      scope.run(() => {
        helper.onMounted()
      })

      // update() should call onResize once via onMain(), not twice
      expect(onResizeSpy).toHaveBeenCalledTimes(1)

      // Hide scrollbar: stops listeners without losing registered factories
      scrollElement.value = undefined
      await nextTick()
      expect(removeFirstSpy).toHaveBeenCalled()

      // Re-show scrollbar with a fresh DOM node: restarts listeners and reapplies CSS vars
      scrollElement.value = scrollElementSecond
      await nextTick()
      expect(addSecondSpy).toHaveBeenCalled()
      expect(scrollElementSecond.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('800px')

      helper.stopAll()
      scope.stop()
    })

    it('does not attach ResizeObserver to scrollElement and disconnects main ResizeObserver on unmount', () => {
      const observedTargets: Element[] = []
      const disconnectSpy = vi.fn()
      let resizeCallback: ResizeObserverCallback | undefined

      /** Mock ResizeObserver capturing targets and callbacks / Мок ResizeObserver для фиксации целей и колбэков */
      class MockResizeObserver {
        constructor(callback: ResizeObserverCallback) {
          resizeCallback = callback
        }

        observe(target: Element): void {
          observedTargets.push(target)
        }

        unobserve(): void {}

        disconnect(): void {
          disconnectSpy()
        }
      }

      vi.stubGlobal('ResizeObserver', MockResizeObserver)

      const mainElement = document.createElement('div')
      const scrollElementNode = document.createElement('div')
      document.body.append(mainElement, scrollElementNode)
      let currentWidth = 500
      Object.defineProperty(mainElement, 'scrollWidth', {
        get: () => currentWidth,
        configurable: true
      })

      const element = ref<HTMLDivElement | undefined>(mainElement)
      const scrollElement = ref<HTMLDivElement | undefined>(scrollElementNode)
      const naming = new DesignName('d1.scrollSticky')
      const widthRef = new ScrollbarWidthRef()

      const helper = new ScrollStickyScroll(
        { visible: true },
        element,
        naming,
        () => widthRef,
        scrollElement
      )

      const scope = effectScope()
      try {
        scope.run(() => {
          helper.onMounted()
        })

        expect(observedTargets).toEqual([mainElement])
        expect(observedTargets).not.toContain(scrollElementNode)

        currentWidth = 1440
        resizeCallback?.([] as ResizeObserverEntry[], {} as ResizeObserver)
        expect(scrollElementNode.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('1440px')

        helper.onUnmounted()
        expect(disconnectSpy).toHaveBeenCalledOnce()
      } finally {
        scope.stop()
        mainElement.remove()
        scrollElementNode.remove()
      }
    })
  })

  describe('Bidirectional scroll echo protection and boundaries', () => {
    it('prevents scrollLeft snapback when scrolling main continuously across rAF frames', () => {
      const frameQueue: FrameRequestCallback[] = []
      vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
        frameQueue.push(callback)
        return frameQueue.length
      })

      const flushFrame = (): void => {
        const pending = frameQueue.splice(0)
        pending.forEach(callback => callback(16))
      }

      const mainElement = document.createElement('div')
      const scrollElementNode = document.createElement('div')
      document.body.append(mainElement, scrollElementNode)

      const element = ref<HTMLDivElement | undefined>(mainElement)
      const scrollElement = ref<HTMLDivElement | undefined>(scrollElementNode)
      const naming = new DesignName('d1.scrollSticky')
      const widthRef = new ScrollbarWidthRef()
      const helper = new ScrollStickyScroll(
        { visible: true },
        element,
        naming,
        () => widthRef,
        scrollElement
      )

      const scope = effectScope()
      try {
        scope.run(() => {
          helper.onMounted()
        })

        // Frame 1: user scrolls main to 100
        mainElement.scrollLeft = 100
        mainElement.dispatchEvent(new Event('scroll'))
        flushFrame()
        expect(scrollElementNode.scrollLeft).toBe(100)

        // Browser fires programmatic scroll echo on scrollElement -> queues onScroll FIRST for frame 2
        scrollElementNode.dispatchEvent(new Event('scroll'))

        // Before frame 2 executes, user continues scrolling main to 130 -> queues onMain SECOND for frame 2
        mainElement.scrollLeft = 130
        mainElement.dispatchEvent(new Event('scroll'))

        flushFrame()

        expect(mainElement.scrollLeft).toBe(130)
        expect(scrollElementNode.scrollLeft).toBe(130)
      } finally {
        helper.onUnmounted()
        scope.stop()
        mainElement.remove()
        scrollElementNode.remove()
      }
    })

    it('prevents scrollLeft snapback when dragging scrollElement continuously across rAF frames', () => {
      const frameQueue: FrameRequestCallback[] = []
      vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
        frameQueue.push(callback)
        return frameQueue.length
      })

      const flushFrame = (): void => {
        const pending = frameQueue.splice(0)
        pending.forEach(callback => callback(16))
      }

      const mainElement = document.createElement('div')
      const scrollElementNode = document.createElement('div')
      document.body.append(mainElement, scrollElementNode)

      const element = ref<HTMLDivElement | undefined>(mainElement)
      const scrollElement = ref<HTMLDivElement | undefined>(scrollElementNode)
      const naming = new DesignName('d1.scrollSticky')
      const widthRef = new ScrollbarWidthRef()
      const helper = new ScrollStickyScroll(
        { visible: true },
        element,
        naming,
        () => widthRef,
        scrollElement
      )

      const scope = effectScope()
      try {
        scope.run(() => {
          helper.onMounted()
        })

        // Frame 1: user drags sticky scrollbar to 100
        scrollElementNode.scrollLeft = 100
        scrollElementNode.dispatchEvent(new Event('scroll'))
        flushFrame()
        expect(mainElement.scrollLeft).toBe(100)

        // Browser fires programmatic scroll echo on mainElement -> queues onMain FIRST for frame 2
        mainElement.dispatchEvent(new Event('scroll'))

        // Before frame 2 executes, user continues dragging scrollbar to 130 -> queues onScroll SECOND for frame 2
        scrollElementNode.scrollLeft = 130
        scrollElementNode.dispatchEvent(new Event('scroll'))

        flushFrame()

        expect(scrollElementNode.scrollLeft).toBe(130)
        expect(mainElement.scrollLeft).toBe(130)
      } finally {
        helper.onUnmounted()
        scope.stop()
        mainElement.remove()
        scrollElementNode.remove()
      }
    })

    it('handles zero scrollLeft echo and zero dimensions without falsy boundary traps', () => {
      const mainElement = document.createElement('div')
      const scrollElementNode = document.createElement('div')
      Object.defineProperty(mainElement, 'scrollWidth', { value: 0, configurable: true })

      const element = ref<HTMLDivElement | undefined>(mainElement)
      const scrollElement = ref<HTMLDivElement | undefined>(scrollElementNode)
      const naming = new DesignName('d1.scrollSticky')
      const widthRef = new ScrollbarWidthRef()
      widthRef.width.value = 0

      const helper = new ScrollStickyScroll(
        { visible: true },
        element,
        naming,
        () => widthRef,
        scrollElement
      )

      mainElement.scrollLeft = 80
      helper.onMain()
      expect(scrollElementNode.scrollLeft).toBe(80)
      expect(scrollElementNode.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('0px')
      expect(scrollElementNode.style.getPropertyValue('--d1-scrollSticky-sys-scrollHeight')).toBe('0px')

      // Scroll back to 0 and simulate echo on scrollElement while main advances to 25
      mainElement.scrollLeft = 0
      helper.onMain()
      expect(scrollElementNode.scrollLeft).toBe(0)

      mainElement.scrollLeft = 25
      helper.onScroll()
      expect(mainElement.scrollLeft).toBe(25)
    })

    it('handles missing elements safely without throwing', () => {
      const element = ref<HTMLDivElement | undefined>()
      const scrollElement = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.scrollSticky')
      const widthRef = new ScrollbarWidthRef()

      const helper = new ScrollStickyScroll(
        { visible: true },
        element,
        naming,
        () => widthRef,
        scrollElement
      )

      expect(() => helper.update()).not.toThrow()
      expect(() => helper.onMain()).not.toThrow()
      expect(() => helper.onResize()).not.toThrow()
      expect(() => helper.onScroll()).not.toThrow()
      expect(() => helper.onUnmounted()).not.toThrow()
    })
  })

  describe('Static predicate and instance isolation', () => {
    it('evaluates static is() predicate for visible prop', () => {
      expect(ScrollStickyScroll.is(undefined)).toBe(true)
      expect(ScrollStickyScroll.is({})).toBe(true)
      expect(ScrollStickyScroll.is({ visible: true })).toBe(true)
      expect(ScrollStickyScroll.is({ visible: false })).toBe(false)
    })

    it('isolates state and CSS variable namespaces across independent instances', () => {
      const firstMain = document.createElement('div')
      const firstScroll = document.createElement('div')
      Object.defineProperty(firstMain, 'scrollWidth', { value: 600, configurable: true })
      firstMain.scrollLeft = 30

      const secondMain = document.createElement('div')
      const secondScroll = document.createElement('div')
      Object.defineProperty(secondMain, 'scrollWidth', { value: 900, configurable: true })
      secondMain.scrollLeft = 75

      const widthRef = new ScrollbarWidthRef()
      widthRef.width.value = 14

      const firstHelper = new ScrollStickyScroll(
        { visible: true },
        ref<HTMLDivElement | undefined>(firstMain),
        new DesignName('d1.scrollSticky'),
        () => widthRef,
        ref<HTMLDivElement | undefined>(firstScroll)
      )
      const secondHelper = new ScrollStickyScroll(
        { visible: true },
        ref<HTMLDivElement | undefined>(secondMain),
        new DesignName('d2.scrollSticky'),
        () => widthRef,
        ref<HTMLDivElement | undefined>(secondScroll)
      )

      firstHelper.onMain()
      secondHelper.onMain()

      expect(firstScroll.scrollLeft).toBe(30)
      expect(secondScroll.scrollLeft).toBe(75)
      expect(firstScroll.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('600px')
      expect(secondScroll.style.getPropertyValue('--d2-scrollSticky-sys-width')).toBe('900px')

      firstHelper.onUnmounted()
      secondHelper.onUnmounted()
    })
  })
})
