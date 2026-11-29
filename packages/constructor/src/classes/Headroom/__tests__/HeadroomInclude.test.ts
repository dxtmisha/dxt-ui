// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import * as functionalBasic from '@dxtmisha/functional-basic'
import { HeadroomCalculation } from '../HeadroomCalculation'
import { HeadroomElement } from '../HeadroomElement'
import { HeadroomInclude } from '../HeadroomInclude'
import type { HeadroomExposeInclude, HeadroomPropsInclude } from '../../../types/headroomTypes'

vi.mock('@dxtmisha/functional-basic', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/functional-basic')>()

  return {
    ...actual,
    isDomRuntime: vi.fn(() => true)
  }
})

describe('HeadroomInclude', () => {
  const naming = new DesignName('d-headroom')
  const originalScrollY = window.scrollY

  const createRect = (top: number, height: number): DOMRect => ({
    top,
    height,
    left: 0,
    right: 300,
    bottom: top + height,
    width: 300,
    x: 0,
    y: top,
    toJSON: () => ({})
  })

  const setWindowScrollY = (value: number): void => {
    Object.defineProperty(window, 'scrollY', {
      value,
      writable: true,
      configurable: true
    })
  }

  beforeEach(() => {
    vi.mocked(functionalBasic.isDomRuntime).mockReturnValue(true)
    setWindowScrollY(0)
  })

  afterEach(() => {
    document.body.innerHTML = ''
    setWindowScrollY(originalScrollY)
    vi.restoreAllMocks()
  })

  describe('Static predicate HeadroomInclude.is', () => {
    it.each([
      undefined,
      {},
      { disappears: false, transformThreshold: 0 },
      { disappears: false, transformThreshold: -0 },
      { disappears: false, transformThreshold: -10 },
      { disappears: false, transformThreshold: Number.NaN },
      { disappears: false, transformThreshold: Number.POSITIVE_INFINITY },
      { disappears: false, transformThreshold: Number.NEGATIVE_INFINITY }
    ])('returns false for inactive or non-finite props (%o)', (props) => {
      expect(HeadroomInclude.is(props)).toBe(false)
    })

    it('returns true when disappears is enabled or transformThreshold is finite positive', () => {
      expect(HeadroomInclude.is({ disappears: true })).toBe(true)
      expect(HeadroomInclude.is({ transformThreshold: 1 })).toBe(true)
      expect(HeadroomInclude.is({ disappears: true, transformThreshold: 100 })).toBe(true)
      expect(HeadroomInclude.is(Object.freeze({ disappears: true, transformThreshold: Number.POSITIVE_INFINITY }))).toBe(true)
    })
  })

  describe('Constructor and lifecycle management (DesignLifecycleAbstract)', () => {
    it('executes constructor without side effects until onMounted and preserves exact types', () => {
      const addSpy = vi.spyOn(window, 'addEventListener')
      const element = ref<HTMLElement | undefined>(document.createElement('div'))
      const props = reactive<HeadroomPropsInclude>({ disappears: true })
      const headroom = new HeadroomInclude(props, element, naming)

      expect(addSpy).not.toHaveBeenCalled()
      const calculation = headroom.getCalculation()
      expect(headroom.getElement()).toBeInstanceOf(HeadroomElement)
      expect(calculation).toBeInstanceOf(HeadroomCalculation)
      expect(calculation.value.value).toBe(0)
      expect(calculation.disappearsValue.value).toBe(0)
      expect(calculation.isSticky.value).toBe(false)
      expect(headroom.expose.isSticky()).toBe(false)

      expectTypeOf(headroom.expose).toEqualTypeOf<HeadroomExposeInclude>()
      expectTypeOf(headroom.getCalculation()).toEqualTypeOf<HeadroomCalculation>()
      expectTypeOf(headroom.getElement()).toEqualTypeOf<HeadroomElement>()
    })

    it('attaches passive scroll listener on mount and cleans up watchers & listeners on unmount', async () => {
      const addSpy = vi.spyOn(window, 'addEventListener')
      const removeSpy = vi.spyOn(window, 'removeEventListener')
      const emits = vi.fn()
      const element = ref<HTMLElement | undefined>(document.createElement('div'))
      const props = reactive<HeadroomPropsInclude>({ disappears: true })
      const headroom = new HeadroomInclude(props, element, naming, emits)

      headroom.onMounted()

      expect(addSpy).toHaveBeenCalledWith(
        'scroll',
        expect.any(Function),
        { passive: true }
      )

      setWindowScrollY(40)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroom.getCalculation().isSticky.value).toBe(true)
      expect(headroom.expose.isSticky()).toBe(true)
      expect(emits).toHaveBeenCalledWith('headroomScroll', expect.objectContaining({ value: 40, isSticky: true }))
      expect(emits).toHaveBeenCalledWith('headroomSticky', expect.objectContaining({ value: 40, isSticky: true }))

      emits.mockClear()
      headroom.onUnmounted()

      expect(removeSpy).toHaveBeenCalledWith(
        'scroll',
        expect.any(Function),
        { passive: true }
      )

      // Scroll after unmount must not trigger updates or emits
      setWindowScrollY(120)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroom.getCalculation().value.value).toBe(40)
      expect(emits).not.toHaveBeenCalled()

      // Reactive prop mutations after unmount must not re-attach listeners because watchers were stopped
      addSpy.mockClear()
      props.transformThreshold = 150
      await nextTick()

      expect(addSpy).not.toHaveBeenCalled()
    })

    it('reuses active scroll listener when non-target props change on the same scroll target', async () => {
      const addSpy = vi.spyOn(window, 'addEventListener')
      const removeSpy = vi.spyOn(window, 'removeEventListener')
      const htmlElement = document.createElement('div')
      const props = reactive<HeadroomPropsInclude>({
        disappears: true,
        transformThreshold: 80
      })
      const headroom = new HeadroomInclude(props, ref(htmlElement), naming)

      headroom.onMounted()
      expect(addSpy).toHaveBeenCalledTimes(1)
      expect(removeSpy).not.toHaveBeenCalled()

      props.transformThreshold = 120
      await nextTick()

      expect(addSpy).toHaveBeenCalledTimes(1)
      expect(removeSpy).not.toHaveBeenCalled()
      expect(htmlElement.dataset.headroomTransform).toBe('120')

      headroom.onUnmounted()
      expect(removeSpy).toHaveBeenCalledTimes(1)
    })

    it('synchronizes initial state cleanly when mounted on an already-scrolled page', () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)
      vi.spyOn(htmlElement, 'getBoundingClientRect').mockReturnValue(createRect(0, 60))

      setWindowScrollY(180)
      const headroom = new HeadroomInclude(
        { disappears: true, transformThreshold: 100 },
        ref(htmlElement),
        naming
      )

      headroom.onMounted()

      expect(headroom.getCalculation().value.value).toBe(180)
      expect(headroom.getCalculation().isSticky.value).toBe(true)
      expect(headroom.getCalculation().disappearsValue.value).toBe(0)
      expect(headroom.expose.getValues().valueDifference).toBe(0)
      expect(htmlElement.dataset.headroom).toBe('sticky')
      expect(htmlElement.dataset.headroomDirection).toBe('none')

      headroom.onUnmounted()
    })

    it('cleans up previous watchers if onMounted is called repeatedly inside an effectScope', async () => {
      const scope = effectScope()
      const emits = vi.fn()
      const element = ref<HTMLElement | undefined>(document.createElement('div'))
      const props = reactive<HeadroomPropsInclude>({ disappears: true })
      let headroom!: HeadroomInclude

      scope.run(() => {
        headroom = new HeadroomInclude(props, element, naming, emits)
        headroom.onMounted()
        headroom.onMounted()
      })

      setWindowScrollY(25)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      const stickyCalls = emits.mock.calls.filter(([eventName]) => eventName === 'headroomSticky')
      expect(stickyCalls).toHaveLength(1)

      headroom.onUnmounted()
      scope.stop()
    })
  })

  describe('Sticky state, direction, and transform metrics', () => {
    it('tracks scroll value, direction data attributes, and transform CSS variables', async () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)
      const element = ref<HTMLElement | undefined>(htmlElement)
      const emits = vi.fn()
      const props = reactive<HeadroomPropsInclude>({
        transformThreshold: 100
      })
      const headroom = new HeadroomInclude(props, element, naming, emits)

      headroom.onMounted()

      expect(htmlElement.dataset.headroom).toBe('none')
      expect(htmlElement.dataset.headroomDirection).toBe('none')
      expect(htmlElement.dataset.headroomTransform).toBe('100')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('threshold'))).toBe('100px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('value'))).toBe('0px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('percent'))).toBe('0')

      // Scroll down to 50px
      setWindowScrollY(50)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroom.getCalculation().value.value).toBe(50)
      expect(headroom.getCalculation().isSticky.value).toBe(true)
      expect(headroom.getCalculation().transformValue.value).toBe(50)
      expect(headroom.getCalculation().transformPercent.value).toBe(0.5)
      expect(htmlElement.dataset.headroom).toBe('sticky')
      expect(htmlElement.dataset.headroomDirection).toBe('down')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('value'))).toBe('50px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('percent'))).toBe('0.5')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('difference'))).toBe('-50px')

      // Scroll down beyond threshold to 160px
      setWindowScrollY(160)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroom.getCalculation().transformValue.value).toBe(100)
      expect(headroom.getCalculation().transformPercent.value).toBe(1)

      // Scroll up to 80px
      setWindowScrollY(80)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(htmlElement.dataset.headroomDirection).toBe('up')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('difference'))).toBe('80px')

      // Scroll back to top (0px)
      setWindowScrollY(0)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroom.getCalculation().isSticky.value).toBe(false)
      expect(headroom.expose.isSticky()).toBe(false)
      expect(htmlElement.dataset.headroom).toBe('none')
      expect(headroom.expose.getValues()).toEqual({
        value: 0,
        disappearsValue: 0,
        isSticky: false,
        transformThreshold: 100,
        transformValue: 0,
        transformPercent: 0,
        valueDifference: 80
      })

      headroom.onUnmounted()
    })

    it('removes data-headroom-transform attribute when transformThreshold is zero', () => {
      const htmlElement = document.createElement('div')
      htmlElement.dataset.headroomTransform = '50'
      const element = ref<HTMLElement | undefined>(htmlElement)
      const headroom = new HeadroomInclude({ disappears: true, transformThreshold: 0 }, element, naming)

      headroom.onMounted()

      expect(htmlElement.dataset.headroomTransform).toBeUndefined()
      expect(headroom.getCalculation().transformPercent.value).toBe(0)

      headroom.onUnmounted()
    })

    it('resets DOM dataset attributes and transform CSS properties when headroom toggles off', async () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)
      vi.spyOn(htmlElement, 'getBoundingClientRect').mockReturnValue(createRect(0, 60))

      const emits = vi.fn()
      const props = reactive<HeadroomPropsInclude>({
        disappears: true,
        transformThreshold: 100
      })
      const headroom = new HeadroomInclude(props, ref(htmlElement), naming, emits)

      headroom.onMounted()

      setWindowScrollY(140)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(htmlElement.dataset.headroom).toBe('sticky')
      expect(htmlElement.dataset.headroomDirection).toBe('down')
      expect(htmlElement.dataset.headroomTransform).toBe('100')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('value'))).toBe('100px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('percent'))).toBe('1')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('-124px')

      emits.mockClear()
      props.disappears = false
      props.transformThreshold = 0
      await nextTick()

      expect(headroom.getCalculation().isSticky.value).toBe(false)
      expect(htmlElement.dataset.headroom).toBe('none')
      expect(htmlElement.dataset.headroomDirection).toBe('none')
      expect(htmlElement.dataset.headroomTransform).toBeUndefined()
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('threshold'))).toBe('0px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('value'))).toBe('0px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('percent'))).toBe('0')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('difference'))).toBe('0px')
      expect(emits).toHaveBeenCalledWith('headroomSticky', expect.objectContaining({ isSticky: false, value: 0 }))

      headroom.onUnmounted()
    })
  })

  describe('Disappears offset calculation and overscroll boundaries', () => {
    it('calculates clamped disappears top offset and cleans up inline style when disabled', async () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)

      let mockTop = 0
      const rectSpy = vi.spyOn(htmlElement, 'getBoundingClientRect').mockImplementation(() => createRect(mockTop, 60))

      const element = ref<HTMLElement | undefined>(htmlElement)
      const props = reactive<HeadroomPropsInclude>({
        disappears: true,
        transformThreshold: 0
      })
      const headroom = new HeadroomInclude(props, element, naming)

      headroom.onMounted()
      expect(headroom.getCalculation().disappearsValue.value).toBe(0)
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('0px')

      // Scroll down 40px: moveOffset = 0 + (-40) = -40
      setWindowScrollY(40)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroom.getCalculation().disappearsValue.value).toBe(-40)
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('-40px')

      // Scroll down further to 300px while element top is -50: clamped to -(60 + 64) = -124
      mockTop = -50
      setWindowScrollY(300)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroom.getCalculation().disappearsValue.value).toBe(-124)
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('-124px')

      // Avoids -0 when scrollY is 0 and top is negative
      mockTop = -20
      setWindowScrollY(0)
      headroom.expose.update()
      expect(Object.is(headroom.getCalculation().disappearsValue.value, 0)).toBe(true)

      // Disabling disappears removes inline top style and resets disappearsValue
      props.disappears = false
      await nextTick()

      expect(headroom.getCalculation().disappearsValue.value).toBe(0)
      expect(headroom.getCalculation().isSticky.value).toBe(false)
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('')

      rectSpy.mockRestore()
      headroom.onUnmounted()
    })

    it('keeps disappears offset at 0 until transformThreshold is reached', async () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)
      vi.spyOn(htmlElement, 'getBoundingClientRect').mockReturnValue(createRect(0, 50))

      const element = ref<HTMLElement | undefined>(htmlElement)
      const props = reactive<HeadroomPropsInclude>({
        disappears: true,
        transformThreshold: 100
      })
      const headroom = new HeadroomInclude(props, element, naming)

      headroom.onMounted()

      setWindowScrollY(50)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroom.getCalculation().disappearsValue.value).toBe(0)

      setWindowScrollY(150)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroom.getCalculation().disappearsValue.value).toBe(-100)

      headroom.onUnmounted()
    })

    it('keeps top offset at 0px and non-negative transform metrics during negative overscroll', async () => {
      const htmlElement = document.createElement('div')
      document.body.appendChild(htmlElement)
      vi.spyOn(htmlElement, 'getBoundingClientRect').mockReturnValue(createRect(0, 60))

      const headroom = new HeadroomInclude(
        { disappears: true, transformThreshold: 100 },
        ref(htmlElement),
        naming
      )

      headroom.onMounted()

      setWindowScrollY(-30)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      setWindowScrollY(-10)
      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(htmlElement.dataset.headroom).toBe('none')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('0px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('value'))).toBe('0px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('percent'))).toBe('0')

      headroom.onUnmounted()
    })

    it('clears disappears inline property when update() is called with disappears = false', () => {
      const htmlElement = document.createElement('div')
      htmlElement.style.setProperty(naming.getStyle('top'), '-60px')
      const element = ref<HTMLElement | undefined>(htmlElement)
      const headroom = new HeadroomInclude({ disappears: false }, element, naming)

      headroom.update()

      expect(headroom.getCalculation().disappearsValue.value).toBe(0)
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('')
    })
  })

  describe('Custom scrollElement support (Element vs selector vs window)', () => {
    it('tracks scrollTop, detaches previous container listener on switch, and subtracts container top', async () => {
      const container = document.createElement('div')
      container.className = 'scroll-box'
      container.scrollTop = 0
      document.body.appendChild(container)

      const header = document.createElement('div')
      container.appendChild(header)

      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(100, 400))
      vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(createRect(100, 50))
      const containerRemoveSpy = vi.spyOn(container, 'removeEventListener')

      const element = ref<HTMLElement | undefined>(header)
      const props = reactive<HeadroomPropsInclude>({
        disappears: true,
        scrollElement: '.scroll-box'
      })
      const headroom = new HeadroomInclude(props, element, naming)

      headroom.onMounted()

      container.scrollTop = 30
      container.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroom.getCalculation().value.value).toBe(30)
      expect(headroom.getCalculation().isSticky.value).toBe(true)
      expect(headroom.getCalculation().disappearsValue.value).toBe(-30)

      // Switch scrollElement to another HTMLElement directly
      const otherContainer = document.createElement('div')
      otherContainer.scrollTop = 75
      document.body.appendChild(otherContainer)

      props.scrollElement = otherContainer
      await nextTick()

      expect(containerRemoveSpy).toHaveBeenCalledWith(
        'scroll',
        expect.any(Function),
        { passive: true }
      )
      expect(headroom.getCalculation().value.value).toBe(75)

      headroom.onUnmounted()
    })
  })

  describe('Instance isolation, immutability, and protected extensibility', () => {
    it('isolates multiple HeadroomInclude instances and does not mutate frozen props', async () => {
      const containerA = document.createElement('div')
      const containerB = document.createElement('div')
      document.body.appendChild(containerA)
      document.body.appendChild(containerB)

      const headerA = document.createElement('div')
      const headerB = document.createElement('div')
      containerA.appendChild(headerA)
      containerB.appendChild(headerB)

      const propsA: Readonly<HeadroomPropsInclude> = Object.freeze({
        transformThreshold: 100,
        scrollElement: containerA
      })
      const propsB: Readonly<HeadroomPropsInclude> = Object.freeze({
        transformThreshold: 200,
        scrollElement: containerB
      })

      const headroomA = new HeadroomInclude(propsA, ref(headerA), naming)
      const headroomB = new HeadroomInclude(propsB, ref(headerB), naming)

      headroomA.onMounted()
      headroomB.onMounted()

      containerA.scrollTop = 50
      containerA.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(headroomA.expose.isSticky()).toBe(true)
      expect(headroomA.expose.getValues().transformPercent).toBe(0.5)
      expect(headroomB.expose.isSticky()).toBe(false)
      expect(headroomB.expose.getValues().value).toBe(0)

      headroomA.onUnmounted()
      headroomB.onUnmounted()
    })

    it('allows subclasses to override updateElement hook', () => {
      const customSync = vi.fn()

      class CustomHeadroomInclude extends HeadroomInclude {
        protected override updateElement(): this {
          customSync(this.calculation.eventItem)
          return super.updateElement()
        }
      }

      const htmlElement = document.createElement('div')
      const headroom = new CustomHeadroomInclude(
        { disappears: true },
        ref(htmlElement),
        naming
      )

      setWindowScrollY(20)
      headroom.update()

      expect(customSync).toHaveBeenCalledWith(expect.objectContaining({ value: 20, isSticky: true }))
    })
  })

  describe('SSR & non-DOM runtime safety', () => {
    it('does not access window or attach listeners when isDomRuntime returns false', () => {
      vi.mocked(functionalBasic.isDomRuntime).mockReturnValue(false)
      const addSpy = vi.spyOn(window, 'addEventListener')
      const element = ref<HTMLElement | undefined>(undefined)
      const headroom = new HeadroomInclude(
        { disappears: true, transformThreshold: 100 },
        element,
        naming
      )

      expect(() => headroom.onMounted()).not.toThrow()
      expect(() => headroom.update()).not.toThrow()
      expect(addSpy).not.toHaveBeenCalled()
      expect(headroom.getCalculation().value.value).toBe(0)
      expect(headroom.getCalculation().disappearsValue.value).toBe(0)
      expect(headroom.getCalculation().isSticky.value).toBe(false)
      expect(() => headroom.onUnmounted()).not.toThrow()
    })
  })
})
