// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { MotionAxisElement } from '../MotionAxisElement'
import type { MotionAxisClassStatus } from '../basicTypes'

function createTransitionEndEvent(propertyName: string): TransitionEvent {
  const transitionEvent = new Event('transitionend', { bubbles: true }) as TransitionEvent
  Object.defineProperty(transitionEvent, 'propertyName', { value: propertyName })
  return transitionEvent
}

describe('MotionAxisElement', () => {
  const naming = new DesignName('base.class')

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should generate classStatus map and toggle reactive start/move states', () => {
      const container = document.createElement('div')
      const element = new MotionAxisElement(ref(container), naming)
      const isStarting = computed(() => element.getStart())
      const isMoving = computed(() => element.getMove())

      expect(element.get()).toBe(container)
      expect(element.getClassStatus()).toEqual({
        main: 'base-class__slide',
        previous: 'base-class__slide--previous',
        preparation: 'base-class__slide--preparation',
        active: 'base-class__slide--active'
      })

      expect(isStarting.value).toBe(false)
      element.toStart()
      expect(isStarting.value).toBe(true)
      element.toEnd()
      expect(isStarting.value).toBe(false)

      expect(isMoving.value).toBe(false)
      element.toMove()
      expect(isMoving.value).toBe(true)
      element.toStop()
      expect(isMoving.value).toBe(false)
    })

    it('should preserve exact TypeScript method contracts', () => {
      const element = new MotionAxisElement(ref<HTMLDivElement | undefined>(undefined), naming)

      expectTypeOf(element.get()).toEqualTypeOf<HTMLDivElement | undefined>()
      expectTypeOf(element.getClassStatus()).toEqualTypeOf<MotionAxisClassStatus>()
      expectTypeOf(element.getElementPreparation()).toEqualTypeOf<HTMLDivElement | null | undefined>()
      expectTypeOf(element.getMove()).toEqualTypeOf<boolean>()
      expectTypeOf(element.getStart()).toEqualTypeOf<boolean>()
      expectTypeOf(element.isActive).toEqualTypeOf<(element?: HTMLElement | null) => boolean>()
      expectTypeOf(element.stopAll()).toEqualTypeOf<MotionAxisElement>()
    })

    it('should check isActive and find direct child preparation element', () => {
      const container = document.createElement('div')
      const activeSlide = document.createElement('div')
      activeSlide.className = 'base-class__slide base-class__slide--active'
      const preparationSlide = document.createElement('div')
      preparationSlide.className = 'base-class__slide base-class__slide--preparation'
      container.append(activeSlide, preparationSlide)

      const element = new MotionAxisElement(ref(container), naming)

      expect(element.isActive(activeSlide)).toBe(true)
      expect(element.isActive(preparationSlide)).toBe(false)
      expect(element.getElementPreparation()).toBe(preparationSlide)
    })

    it('should block and restore scroll on closest scroll ancestor', () => {
      const container = document.createElement('div')
      const scrollContainer = document.createElement('div')
      scrollContainer.className = 'base-class__scroll'
      scrollContainer.appendChild(container)

      const element = new MotionAxisElement(ref(container), naming)

      element.blockScroll()
      expect(scrollContainer.classList.contains('base-class__scroll--hidden')).toBe(true)

      element.returnScroll()
      expect(scrollContainer.classList.contains('base-class__scroll--hidden')).toBe(false)
    })

    it.each(['transform', 'translate', 'scale'] as const)(
      'should complete transition on active slide transitionend for %s property',
      (propertyName) => {
        vi.useFakeTimers()

        const container = document.createElement('div')
        const activeSlide = document.createElement('div')
        activeSlide.className = 'base-class__slide base-class__slide--active'
        container.appendChild(activeSlide)

        const element = new MotionAxisElement(ref(container), naming)
        const callback = vi.fn()

        element.toMove()
        element.initEvent(callback)

        activeSlide.dispatchEvent(createTransitionEndEvent(propertyName))

        expect(callback).toHaveBeenCalledTimes(1)
        expect(element.getMove()).toBe(false)

        vi.advanceTimersByTime(2000)
        expect(callback).toHaveBeenCalledTimes(1)
      }
    )

    it('should ignore unrelated transitionend properties and inactive targets', () => {
      vi.useFakeTimers()

      const container = document.createElement('div')
      const activeSlide = document.createElement('div')
      activeSlide.className = 'base-class__slide--active'
      const previousSlide = document.createElement('div')
      previousSlide.className = 'base-class__slide--previous'
      container.append(activeSlide, previousSlide)

      const element = new MotionAxisElement(ref(container), naming)
      const callback = vi.fn()

      element.toMove()
      element.initEvent(callback)

      activeSlide.dispatchEvent(createTransitionEndEvent('opacity'))
      activeSlide.dispatchEvent(createTransitionEndEvent('height'))
      previousSlide.dispatchEvent(createTransitionEndEvent('transform'))
      expect(callback).not.toHaveBeenCalled()
      expect(element.getMove()).toBe(true)

      vi.advanceTimersByTime(1024)
      expect(callback).toHaveBeenCalledTimes(1)
      expect(element.getMove()).toBe(false)
    })
  })

  describe('Nested MotionAxis isolation and direct child scoping', () => {
    it('should ignore bubbled transitionend events from nested MotionAxis active slides', () => {
      vi.useFakeTimers()

      const outerContainer = document.createElement('div')
      const outerActiveSlide = document.createElement('div')
      outerActiveSlide.className = 'base-class__slide base-class__slide--active'

      const innerContainer = document.createElement('div')
      const innerActiveSlide = document.createElement('div')
      innerActiveSlide.className = 'base-class__slide base-class__slide--active'

      innerContainer.appendChild(innerActiveSlide)
      outerActiveSlide.appendChild(innerContainer)
      outerContainer.appendChild(outerActiveSlide)

      const outerElement = new MotionAxisElement(ref(outerContainer), naming)
      const callback = vi.fn()

      outerElement.toMove()
      outerElement.initEvent(callback)

      innerActiveSlide.dispatchEvent(createTransitionEndEvent('transform'))
      expect(callback).not.toHaveBeenCalled()
      expect(outerElement.getMove()).toBe(true)

      outerActiveSlide.dispatchEvent(createTransitionEndEvent('transform'))
      expect(callback).toHaveBeenCalledTimes(1)
      expect(outerElement.getMove()).toBe(false)
    })

    it('should only return direct child preparation slide and ignore nested MotionAxis preparation slides', () => {
      const outerContainer = document.createElement('div')
      const outerPreviousSlide = document.createElement('div')
      outerPreviousSlide.className = 'base-class__slide base-class__slide--previous'

      const innerContainer = document.createElement('div')
      const innerPreparationSlide = document.createElement('div')
      innerPreparationSlide.className = 'base-class__slide base-class__slide--preparation'
      innerContainer.appendChild(innerPreparationSlide)
      outerPreviousSlide.appendChild(innerContainer)
      outerContainer.appendChild(outerPreviousSlide)

      const outerElement = new MotionAxisElement(ref(outerContainer), naming)
      expect(outerElement.getElementPreparation()).toBeNull()

      const outerPreparationSlide = document.createElement('div')
      outerPreparationSlide.className = 'base-class__slide base-class__slide--preparation'
      outerContainer.appendChild(outerPreparationSlide)

      expect(outerElement.getElementPreparation()).toBe(outerPreparationSlide)
    })
  })

  describe('Boundary values, nullish inputs, and instance isolation', () => {
    it('should handle nullish elements and missing container safely without scheduling timers', () => {
      vi.useFakeTimers()

      const emptyElement = new MotionAxisElement(ref(undefined), naming)
      const callback = vi.fn()

      expect(emptyElement.get()).toBeUndefined()
      expect(emptyElement.isActive(null)).toBe(false)
      expect(emptyElement.isActive(undefined)).toBe(false)
      expect(emptyElement.getElementPreparation()).toBeUndefined()

      expect(() => emptyElement.blockScroll()).not.toThrow()
      expect(() => emptyElement.returnScroll()).not.toThrow()
      expect(() => emptyElement.clearEvent()).not.toThrow()
      expect(() => emptyElement.onUnmounted()).not.toThrow()
      expect(() => emptyElement.stopAll()).not.toThrow()

      emptyElement.toMove()
      emptyElement.initEvent(callback)
      expect(vi.getTimerCount()).toBe(0)

      vi.advanceTimersByTime(2000)
      expect(callback).not.toHaveBeenCalled()
    })

    it('should handle detached container without scroll ancestor and fallback returnScroll()', () => {
      const detached = new MotionAxisElement(ref(document.createElement('div')), naming)
      expect(() => detached.blockScroll()).not.toThrow()
      expect(() => detached.returnScroll()).not.toThrow()

      const scrollContainer = document.createElement('div')
      scrollContainer.className = 'base-class__scroll base-class__scroll--hidden'
      const container = document.createElement('div')
      scrollContainer.appendChild(container)

      const element = new MotionAxisElement(ref(container), naming)
      element.returnScroll()
      expect(scrollContainer.classList.contains('base-class__scroll--hidden')).toBe(false)
    })

    it('should release previous scroll ancestor when container moves before next blockScroll()', () => {
      const firstScroll = document.createElement('div')
      firstScroll.className = 'base-class__scroll'
      const secondScroll = document.createElement('div')
      secondScroll.className = 'base-class__scroll'
      const container = document.createElement('div')
      firstScroll.appendChild(container)

      const element = new MotionAxisElement(ref(container), naming)

      element.blockScroll()
      expect(firstScroll.classList.contains('base-class__scroll--hidden')).toBe(true)

      secondScroll.appendChild(container)
      element.blockScroll()
      expect(firstScroll.classList.contains('base-class__scroll--hidden')).toBe(false)
      expect(secondScroll.classList.contains('base-class__scroll--hidden')).toBe(true)

      element.returnScroll()
      expect(secondScroll.classList.contains('base-class__scroll--hidden')).toBe(false)
    })

    it('should isolate state across instances and avoid unlocking sibling scroll lock on unmount', () => {
      const sharedScroll = document.createElement('div')
      sharedScroll.className = 'base-class__scroll'
      const firstContainer = document.createElement('div')
      const secondContainer = document.createElement('div')
      sharedScroll.append(firstContainer, secondContainer)

      const firstElement = new MotionAxisElement(ref(firstContainer), naming)
      const secondElement = new MotionAxisElement(ref(secondContainer), naming)

      firstElement.toStart()
      firstElement.toMove()
      expect(secondElement.getStart()).toBe(false)
      expect(secondElement.getMove()).toBe(false)

      // Second instance locks shared scroll; first instance never locked scroll
      secondElement.blockScroll()
      expect(sharedScroll.classList.contains('base-class__scroll--hidden')).toBe(true)

      // Unmounting or stopping first instance must not clear second instance's scroll lock
      firstElement.onUnmounted()
      firstElement.stopAll()
      expect(sharedScroll.classList.contains('base-class__scroll--hidden')).toBe(true)

      // Unmounting second instance releases its own scroll lock
      secondElement.onUnmounted()
      expect(sharedScroll.classList.contains('base-class__scroll--hidden')).toBe(false)
    })
  })

  describe('Lifecycle, re-entrancy, and resource cleanup', () => {
    it('should replace previous listener and timeout on re-init', () => {
      vi.useFakeTimers()

      const container = document.createElement('div')
      const element = new MotionAxisElement(ref(container), naming)
      const removeSpy = vi.spyOn(container, 'removeEventListener')

      const firstCallback = vi.fn()
      const secondCallback = vi.fn()

      element.toMove()
      element.initEvent(firstCallback)
      element.initEvent(secondCallback)

      expect(removeSpy).toHaveBeenCalledTimes(1)

      vi.advanceTimersByTime(1024)
      expect(firstCallback).not.toHaveBeenCalled()
      expect(secondCallback).toHaveBeenCalledTimes(1)
      expect(element.getMove()).toBe(false)
      expect(removeSpy).toHaveBeenCalledTimes(2)
    })

    it('should preserve newly registered listener when callback re-enters initEvent synchronously', () => {
      vi.useFakeTimers()

      const container = document.createElement('div')
      const activeSlide = document.createElement('div')
      activeSlide.className = 'base-class__slide--active'
      container.appendChild(activeSlide)

      const element = new MotionAxisElement(ref(container), naming)
      const secondCallback = vi.fn()
      const firstCallback = vi.fn(() => {
        element.toMove()
        element.initEvent(secondCallback)
      })

      element.toMove()
      element.initEvent(firstCallback)

      activeSlide.dispatchEvent(createTransitionEndEvent('transform'))
      expect(firstCallback).toHaveBeenCalledTimes(1)
      expect(secondCallback).not.toHaveBeenCalled()

      activeSlide.dispatchEvent(createTransitionEndEvent('transform'))
      expect(secondCallback).toHaveBeenCalledTimes(1)
      expect(element.getMove()).toBe(false)
    })

    it('should remove transitionend listener when timeout fires while move is false', () => {
      vi.useFakeTimers()

      const container = document.createElement('div')
      const activeSlide = document.createElement('div')
      activeSlide.className = 'base-class__slide--active'
      container.appendChild(activeSlide)

      const element = new MotionAxisElement(ref(container), naming)
      const removeSpy = vi.spyOn(container, 'removeEventListener')
      const staleCallback = vi.fn()

      element.initEvent(staleCallback)
      vi.advanceTimersByTime(1024)

      expect(staleCallback).not.toHaveBeenCalled()
      expect(removeSpy).toHaveBeenCalledTimes(1)

      // Subsequent move + transitionend must never invoke the stale callback
      element.toMove()
      activeSlide.dispatchEvent(createTransitionEndEvent('transform'))
      expect(staleCallback).not.toHaveBeenCalled()
    })

    it('should cancel timeout, remove transitionend listener, and release scroll lock on stopAll()', () => {
      vi.useFakeTimers()

      const scrollContainer = document.createElement('div')
      scrollContainer.className = 'base-class__scroll'
      const container = document.createElement('div')
      const activeSlide = document.createElement('div')
      activeSlide.className = 'base-class__slide--active'
      container.appendChild(activeSlide)
      scrollContainer.appendChild(container)

      const elementRef = ref<HTMLDivElement | undefined>(container)
      const element = new MotionAxisElement(elementRef, naming)
      const removeSpy = vi.spyOn(container, 'removeEventListener')
      const callback = vi.fn()

      element.blockScroll()
      element.toMove()
      element.initEvent(callback)

      expect(scrollContainer.classList.contains('base-class__scroll--hidden')).toBe(true)

      elementRef.value = undefined
      const returned = element.stopAll()

      expect(returned).toBe(element)
      expect(removeSpy).toHaveBeenCalledTimes(1)
      expect(scrollContainer.classList.contains('base-class__scroll--hidden')).toBe(false)

      // Neither transitionend nor timeout should fire callback after stopAll()
      activeSlide.dispatchEvent(createTransitionEndEvent('transform'))
      vi.advanceTimersByTime(2000)
      expect(callback).not.toHaveBeenCalled()
    })

    it('should clean up listener, timeout, and ancestor scroll lock on onUnmounted() even after DOM detachment', () => {
      vi.useFakeTimers()

      const scrollContainer = document.createElement('div')
      scrollContainer.className = 'base-class__scroll'
      const container = document.createElement('div')
      scrollContainer.appendChild(container)

      const elementRef = ref<HTMLDivElement | undefined>(container)
      const element = new MotionAxisElement(elementRef, naming)
      const removeSpy = vi.spyOn(container, 'removeEventListener')
      const callback = vi.fn()

      element.blockScroll()
      element.toMove()
      element.initEvent(callback)

      // Simulate Vue unmount: DOM removal + template ref cleared before onUnmounted
      container.remove()
      elementRef.value = undefined
      element.onUnmounted()

      expect(removeSpy).toHaveBeenCalledTimes(1)
      expect(scrollContainer.classList.contains('base-class__scroll--hidden')).toBe(false)

      vi.advanceTimersByTime(2000)
      expect(callback).not.toHaveBeenCalled()
    })
  })
})
