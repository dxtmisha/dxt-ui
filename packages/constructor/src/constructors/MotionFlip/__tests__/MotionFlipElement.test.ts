// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import type { MotionFlipElementOrigin, MotionFlipStyleProperties } from '../basicTypes'
import { MotionFlipElement } from '../MotionFlipElement'

describe('MotionFlipElement', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Lifecycle)', () => {
    it('should report disabled state and undefined element before mount while resolving base class name', () => {
      const element = ref<HTMLElement | undefined>(undefined)
      const naming = new DesignName('d1.motionFlip')
      const manager = new MotionFlipElement(element, naming)

      expect(manager.isEnable()).toBe(false)
      expect(manager.hasSizeChanged()).toBe(false)
      expect(manager.getElement()).toBeUndefined()
      expect(manager.getOrigin()).toBeUndefined()
      expect(manager.getOrigin()).toBeUndefined()
      expect(manager.getClassName()).toBe('d1-motionFlip')
    })

    it('should track mounted, replaced, and unmounted DOM element states reactively', () => {
      const firstNode = document.createElement('div')
      const secondNode = document.createElement('section')
      const element = ref<HTMLElement | undefined>(firstNode)
      const manager = new MotionFlipElement(element, new DesignName('custom.flip'))

      expect(manager.isEnable()).toBe(true)
      expect(manager.getElement()).toBe(firstNode)
      expect(manager.getClassName()).toBe('custom-flip')

      element.value = secondNode
      expect(manager.isEnable()).toBe(true)
      expect(manager.getElement()).toBe(secondNode)

      element.value = undefined
      expect(manager.isEnable()).toBe(false)
      expect(manager.hasSizeChanged()).toBe(false)
      expect(manager.getElement()).toBeUndefined()
      expect(manager.getOrigin()).toBeUndefined()
    })

    it('should transition through freeze -> go -> resetStatus lifecycle and support repeated cycles', () => {
      const node = document.createElement('div')
      node.classList.add('d1-motionFlip', 'custom-wrapper')

      const element = ref<HTMLElement | undefined>(node)
      const manager = new MotionFlipElement(element, new DesignName('d1.motionFlip'))

      manager.addClassFreeze()
      expect(node.classList.contains('d1-motionFlip--freeze')).toBe(true)
      expect(node.classList.contains('d1-motionFlip--go')).toBe(false)
      expect(node.classList.contains('custom-wrapper')).toBe(true)

      manager.addClassGo()
      expect(node.classList.contains('d1-motionFlip--freeze')).toBe(true)
      expect(node.classList.contains('d1-motionFlip--go')).toBe(true)

      manager.resetStatus()
      expect(node.classList.contains('d1-motionFlip--freeze')).toBe(false)
      expect(node.classList.contains('d1-motionFlip--go')).toBe(false)
      expect(node.classList.contains('d1-motionFlip')).toBe(true)
      expect(node.classList.contains('custom-wrapper')).toBe(true)

      manager.addClassFreeze()
      expect(node.classList.contains('d1-motionFlip--freeze')).toBe(true)
      manager.resetStatus()
      expect(node.classList.contains('d1-motionFlip--freeze')).toBe(false)
    })

    it('should preserve exact method return types', () => {
      const element = ref<HTMLElement | undefined>(undefined)
      const manager = new MotionFlipElement(element, new DesignName('d1.motionFlip'))

      expectTypeOf(manager.isEnable()).toEqualTypeOf<boolean>()
      expectTypeOf(manager.hasSizeChanged()).toEqualTypeOf<boolean>()
      expectTypeOf(manager.getClassEnter()).toEqualTypeOf<string>()
      expectTypeOf(manager.getClassItem()).toEqualTypeOf<string>()
      expectTypeOf(manager.getClassName()).toEqualTypeOf<string>()
      expectTypeOf(manager.getElement()).toEqualTypeOf<HTMLElement | undefined>()
      expectTypeOf(manager.getOrigin()).toEqualTypeOf<MotionFlipElementOrigin | undefined>()
      expectTypeOf(manager.getStyleProperties()).toEqualTypeOf<MotionFlipStyleProperties>()
      expectTypeOf(manager.addClassFreeze()).toEqualTypeOf<void>()
      expectTypeOf(manager.addClassGo()).toEqualTypeOf<void>()
      expectTypeOf(manager.resetStatus()).toEqualTypeOf<void>()
    })

    it('should cache BEM class names and CSS custom property names across repeated lookups', () => {
      const node = document.createElement('div')
      const naming = new DesignName('d1.motionFlip')
      const statusSpy = vi.spyOn(naming, 'getStatusClass')
      const subClassSpy = vi.spyOn(naming, 'getSubClass')
      const styleSpy = vi.spyOn(naming, 'getStyle')
      const nameSpy = vi.spyOn(naming, 'getName')
      const manager = new MotionFlipElement(ref<HTMLElement | undefined>(node), naming)

      expect(manager.getClassEnter()).toBe('d1-motionFlip--enter')
      expect(manager.getClassItem()).toBe('d1-motionFlip__item')

      const firstProperties = manager.getStyleProperties()
      expect(firstProperties).toEqual({
        top: '--d1-motionFlip-sys-top',
        left: '--d1-motionFlip-sys-left',
        width: '--d1-motionFlip-sys-width',
        widthTo: '--d1-motionFlip-sys-width-to',
        height: '--d1-motionFlip-sys-height',
        heightTo: '--d1-motionFlip-sys-height-to'
      })

      manager.addClassFreeze()
      manager.addClassGo()
      manager.resetStatus()

      // Each status class (enter, freeze, go), sub-class (item), and style property is resolved via naming only once
      expect(statusSpy).toHaveBeenCalledTimes(3)
      expect(subClassSpy).toHaveBeenCalledTimes(1)
      expect(styleSpy).toHaveBeenCalledTimes(6)

      // Repeated lookups and status toggles reuse cached strings with zero additional naming calls
      statusSpy.mockClear()
      subClassSpy.mockClear()
      styleSpy.mockClear()
      nameSpy.mockClear()

      expect(manager.getClassEnter()).toBe('d1-motionFlip--enter')
      expect(manager.getClassItem()).toBe('d1-motionFlip__item')
      expect(manager.getStyleProperties()).toBe(firstProperties)
      manager.addClassFreeze()
      manager.addClassGo()
      manager.resetStatus()

      expect(statusSpy).not.toHaveBeenCalled()
      expect(subClassSpy).not.toHaveBeenCalled()
      expect(styleSpy).not.toHaveBeenCalled()
      expect(nameSpy).not.toHaveBeenCalled()
    })

    it('should detect real container dimension changes while skipping unchanged initial mount measurements', () => {
      const node = document.createElement('div')
      let width = 1280
      let height = 100

      vi.spyOn(node, 'getBoundingClientRect').mockImplementation(() => ({
        top: 0,
        left: 0,
        width,
        height,
        right: width,
        bottom: height,
        x: 0,
        y: 0,
        toJSON: () => ({})
      }))

      const element = ref<HTMLElement | undefined>(undefined)
      const manager = new MotionFlipElement(element, new DesignName('d1.motionFlip'))

      // Without element -> false
      expect(manager.hasSizeChanged()).toBe(false)

      // Mounted element without prior getOrigin snapshot -> true
      element.value = node
      expect(manager.hasSizeChanged()).toBe(true)

      // Unchanged dimensions after recording snapshot -> false
      expect(manager.hasSizeChanged()).toBe(false)

      // Subpixel jitter < 0.5px -> false
      width = 1280.49
      height = 100.49
      expect(manager.hasSizeChanged()).toBe(false)

      // Exact 0.5px threshold on width -> true
      width = 1280.99
      expect(manager.hasSizeChanged()).toBe(true)
      expect(manager.hasSizeChanged()).toBe(false)

      // Exact 0.5px threshold on height while width is unchanged -> true
      height = 100.99
      expect(manager.hasSizeChanged()).toBe(true)
      expect(manager.hasSizeChanged()).toBe(false)

      // Real resize >= 0.5px -> true
      width = 375
      expect(manager.hasSizeChanged()).toBe(true)
      expect(manager.hasSizeChanged()).toBe(false)

      // Initial 0x0 snapshot (e.g. display: none) transitions to visible -> true
      width = 0
      height = 0
      manager.getOrigin()
      width = 600
      height = 120
      expect(manager.hasSizeChanged()).toBe(true)
    })

    it('should return scroll-adjusted container origin from getOrigin including zero and negative RTL scroll offsets', () => {
      const node = document.createElement('div')
      let rectangleTop = 320
      let rectangleLeft = 48

      vi.spyOn(node, 'getBoundingClientRect').mockImplementation(() => ({
        top: rectangleTop,
        left: rectangleLeft,
        width: 400,
        height: 200,
        right: rectangleLeft + 400,
        bottom: rectangleTop + 200,
        x: rectangleLeft,
        y: rectangleTop,
        toJSON: () => ({})
      }))
      Object.defineProperty(node, 'scrollTop', { value: 120, writable: true, configurable: true })
      Object.defineProperty(node, 'scrollLeft', { value: 16, writable: true, configurable: true })

      const manager = new MotionFlipElement(ref<HTMLElement | undefined>(node), new DesignName('d1.motionFlip'))

      expect(manager.getOrigin()).toEqual({
        top: 200,
        left: 32
      })

      // Zero coordinates and zero scroll offsets
      rectangleTop = 0
      rectangleLeft = 0
      node.scrollTop = 0
      node.scrollLeft = 0
      expect(manager.getOrigin()).toEqual({
        top: 0,
        left: 0
      })

      // Negative RTL scrollLeft offset
      rectangleTop = 10
      rectangleLeft = 20
      node.scrollLeft = -60
      expect(manager.getOrigin()).toEqual({
        top: 10,
        left: 80
      })
    })
  })

  describe('Boundary values, nullish unmount state, and idempotency', () => {
    it('should normalize runtime null template ref values on unmount to undefined', () => {
      const node = document.createElement('div')
      const element = ref<HTMLElement | undefined>(node)
      const naming = new DesignName('d1.motionFlip')
      const statusSpy = vi.spyOn(naming, 'getStatusClass')
      const manager = new MotionFlipElement(element, naming)

      // Vue template refs assign null at runtime when the host element unmounts
      ;(element as { value: HTMLElement | null | undefined }).value = null

      expect(manager.isEnable()).toBe(false)
      expect(manager.hasSizeChanged()).toBe(false)
      expect(manager.getElement()).toBeUndefined()
      expect(manager.getOrigin()).toBeUndefined()
      expect(() => {
        manager.addClassFreeze()
        manager.addClassGo()
        manager.resetStatus()
      }).not.toThrow()
      expect(statusSpy).not.toHaveBeenCalled()
    })

    it('should safely no-op class mutations and avoid naming lookups when element ref is undefined', () => {
      const element = ref<HTMLElement | undefined>(undefined)
      const naming = new DesignName('d1.motionFlip')
      const statusSpy = vi.spyOn(naming, 'getStatusClass')
      const manager = new MotionFlipElement(element, naming)

      expect(() => {
        manager.addClassFreeze()
        manager.addClassGo()
        manager.resetStatus()
      }).not.toThrow()
      expect(statusSpy).not.toHaveBeenCalled()
    })

    it('should be idempotent on repeated add and partial reset calls', () => {
      const node = document.createElement('div')
      const element = ref<HTMLElement | undefined>(node)
      const manager = new MotionFlipElement(element, new DesignName('d1.motionFlip'))

      manager.resetStatus()
      expect(node.classList.length).toBe(0)

      manager.addClassFreeze()
      manager.addClassFreeze()
      expect(Array.from(node.classList)).toEqual(['d1-motionFlip--freeze'])

      manager.resetStatus()
      expect(node.classList.length).toBe(0)

      manager.addClassGo()
      manager.addClassGo()
      expect(Array.from(node.classList)).toEqual(['d1-motionFlip--go'])

      manager.resetStatus()
      manager.resetStatus()
      expect(node.classList.length).toBe(0)
    })
  })

  describe('Instance isolation and SSR safety', () => {
    it('should isolate DOM class mutations and naming between independent instances', () => {
      const nodeA = document.createElement('div')
      const nodeB = document.createElement('div')
      const managerA = new MotionFlipElement(ref<HTMLElement | undefined>(nodeA), new DesignName('d1.motionFlip'))
      const managerB = new MotionFlipElement(ref<HTMLElement | undefined>(nodeB), new DesignName('d2.cardFlip'))

      managerA.addClassFreeze()
      managerB.addClassGo()

      expect(nodeA.classList.contains('d1-motionFlip--freeze')).toBe(true)
      expect(nodeA.classList.contains('d2-cardFlip--go')).toBe(false)
      expect(nodeB.classList.contains('d2-cardFlip--go')).toBe(true)
      expect(nodeB.classList.contains('d1-motionFlip--freeze')).toBe(false)

      managerA.resetStatus()
      expect(nodeA.classList.length).toBe(0)
      expect(nodeB.classList.contains('d2-cardFlip--go')).toBe(true)
    })

    it('should operate safely without browser globals when element is absent (SSR state)', () => {
      const element = ref<HTMLElement | undefined>(undefined)
      const manager = new MotionFlipElement(element, new DesignName('d1.motionFlip'))

      expect(manager.isEnable()).toBe(false)
      expect(manager.hasSizeChanged()).toBe(false)
      expect(manager.getElement()).toBeUndefined()
      expect(manager.getOrigin()).toBeUndefined()
      expect(manager.getOrigin()).toBeUndefined()
      expect(manager.getClassName()).toBe('d1-motionFlip')
      expect(() => {
        manager.addClassFreeze()
        manager.addClassGo()
        manager.resetStatus()
      }).not.toThrow()
    })
  })
})
