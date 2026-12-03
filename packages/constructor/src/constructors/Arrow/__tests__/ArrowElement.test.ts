// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import * as functional from '@dxtmisha/functional'
import { DesignName } from '@dxtmisha/functional'
import { ArrowElement } from '../ArrowElement'

describe('ArrowElement', () => {
  let element: HTMLElement

  beforeEach(() => {
    element = document.createElement('div')
    vi.spyOn(window, 'getComputedStyle').mockImplementation(() => {
      return {
        getPropertyValue: (propertyName: string) => {
          if (propertyName === '--my-arrow-arrowWidth') return '12px'
          if (propertyName === '--my-arrow-arrowHeight') return '8px'
          return ''
        }
      } as unknown as CSSStyleDeclaration
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should preserve exact public method and getter return types', () => {
      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expectTypeOf(arrow.width).toEqualTypeOf<number>()
      expectTypeOf(arrow.height).toEqualTypeOf<number>()
      expectTypeOf(arrow.is()).toEqualTypeOf<boolean>()
      expectTypeOf(arrow.getRect()).toEqualTypeOf<DOMRect | undefined>()
      expectTypeOf(arrow.getRectArrowLine()).toEqualTypeOf<DOMRect | undefined>()
      expectTypeOf(arrow.getRectBorder()).toEqualTypeOf<DOMRect | undefined>()
    })

    it('should return correct width and height from computed CSS variables', () => {
      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expect(arrow.is()).toBe(true)
      expect(arrow.width).toBe(12)
      expect(arrow.height).toBe(8)
    })

    it('should support decimal and whitespace-padded CSS variable values', () => {
      vi.spyOn(window, 'getComputedStyle').mockImplementation(() => {
        return {
          getPropertyValue: (propertyName: string) => {
            if (propertyName === '--my-arrow-arrowWidth') return ' 14.5px '
            if (propertyName === '--my-arrow-arrowHeight') return ' 9.25px '
            return ''
          }
        } as unknown as CSSStyleDeclaration
      })

      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expect(arrow.width).toBe(14.5)
      expect(arrow.height).toBe(9.25)
    })

    it('should return boundary rects for root, arrowLine, and border elements', () => {
      const borderElement = document.createElement('div')
      borderElement.className = 'my-arrow__border'
      element.appendChild(borderElement)

      const arrowLineElement = document.createElement('div')
      arrowLineElement.className = 'my-arrow__arrowLine'
      element.appendChild(arrowLineElement)

      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      const rootRect = { top: 10, bottom: 20, left: 10, right: 30, width: 20, height: 10 } as DOMRect
      const borderRect = { top: 12, bottom: 18, left: 12, right: 28, width: 16, height: 6 } as DOMRect
      const arrowLineRect = { top: 0, bottom: 8, left: 14, right: 26, width: 12, height: 8 } as DOMRect

      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(rootRect)
      vi.spyOn(borderElement, 'getBoundingClientRect').mockReturnValue(borderRect)
      vi.spyOn(arrowLineElement, 'getBoundingClientRect').mockReturnValue(arrowLineRect)

      expect(arrow.getRect()).toBe(rootRect)
      expect(arrow.getRectBorder()).toBe(borderRect)
      expect(arrow.getRectArrowLine()).toBe(arrowLineRect)
    })

    it('should react to ref updates when element mounts and unmounts', () => {
      const elementRef = ref<HTMLElement | undefined>(undefined)
      const arrow = new ArrowElement(elementRef, new DesignName('my.arrow'))

      expect(arrow.is()).toBe(false)
      expect(arrow.width).toBe(0)
      expect(arrow.height).toBe(0)

      elementRef.value = element
      expect(arrow.is()).toBe(true)
      expect(arrow.width).toBe(12)
      expect(arrow.height).toBe(8)

      elementRef.value = undefined
      expect(arrow.is()).toBe(false)
      expect(arrow.width).toBe(0)
      expect(arrow.height).toBe(0)
    })
  })

  describe('Boundary values, edge cases, and instance isolation', () => {
    it.each([
      ['', 0, 0],
      ['   ', 0, 0],
      ['0px', 0, 0],
      ['0', 0, 0],
      ['auto', 0, 0],
      ['invalid', 0, 0]
    ])('should safely coerce CSS variable value %j to width=%i and height=%i', (rawValue, expectedWidth, expectedHeight) => {
      vi.spyOn(window, 'getComputedStyle').mockImplementation(() => {
        return {
          getPropertyValue: () => rawValue
        } as unknown as CSSStyleDeclaration
      })

      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expect(arrow.width).toBe(expectedWidth)
      expect(arrow.height).toBe(expectedHeight)
    })

    it('should return undefined when element or child sub-elements are missing', () => {
      const arrowUndefined = new ArrowElement(ref(undefined), new DesignName('my.arrow'))

      expect(arrowUndefined.is()).toBe(false)
      expect(arrowUndefined.getRect()).toBeUndefined()
      expect(arrowUndefined.getRectBorder()).toBeUndefined()
      expect(arrowUndefined.getRectArrowLine()).toBeUndefined()

      const arrowWithoutChildren = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expect(arrowWithoutChildren.getRectBorder()).toBeUndefined()
      expect(arrowWithoutChildren.getRectArrowLine()).toBeUndefined()
    })

    it('should isolate CSS custom property namespaces across independent instances', () => {
      vi.spyOn(window, 'getComputedStyle').mockImplementation(() => {
        return {
          getPropertyValue: (propertyName: string) => {
            if (propertyName === '--alpha-arrow-arrowWidth') return '10px'
            if (propertyName === '--alpha-arrow-arrowHeight') return '5px'
            if (propertyName === '--beta-arrow-arrowWidth') return '24px'
            if (propertyName === '--beta-arrow-arrowHeight') return '16px'
            return ''
          }
        } as unknown as CSSStyleDeclaration
      })

      const alphaElement = document.createElement('div')
      const betaElement = document.createElement('div')
      const alphaArrow = new ArrowElement(ref(alphaElement), new DesignName('alpha.arrow'))
      const betaArrow = new ArrowElement(ref(betaElement), new DesignName('beta.arrow'))

      expect(alphaArrow.width).toBe(10)
      expect(alphaArrow.height).toBe(5)
      expect(betaArrow.width).toBe(24)
      expect(betaArrow.height).toBe(16)
    })
  })

  describe('SSR safety and non-DOM guards', () => {
    it('should skip getComputedStyle when isDomRuntime returns false', () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const getComputedStyleSpy = vi.spyOn(window, 'getComputedStyle')

      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expect(arrow.width).toBe(0)
      expect(arrow.height).toBe(0)
      expect(getComputedStyleSpy).not.toHaveBeenCalled()
    })
  })
})
