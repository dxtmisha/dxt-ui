// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import type { MotionFlipElementSizeRect } from '../basicTypes'
import { MotionFlipElement } from '../MotionFlipElement'
import { MotionFlipItem } from '../MotionFlipItem'

const createElementManager = (name = 'd1.motionFlip'): MotionFlipElement => {
  const hostElement = ref<HTMLElement | undefined>(document.createElement('div'))
  return new MotionFlipElement(hostElement, new DesignName(name))
}

const createRect = (top: number, left: number, width: number, height: number): DOMRect => ({
  top,
  left,
  width,
  height,
  right: left + width,
  bottom: top + height,
  x: left,
  y: top,
  toJSON: () => ({})
})

describe('MotionFlipItem', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Lifecycle)', () => {
    it('should lazily resolve elementManager only when needed and accept pre-calculated origin without extra lookups', () => {
      const element = document.createElement('div')
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(createRect(10, 20, 100, 50))

      const manager = createElementManager()
      const managerGetter = vi.fn(() => manager)
      const item = new MotionFlipItem(element, managerGetter)

      expect(managerGetter).not.toHaveBeenCalled()

      item.isElement(element)
      item.getRectangle()
      item.update()
      item.initOriginalSize({ top: 0, left: 0 })
      expect(managerGetter).not.toHaveBeenCalled()

      item.update({ top: 30, left: 40, width: 120, height: 60 })
      expect(managerGetter).toHaveBeenCalledTimes(1)
      expect(item.isActive()).toBe(true)

      item.reset()
      expect(managerGetter).toHaveBeenCalledTimes(2)
      expect(item.isActive()).toBe(false)

      // Repeated reset when already clean is a strict no-op without calling elementManager
      item.reset()
      expect(managerGetter).toHaveBeenCalledTimes(2)
    })

    it('should check container attachment accurately via isAttached', () => {
      const container = document.createElement('div')
      const otherContainer = document.createElement('div')
      const element = document.createElement('div')
      const item = new MotionFlipItem(element, () => createElementManager())

      expect(item.isAttached(container)).toBe(false)
      expect(item.isAttached(undefined)).toBe(false)

      container.append(element)
      expect(item.isAttached(container)).toBe(true)
      expect(item.isAttached(otherContainer)).toBe(false)

      element.remove()
      expect(item.isAttached(container)).toBe(false)
    })

    it('should match only the exact wrapped HTML element across HTMLElement, EventTarget, null, and undefined', () => {
      const element = document.createElement('div')
      const otherElement = document.createElement('div')
      const eventTarget = new EventTarget()
      const item = new MotionFlipItem(element, () => createElementManager())

      expect(item.isElement(element)).toBe(true)
      expect(item.isElement(otherElement)).toBe(false)
      expect(item.isElement(eventTarget)).toBe(false)
      expect(item.isElement(document)).toBe(false)
      expect(item.isElement(null)).toBe(false)
      expect(item.isElement(undefined)).toBe(false)
    })

    it('should return current bounding rectangle from getRectangle', () => {
      const element = document.createElement('div')
      const expectedRect = createRect(12, 34, 250, 90)
      const getRectSpy = vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(expectedRect)
      const item = new MotionFlipItem(element, () => createElementManager())

      expect(item.getRectangle()).toBe(expectedRect)
      expect(getRectSpy).toHaveBeenCalledTimes(1)
    })

    it('should execute full initOriginalSize -> update -> reset lifecycle while preserving unrelated styles and classes', () => {
      const element = document.createElement('div')
      element.classList.add('card-item', 'is-visible')
      element.style.setProperty('opacity', '0.9')
      element.style.setProperty('--custom-token', '42')

      const getRectSpy = vi.spyOn(element, 'getBoundingClientRect')
        .mockReturnValueOnce(createRect(100, 50, 200, 80))
        .mockReturnValueOnce(createRect(140, 20, 180, 120))

      const item = new MotionFlipItem(element, () => createElementManager())

      expect(item.initOriginalSize()).toBe(item)
      expect(item.update()).toBe(item)

      expect(getRectSpy).toHaveBeenCalledTimes(2)
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('-40px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-left')).toBe('30px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-width')).toBe('180px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-width-to')).toBe('200px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-height')).toBe('120px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-height-to')).toBe('80px')
      expect(element.classList.contains('d1-motionFlip__item')).toBe(true)

      expect(item.reset()).toBe(item)

      expect(element.classList.contains('d1-motionFlip__item')).toBe(false)
      expect(element.classList.contains('card-item')).toBe(true)
      expect(element.classList.contains('is-visible')).toBe(true)
      expect(element.style.getPropertyValue('opacity')).toBe('0.9')
      expect(element.style.getPropertyValue('--custom-token')).toBe('42')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-left')).toBe('')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-width')).toBe('')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-width-to')).toBe('')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-height')).toBe('')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-height-to')).toBe('')
    })

    it('should accept pre-calculated DOMRect or MotionFlipElementSizeRect in update without re-reading DOM', () => {
      const element = document.createElement('div')
      const getRectSpy = vi.spyOn(element, 'getBoundingClientRect')
        .mockReturnValueOnce(createRect(10, 20, 100, 50))

      const item = new MotionFlipItem(element, () => createElementManager('custom.flip'))
      item.initOriginalSize()

      const lightweightRect: MotionFlipElementSizeRect = {
        top: 30,
        left: 5,
        width: 150,
        height: 75
      }
      item.update(lightweightRect)

      expect(getRectSpy).toHaveBeenCalledTimes(1)
      expect(element.style.getPropertyValue('--custom-flip-sys-top')).toBe('-20px')
      expect(element.style.getPropertyValue('--custom-flip-sys-left')).toBe('15px')
      expect(element.style.getPropertyValue('--custom-flip-sys-width')).toBe('150px')
      expect(element.style.getPropertyValue('--custom-flip-sys-width-to')).toBe('100px')
      expect(element.style.getPropertyValue('--custom-flip-sys-height')).toBe('75px')
      expect(element.style.getPropertyValue('--custom-flip-sys-height-to')).toBe('50px')
      expect(element.classList.contains('custom-flip__item')).toBe(true)

      // Updating back to the identical original geometry resets and skips stationary DOM writes
      item.update(createRect(10, 20, 100, 50))
      expect(getRectSpy).toHaveBeenCalledTimes(1)
      expect(item.isActive()).toBe(false)
      expect(element.classList.contains('custom-flip__item')).toBe(false)
      expect(element.style.getPropertyValue('--custom-flip-sys-top')).toBe('')
    })

    it('should skip applying styles and item sub-class when position and size deltas are below subpixel threshold', () => {
      const element = document.createElement('div')
      const manager = createElementManager('d1.motionFlip')
      const managerGetter = vi.fn(() => manager)
      const setPropertySpy = vi.spyOn(element.style, 'setProperty')

      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(createRect(10, 20, 100, 50))

      const item = new MotionFlipItem(element, managerGetter)
      item.initOriginalSize({ top: 0, left: 0 })

      // Subpixel difference < 0.5px on laid-out elements -> stationary, zero DOM writes
      item.update({ top: 10.2, left: 19.8, width: 100.1, height: 49.9 })

      expect(item.isActive()).toBe(false)
      expect(managerGetter).not.toHaveBeenCalled()
      expect(setPropertySpy).not.toHaveBeenCalled()
      expect(element.classList.contains('d1-motionFlip__item')).toBe(false)

      // Zero-size fallback (e.g. jsdom without layout engine) still applies FLIP state
      const zeroElement = document.createElement('div')
      const zeroItem = new MotionFlipItem(zeroElement, () => manager)
      zeroItem.initOriginalSize({ top: 0, left: 0 }).update({ top: 0, left: 0, width: 0, height: 0 })
      expect(zeroItem.isActive()).toBe(true)
      expect(zeroElement.classList.contains('d1-motionFlip__item')).toBe(true)
    })

    it.each([
      ['top', { top: 10.49, left: 20, width: 100, height: 50 }, { top: 10.5, left: 20, width: 100, height: 50 }],
      ['left', { top: 10, left: 20.49, width: 100, height: 50 }, { top: 10, left: 20.5, width: 100, height: 50 }],
      ['width', { top: 10, left: 20, width: 100.49, height: 50 }, { top: 10, left: 20, width: 100.5, height: 50 }],
      ['height', { top: 10, left: 20, width: 100, height: 50.49 }, { top: 10, left: 20, width: 100, height: 50.5 }]
    ])('should distinguish 0.49px (stationary) from exact 0.5px threshold on %s axis', (_axis, belowThreshold, atThreshold) => {
      const element = document.createElement('div')
      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(createRect(10, 20, 100, 50))
      const item = new MotionFlipItem(element, () => createElementManager('d1.motionFlip'))

      item.initOriginalSize({ top: 0, left: 0 })
      item.update(belowThreshold)
      expect(item.isActive()).toBe(false)

      item.update(atThreshold)
      expect(item.isActive()).toBe(true)
      expect(element.classList.contains('d1-motionFlip__item')).toBe(true)
    })

    it('should preserve exact method return types', () => {
      const element = document.createElement('div')
      const item = new MotionFlipItem(element, () => createElementManager())

      expectTypeOf(item.isActive()).toEqualTypeOf<boolean>()
      expectTypeOf(item.isAttached()).toEqualTypeOf<boolean>()
      expectTypeOf(item.isElement(element)).toEqualTypeOf<boolean>()
      expectTypeOf(item.getRectangle()).toEqualTypeOf<DOMRect>()
      expectTypeOf(item.getRelativeRectangle()).toEqualTypeOf<MotionFlipElementSizeRect>()
      expectTypeOf(item.update()).toEqualTypeOf<MotionFlipItem>()
      expectTypeOf(item.reset()).toEqualTypeOf<MotionFlipItem>()
      expectTypeOf(item.initOriginalSize()).toEqualTypeOf<MotionFlipItem>()
    })

    it('should remain invariant to page, ancestor, and container scrolling between initOriginalSize and update', () => {
      const container = document.createElement('div')
      const element = document.createElement('div')
      container.append(element)

      let scrollY = 0
      let containerScrollTop = 0
      let itemLayoutTop = 0

      vi.spyOn(container, 'getBoundingClientRect').mockImplementation(() => createRect(1200 - scrollY, 40, 400, 300))
      Object.defineProperty(container, 'scrollTop', {
        get: () => containerScrollTop,
        configurable: true
      })
      vi.spyOn(element, 'getBoundingClientRect').mockImplementation(() => (
        createRect(1200 - scrollY - containerScrollTop + itemLayoutTop, 40, 120, 50)
      ))

      const manager = new MotionFlipElement(ref<HTMLElement | undefined>(container), new DesignName('d1.motionFlip'))
      const item = new MotionFlipItem(element, () => manager)

      item.initOriginalSize()

      // Simulate scrolling page down 1500px AND container scrolling down 200px while item moves down 60px
      scrollY = 1500
      containerScrollTop = 200
      itemLayoutTop = 60

      item.update()

      expect(element.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('-60px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-left')).toBe('0px')
    })
  })

  describe('Boundary values, zero/negative/subpixel coordinates, and idempotency', () => {
    it('should safely no-op update when called before initOriginalSize', () => {
      const element = document.createElement('div')
      const getRectSpy = vi.spyOn(element, 'getBoundingClientRect')
      const item = new MotionFlipItem(element, () => createElementManager())

      expect(item.update()).toBe(item)
      expect(getRectSpy).not.toHaveBeenCalled()
      expect(element.classList.contains('d1-motionFlip__item')).toBe(false)
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('')
    })

    it('should handle zero, negative, and subpixel floating-point coordinates without falsy traps', () => {
      const element = document.createElement('div')
      vi.spyOn(element, 'getBoundingClientRect')
        .mockReturnValueOnce(createRect(0, 10.5, 0, 80.25))
        .mockReturnValueOnce(createRect(0, 25.25, 0, 0))

      const item = new MotionFlipItem(element, () => createElementManager())
      item.initOriginalSize().update()

      expect(element.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('0px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-left')).toBe('-14.75px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-width')).toBe('0px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-width-to')).toBe('0px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-height')).toBe('0px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-height-to')).toBe('80.25px')
      expect(element.classList.contains('d1-motionFlip__item')).toBe(true)
    })

    it('should snapshot original rectangle values by copy and support re-initialization', () => {
      const element = document.createElement('div')
      const mutableRect = createRect(10, 20, 100, 50)
      const getRectSpy = vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(mutableRect)

      const item = new MotionFlipItem(element, () => createElementManager())
      item.initOriginalSize()

      // Mutate the original DOMRect object returned earlier to verify defensive value copy
      ;(mutableRect as { top: number }).top = 999
      item.update({ top: 10, left: 20, width: 100, height: 50 })
      expect(item.isActive()).toBe(false)
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('')

      getRectSpy.mockReturnValueOnce(createRect(200, 300, 400, 150))
      item.initOriginalSize()
      item.update({ top: 150, left: 250, width: 400, height: 150 })
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('50px')
      expect(element.style.getPropertyValue('--d1-motionFlip-sys-left')).toBe('50px')
    })

    it('should be idempotent on repeated reset calls including before initialization', () => {
      const element = document.createElement('div')
      const item = new MotionFlipItem(element, () => createElementManager())

      expect(item.reset()).toBe(item)
      expect(item.reset()).toBe(item)
      expect(element.classList.length).toBe(0)
    })
  })

  describe('Instance isolation', () => {
    it('should isolate rectangles, styles, and classes between independent item instances', () => {
      const elementA = document.createElement('div')
      const elementB = document.createElement('div')

      vi.spyOn(elementA, 'getBoundingClientRect').mockReturnValue(createRect(0, 0, 100, 40))
      vi.spyOn(elementB, 'getBoundingClientRect').mockReturnValue(createRect(50, 60, 200, 80))

      const itemA = new MotionFlipItem(elementA, () => createElementManager('d1.motionFlip'))
      const itemB = new MotionFlipItem(elementB, () => createElementManager('d2.gridFlip'))

      itemA.initOriginalSize().update({ top: 20, left: 10, width: 120, height: 40 })
      itemB.initOriginalSize().update({ top: 10, left: 30, width: 180, height: 90 })

      expect(elementA.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('-20px')
      expect(elementA.classList.contains('d1-motionFlip__item')).toBe(true)
      expect(elementB.style.getPropertyValue('--d2-gridFlip-sys-top')).toBe('40px')
      expect(elementB.classList.contains('d2-gridFlip__item')).toBe(true)

      itemA.reset()
      expect(elementA.classList.contains('d1-motionFlip__item')).toBe(false)
      expect(elementB.classList.contains('d2-gridFlip__item')).toBe(true)
      expect(elementB.style.getPropertyValue('--d2-gridFlip-sys-top')).toBe('40px')
    })
  })
})
