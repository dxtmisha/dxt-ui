// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, beforeEach, afterEach, vi } from 'vitest'
import { createApp, effectScope, h, nextTick, reactive, ref, type Ref } from 'vue'
import * as functional from '@dxtmisha/functional'
import { DesignLifecycleAbstract, DesignName } from '@dxtmisha/functional'
import { StickyInclude } from '../StickyInclude'
import type { StickyPropsInclude } from '../../types/stickyTypes'

const createRect = (top: number, height: number = 500): DOMRect => ({
  top,
  bottom: top + height,
  height,
  width: 100,
  left: 0,
  right: 100,
  x: 0,
  y: top,
  toJSON: () => {}
})

describe('StickyInclude', () => {
  let parentElement: HTMLElement
  let stickyElement: HTMLElement
  const unmountCallbacks: (() => void)[] = []

  const mountSticky = (
    props: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>),
    elementRef: Ref<HTMLElement | undefined> = ref(stickyElement),
    parentRef: Ref<HTMLElement | undefined> = ref(parentElement)
  ): { sticky: StickyInclude, wrapper: { unmount: () => void } } => {
    const scope = effectScope()
    let sticky!: StickyInclude

    scope.run(() => {
      sticky = new StickyInclude(props, new DesignName('dxt.sticky'), elementRef, parentRef)
      sticky.onMounted()
    })

    let unmounted = false
    const unmount = (): void => {
      if (!unmounted) {
        unmounted = true
        sticky.onUnmounted()
        scope.stop()
      }
    }

    unmountCallbacks.push(unmount)

    return { sticky, wrapper: { unmount } }
  }

  beforeEach(() => {
    parentElement = document.createElement('div')
    stickyElement = document.createElement('div')
    parentElement.appendChild(stickyElement)
    document.body.appendChild(parentElement)
  })

  afterEach(() => {
    while (unmountCallbacks.length > 0) {
      const unmount = unmountCallbacks.pop()
      unmount?.()
    }

    if (parentElement.parentNode === document.body) {
      document.body.removeChild(parentElement)
    }

    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Static predicate StickyInclude.is', () => {
    it.each([
      undefined,
      {},
      { stickyScrollBottom: false },
      { stickyScrollBottom: false, stickyEnable: true },
      { stickyScrollBottom: true, stickyEnable: false },
      { stickyScrollBottom: true, stickyEnable: ref(false) },
      () => ({ stickyScrollBottom: false, stickyEnable: true }),
      () => ({ stickyScrollBottom: true, stickyEnable: false })
    ])('should return false when sticky tracking is disabled (%o)', (props) => {
      expect(StickyInclude.is(props)).toBe(false)
    })

    it('should return true when stickyScrollBottom is enabled and stickyEnable is omitted or true', () => {
      expect(StickyInclude.is({ stickyScrollBottom: true })).toBe(true)
      expect(StickyInclude.is({ stickyScrollBottom: true, stickyEnable: true })).toBe(true)
      expect(StickyInclude.is({ stickyScrollBottom: true, stickyEnable: ref(true) })).toBe(true)
      expect(StickyInclude.is(() => ({ stickyScrollBottom: true }))).toBe(true)
      expect(StickyInclude.is(() => ({ stickyScrollBottom: true, stickyEnable: ref(true) }))).toBe(true)
    })
  })

  describe('Standard functional requirements (Positioning & Clamping)', () => {
    it('should initialize and apply top 0px when parent is below viewport top', () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      const { wrapper } = mountSticky(reactive({ stickyScrollBottom: true, stickyEnable: undefined }))

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('0px')
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-height')).toBe('50px')
      expect(stickyElement.dataset.sticky).toBeUndefined()

      wrapper.unmount()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-height')).toBe('')
      expect(stickyElement.dataset.sticky).toBeUndefined()
    })

    it('should adjust position and set active dataset when scrolled past viewport top', () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      mountSticky(reactive({ stickyScrollBottom: true }))

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('100px')
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-height')).toBe('50px')
      expect(stickyElement.dataset.sticky).toBe('active')
    })

    it('should respect stickyTop as raw number and reactive Ref', async () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      const topOffset = ref(20)
      mountSticky(() => ({ stickyScrollBottom: true, stickyTop: topOffset }))

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('120px')

      topOffset.value = 40
      await nextTick()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('140px')
    })

    it('should clamp position to parent height minus element height and never go below 0', () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-600, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      mountSticky(reactive({ stickyScrollBottom: true }))

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('450px')
      expect(stickyElement.dataset.sticky).toBe('active')
    })

    it('should clamp to 0px when element height exceeds parent height', () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 30))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      mountSticky(reactive({ stickyScrollBottom: true }))

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('0px')
      expect(stickyElement.dataset.sticky).toBeUndefined()
    })

    it('should support props as a getter function', () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      mountSticky(() => ({ stickyScrollBottom: true, stickyTop: 10, stickyEnable: true }))

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('110px')
    })

    it('should preserve exact public method types', () => {
      const sticky = new StickyInclude(
        { stickyScrollBottom: true },
        new DesignName('dxt.sticky'),
        ref(stickyElement),
        ref(parentElement)
      )

      expectTypeOf(sticky.updatePosition).toEqualTypeOf<() => void>()
      expectTypeOf(sticky.onMounted).toEqualTypeOf<() => void>()
      expectTypeOf(sticky.onUnmounted).toEqualTypeOf<() => void>()
      expectTypeOf(sticky.onScroll).toEqualTypeOf<() => void>()
    })
  })

  describe('Enablement, falsy boundaries, and reactive Ref unwrapping', () => {
    it('should handle numeric boundary values for stickyTop including 0, negative, and non-finite inputs', () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      const props = reactive<StickyPropsInclude>({
        stickyScrollBottom: true,
        stickyTop: 0
      })
      const { sticky } = mountSticky(props)

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('100px')

      props.stickyTop = -25
      sticky.updatePosition()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('75px')

      props.stickyTop = Number.NaN
      sticky.updatePosition()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('100px')

      props.stickyTop = Number.POSITIVE_INFINITY
      sticky.updatePosition()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('100px')

      props.stickyTop = Number.NEGATIVE_INFINITY
      sticky.updatePosition()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('100px')
    })
    it('should not track position when stickyEnable is false or stickyScrollBottom is false', () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      mountSticky(reactive({ stickyScrollBottom: true, stickyEnable: false }))
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')

      mountSticky(reactive({ stickyScrollBottom: false, stickyEnable: true }))
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')
    })

    it('should unwrap Ref<boolean> for stickyEnable inside plain/getter props and toggle reactively', async () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      const isEnabled = ref(false)
      mountSticky(() => ({ stickyScrollBottom: true, stickyEnable: isEnabled }))

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')

      isEnabled.value = true
      await nextTick()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('100px')

      isEnabled.value = false
      await nextTick()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')
    })

    it('should not apply styles when stickyTop changes while sticky is disabled', async () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      const topOffset = ref(10)
      mountSticky(() => ({ stickyScrollBottom: true, stickyEnable: false, stickyTop: topOffset }))

      topOffset.value = 30
      await nextTick()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')
    })
  })

  describe('Scroll container discovery, passive listeners, and scroll end timeout', () => {
    it('should discover all scrollable ancestors plus window and attach passive scroll listeners', () => {
      const outerScrollable = document.createElement('div')
      outerScrollable.style.overflowY = 'scroll'
      document.body.appendChild(outerScrollable)

      const innerScrollable = document.createElement('div')
      innerScrollable.style.overflowY = 'auto'
      outerScrollable.appendChild(innerScrollable)

      const testParent = document.createElement('div')
      innerScrollable.appendChild(testParent)

      const testSticky = document.createElement('div')
      testParent.appendChild(testSticky)

      const addEventSpy = vi.spyOn(innerScrollable, 'addEventListener')
      const { sticky } = mountSticky(
        reactive({ stickyScrollBottom: true, stickyEnable: true }),
        ref(testSticky),
        ref(testParent)
      )

      const internal = sticky as unknown as {
        scrollContainer: (HTMLElement | Window)[]
        eventScroll: unknown[]
      }

      expect(internal.scrollContainer).toEqual([innerScrollable, outerScrollable, window])
      expect(internal.eventScroll).toHaveLength(3)
      expect(addEventSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })

      document.body.removeChild(outerScrollable)
    })

    it('should support custom stickyScrollContainer and compute offset relative to container top', () => {
      const customContainer = document.createElement('div')
      document.body.appendChild(customContainer)

      vi.spyOn(customContainer, 'getBoundingClientRect').mockReturnValue(createRect(80, 400))
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-20, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      mountSticky(reactive({
        stickyScrollBottom: true,
        stickyScrollContainer: customContainer,
        stickyTop: 10
      }))

      // (boundaryTop 80 + topOffset 10) - parentTop (-20) = 110px
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('110px')

      document.body.removeChild(customContainer)
    })

    it('should support custom stickyScrollContainer as selector string, window, and reactive switch', async () => {
      const selectorContainer = document.createElement('div')
      selectorContainer.className = 'custom-sticky-scroll-container'
      selectorContainer.scrollTop = 120
      document.body.appendChild(selectorContainer)

      vi.spyOn(selectorContainer, 'getBoundingClientRect').mockReturnValue(createRect(60, 400))
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-40, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      const props = reactive<StickyPropsInclude>({
        stickyScrollBottom: true,
        stickyScrollContainer: '.custom-sticky-scroll-container',
        stickyTop: 10
      })

      const { sticky } = mountSticky(props)

      // (boundaryTop 60 + topOffset 10) - parentTop (-40) = 110px
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('110px')

      sticky.onScroll()
      expect(stickyElement.dataset.stickyScroll).toBe('active')

      // Switch to window container
      props.stickyScrollContainer = window
      await nextTick()

      // (boundaryTop 0 + topOffset 10) - parentTop (-40) = 50px
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('50px')

      // Switch to non-matching selector falls back to ancestor discovery + window
      props.stickyScrollContainer = '.non-existent-scroll-container'
      await nextTick()

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('50px')

      document.body.removeChild(selectorContainer)
    })

    it('should toggle stickyScroll dataset during scroll and clear after 64ms via fake timers', () => {
      vi.useFakeTimers()
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      const { sticky } = mountSticky(reactive({ stickyScrollBottom: true, stickyEnable: true }))
      const getScrollTopSpy = vi.spyOn(sticky as unknown as { getScrollTop(): number }, 'getScrollTop')

      getScrollTopSpy.mockReturnValue(30)
      sticky.onScroll()
      expect(stickyElement.dataset.stickyScroll).toBeUndefined()
      expect(vi.getTimerCount()).toBe(0)

      getScrollTopSpy.mockReturnValue(100)
      sticky.onScroll()
      expect(stickyElement.dataset.stickyScroll).toBe('active')
      expect(vi.getTimerCount()).toBe(1)

      vi.advanceTimersByTime(63)
      expect(stickyElement.dataset.stickyScroll).toBe('active')

      vi.advanceTimersByTime(1)
      expect(stickyElement.dataset.stickyScroll).toBeUndefined()

      // Scrolling back above threshold cancels pending timeout without scheduling a new one
      getScrollTopSpy.mockReturnValue(100)
      sticky.onScroll()
      expect(vi.getTimerCount()).toBe(1)

      getScrollTopSpy.mockReturnValue(10)
      sticky.onScroll()
      expect(stickyElement.dataset.stickyScroll).toBeUndefined()
      expect(vi.getTimerCount()).toBe(0)
    })
  })

  describe('Native CSS sticky and script offset', () => {
    /** Puts a sticky element inside a horizontal wrapper / Помещает липкий элемент в горизонтальную обёртку */
    const mountInWrapper = (overflowY: string, position: string = 'sticky') => {
      parentElement.style.overflowY = overflowY
      stickyElement.style.position = position

      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      return mountSticky(reactive({ stickyScrollBottom: true }))
    }

    it('should leave the element to the browser when the wrapper only clips vertically', () => {
      const addWindowListenerSpy = vi.spyOn(window, 'addEventListener')
      const { sticky, wrapper } = mountInWrapper('clip')

      sticky.updatePosition()

      expect(stickyElement.dataset.stickyNative).toBe('active')
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')
      expect(stickyElement.dataset.sticky).toBeUndefined()
      expect(addWindowListenerSpy.mock.calls.filter(([type]) => type === 'scroll')).toHaveLength(0)

      wrapper.unmount()
      expect(stickyElement.dataset.stickyNative).toBeUndefined()
    })

    it('should move the element by script when the wrapper captures vertical stickiness', () => {
      mountInWrapper('hidden')

      expect(stickyElement.dataset.stickyNative).toBeUndefined()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('100px')
      expect(stickyElement.dataset.sticky).toBe('active')
    })

    it('should move an element without CSS sticky by script', () => {
      mountInWrapper('clip', 'relative')

      expect(stickyElement.dataset.stickyNative).toBeUndefined()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('100px')
    })

    it('should leave the element to the browser when the capturing box is the scrolled container', () => {
      const scroller = document.createElement('div')
      scroller.style.overflowY = 'auto'
      document.body.appendChild(scroller)
      scroller.appendChild(parentElement)

      mountInWrapper('visible')

      expect(stickyElement.dataset.stickyNative).toBe('active')
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')

      scroller.remove()
    })

    it('should read CSS sticky after the DOM update that enables it', async () => {
      const enabled = ref(false)
      const element = ref<HTMLElement>()
      const parent = ref<HTMLElement>()
      const host = document.createElement('div')
      document.body.appendChild(host)

      let sticky!: StickyInclude
      const app = createApp({
        setup() {
          sticky = new StickyInclude(
            () => ({ stickyScrollBottom: true, stickyEnable: enabled }),
            new DesignName('dxt.sticky'),
            element,
            parent
          )

          return () => h('div', { ref: parent }, [
            h('div', { ref: element, style: { position: enabled.value ? 'sticky' : 'static' } })
          ])
        }
      })

      app.mount(host)
      sticky.onMounted()

      enabled.value = true
      await nextTick()

      expect(element.value?.dataset.stickyNative).toBe('active')
      expect(element.value?.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')

      sticky.onUnmounted()
      app.unmount()
      host.remove()
    })
  })

  describe('Lifecycle cleanup, element ref swap, and non-component safety', () => {
    it('should clean up styles on previous element when element ref swaps', async () => {
      const secondStickyElement = document.createElement('div')
      parentElement.appendChild(secondStickyElement)

      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)
      vi.spyOn(secondStickyElement, 'offsetHeight', 'get').mockReturnValue(60)

      const elementRef = ref<HTMLElement | undefined>(stickyElement)
      mountSticky(reactive({ stickyScrollBottom: true }), elementRef)

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('100px')
      expect(stickyElement.dataset.sticky).toBe('active')

      elementRef.value = secondStickyElement
      await nextTick()

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')
      expect(stickyElement.dataset.sticky).toBeUndefined()
      expect(secondStickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('100px')
      expect(secondStickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-height')).toBe('60px')
      expect(secondStickyElement.dataset.sticky).toBe('active')
    })

    it('should stop watchers, remove listeners, clear containers, and cancel timeout on unmount', async () => {
      vi.useFakeTimers()
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      const removeWindowListenerSpy = vi.spyOn(window, 'removeEventListener')
      const isEnabled = ref(true)
      const { sticky, wrapper } = mountSticky(() => ({
        stickyScrollBottom: true,
        stickyEnable: isEnabled
      }))

      const getScrollTopSpy = vi.spyOn(sticky as unknown as { getScrollTop(): number }, 'getScrollTop')
      getScrollTopSpy.mockReturnValue(120)
      sticky.onScroll()
      expect(stickyElement.dataset.stickyScroll).toBe('active')

      wrapper.unmount()

      const internal = sticky as unknown as {
        scrollContainer: unknown[]
        eventScroll: unknown[]
        watchStops?: unknown[]
        scrollTimeout?: unknown
      }

      expect(removeWindowListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })
      expect(internal.scrollContainer).toEqual([])
      expect(internal.eventScroll).toEqual([])
      expect(internal.watchStops).toBeUndefined()
      expect(internal.scrollTimeout).toBeUndefined()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')
      expect(stickyElement.dataset.stickyScroll).toBeUndefined()

      // Verify stopped watchers do not reanimate tracking after unmount
      isEnabled.value = false
      await nextTick()
      isEnabled.value = true
      await nextTick()
      expect(internal.eventScroll).toEqual([])
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')
    })

    it('should extend DesignLifecycleAbstract and stay side-effect-free until onMounted', () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
      const addWindowListenerSpy = vi.spyOn(window, 'addEventListener')
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      const sticky = new StickyInclude(
        { stickyScrollBottom: true },
        new DesignName('dxt.sticky'),
        ref(stickyElement),
        ref(parentElement)
      )

      expect(sticky).toBeInstanceOf(StickyInclude)
      expect(sticky).toBeInstanceOf(DesignLifecycleAbstract)
      expect(warnSpy).not.toHaveBeenCalled()
      expect(addWindowListenerSpy).not.toHaveBeenCalled()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')
    })

    it('should clean up previous watchers and listeners when onMounted is called repeatedly', async () => {
      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

      const addWindowListenerSpy = vi.spyOn(window, 'addEventListener')
      const removeWindowListenerSpy = vi.spyOn(window, 'removeEventListener')
      const { sticky, wrapper } = mountSticky(reactive({ stickyScrollBottom: true, stickyEnable: true }))

      const internal = sticky as unknown as {
        eventScroll: unknown[]
        watchStops: unknown[]
      }

      expect(internal.eventScroll).toHaveLength(1)
      expect(internal.watchStops).toHaveLength(2)

      sticky.onMounted()

      expect(internal.eventScroll).toHaveLength(1)
      expect(internal.watchStops).toHaveLength(2)
      expect(removeWindowListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })
      expect(addWindowListenerSpy.mock.calls.filter(([type]) => type === 'scroll')).toHaveLength(2)

      wrapper.unmount()
      expect(removeWindowListenerSpy.mock.calls.filter(([type]) => type === 'scroll')).toHaveLength(2)
    })

    it('should observe element and parent with ResizeObserver and disconnect both on unmount', () => {
      const observeSpy = vi.fn()
      const disconnectSpy = vi.fn()

      class MockResizeObserver {
        observe = observeSpy
        unobserve = vi.fn()
        disconnect = disconnectSpy
      }

      vi.stubGlobal('ResizeObserver', MockResizeObserver)

      try {
        vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-100, 500))
        vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(50)

        const { wrapper } = mountSticky(reactive({ stickyScrollBottom: true }))

        expect(observeSpy).toHaveBeenCalledWith(parentElement)
        expect(observeSpy).toHaveBeenCalledWith(stickyElement)
        expect(observeSpy).toHaveBeenCalledTimes(2)

        wrapper.unmount()
        expect(disconnectSpy).toHaveBeenCalledTimes(2)
      } finally {
        vi.unstubAllGlobals()
      }
    })

    it('should isolate state between multiple instances and never mutate frozen props', () => {
      const parentSecond = document.createElement('div')
      const stickySecond = document.createElement('div')
      parentSecond.appendChild(stickySecond)
      document.body.appendChild(parentSecond)

      vi.spyOn(parentElement, 'getBoundingClientRect').mockReturnValue(createRect(-80, 500))
      vi.spyOn(stickyElement, 'offsetHeight', 'get').mockReturnValue(40)
      vi.spyOn(parentSecond, 'getBoundingClientRect').mockReturnValue(createRect(-200, 500))
      vi.spyOn(stickySecond, 'offsetHeight', 'get').mockReturnValue(60)

      const propsFirst: Readonly<StickyPropsInclude> = Object.freeze({
        stickyScrollBottom: true,
        stickyTop: 10
      })
      const propsSecond: Readonly<StickyPropsInclude> = Object.freeze({
        stickyScrollBottom: true,
        stickyTop: 30
      })

      const { wrapper: wrapperFirst } = mountSticky(propsFirst, ref(stickyElement), ref(parentElement))
      mountSticky(propsSecond, ref(stickySecond), ref(parentSecond))

      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('90px')
      expect(stickySecond.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('230px')

      wrapperFirst.unmount()
      expect(stickyElement.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('')
      expect(stickySecond.style.getPropertyValue('--dxt-sticky-sys-sticky-fix')).toBe('230px')

      document.body.removeChild(parentSecond)
    })

    it('should execute safely in non-DOM SSR environments without accessing window or attaching listeners', () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const addWindowListenerSpy = vi.spyOn(window, 'addEventListener')

      const sticky = new StickyInclude(
        { stickyScrollBottom: true, stickyEnable: true },
        new DesignName('dxt.sticky'),
        ref<HTMLElement | undefined>(undefined),
        ref<HTMLElement | undefined>(undefined)
      )

      expect(() => sticky.onMounted()).not.toThrow()
      expect(() => sticky.updatePosition()).not.toThrow()
      expect(() => sticky.onScroll()).not.toThrow()
      expect(addWindowListenerSpy).not.toHaveBeenCalled()
      expect(() => sticky.onUnmounted()).not.toThrow()
    })
  })
})
