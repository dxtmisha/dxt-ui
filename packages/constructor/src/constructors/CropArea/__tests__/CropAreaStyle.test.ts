// @vitest-environment jsdom
import { describe, expect, expectTypeOf, it } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { CropAreaStyle } from '../CropAreaStyle'

describe('CropAreaStyle', () => {
  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should return the current element via getElement and apply CSS variables on set', () => {
      const element = document.createElement('div')
      const elementRef = ref<HTMLElement | undefined>(element)
      const style = new CropAreaStyle(elementRef, new DesignName('d1.crop-area'))

      expect(style.getElement()).toBe(element)

      style.set([10, 20, 30, 40])

      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-top')).toBe('10%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-right')).toBe('20%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-bottom')).toBe('30%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-left')).toBe('40%')
    })

    it('should overwrite previously applied CSS variables on subsequent set calls', () => {
      const element = document.createElement('div')
      const elementRef = ref<HTMLElement | undefined>(element)
      const style = new CropAreaStyle(elementRef, new DesignName('d1.crop-area'))

      style.set([5, 10, 15, 20])
      style.set([25, 30, 35, 40])

      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-top')).toBe('25%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-right')).toBe('30%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-bottom')).toBe('35%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-left')).toBe('40%')
    })

    it('should accept readonly as-const coordinator tuples and preserve strict method types', () => {
      const element = document.createElement('div')
      const elementRef = ref<HTMLElement | undefined>(element)
      const style = new CropAreaStyle(elementRef, new DesignName('d1.crop-area'))
      const readonlyCoordinator = [12, 24, 36, 48] as const

      expectTypeOf(style.getElement()).toEqualTypeOf<HTMLElement | undefined>()
      expectTypeOf(style.set(readonlyCoordinator)).toEqualTypeOf<void>()

      style.set(readonlyCoordinator)

      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-top')).toBe('12%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-right')).toBe('24%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-bottom')).toBe('36%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-left')).toBe('48%')
    })
  })

  describe('Boundary values and numeric precision', () => {
    it('should support zero, -0, 100, and fractional percentage coordinates', () => {
      const element = document.createElement('div')
      const elementRef = ref<HTMLElement | undefined>(element)
      const style = new CropAreaStyle(elementRef, new DesignName('d1.cropArea'))

      style.set([-0, 12.5, 100, 37.8])

      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-top')).toBe('0%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-right')).toBe('12.5%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-bottom')).toBe('100%')
      expect(element.style.getPropertyValue('--d1-cropArea-sys-crop-left')).toBe('37.8%')
    })
  })

  describe('Lifecycle, unmount safety, and instance isolation', () => {
    it('should safely no-op when element is not mounted (including SSR unmounted ref)', () => {
      const elementRef = ref<HTMLElement | undefined>(undefined)
      const style = new CropAreaStyle(elementRef, new DesignName('d1.crop-area'))

      expect(style.getElement()).toBeUndefined()
      expect(() => style.set([10, 20, 30, 40])).not.toThrow()
    })

    it('should reflect reactive element ref mount and unmount transitions', () => {
      const elementRef = ref<HTMLElement | undefined>(undefined)
      const style = new CropAreaStyle(elementRef, new DesignName('d1.crop-area'))

      expect(style.getElement()).toBeUndefined()

      const mounted = document.createElement('div')
      elementRef.value = mounted
      style.set([5, 15, 25, 35])

      expect(style.getElement()).toBe(mounted)
      expect(mounted.style.getPropertyValue('--d1-cropArea-sys-crop-top')).toBe('5%')
      expect(mounted.style.getPropertyValue('--d1-cropArea-sys-crop-left')).toBe('35%')

      elementRef.value = undefined
      expect(style.getElement()).toBeUndefined()
      expect(() => style.set([1, 2, 3, 4])).not.toThrow()
      expect(mounted.style.getPropertyValue('--d1-cropArea-sys-crop-top')).toBe('5%')
    })

    it('should isolate CSS property names and DOM updates across independent instances', () => {
      const elementPrimary = document.createElement('div')
      const elementSecondary = document.createElement('div')
      const stylePrimary = new CropAreaStyle(
        ref<HTMLElement | undefined>(elementPrimary),
        new DesignName('d1.crop-area')
      )
      const styleSecondary = new CropAreaStyle(
        ref<HTMLElement | undefined>(elementSecondary),
        new DesignName('m2.crop-area')
      )

      stylePrimary.set([10, 10, 10, 10])
      styleSecondary.set([20, 20, 20, 20])

      expect(elementPrimary.style.getPropertyValue('--d1-cropArea-sys-crop-top')).toBe('10%')
      expect(elementPrimary.style.getPropertyValue('--m2-cropArea-sys-crop-top')).toBe('')
      expect(elementSecondary.style.getPropertyValue('--m2-cropArea-sys-crop-top')).toBe('20%')
      expect(elementSecondary.style.getPropertyValue('--d1-cropArea-sys-crop-top')).toBe('')
    })
  })
})
