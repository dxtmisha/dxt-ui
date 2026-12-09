// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import type { MotionFlipElementOrigin } from '../basicTypes'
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
      expect(manager.getElement()).toBeUndefined()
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
      expect(manager.getElement()).toBeUndefined()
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
      expectTypeOf(manager.getClassName()).toEqualTypeOf<string>()
      expectTypeOf(manager.getElement()).toEqualTypeOf<HTMLElement | undefined>()
      expectTypeOf(manager.getOrigin()).toEqualTypeOf<MotionFlipElementOrigin | undefined>()
      expectTypeOf(manager.addClassFreeze()).toEqualTypeOf<void>()
      expectTypeOf(manager.addClassGo()).toEqualTypeOf<void>()
      expectTypeOf(manager.resetStatus()).toEqualTypeOf<void>()
    })

    it('should return scroll-adjusted container origin from getOrigin', () => {
      const node = document.createElement('div')
      vi.spyOn(node, 'getBoundingClientRect').mockReturnValue({
        top: 320,
        left: 48,
        width: 400,
        height: 200,
        right: 448,
        bottom: 520,
        x: 48,
        y: 320,
        toJSON: () => ({})
      })
      Object.defineProperty(node, 'scrollTop', { value: 120, configurable: true })
      Object.defineProperty(node, 'scrollLeft', { value: 16, configurable: true })

      const manager = new MotionFlipElement(ref<HTMLElement | undefined>(node), new DesignName('d1.motionFlip'))

      expect(manager.getOrigin()).toEqual({
        top: 200,
        left: 32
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
      expect(manager.getElement()).toBeUndefined()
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
      expect(manager.getElement()).toBeUndefined()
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
