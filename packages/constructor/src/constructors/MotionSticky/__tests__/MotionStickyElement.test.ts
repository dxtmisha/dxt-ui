// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import * as functional from '@dxtmisha/functional'

import type { MotionStickyPosition, MotionStickyStylePosition } from '../basicTypes'
import { MotionStickyElement } from '../MotionStickyElement'

const createRect = (
  top: number,
  bottom: number,
  width = 300
): DOMRect => ({
  top,
  bottom,
  left: 0,
  right: width,
  width,
  height: bottom - top,
  x: 0,
  y: top,
  toJSON: () => ({})
})

describe('MotionStickyElement', () => {
  const initialInnerHeight = window.innerHeight
  const initialScrollY = window.scrollY

  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: initialInnerHeight })
    Object.defineProperty(window, 'scrollY', { configurable: true, value: initialScrollY })
  })

  describe('Element resolution (getElement, eventElement, focusElement)', () => {
    it('should return target element from ref and normalize undefined or runtime null to undefined', () => {
      const target = document.createElement('div')
      const elementRef = ref<HTMLElement | undefined>(target)
      const stickyElement = new MotionStickyElement({}, elementRef)

      expect(stickyElement.getElement()).toBe(target)

      elementRef.value = undefined
      expect(stickyElement.getElement()).toBeUndefined()

      // Vue template refs assign null on unmount at runtime
      ;(elementRef as { value: HTMLElement | null | undefined }).value = null
      expect(stickyElement.getElement()).toBeUndefined()
    })

    it('should resolve eventElement for default window, explicit window, HTMLElement, and CSS selector', () => {
      const container = document.createElement('div')
      container.id = 'scroll-box'
      document.body.appendChild(container)

      const defaultSticky = new MotionStickyElement({}, ref())
      expect(defaultSticky.eventElement).toBe(window)

      const windowSticky = new MotionStickyElement({ elementScroll: window }, ref())
      expect(windowSticky.eventElement).toBe(window)

      const elementSticky = new MotionStickyElement({ elementScroll: container }, ref())
      expect(elementSticky.eventElement).toBe(container)

      const selectorSticky = new MotionStickyElement({ elementScroll: '#scroll-box' }, ref())
      expect(selectorSticky.eventElement).toBe(container)

      const missingSticky = new MotionStickyElement({ elementScroll: '#non-existent' }, ref())
      expect(missingSticky.eventElement).toBeUndefined()
    })

    it('should resolve focusElement to custom container and consistently use scrollingElement for default and explicit window', () => {
      const container = document.createElement('div')
      container.id = 'focus-box'
      document.body.appendChild(container)

      const expectedDocumentFocus = document.scrollingElement ?? document.documentElement

      const customSticky = new MotionStickyElement({ elementScroll: '#focus-box' }, ref())
      expect(customSticky.focusElement).toBe(container)

      const fallbackSticky = new MotionStickyElement({}, ref())
      expect(fallbackSticky.focusElement).toBe(expectedDocumentFocus)

      const explicitWindowSticky = new MotionStickyElement({ elementScroll: window }, ref())
      expect(explicitWindowSticky.focusElement).toBe(expectedDocumentFocus)

      const missingSelectorSticky = new MotionStickyElement({ elementScroll: '#missing-box' }, ref())
      expect(missingSelectorSticky.focusElement).toBe(expectedDocumentFocus)
    })

    it('should preserve exact method and getter types', () => {
      const stickyElement = new MotionStickyElement({}, ref())

      expectTypeOf(stickyElement.eventElement).toEqualTypeOf<HTMLElement | Window | undefined>()
      expectTypeOf(stickyElement.focusElement).toEqualTypeOf<HTMLElement | Element | undefined>()
      expectTypeOf(stickyElement.getElement()).toEqualTypeOf<HTMLElement | undefined>()
      expectTypeOf(stickyElement.getPositionElement()).toEqualTypeOf<MotionStickyPosition | undefined>()
      expectTypeOf(stickyElement.getPositionStyle()).toEqualTypeOf<MotionStickyStylePosition | undefined>()
      expectTypeOf(stickyElement.setStatus(true)).toEqualTypeOf<void>()
    })
  })

  describe('Position calculations (getPositionStyle, getPositionElement)', () => {
    it('should return undefined for getPositionStyle when element is missing or not sticky', () => {
      const emptySticky = new MotionStickyElement({}, ref())
      expect(emptySticky.getPositionStyle()).toBeUndefined()

      const target = document.createElement('div')
      target.style.position = 'relative'
      document.body.appendChild(target)

      const nonSticky = new MotionStickyElement({}, ref(target))
      expect(nonSticky.getPositionStyle()).toBeUndefined()
    })

    it('should parse top and bottom values when element position is sticky', () => {
      const target = document.createElement('div')
      document.body.appendChild(target)

      vi.spyOn(window, 'getComputedStyle').mockReturnValue({
        position: 'sticky',
        top: '16px',
        bottom: '24px'
      } as CSSStyleDeclaration)

      const stickyElement = new MotionStickyElement({}, ref(target))
      expect(stickyElement.getPositionStyle()).toEqual({ top: 16, bottom: 24 })
    })

    it('should return undefined for auto offset while parsing numeric zero and normalizing -0px', () => {
      const target = document.createElement('div')
      document.body.appendChild(target)

      vi.spyOn(window, 'getComputedStyle').mockReturnValue({
        position: 'sticky',
        top: 'auto',
        bottom: '-0px'
      } as CSSStyleDeclaration)

      const stickyElement = new MotionStickyElement({}, ref(target))
      const result = stickyElement.getPositionStyle()

      expect(result).toEqual({ top: undefined, bottom: 0 })
      expect(Object.is(result?.bottom, 0)).toBe(true)
    })

    it('should parse fractional and negative top and bottom CSS values accurately', () => {
      const target = document.createElement('div')
      document.body.appendChild(target)

      vi.spyOn(window, 'getComputedStyle').mockReturnValue({
        position: 'sticky',
        top: '10.5px',
        bottom: '-8px'
      } as CSSStyleDeclaration)

      const stickyElement = new MotionStickyElement({}, ref(target))
      expect(stickyElement.getPositionStyle()).toEqual({ top: 10.5, bottom: -8 })
    })

    it('should calculate relative element position against focusElement and viewport', () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      container.appendChild(target)
      document.body.appendChild(container)

      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(50, 450))
      vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(createRect(50, 100))
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 })

      const stickyElement = new MotionStickyElement({ elementScroll: container }, ref(target))
      expect(stickyElement.getPositionElement()).toEqual({ top: 0, bottom: 350 })
    })

    it('should clamp focusElement bounds to viewport for document scroll and normalize subpixel -0 to +0', () => {
      const target = document.createElement('div')
      document.body.appendChild(target)

      const documentFocus = document.scrollingElement ?? document.documentElement
      vi.spyOn(documentFocus, 'getBoundingClientRect').mockReturnValue(createRect(-100, 1200))
      vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(createRect(-2, 780))
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 })

      const documentSticky = new MotionStickyElement({}, ref(target))
      expect(documentSticky.getPositionElement()).toEqual({ top: 0, bottom: 20 })

      const container = document.createElement('div')
      container.appendChild(target)
      document.body.appendChild(container)

      const containerSticky = new MotionStickyElement({ elementScroll: container }, ref(target))
      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(50.2, 400))
      vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(createRect(50, 400.2))

      const subpixelResult = containerSticky.getPositionElement()
      expect(subpixelResult).toEqual({ top: 0, bottom: 0 })
      expect(Object.is(subpixelResult?.top, 0)).toBe(true)
      expect(Object.is(subpixelResult?.bottom, 0)).toBe(true)
    })

    it('should measure custom scroll container offsets relative to container edges even when container is scrolled outside viewport', () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      container.style.borderTop = '1px solid black'
      container.style.borderBottom = '2px solid black'
      Object.defineProperty(container, 'clientTop', { configurable: true, value: 1 })
      container.appendChild(target)
      document.body.appendChild(container)

      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 })
      const containerSticky = new MotionStickyElement({ elementScroll: container }, ref(target))

      // Container scrolled above viewport (top = -800), target resting 60px below container inner top (not stuck)
      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(-800, -540))
      vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(createRect(-739, -699))
      expect(containerSticky.getPositionElement()).toEqual({ top: 60, bottom: 157 })

      // Container scrolled above viewport (top = -800), target stuck at container inner top (-799)
      vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(createRect(-799, -759))
      expect(containerSticky.getPositionElement()).toEqual({ top: 0, bottom: 217 })

      // Container extending below viewport (bottom = 1200 > innerHeight 800), target stuck at container inner bottom (1198)
      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(940, 1200))
      vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(createRect(1158, 1198))
      expect(containerSticky.getPositionElement()).toEqual({ top: 217, bottom: 0 })
    })

    it('should account for container clientTop and bottom border in getPositionElement', () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      container.style.borderTop = '2px solid black'
      container.style.borderBottom = '3px solid black'
      Object.defineProperty(container, 'clientTop', { configurable: true, value: 2 })
      container.appendChild(target)
      document.body.appendChild(container)

      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(100, 400))
      vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(createRect(102, 152))
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 })

      const stickyElement = new MotionStickyElement({ elementScroll: container }, ref(target))
      expect(stickyElement.getPositionElement()).toEqual({ top: 0, bottom: 245 })
    })

    it('should return undefined without querying DOM when target element is missing', () => {
      const querySpy = vi.spyOn(document, 'querySelector')
      const stickyElement = new MotionStickyElement({ elementScroll: '#missing' }, ref())

      expect(stickyElement.getPositionElement()).toBeUndefined()
      expect(querySpy).not.toHaveBeenCalled()
    })
  })

  describe('Status and dataset updates (setStatus)', () => {
    it('should toggle classActivity, update dataset, and emit sticky only when state changes', () => {
      const target = document.createElement('div')
      const emits = vi.fn()
      const stickyElement = new MotionStickyElement(
        { classActivity: 'active-sticky' },
        ref(target),
        emits
      )

      stickyElement.setStatus(true)
      expect(target.classList.contains('active-sticky')).toBe(true)
      expect(target.dataset.sticky).toBe('sticky')
      expect(target.dataset.stickyScroll).toBe('zero')
      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('sticky', true)

      stickyElement.setStatus(true)
      expect(emits).toHaveBeenCalledTimes(1)

      stickyElement.setStatus(false)
      expect(target.classList.contains('active-sticky')).toBe(false)
      expect(target.dataset.sticky).toBe('none')
      expect(emits).toHaveBeenCalledTimes(2)
      expect(emits).toHaveBeenLastCalledWith('sticky', false)
    })

    it('should toggle multiple space-separated classes and safely ignore whitespace-only classActivity', () => {
      const target = document.createElement('div')
      const multiClassSticky = new MotionStickyElement(
        { classActivity: '  active-sticky   is-pinned  ' },
        ref(target)
      )

      expect(() => multiClassSticky.setStatus(true)).not.toThrow()
      expect(target.classList.contains('active-sticky')).toBe(true)
      expect(target.classList.contains('is-pinned')).toBe(true)

      multiClassSticky.setStatus(false)
      expect(target.classList.contains('active-sticky')).toBe(false)
      expect(target.classList.contains('is-pinned')).toBe(false)

      const blankClassTarget = document.createElement('div')
      const blankClassSticky = new MotionStickyElement(
        { classActivity: '   \t\n  ' },
        ref(blankClassTarget)
      )

      expect(() => blankClassSticky.setStatus(true)).not.toThrow()
      expect(blankClassTarget.classList.length).toBe(0)
      expect(blankClassTarget.dataset.sticky).toBe('sticky')
    })

    it('should update stickyScroll dataset for HTMLElement scrollTop, window scrollY, and missing scroll container', () => {
      const container = document.createElement('div')
      Object.defineProperty(container, 'scrollTop', { configurable: true, value: 120 })
      const target = document.createElement('div')

      const containerSticky = new MotionStickyElement(
        { elementScroll: container },
        ref(target)
      )

      containerSticky.setStatus(true)
      expect(target.dataset.stickyScroll).toBe('active')

      Object.defineProperty(container, 'scrollTop', { configurable: true, value: 0 })
      containerSticky.setStatus(true)
      expect(target.dataset.stickyScroll).toBe('zero')

      const windowTarget = document.createElement('div')
      const windowSticky = new MotionStickyElement({}, ref(windowTarget))

      Object.defineProperty(window, 'scrollY', { configurable: true, value: 45 })
      windowSticky.setStatus(true)
      expect(windowTarget.dataset.stickyScroll).toBe('active')

      Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
      windowSticky.setStatus(false)
      expect(windowTarget.dataset.stickyScroll).toBe('zero')

      const missingTarget = document.createElement('div')
      const missingSticky = new MotionStickyElement({ elementScroll: '#missing' }, ref(missingTarget))
      missingSticky.setStatus(false)
      expect(missingTarget.dataset.stickyScroll).toBe('active')
    })

    it('should safely do nothing when element ref is undefined', () => {
      const emits = vi.fn()
      const stickyElement = new MotionStickyElement({ classActivity: 'active' }, ref(), emits)

      expect(() => stickyElement.setStatus(true)).not.toThrow()
      expect(emits).not.toHaveBeenCalled()
    })
  })

  describe('Instance isolation and non-DOM runtime safety', () => {
    it('should isolate status updates and events between independent instances', () => {
      const targetA = document.createElement('div')
      const targetB = document.createElement('div')
      const emitsA = vi.fn()
      const emitsB = vi.fn()

      const stickyA = new MotionStickyElement({ classActivity: 'stuck-a' }, ref(targetA), emitsA)
      const stickyB = new MotionStickyElement({ classActivity: 'stuck-b' }, ref(targetB), emitsB)

      stickyA.setStatus(true)

      expect(targetA.classList.contains('stuck-a')).toBe(true)
      expect(targetA.dataset.sticky).toBe('sticky')
      expect(emitsA).toHaveBeenCalledTimes(1)
      expect(targetB.classList.contains('stuck-b')).toBe(false)
      expect(targetB.dataset.sticky).toBeUndefined()
      expect(emitsB).not.toHaveBeenCalled()

      stickyB.setStatus(false)

      expect(targetB.dataset.sticky).toBe('none')
      expect(emitsB).toHaveBeenCalledWith('sticky', false)
      expect(targetA.classList.contains('stuck-a')).toBe(true)
      expect(targetA.dataset.sticky).toBe('sticky')
      expect(emitsA).toHaveBeenCalledTimes(1)
    })

    it('should return undefined from DOM getters when isDomRuntime returns false', () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const target = document.createElement('div')
      const stickyElement = new MotionStickyElement({}, ref(target))

      expect(stickyElement.eventElement).toBeUndefined()
      expect(stickyElement.focusElement).toBeUndefined()
      expect(stickyElement.getPositionStyle()).toBeUndefined()
      expect(stickyElement.getPositionElement()).toBeUndefined()
    })
  })
})
