// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, beforeEach, afterEach, vi } from 'vitest'
import { ref, type Ref } from 'vue'
import * as functional from '@dxtmisha/functional'
import { DesignName } from '@dxtmisha/functional'
import { TooltipPosition } from '../TooltipPosition'
import { TooltipClassesData } from '../TooltipClassesData'
import { TooltipStyle } from '../TooltipStyle'
import type { TooltipProps } from '../props'

describe('TooltipPosition', () => {
  let tooltipElement: HTMLDivElement
  let controlElement: HTMLDivElement
  let elementRef: Ref<HTMLDivElement | undefined>
  let classesData: TooltipClassesData
  let tooltipStyle: TooltipStyle
  let mockProps: Partial<TooltipProps>

  beforeEach(() => {
    tooltipElement = document.createElement('div')
    controlElement = document.createElement('div')
    elementRef = ref(tooltipElement)

    classesData = new TooltipClassesData(new DesignName('d1.tooltip'))
    tooltipStyle = new TooltipStyle(elementRef, new DesignName('d1.tooltip'))

    mockProps = {
      top: false,
      indent: 4
    }

    vi.stubGlobal('innerWidth', 1024)
    vi.stubGlobal('innerHeight', 768)

    vi.spyOn(classesData, 'findControl').mockReturnValue(controlElement)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  function createPosition(): TooltipPosition {
    return new TooltipPosition(
      mockProps as Readonly<TooltipProps>,
      elementRef,
      () => classesData,
      () => tooltipStyle
    )
  }

  function mockRects(
    controlRect: Partial<DOMRect>,
    tooltipRect: Partial<DOMRect>
  ): void {
    vi.spyOn(controlElement, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      width: 0,
      height: 0,
      ...controlRect
    } as DOMRect)

    vi.spyOn(tooltipElement, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      width: 0,
      height: 0,
      ...tooltipRect
    } as DOMRect)
  }

  describe('Standard functional requirements (Happy path & Vertical placement)', () => {
    it('should position at the bottom when top is false and there is enough room at the bottom', () => {
      mockRects(
        { top: 100, bottom: 150, left: 200, right: 300, width: 100, height: 50 },
        { width: 200, height: 80 }
      )

      const position = createPosition()
      position.update()

      expectTypeOf(position.update()).toEqualTypeOf<void>()
      expect(tooltipElement.classList.contains('d1-tooltip--top')).toBe(false)
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-x')).toBe('150px')
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-y')).toBe('154px')
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-shift')).toBe('0px')
    })

    it('should position at the top when top is true and there is enough room at the top', () => {
      mockProps.top = true
      mockRects(
        { top: 100, bottom: 150, left: 200, right: 300, width: 100, height: 50 },
        { width: 200, height: 80 }
      )

      createPosition().update()

      expect(tooltipElement.classList.contains('d1-tooltip--top')).toBe(true)
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-x')).toBe('150px')
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-y')).toBe('16px')
    })

    it('should flip to bottom when top is true but there is insufficient space above', () => {
      mockProps.top = true
      mockRects(
        { top: 20, bottom: 70, left: 200, right: 300, width: 100, height: 50 },
        { width: 200, height: 80 }
      )

      createPosition().update()

      expect(tooltipElement.classList.contains('d1-tooltip--top')).toBe(false)
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-y')).toBe('74px')
    })

    it('should flip to the top when top is false but there is not enough room at the bottom', () => {
      mockRects(
        { top: 600, bottom: 650, left: 200, right: 300, width: 100, height: 50 },
        { width: 200, height: 120 }
      )

      createPosition().update()

      expect(tooltipElement.classList.contains('d1-tooltip--top')).toBe(true)
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-y')).toBe('476px')
    })
  })

  describe('Viewport clamping and horizontal shift', () => {
    it('should shift right when x is less than 0', () => {
      mockRects(
        { top: 100, bottom: 150, left: 40, right: 140, width: 100, height: 50 },
        { width: 200, height: 80 }
      )

      createPosition().update()

      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-x')).toBe('-10px')
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-shift')).toBe('10px')
    })

    it('should shift left when x + width is greater than window.innerWidth', () => {
      mockRects(
        { top: 100, bottom: 150, left: 900, right: 1000, width: 100, height: 50 },
        { width: 200, height: 80 }
      )

      createPosition().update()

      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-x')).toBe('850px')
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-shift')).toBe('-26px')
    })

    it('should keep shift at 0 when tooltip aligns exactly with viewport edges', () => {
      mockRects(
        { top: 100, bottom: 150, left: 50, right: 150, width: 100, height: 50 },
        { width: 200, height: 80 }
      )

      createPosition().update()
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-x')).toBe('0px')
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-shift')).toBe('0px')

      mockRects(
        { top: 100, bottom: 150, left: 874, right: 974, width: 100, height: 50 },
        { width: 200, height: 80 }
      )

      createPosition().update()
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-x')).toBe('824px')
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-shift')).toBe('0px')
    })
  })

  describe('Boundary values, indent fallbacks, and missing elements', () => {
    it('should handle indent of 0 and undefined safely', () => {
      mockRects(
        { top: 100, bottom: 150, left: 200, right: 300, width: 100, height: 50 },
        { width: 200, height: 80 }
      )

      mockProps.indent = 0
      createPosition().update()
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-y')).toBe('150px')

      mockProps.indent = undefined
      createPosition().update()
      expect(tooltipElement.style.getPropertyValue('--d1-tooltip-sys-y')).toBe('150px')
    })

    it('should no-op when control or element ref is missing', () => {
      const setSpy = vi.spyOn(tooltipStyle, 'set')

      vi.spyOn(classesData, 'findControl').mockReturnValue(undefined)
      createPosition().update()
      expect(setSpy).not.toHaveBeenCalled()

      vi.spyOn(classesData, 'findControl').mockReturnValue(controlElement)
      elementRef.value = undefined
      createPosition().update()
      expect(setSpy).not.toHaveBeenCalled()
    })
  })

  describe('SSR safety and non-DOM runtime behavior', () => {
    it('should return early without querying DOM when isDomRuntime() is false', () => {
      const findControlSpy = vi.spyOn(classesData, 'findControl')
      const setSpy = vi.spyOn(tooltipStyle, 'set')
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)

      createPosition().update()

      expect(findControlSpy).not.toHaveBeenCalled()
      expect(setSpy).not.toHaveBeenCalled()
    })
  })
})
