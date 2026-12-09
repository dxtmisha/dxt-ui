// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { MotionAxisSelected } from '../MotionAxisSelected'
import { MotionAxisStyles } from '../MotionAxisStyles'

function createRect(
  top: number,
  left: number,
  width: number,
  height: number
): DOMRect {
  return {
    top,
    left,
    width,
    height,
    right: left + width,
    bottom: top + height,
    x: left,
    y: top,
    toJSON: () => ({})
  }
}

describe('MotionAxisStyles', () => {
  const naming = new DesignName('base.class')

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should lazily resolve selected getter only when addNext() is called', () => {
      const selected = new MotionAxisSelected({ selected: 'slide-1' })
      const selectedGetter = vi.fn(() => selected)
      const container = document.createElement('div')

      const styles = new MotionAxisStyles(ref(container), naming, selectedGetter)
      expect(selectedGetter).not.toHaveBeenCalled()

      const slideElement = document.createElement('div')
      slideElement.setAttribute('data-key', 'slide-1')
      container.appendChild(slideElement)

      vi.spyOn(slideElement, 'getBoundingClientRect').mockReturnValue(createRect(0, 0, 100, 240))

      styles.addNext()
      expect(selectedGetter).toHaveBeenCalledTimes(1)
      expect(container.style.getPropertyValue('--base-class-sys-next-height')).toBe('240px')
    })

    it('should compute and apply position/size CSS variables on add() and clear on remove()', () => {
      const container = document.createElement('div')
      const slideElement = document.createElement('div')
      slideElement.setAttribute('data-key', 'slide-1')
      container.appendChild(slideElement)

      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(10, 20, 300, 200))
      vi.spyOn(slideElement, 'getBoundingClientRect').mockReturnValue(createRect(25, 55, 150, 80))

      const selected = new MotionAxisSelected({ selected: 'slide-1' })
      const styles = new MotionAxisStyles(ref(container), naming, () => selected)

      styles.add('slide-1')
      expect(container.style.getPropertyValue('--base-class-sys-top')).toBe('15px')
      expect(container.style.getPropertyValue('--base-class-sys-left')).toBe('35px')
      expect(container.style.getPropertyValue('--base-class-sys-width')).toBe('150px')
      expect(container.style.getPropertyValue('--base-class-sys-height')).toBe('80px')

      styles.addNext()
      expect(container.style.getPropertyValue('--base-class-sys-next-height')).toBe('80px')

      styles.remove()
      expect(container.style.getPropertyValue('--base-class-sys-top')).toBe('')
      expect(container.style.getPropertyValue('--base-class-sys-left')).toBe('')
      expect(container.style.getPropertyValue('--base-class-sys-width')).toBe('')
      expect(container.style.getPropertyValue('--base-class-sys-height')).toBe('')
      expect(container.style.getPropertyValue('--base-class-sys-next-height')).toBe('')
    })

    it('should cache CSS custom property names in constructor without calling naming.getStyle() repeatedly', () => {
      const localNaming = new DesignName('cached.axis')
      const getStyleSpy = vi.spyOn(localNaming, 'getStyle')
      const container = document.createElement('div')
      const slideElement = document.createElement('div')
      slideElement.setAttribute('data-key', 'a')
      container.appendChild(slideElement)

      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(0, 0, 200, 100))
      vi.spyOn(slideElement, 'getBoundingClientRect').mockReturnValue(createRect(5, 10, 180, 90))

      const selected = new MotionAxisSelected({ selected: 'a' })
      const styles = new MotionAxisStyles(ref(container), localNaming, () => selected)

      expect(getStyleSpy).toHaveBeenCalledTimes(5)

      styles.add('a')
      styles.addNext()
      styles.remove()

      expect(getStyleSpy).toHaveBeenCalledTimes(5)
    })

    it('should preserve exact TypeScript method contracts', () => {
      const selected = new MotionAxisSelected({})
      const styles = new MotionAxisStyles(ref(undefined), naming, () => selected)

      expectTypeOf(styles.add).toEqualTypeOf<(slide?: string) => void>()
      expectTypeOf(styles.addNext).toEqualTypeOf<() => void>()
      expectTypeOf(styles.remove).toEqualTypeOf<() => void>()
    })
  })

  describe('Nested MotionAxis isolation and RTL inline-start calculation', () => {
    it('should measure only direct child slides and ignore nested [data-key] descendants', () => {
      const outerContainer = document.createElement('div')
      const outerFirstSlide = document.createElement('div')
      outerFirstSlide.setAttribute('data-key', 'slide-1')

      const nestedAxis = document.createElement('div')
      const nestedDuplicateSlide = document.createElement('div')
      nestedDuplicateSlide.setAttribute('data-key', 'slide-2')
      nestedAxis.appendChild(nestedDuplicateSlide)
      outerFirstSlide.appendChild(nestedAxis)

      const outerSecondSlide = document.createElement('div')
      outerSecondSlide.setAttribute('data-key', 'slide-2')

      outerContainer.append(outerFirstSlide, outerSecondSlide)

      vi.spyOn(outerContainer, 'getBoundingClientRect').mockReturnValue(createRect(0, 0, 400, 300))
      vi.spyOn(nestedDuplicateSlide, 'getBoundingClientRect').mockReturnValue(createRect(120, 40, 80, 40))
      vi.spyOn(outerSecondSlide, 'getBoundingClientRect').mockReturnValue(createRect(10, 0, 400, 320))

      const selected = new MotionAxisSelected({ selected: 'slide-2' })
      const styles = new MotionAxisStyles(ref(outerContainer), naming, () => selected)

      styles.add('slide-2')
      expect(outerContainer.style.getPropertyValue('--base-class-sys-top')).toBe('10px')
      expect(outerContainer.style.getPropertyValue('--base-class-sys-left')).toBe('0px')
      expect(outerContainer.style.getPropertyValue('--base-class-sys-width')).toBe('400px')
      expect(outerContainer.style.getPropertyValue('--base-class-sys-height')).toBe('320px')

      styles.addNext()
      expect(outerContainer.style.getPropertyValue('--base-class-sys-next-height')).toBe('320px')
    })

    it('should compute inline-start offset from right edge when container direction is rtl via dir or CSS', () => {
      const rtlWrapper = document.createElement('div')
      rtlWrapper.setAttribute('dir', 'rtl')
      const container = document.createElement('div')
      const slideElement = document.createElement('div')
      slideElement.setAttribute('data-key', 'slide-rtl')
      container.appendChild(slideElement)
      rtlWrapper.appendChild(container)
      document.body.appendChild(rtlWrapper)

      try {
        // Container: left 20, right 320 (width 300). Slide: left 154, right 304 (width 150) => inline-start = 320 - 304 = 16px
        vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(10, 20, 300, 200))
        vi.spyOn(slideElement, 'getBoundingClientRect').mockReturnValue(createRect(25, 154, 150, 80))

        const selected = new MotionAxisSelected({ selected: 'slide-rtl' })
        const styles = new MotionAxisStyles(ref(container), naming, () => selected)

        styles.add('slide-rtl')
        expect(container.style.getPropertyValue('--base-class-sys-top')).toBe('15px')
        expect(container.style.getPropertyValue('--base-class-sys-left')).toBe('16px')
        expect(container.style.getPropertyValue('--base-class-sys-width')).toBe('150px')
        expect(container.style.getPropertyValue('--base-class-sys-height')).toBe('80px')

        // Nested dir="ltr" overrides ancestor dir="rtl"
        container.setAttribute('dir', 'ltr')
        styles.add('slide-rtl')
        expect(container.style.getPropertyValue('--base-class-sys-left')).toBe('134px')

        // CSS direction: rtl applies when no dir attribute is set
        rtlWrapper.removeAttribute('dir')
        container.removeAttribute('dir')
        container.style.direction = 'rtl'
        styles.add('slide-rtl')
        expect(container.style.getPropertyValue('--base-class-sys-left')).toBe('16px')
      } finally {
        rtlWrapper.remove()
      }
    })
  })

  describe('Boundary values, special characters, and layout reflow guard', () => {
    it.each([
      '',
      '0',
      'slide-"quoted"',
      'back\\slash',
      'line1\nline2',
      'bracket[0]',
      'tiếng-Việt-🚀'
    ])('should match slide key %j in add() and addNext() without selector syntax errors', (slideKey) => {
      const container = document.createElement('div')
      const slideElement = document.createElement('div')
      slideElement.setAttribute('data-key', slideKey)
      container.appendChild(slideElement)

      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(createRect(0, 0, 200, 120))
      vi.spyOn(slideElement, 'getBoundingClientRect').mockReturnValue(createRect(4, 8, 160, 96))

      const selected = new MotionAxisSelected({ selected: slideKey })
      const styles = new MotionAxisStyles(ref(container), naming, () => selected)

      expect(() => styles.add(slideKey)).not.toThrow()
      expect(container.style.getPropertyValue('--base-class-sys-top')).toBe('4px')
      expect(container.style.getPropertyValue('--base-class-sys-left')).toBe('8px')
      expect(container.style.getPropertyValue('--base-class-sys-width')).toBe('160px')
      expect(container.style.getPropertyValue('--base-class-sys-height')).toBe('96px')

      expect(() => styles.addNext()).not.toThrow()
      expect(container.style.getPropertyValue('--base-class-sys-next-height')).toBe('96px')
    })

    it('should skip container getBoundingClientRect() when target slide is absent', () => {
      const container = document.createElement('div')
      const containerRectSpy = vi.spyOn(container, 'getBoundingClientRect')
      const selected = new MotionAxisSelected({ selected: 'missing' })
      const styles = new MotionAxisStyles(ref(container), naming, () => selected)

      styles.add('missing')
      styles.addNext()

      expect(containerRectSpy).not.toHaveBeenCalled()
      expect(container.style.getPropertyValue('--base-class-sys-top')).toBe('')
      expect(container.style.getPropertyValue('--base-class-sys-next-height')).toBe('')
    })

    it('should handle undefined container, undefined slide, and undefined selected safely', () => {
      const selected = new MotionAxisSelected({})
      const styles = new MotionAxisStyles(ref(undefined), naming, () => selected)

      expect(() => styles.add('slide-1')).not.toThrow()
      expect(() => styles.add(undefined)).not.toThrow()
      expect(() => styles.addNext()).not.toThrow()
      expect(() => styles.remove()).not.toThrow()
    })

    it('should prefer transform-independent offset geometry over getBoundingClientRect when offsetParent is container (LTR and RTL)', () => {
      const container = document.createElement('div')
      const slide = document.createElement('div')
      slide.setAttribute('data-key', 'slide-transformed')
      container.appendChild(slide)

      Object.defineProperty(container, 'clientWidth', { configurable: true, value: 732 })
      Object.defineProperty(slide, 'offsetParent', { configurable: true, value: container })
      Object.defineProperty(slide, 'offsetTop', { configurable: true, value: 4 })
      Object.defineProperty(slide, 'offsetLeft', { configurable: true, value: 12 })
      Object.defineProperty(slide, 'offsetWidth', { configurable: true, value: 700 })
      Object.defineProperty(slide, 'offsetHeight', { configurable: true, value: 24 })

      // Simulate active CSS translateX(-39px) + scale(0.8) skewing getBoundingClientRect
      const slideRectSpy = vi.spyOn(slide, 'getBoundingClientRect').mockReturnValue({
        top: 5,
        left: -39,
        right: 521,
        width: 560,
        height: 19.2,
        bottom: 24.2,
        x: -39,
        y: 5,
        toJSON: () => ({})
      })

      const selected = new MotionAxisSelected({ selected: 'slide-transformed' })
      const styles = new MotionAxisStyles(ref(container), naming, () => selected)

      document.body.appendChild(container)

      try {
        styles.add('slide-transformed')
        styles.addNext()

        expect(slideRectSpy).not.toHaveBeenCalled()
        expect(container.style.getPropertyValue('--base-class-sys-top')).toBe('4px')
        expect(container.style.getPropertyValue('--base-class-sys-left')).toBe('12px')
        expect(container.style.getPropertyValue('--base-class-sys-width')).toBe('700px')
        expect(container.style.getPropertyValue('--base-class-sys-height')).toBe('24px')
        expect(container.style.getPropertyValue('--base-class-sys-next-height')).toBe('24px')

        // Verify RTL inline-start calculation: clientWidth (732) - offsetLeft (12) - offsetWidth (700) = 20px
        container.setAttribute('dir', 'rtl')
        styles.add('slide-transformed')
        expect(container.style.getPropertyValue('--base-class-sys-left')).toBe('20px')
      } finally {
        container.remove()
      }
    })
  })
})
