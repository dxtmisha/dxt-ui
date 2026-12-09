// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive, ref } from 'vue'
import { DesignName, type ImageCoordinator } from '@dxtmisha/functional'

import { RippleItem } from '../RippleItem'
import type { RippleProps } from '../props'

describe('RippleItem', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path)', () => {
    it('should add ripple element with correct classes and CSS coordinate variables when active', () => {
      const props = reactive<RippleProps>({ disabled: false })
      const container = document.createElement('span')
      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      ripple.add({ x: 50, y: 100 })

      expect(container.children).toHaveLength(1)

      const child = container.children[0] as HTMLSpanElement
      expect(child.tagName.toLowerCase()).toBe('span')
      expect(child.classList.contains('d1-ripple__item')).toBe(true)
      expect(child.style.getPropertyValue('--d1-ripple-sys-x')).toBe('50px')
      expect(child.style.getPropertyValue('--d1-ripple-sys-y')).toBe('100px')
    })

    it('should add ripple element at center when add is called without coordinates', () => {
      const props = reactive<RippleProps>({ disabled: false })
      const container = document.createElement('span')
      Object.defineProperty(container, 'offsetWidth', { configurable: true, value: 200 })
      Object.defineProperty(container, 'offsetHeight', { configurable: true, value: 100 })
      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      ripple.add()

      expect(container.children).toHaveLength(1)
      const child = container.children[0] as HTMLSpanElement
      expect(child.style.getPropertyValue('--d1-ripple-sys-x')).toBe('100px')
      expect(child.style.getPropertyValue('--d1-ripple-sys-y')).toBe('50px')
    })

    it('should add ripple element at center when addCenter is called', () => {
      const props = reactive<RippleProps>({ disabled: false })
      const container = document.createElement('span')
      Object.defineProperty(container, 'offsetWidth', { configurable: true, value: 200 })
      Object.defineProperty(container, 'offsetHeight', { configurable: true, value: 100 })
      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      ripple.addCenter()

      expect(container.children).toHaveLength(1)
      const child = container.children[0] as HTMLSpanElement
      expect(child.style.getPropertyValue('--d1-ripple-sys-x')).toBe('100px')
      expect(child.style.getPropertyValue('--d1-ripple-sys-y')).toBe('50px')
    })

    it('should accept readonly props and readonly coordinates and expose exact public method types', () => {
      const readonlyProps = { disabled: false } as const
      const readonlyCoordinator = { x: 12, y: 34 } as const
      const container = document.createElement('span')
      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(readonlyProps, elementRef, new DesignName('d1.ripple'))

      ripple.add(readonlyCoordinator)

      expect(container.children).toHaveLength(1)
      const child = container.children[0] as HTMLSpanElement
      expect(child.style.getPropertyValue('--d1-ripple-sys-x')).toBe('12px')
      expect(child.style.getPropertyValue('--d1-ripple-sys-y')).toBe('34px')

      expectTypeOf(ripple.add).parameters.toEqualTypeOf<[Readonly<ImageCoordinator>?]>()
      expectTypeOf(ripple.add).returns.toEqualTypeOf<void>()
      expectTypeOf(ripple.addCenter).returns.toEqualTypeOf<void>()
    })
  })

  describe('Boundary values and coordinate fallbacks', () => {
    it('should preserve zero (0) coordinates instead of falling back to element center', () => {
      const props = reactive<RippleProps>({ disabled: false })
      const container = document.createElement('span')
      Object.defineProperty(container, 'offsetWidth', { configurable: true, value: 200 })
      Object.defineProperty(container, 'offsetHeight', { configurable: true, value: 100 })
      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      ripple.add({ x: 0, y: 0 })

      const child = container.children[0] as HTMLSpanElement
      expect(child.style.getPropertyValue('--d1-ripple-sys-x')).toBe('0px')
      expect(child.style.getPropertyValue('--d1-ripple-sys-y')).toBe('0px')
    })

    it('should handle negative and fractional coordinates accurately', () => {
      const props = reactive<RippleProps>({ disabled: false })
      const container = document.createElement('span')
      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      ripple.add({ x: -8.5, y: 42.25 })

      const child = container.children[0] as HTMLSpanElement
      expect(child.style.getPropertyValue('--d1-ripple-sys-x')).toBe('-8.5px')
      expect(child.style.getPropertyValue('--d1-ripple-sys-y')).toBe('42.25px')
    })
  })

  describe('Disabled state and unmounted element handling', () => {
    it('should not add ripple elements if disabled and should resume when enabled', () => {
      const props = reactive<RippleProps>({ disabled: true })
      const container = document.createElement('span')
      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      ripple.add({ x: 50, y: 100 })
      ripple.addCenter()
      expect(container.children).toHaveLength(0)

      props.disabled = false
      ripple.add({ x: 50, y: 100 })
      expect(container.children).toHaveLength(1)
    })

    it('should safely no-op when element ref is undefined (SSR / before mount)', () => {
      const props = reactive<RippleProps>({ disabled: false })
      const elementRef = ref<HTMLSpanElement | undefined>(undefined)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      expect(() => {
        ripple.add({ x: 10, y: 20 })
        ripple.addCenter()
      }).not.toThrow()
    })

    it('should not add ripple elements when container has display: none (e.g. prefers-reduced-motion)', () => {
      const props = reactive<RippleProps>({ disabled: false })
      const container = document.createElement('span')
      document.body.appendChild(container)
      container.style.display = 'none'
      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      ripple.add({ x: 50, y: 100 })
      ripple.addCenter()
      expect(container.children).toHaveLength(0)

      container.style.display = 'block'
      ripple.add({ x: 50, y: 100 })
      expect(container.children).toHaveLength(1)

      container.remove()
    })

    it('should not add ripple elements when an ancestor container has display: none or checkVisibility() returns false', () => {
      const props = reactive<RippleProps>({ disabled: false })
      const grandparent = document.createElement('div')
      const parent = document.createElement('div')
      const container = document.createElement('span')

      parent.appendChild(container)
      grandparent.appendChild(parent)
      document.body.appendChild(grandparent)

      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      grandparent.style.display = 'none'
      ripple.add({ x: 10, y: 20 })
      ripple.addCenter()
      expect(container.children).toHaveLength(0)

      grandparent.style.display = 'block'
      ripple.addCenter()
      expect(container.children).toHaveLength(1)

      // Native checkVisibility() path when supported by the browser
      const checkVisibility = vi.fn(() => false)
      Object.defineProperty(container, 'checkVisibility', {
        configurable: true,
        value: checkVisibility
      })

      ripple.add({ x: 30, y: 40 })
      expect(checkVisibility).toHaveBeenCalledTimes(1)
      expect(container.children).toHaveLength(1)

      checkVisibility.mockReturnValue(true)
      ripple.add({ x: 30, y: 40 })
      expect(checkVisibility).toHaveBeenCalledTimes(2)
      expect(container.children).toHaveLength(2)

      grandparent.remove()
    })
  })

  describe('Statefulness and animation lifecycle', () => {
    it('should add end status class on animationend and remove child on transitionend', () => {
      const props = reactive<RippleProps>({ disabled: false })
      const container = document.createElement('span')
      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      ripple.add({ x: 10, y: 20 })
      const child = container.children[0] as HTMLSpanElement

      expect(child.classList.contains('d1-ripple--end')).toBe(false)
      expect(child.onanimationend).toBeTypeOf('function')
      child.onanimationend?.(new Event('animationend') as unknown as AnimationEvent)
      expect(child.classList.contains('d1-ripple--end')).toBe(true)

      expect(container.children).toHaveLength(1)
      expect(child.ontransitionend).toBeTypeOf('function')
      child.ontransitionend?.(new Event('transitionend') as unknown as TransitionEvent)
      expect(container.children).toHaveLength(0)

      // Calling ontransitionend again after removal is a safe no-op
      expect(() => {
        child.ontransitionend?.(new Event('transitionend') as unknown as TransitionEvent)
      }).not.toThrow()
    })

    it('should support multiple concurrent ripple waves and remove only the wave whose transition ended', () => {
      const props = reactive<RippleProps>({ disabled: false })
      const container = document.createElement('span')
      const elementRef = ref<HTMLSpanElement | undefined>(container)
      const ripple = new RippleItem(props, elementRef, new DesignName('d1.ripple'))

      ripple.add({ x: 10, y: 20 })
      ripple.add({ x: 30, y: 40 })
      expect(container.children).toHaveLength(2)

      const firstWave = container.children[0] as HTMLSpanElement
      const secondWave = container.children[1] as HTMLSpanElement

      firstWave.onanimationend?.(new Event('animationend') as unknown as AnimationEvent)
      expect(firstWave.classList.contains('d1-ripple--end')).toBe(true)
      expect(secondWave.classList.contains('d1-ripple--end')).toBe(false)

      firstWave.ontransitionend?.(new Event('transitionend') as unknown as TransitionEvent)
      expect(container.children).toHaveLength(1)
      expect(container.children[0]).toBe(secondWave)
    })

    it('should isolate classes, CSS variables, and DOM waves across independent instances and stay SSR-safe', () => {
      const containerFirst = document.createElement('span')
      const containerSecond = document.createElement('span')
      const firstRipple = new RippleItem(
        { disabled: false },
        ref<HTMLSpanElement | undefined>(containerFirst),
        new DesignName('d1.ripple')
      )
      const secondRipple = new RippleItem(
        { disabled: false },
        ref<HTMLSpanElement | undefined>(containerSecond),
        new DesignName('d2.wave')
      )

      firstRipple.add({ x: 5, y: 6 })
      secondRipple.add({ x: 7, y: 8 })

      const firstWave = containerFirst.children[0] as HTMLSpanElement
      const secondWave = containerSecond.children[0] as HTMLSpanElement
      expect(firstWave.classList.contains('d1-ripple__item')).toBe(true)
      expect(firstWave.style.getPropertyValue('--d1-ripple-sys-x')).toBe('5px')
      expect(secondWave.classList.contains('d2-wave__item')).toBe(true)
      expect(secondWave.style.getPropertyValue('--d2-wave-sys-x')).toBe('7px')

      // SSR / non-DOM guard prevents getComputedStyle crash even if element ref is populated
      vi.stubGlobal('window', undefined)
      expect(() => {
        firstRipple.add({ x: 1, y: 2 })
        firstRipple.addCenter()
      }).not.toThrow()
      expect(containerFirst.children).toHaveLength(1)
    })
  })
})
