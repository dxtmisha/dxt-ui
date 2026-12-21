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

  describe('CSS transform scale compensation', () => {
    it('should temporarily disable parent transform and transition during getRect() and restore inline styles', () => {
      const parentTooltip = document.createElement('div')
      parentTooltip.style.transition = 'opacity 100ms linear'
      parentTooltip.style.transform = 'scale(0.4)'
      parentTooltip.appendChild(element)

      const unscaledRect = { left: 55.17, top: 420, right: 234.55, bottom: 468, width: 179.38, height: 48 } as DOMRect
      const scaledRect = { left: 108.98, top: 405.6, right: 180.73, bottom: 424.8, width: 71.75, height: 19.2 } as DOMRect

      vi.spyOn(window, 'getComputedStyle').mockImplementation((target: Element) => {
        if (target === parentTooltip) {
          return {
            transform: 'matrix(0.4, 0, 0, 0.4, 0, 0)',
            scale: 'none',
            getPropertyValue: () => ''
          } as unknown as CSSStyleDeclaration
        }

        return {
          transform: 'none',
          scale: 'none',
          getPropertyValue: () => ''
        } as unknown as CSSStyleDeclaration
      })

      vi.spyOn(element, 'getBoundingClientRect').mockImplementation(() => {
        expect(parentTooltip.style.transition).toBe('none')
        expect(parentTooltip.style.transform).toBe('none')
        return parentTooltip.style.transform === 'none' ? unscaledRect : scaledRect
      })

      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expect(arrow.getRect()).toBe(unscaledRect)
      expect(parentTooltip.style.transition).toBe('opacity 100ms linear')
      expect(parentTooltip.style.transform).toBe('scale(0.4)')
    })

    it('should temporarily disable parent CSS scale for getRectBorder() and getRectArrowLine()', () => {
      const parentTooltip = document.createElement('div')
      const borderElement = document.createElement('div')
      borderElement.className = 'my-arrow__border'
      const arrowLineElement = document.createElement('div')
      arrowLineElement.className = 'my-arrow__arrowLine'

      element.appendChild(borderElement)
      element.appendChild(arrowLineElement)
      parentTooltip.appendChild(element)

      const unscaledBorderRect = { left: 100, top: 200, right: 300, bottom: 250, width: 200, height: 50 } as DOMRect
      const unscaledArrowLineRect = { left: 194, top: 192, right: 206, bottom: 200, width: 12, height: 8 } as DOMRect

      vi.spyOn(window, 'getComputedStyle').mockImplementation((target: Element) => {
        if (target === parentTooltip) {
          return {
            transform: 'none',
            scale: '0.4',
            getPropertyValue: () => ''
          } as unknown as CSSStyleDeclaration
        }

        return {
          transform: 'none',
          scale: 'none',
          getPropertyValue: () => ''
        } as unknown as CSSStyleDeclaration
      })

      vi.spyOn(borderElement, 'getBoundingClientRect').mockImplementation(() => {
        expect(parentTooltip.style.scale).toBe('none')
        expect(parentTooltip.style.transition).toBe('none')
        return unscaledBorderRect
      })
      vi.spyOn(arrowLineElement, 'getBoundingClientRect').mockImplementation(() => {
        expect(parentTooltip.style.scale).toBe('none')
        expect(parentTooltip.style.transition).toBe('none')
        return unscaledArrowLineRect
      })

      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expect(arrow.getRectBorder()).toBe(unscaledBorderRect)
      expect(arrow.getRectArrowLine()).toBe(unscaledArrowLineRect)
      expect(parentTooltip.style.scale).toBe('')
      expect(parentTooltip.style.transition).toBe('')
    })

    it('should restore parent styles even if getBoundingClientRect throws', () => {
      const parentTooltip = document.createElement('div')
      parentTooltip.style.transform = 'scale(0.4)'
      parentTooltip.style.transition = 'transform 200ms linear'
      parentTooltip.appendChild(element)

      vi.spyOn(window, 'getComputedStyle').mockReturnValue({
        transform: 'matrix(0.4, 0, 0, 0.4, 0, 0)',
        scale: 'none',
        getPropertyValue: () => ''
      } as unknown as CSSStyleDeclaration)

      vi.spyOn(element, 'getBoundingClientRect').mockImplementation(() => {
        throw new Error('measurement failure')
      })

      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expect(() => arrow.getRect()).toThrow('measurement failure')
      expect(parentTooltip.style.transform).toBe('scale(0.4)')
      expect(parentTooltip.style.transition).toBe('transform 200ms linear')
    })

    it('should not modify parent styles when transform is none or pure translation', () => {
      const parentTooltip = document.createElement('div')
      parentTooltip.appendChild(element)

      const rawRect = { left: 10, top: 20, right: 110, bottom: 70, width: 100, height: 50 } as DOMRect

      for (const transform of [
        'none',
        'matrix(1, 0, 0, 1, 15, 25)',
        'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 15, 25, 0, 1)'
      ]) {
        vi.spyOn(window, 'getComputedStyle').mockReturnValue({
          transform,
          scale: 'none',
          getPropertyValue: () => ''
        } as unknown as CSSStyleDeclaration)

        vi.spyOn(element, 'getBoundingClientRect').mockImplementation(() => {
          expect(parentTooltip.style.transform).toBe('')
          expect(parentTooltip.style.transition).toBe('')
          return rawRect
        })

        const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))
        expect(arrow.getRect()).toBe(rawRect)
      }
    })
  })

  describe('SSR safety and non-DOM guards', () => {
    it('should skip getComputedStyle when isDomRuntime returns false', () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const getComputedStyleSpy = vi.spyOn(window, 'getComputedStyle')
      const rawRect = { left: 0, top: 0, right: 20, bottom: 10, width: 20, height: 10 } as DOMRect
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(rawRect)

      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expect(arrow.width).toBe(0)
      expect(arrow.height).toBe(0)
      expect(arrow.getRect()).toBe(rawRect)
      expect(getComputedStyleSpy).not.toHaveBeenCalled()
    })

    it('should skip getComputedStyle in getRectUnscaled when parentElement exists and isDomRuntime returns false', () => {
      const parentElement = document.createElement('div')
      parentElement.appendChild(element)

      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const getComputedStyleSpy = vi.spyOn(window, 'getComputedStyle')
      const rawRect = { left: 0, top: 0, right: 20, bottom: 10, width: 20, height: 10 } as DOMRect
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(rawRect)

      const arrow = new ArrowElement(ref(element), new DesignName('my.arrow'))

      expect(arrow.getRect()).toBe(rawRect)
      expect(getComputedStyleSpy).not.toHaveBeenCalled()
    })
  })
})
