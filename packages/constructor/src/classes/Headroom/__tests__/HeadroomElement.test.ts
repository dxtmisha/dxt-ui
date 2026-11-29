// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import * as functionalBasic from '@dxtmisha/functional-basic'
import { HeadroomElement } from '../HeadroomElement'
import type { HeadroomElementRect, HeadroomEventItem, HeadroomPropsInclude } from '../../../types/headroomTypes'

vi.mock('@dxtmisha/functional-basic', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/functional-basic')>()

  return {
    ...actual,
    isDomRuntime: vi.fn(() => true)
  }
})

describe('HeadroomElement', () => {
  const naming = new DesignName('d-headroom')
  const originalScrollY = window.scrollY

  const createEventItem = (overrides: Partial<HeadroomEventItem> = {}): HeadroomEventItem => ({
    value: 0,
    disappearsValue: 0,
    isSticky: false,
    transformThreshold: 0,
    transformValue: 0,
    transformPercent: 0,
    valueDifference: 0,
    ...overrides
  })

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

  beforeEach(() => {
    vi.mocked(functionalBasic.isDomRuntime).mockReturnValue(true)
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
      configurable: true
    })
  })

  afterEach(() => {
    document.body.innerHTML = ''
    Object.defineProperty(window, 'scrollY', {
      value: originalScrollY,
      writable: true,
      configurable: true
    })
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Element resolution & geometry)', () => {
    it('resolves target element reactively and defaults eventElement to window', () => {
      const htmlElement = document.createElement('div')
      const element = ref<HTMLElement | undefined>(htmlElement)
      const headroomElement = new HeadroomElement({}, element, naming)

      expect(headroomElement.get()).toBe(htmlElement)
      expect(headroomElement.eventElement).toBe(window)
      expectTypeOf(headroomElement.get()).toEqualTypeOf<HTMLElement | undefined>()
      expectTypeOf(headroomElement.getPosition()).toEqualTypeOf<HeadroomElementRect>()

      Object.defineProperty(window, 'scrollY', { value: 125, writable: true, configurable: true })
      expect(headroomElement.getScroll()).toBe(125)
      expect(headroomElement.getScrollElementTop()).toBe(0)

      const updatedElement = document.createElement('header')
      element.value = updatedElement
      expect(headroomElement.get()).toBe(updatedElement)

      element.value = undefined
      expect(headroomElement.get()).toBeUndefined()
    })

    it('computes raw rect relative to window when scrollElement is omitted or window', () => {
      const header = document.createElement('div')
      vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(createRect(42, 64))

      const headroomElement = new HeadroomElement({ scrollElement: window }, ref(header), naming)

      expect(headroomElement.eventElement).toBe(window)
      expect(headroomElement.getScrollElementTop()).toBe(0)
      expect(headroomElement.getPosition()).toEqual({ height: 64, top: 42 })
    })

    it('resolves custom scrollElement by selector and HTMLElement and computes relative rect', () => {
      const container = document.createElement('div')
      container.className = 'headroom-scroller'
      container.scrollTop = 45
      document.body.appendChild(container)

      const header = document.createElement('div')
      container.appendChild(header)

      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(100, 400))
      vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(createRect(80, 50))

      const props = reactive<HeadroomPropsInclude>({ scrollElement: '.headroom-scroller' })
      const headroomElement = new HeadroomElement(props, ref(header), naming)

      expect(headroomElement.eventElement).toBe(container)
      expect(headroomElement.getScroll()).toBe(45)
      expect(headroomElement.getScrollElementTop()).toBe(100)
      expect(headroomElement.getPosition()).toEqual({ height: 50, top: -20 })

      const directContainer = document.createElement('div')
      directContainer.scrollTop = 90
      document.body.appendChild(directContainer)

      props.scrollElement = directContainer
      expect(headroomElement.eventElement).toBe(directContainer)
      expect(headroomElement.getScroll()).toBe(90)
    })
  })

  describe('DOM dataset and CSS custom property updates', () => {
    it('updates data-headroom attributes for sticky, direction, and threshold states', () => {
      const htmlElement = document.createElement('div')
      htmlElement.dataset.headroomTransform = '50'
      const headroomElement = new HeadroomElement({}, ref(htmlElement), naming)

      const chained = headroomElement.updateData(createEventItem({
        isSticky: true,
        valueDifference: -25,
        transformThreshold: 100
      }))

      expect(chained).toBe(headroomElement)
      expect(htmlElement.dataset.headroom).toBe('sticky')
      expect(htmlElement.dataset.headroomDirection).toBe('down')
      expect(htmlElement.dataset.headroomTransform).toBe('100')

      headroomElement.updateData(createEventItem({
        isSticky: false,
        valueDifference: 15,
        transformThreshold: 0
      }))

      expect(htmlElement.dataset.headroom).toBe('none')
      expect(htmlElement.dataset.headroomDirection).toBe('up')
      expect(htmlElement.dataset.headroomTransform).toBeUndefined()

      headroomElement.updateData(createEventItem({
        isSticky: false,
        valueDifference: 0,
        transformThreshold: -10
      }))

      expect(htmlElement.dataset.headroomDirection).toBe('none')
      expect(htmlElement.dataset.headroomTransform).toBeUndefined()

      headroomElement.updateData(createEventItem({
        isSticky: false,
        valueDifference: Number.NaN,
        transformThreshold: Number.NaN
      }))

      expect(htmlElement.dataset.headroomDirection).toBe('none')
      expect(htmlElement.dataset.headroomTransform).toBeUndefined()
    })

    it('skips redundant dataset writes when attribute values remain unchanged', async () => {
      const htmlElement = document.createElement('div')
      const headroomElement = new HeadroomElement({}, ref(htmlElement), naming)
      const item = createEventItem({
        isSticky: true,
        valueDifference: -10,
        transformThreshold: 80
      })

      headroomElement.updateData(item)

      const records: MutationRecord[] = []
      const observer = new MutationObserver((mutations) => {
        records.push(...mutations)
      })
      observer.observe(htmlElement, { attributes: true })

      headroomElement.updateData(item)
      await Promise.resolve()

      expect(records).toHaveLength(0)

      headroomElement.updateData(createEventItem({
        isSticky: true,
        valueDifference: -10,
        transformThreshold: 0
      }))
      await Promise.resolve()

      expect(records).toHaveLength(1)
      expect(records[0]?.attributeName).toBe('data-headroom-transform')

      headroomElement.updateData(createEventItem({
        isSticky: true,
        valueDifference: -10,
        transformThreshold: 0
      }))
      await Promise.resolve()

      expect(records).toHaveLength(1)

      observer.disconnect()
    })

    it('updates transform CSS custom properties and manages disappears top property', () => {
      const htmlElement = document.createElement('div')
      const props = reactive<HeadroomPropsInclude>({ disappears: true })
      const headroomElement = new HeadroomElement(props, ref(htmlElement), naming)

      const chainedTransform = headroomElement.updateTransform(createEventItem({
        transformThreshold: 100,
        transformValue: 50,
        transformPercent: 0.5,
        valueDifference: -50
      }))

      expect(chainedTransform).toBe(headroomElement)
      expect(htmlElement.style.getPropertyValue(naming.getStyle('threshold'))).toBe('100px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('value'))).toBe('50px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('percent'))).toBe('0.5')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('difference'))).toBe('-50px')

      const chainedDisappears = headroomElement.updateDisappears(-40)
      expect(chainedDisappears).toBe(headroomElement)
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('-40px')

      headroomElement.updateDisappears(0)
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('0px')

      headroomElement.updateDisappears(-0)
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('0px')

      props.disappears = false
      headroomElement.updateDisappears(-40)
      expect(htmlElement.style.getPropertyValue(naming.getStyle('top'))).toBe('')
    })

    it('skips redundant style property writes and removals when values remain unchanged', () => {
      const htmlElement = document.createElement('div')
      const props = reactive<HeadroomPropsInclude>({ disappears: true })
      const headroomElement = new HeadroomElement(props, ref(htmlElement), naming)
      const item = createEventItem({
        transformThreshold: 100,
        transformValue: 50,
        transformPercent: 0.5,
        valueDifference: -50
      })

      const setPropertySpy = vi.spyOn(htmlElement.style, 'setProperty')
      const removePropertySpy = vi.spyOn(htmlElement.style, 'removeProperty')

      headroomElement.updateTransform(item)
      expect(setPropertySpy).toHaveBeenCalledTimes(4)

      headroomElement.updateTransform(item)
      expect(setPropertySpy).toHaveBeenCalledTimes(4)

      headroomElement.updateTransform({
        ...item,
        transformValue: 60
      })
      expect(setPropertySpy).toHaveBeenCalledTimes(5)

      setPropertySpy.mockClear()

      headroomElement.updateDisappears(-30)
      expect(setPropertySpy).toHaveBeenCalledTimes(1)

      headroomElement.updateDisappears(-30)
      expect(setPropertySpy).toHaveBeenCalledTimes(1)

      props.disappears = false
      headroomElement.updateDisappears(-30)
      expect(removePropertySpy).toHaveBeenCalledTimes(1)

      headroomElement.updateDisappears(-30)
      expect(removePropertySpy).toHaveBeenCalledTimes(1)
    })
  })

  describe('Boundary values, unmatched selectors, and falsy traps', () => {
    it('falls back to window when scrollElement is omitted, empty, whitespace-only, or unmatched', () => {
      const querySelectorSpy = vi.spyOn(document, 'querySelector')
      const htmlElement = document.createElement('div')
      const props = reactive<HeadroomPropsInclude>({})
      const headroomElement = new HeadroomElement(props, ref(htmlElement), naming)

      expect(headroomElement.eventElement).toBe(window)
      expect(querySelectorSpy).not.toHaveBeenCalled()

      props.scrollElement = ''
      expect(headroomElement.eventElement).toBe(window)
      expect(querySelectorSpy).not.toHaveBeenCalled()

      props.scrollElement = '   \t\n  '
      expect(headroomElement.eventElement).toBe(window)
      expect(querySelectorSpy).not.toHaveBeenCalled()

      props.scrollElement = '.non-existent-headroom-scroller'
      expect(headroomElement.eventElement).toBe(window)
      expect(querySelectorSpy).toHaveBeenCalledWith('.non-existent-headroom-scroller')
    })

    it('returns 0 from getScrollElementTop when custom scrollElement lacks getBoundingClientRect', () => {
      const partialTarget = { scrollTop: 30 } as unknown as HTMLElement
      const headroomElement = new HeadroomElement({ scrollElement: partialTarget }, ref(undefined), naming)

      expect(headroomElement.eventElement).toBe(partialTarget)
      expect(headroomElement.getScroll()).toBe(30)
      expect(headroomElement.getScrollElementTop()).toBe(0)
    })

    it('handles zero and negative transform metrics explicitly in updateTransform', () => {
      const htmlElement = document.createElement('div')
      const headroomElement = new HeadroomElement({}, ref(htmlElement), naming)

      headroomElement.updateTransform(createEventItem({
        transformThreshold: 0,
        transformValue: 0,
        transformPercent: 0,
        valueDifference: 0
      }))

      expect(htmlElement.style.getPropertyValue(naming.getStyle('threshold'))).toBe('0px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('value'))).toBe('0px')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('percent'))).toBe('0')
      expect(htmlElement.style.getPropertyValue(naming.getStyle('difference'))).toBe('0px')
    })

    it('does not swallow selector errors thrown by querySelector', () => {
      vi.spyOn(document, 'querySelector').mockImplementation(() => {
        throw new SyntaxError('Invalid selector')
      })

      const headroomElement = new HeadroomElement({ scrollElement: 'div >' }, ref(undefined), naming)

      expect(() => headroomElement.eventElement).toThrow(SyntaxError)
    })

    it('returns zeroed rect and skips style/naming work when main element is undefined', () => {
      const styleSpy = vi.spyOn(naming, 'getStyle')
      const headroomElement = new HeadroomElement({ disappears: true }, ref(undefined), naming)
      const item = createEventItem({ isSticky: true })

      expect(headroomElement.get()).toBeUndefined()
      expect(headroomElement.getPosition()).toEqual({ height: 0, top: 0 })

      expect(() => {
        headroomElement
          .updateData(item)
          .updateTransform(item)
          .updateDisappears(-20)
      }).not.toThrow()

      expect(styleSpy).not.toHaveBeenCalled()
    })

    it('handles zero, negative, and missing scroll properties safely in getScroll', () => {
      Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true })
      const headroomElement = new HeadroomElement({}, ref(undefined), naming)

      expect(headroomElement.getScroll()).toBe(0)

      Object.defineProperty(window, 'scrollY', { value: -12, writable: true, configurable: true })
      expect(headroomElement.getScroll()).toBe(-12)

      Object.defineProperty(window, 'scrollY', { value: undefined, writable: true, configurable: true })
      expect(headroomElement.getScroll()).toBe(0)

      const container = document.createElement('div')
      Object.defineProperty(container, 'scrollTop', { value: undefined, configurable: true })
      const customElementHeadroom = new HeadroomElement({ scrollElement: container }, ref(undefined), naming)

      expect(customElementHeadroom.getScroll()).toBe(0)
    })
  })

  describe('Protected extensibility hooks', () => {
    it('allows subclasses to override getDirection and getSticky formatting', () => {
      class CustomHeadroomElement extends HeadroomElement {
        protected override getDirection(valueDifference: number): 'down' | 'up' | 'none' {
          return valueDifference === 0 ? 'none' : 'up'
        }

        protected override getSticky(): 'sticky' | 'none' {
          return 'sticky'
        }
      }

      const htmlElement = document.createElement('div')
      const customHeadroomElement = new CustomHeadroomElement({}, ref(htmlElement), naming)

      customHeadroomElement.updateData(createEventItem({
        isSticky: false,
        valueDifference: -50
      }))

      expect(htmlElement.dataset.headroom).toBe('sticky')
      expect(htmlElement.dataset.headroomDirection).toBe('up')
    })
  })

  describe('Immutability and instance isolation', () => {
    it('does not mutate caller-passed HeadroomEventItem or props objects and isolates instances', () => {
      const elementA = document.createElement('div')
      const elementB = document.createElement('div')
      const propsA: Readonly<HeadroomPropsInclude> = Object.freeze({ disappears: true, transformThreshold: 100 })
      const propsB: Readonly<HeadroomPropsInclude> = Object.freeze({ disappears: false, transformThreshold: 50 })

      const instanceA = new HeadroomElement(propsA, ref(elementA), naming)
      const instanceB = new HeadroomElement(propsB, ref(elementB), naming)

      const itemA = Object.freeze(createEventItem({
        isSticky: true,
        transformThreshold: 100,
        transformValue: 60,
        transformPercent: 0.6,
        valueDifference: -30,
        disappearsValue: -20
      }))
      const itemB = Object.freeze(createEventItem({
        isSticky: false,
        transformThreshold: 50,
        transformValue: 0,
        transformPercent: 0,
        valueDifference: 10,
        disappearsValue: -10
      }))

      instanceA.updateData(itemA).updateTransform(itemA).updateDisappears(itemA.disappearsValue)
      instanceB.updateData(itemB).updateTransform(itemB).updateDisappears(itemB.disappearsValue)

      expect(elementA.dataset.headroom).toBe('sticky')
      expect(elementA.style.getPropertyValue(naming.getStyle('top'))).toBe('-20px')

      expect(elementB.dataset.headroom).toBe('none')
      expect(elementB.style.getPropertyValue(naming.getStyle('top'))).toBe('')
      expect(elementB.style.getPropertyValue(naming.getStyle('threshold'))).toBe('50px')
    })
  })

  describe('Multilingual and Unicode selector handling', () => {
    it('resolves scrollElement matching Cyrillic, Vietnamese, CJK, and Emoji attribute selectors', () => {
      const container = document.createElement('div')
      container.setAttribute('data-scroller', 'Tiếng Việt Привет 你好 🚀')
      container.scrollTop = 70
      document.body.appendChild(container)

      const headroomElement = new HeadroomElement(
        { scrollElement: '[data-scroller="Tiếng Việt Привет 你好 🚀"]' },
        ref(undefined),
        naming
      )

      expect(headroomElement.eventElement).toBe(container)
      expect(headroomElement.getScroll()).toBe(70)
    })
  })

  describe('SSR & non-DOM runtime safety', () => {
    it('returns undefined eventElement and zero scroll metrics when isDomRuntime returns false', () => {
      vi.mocked(functionalBasic.isDomRuntime).mockReturnValue(false)
      Object.defineProperty(window, 'scrollY', { value: 200, writable: true, configurable: true })

      const selectorHeadroom = new HeadroomElement({ scrollElement: '.some-scroller' }, ref(undefined), naming)
      const defaultHeadroom = new HeadroomElement({}, ref(undefined), naming)
      const whitespaceHeadroom = new HeadroomElement({ scrollElement: '   ' }, ref(undefined), naming)
      const item = createEventItem({ isSticky: true, transformThreshold: 100 })

      expect(selectorHeadroom.eventElement).toBeUndefined()
      expect(selectorHeadroom.getScroll()).toBe(0)
      expect(selectorHeadroom.getScrollElementTop()).toBe(0)
      expect(selectorHeadroom.getPosition()).toEqual({ height: 0, top: 0 })

      expect(defaultHeadroom.eventElement).toBeUndefined()
      expect(whitespaceHeadroom.eventElement).toBeUndefined()

      expect(() => {
        selectorHeadroom
          .updateData(item)
          .updateTransform(item)
          .updateDisappears(-20)
      }).not.toThrow()
    })
  })
})
