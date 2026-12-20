// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as functional from '@dxtmisha/functional'
import { MotionTransformSize } from '../MotionTransformSize'
import type { MotionTransformElement } from '../MotionTransformElement'

describe('MotionTransformSize', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements', () => {
    it('should calculate layout sizing coordinates and reset all 10 properties', () => {
      const head = document.createElement('div')
      const body = document.createElement('div')
      Object.defineProperty(head, 'offsetHeight', { value: 40 })
      Object.defineProperty(body, 'offsetHeight', { value: 120 })

      vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(1000)
      vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(800)

      const elementMock = {
        rect: { top: 20, left: 10, width: 100, height: 100 } as DOMRect,
        elementHead: head,
        elementBody: body,
        getElement: () => undefined,
        isSection: () => false
      } as unknown as MotionTransformElement

      const size = new MotionTransformSize(() => elementMock)
      size.update()

      // scale = 0.1, headScale = 10
      expect(size.scale).toBe('0.1')
      expect(size.headScale).toBe('10')
      expect(size.top).toBe(`${20 - (0.1 * 20 / (0.1 - 1))}px`)
      expect(size.left).toBe(`${10 - (0.1 * 10 / (0.1 - 1))}px`)
      expect(size.height).toBe(`${100 / 800 * 100 * 10}%`)
      expect(size.contextWidth).toBe('100px')
      expect(size.contextHeight).toBe('100px')
      expect(size.headWidth).toBe('100px')
      expect(size.headHeight).toBe('40px')
      expect(size.bodyHeight).toBe('120px')

      size.reset()
      expect(size.top).toBeNull()
      expect(size.left).toBeNull()
      expect(size.headWidth).toBeNull()
      expect(size.height).toBeNull()
      expect(size.scale).toBeNull()
      expect(size.contextWidth).toBeNull()
      expect(size.contextHeight).toBeNull()
      expect(size.headHeight).toBeNull()
      expect(size.headScale).toBeNull()
      expect(size.bodyHeight).toBeNull()
    })

    it('should include head height in bodyHeight when section mode is active', () => {
      const head = document.createElement('div')
      const body = document.createElement('div')
      Object.defineProperty(head, 'offsetHeight', { value: 40 })
      Object.defineProperty(body, 'offsetHeight', { value: 120 })

      vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(1000)
      vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(800)

      const elementMock = {
        rect: { top: 0, left: 0, width: 200, height: 40 } as DOMRect,
        elementHead: head,
        elementBody: body,
        getElement: () => undefined,
        isSection: () => true
      } as unknown as MotionTransformElement

      const size = new MotionTransformSize(() => elementMock)
      size.update()

      expect(size.bodyHeight).toBe('160px')
    })

    it('should include vertical border widths in headHeight and bodyHeight for border-box elements', () => {
      const root = document.createElement('div')
      const head = document.createElement('div')
      const body = document.createElement('div')
      Object.defineProperty(head, 'offsetHeight', { value: 104 })
      Object.defineProperty(body, 'offsetHeight', { value: 40 })

      vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(1000)
      vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(800)
      vi.spyOn(window, 'getComputedStyle').mockReturnValue({
        boxSizing: 'border-box',
        borderTopWidth: '1px',
        borderBottomWidth: '2px'
      } as CSSStyleDeclaration)

      const elementMock = {
        rect: { top: 0, left: 0, width: 973, height: 105 } as DOMRect,
        elementHead: head,
        elementBody: body,
        getElement: () => root,
        isSection: () => true
      } as unknown as MotionTransformElement

      const size = new MotionTransformSize(() => elementMock)
      size.update()

      expect(size.headHeight).toBe('107px')
      expect(size.bodyHeight).toBe('147px')
    })
  })

  describe('Boundary values & SSR guards', () => {
    it('should guard against division by zero when rect width equals viewport width (scale === 1)', () => {
      vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(500)
      vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(800)

      const elementMock = {
        rect: { top: 10, left: 20, width: 500, height: 100 } as DOMRect,
        elementHead: undefined,
        elementBody: undefined,
        isSection: () => false
      } as unknown as MotionTransformElement

      const size = new MotionTransformSize(() => elementMock)
      size.update()

      expect(size.top).toBe('0px')
      expect(size.left).toBe('0px')
      expect(size.scale).toBe('1')
      expect(size.headWidth).toBeNull()
      expect(size.bodyHeight).toBeNull()
    })

    it('should skip calculations when rect is missing or has zero width', () => {
      vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(1000)
      vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(800)

      const noRectMock = {
        rect: undefined,
        isSection: () => false
      } as unknown as MotionTransformElement

      const sizeNoRect = new MotionTransformSize(() => noRectMock)
      sizeNoRect.update()
      expect(sizeNoRect.top).toBeNull()
      expect(sizeNoRect.contextWidth).toBeNull()

      const zeroWidthMock = {
        rect: { top: 10, left: 20, width: 0, height: 100 } as DOMRect,
        isSection: () => false
      } as unknown as MotionTransformElement

      const sizeZeroWidth = new MotionTransformSize(() => zeroWidthMock)
      sizeZeroWidth.update()
      expect(sizeZeroWidth.top).toBeNull()
      expect(sizeZeroWidth.scale).toBeNull()
    })

    it('should skip calculations when viewport dimensions are zero', () => {
      vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(0)
      vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(0)

      const elementMock = {
        rect: { top: 10, left: 20, width: 100, height: 100 } as DOMRect,
        isSection: () => false
      } as unknown as MotionTransformElement

      const size = new MotionTransformSize(() => elementMock)
      size.update()

      expect(size.top).toBeNull()
      expect(size.contextWidth).toBeNull()
    })

    it('should skip calculations in non-DOM SSR runtime', () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)

      const elementMock = {
        rect: { top: 10, left: 20, width: 100, height: 100 } as DOMRect,
        isSection: () => false
      } as unknown as MotionTransformElement

      const size = new MotionTransformSize(() => elementMock)
      size.update()

      expect(size.top).toBeNull()
      expect(size.scale).toBeNull()
    })
  })
})
