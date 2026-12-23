// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import * as functional from '@dxtmisha/functional'
import { DesignName } from '@dxtmisha/functional'
import { FieldSize } from '../FieldSize'

describe('FieldSize', () => {
  let originalRaf: typeof requestAnimationFrame
  let originalCancelRaf: typeof cancelAnimationFrame
  const cleanups: Array<() => void> = []

  beforeEach(() => {
    originalRaf = window.requestAnimationFrame
    originalCancelRaf = window.cancelAnimationFrame
  })

  afterEach(() => {
    cleanups.splice(0).reverse().forEach(stop => stop())
    window.requestAnimationFrame = originalRaf
    window.cancelAnimationFrame = originalCancelRaf
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Layout measurements)', () => {
    it('should compute offsets and update element CSS variables on mount', () => {
      window.requestAnimationFrame = (callback) => {
        callback(0)
        return 1
      }

      const label = document.createElement('div')
      const spaceElement = document.createElement('span')
      spaceElement.className = 'field-class__body__scoreboard__space'
      Object.defineProperty(spaceElement, 'offsetLeft', { value: 10, configurable: true })
      Object.defineProperty(spaceElement, 'offsetWidth', { value: 50, configurable: true })

      const parentElement = document.createElement('span')
      Object.defineProperty(parentElement, 'offsetWidth', { value: 200, configurable: true })

      label.appendChild(parentElement)
      parentElement.appendChild(spaceElement)

      const prefixElement = document.createElement('div')
      prefixElement.className = 'field-class__prefix'
      Object.defineProperty(prefixElement, 'offsetLeft', { value: 5, configurable: true })
      label.appendChild(prefixElement)

      const fieldSize = new FieldSize(ref(label), new DesignName('field.class'))
      expectTypeOf(fieldSize.update).toEqualTypeOf<(limit?: number) => void>()

      fieldSize.onMounted()

      expect(label.style.getPropertyValue('--field-class-sys-left')).toBe('10px')
      expect(label.style.getPropertyValue('--field-class-sys-right')).toBe('140px')
      expect(label.style.getPropertyValue('--field-class-sys-title')).toBe('5px')
      expect(label.classList.contains('field-class--show')).toBe(true)

      fieldSize.onUnmounted()
    })

    it('should fall back to space offsetLeft for title when prefix element is absent and avoid rescheduling show class', () => {
      let rafCount = 0
      window.requestAnimationFrame = (callback) => {
        rafCount += 1
        callback(0)
        return rafCount
      }

      const label = document.createElement('div')
      const spaceElement = document.createElement('span')
      spaceElement.className = 'field-class__body__scoreboard__space'
      Object.defineProperty(spaceElement, 'offsetLeft', { value: 16, configurable: true })
      Object.defineProperty(spaceElement, 'offsetWidth', { value: 100, configurable: true })

      const parentElement = document.createElement('span')
      Object.defineProperty(parentElement, 'offsetWidth', { value: 160, configurable: true })
      parentElement.appendChild(spaceElement)
      label.appendChild(parentElement)

      const fieldSize = new FieldSize(ref(label), new DesignName('field.class'))
      fieldSize.onMounted()

      expect(label.style.getPropertyValue('--field-class-sys-title')).toBe('16px')
      expect(label.classList.contains('field-class--show')).toBe(true)
      expect(rafCount).toBe(2)

      fieldSize.update()
      expect(rafCount).toBe(3)

      fieldSize.onUnmounted()
    })

    it('should store logical inline-start/inline-end offsets when computed direction is rtl', () => {
      window.requestAnimationFrame = (callback) => {
        callback(0)
        return 1
      }

      const label = document.createElement('div')
      label.style.direction = 'rtl'
      const spaceElement = document.createElement('span')
      spaceElement.className = 'field-class__body__scoreboard__space'
      Object.defineProperty(spaceElement, 'offsetLeft', { value: 51, configurable: true })
      Object.defineProperty(spaceElement, 'offsetWidth', { value: 167, configurable: true })

      const parentElement = document.createElement('span')
      Object.defineProperty(parentElement, 'offsetWidth', { value: 241, configurable: true })
      parentElement.appendChild(spaceElement)
      label.appendChild(parentElement)

      const prefixElement = document.createElement('div')
      prefixElement.className = 'field-class__prefix'
      Object.defineProperty(prefixElement, 'offsetLeft', { value: 180, configurable: true })
      Object.defineProperty(prefixElement, 'offsetWidth', { value: 38, configurable: true })
      parentElement.appendChild(prefixElement)

      const fieldSize = new FieldSize(ref(label), new DesignName('field.class'))
      vi.spyOn(window, 'getComputedStyle').mockReturnValue({ direction: 'rtl' } as CSSStyleDeclaration)
      try {
        fieldSize.onMounted()

        expect(label.style.getPropertyValue('--field-class-sys-left')).toBe('23px')
        expect(label.style.getPropertyValue('--field-class-sys-right')).toBe('51px')
        expect(label.style.getPropertyValue('--field-class-sys-title')).toBe('23px')
      } finally {
        fieldSize.onUnmounted()
      }
    })
  })

  describe('Boundary values, recursion guards, and stale state protection', () => {
    it('should ignore update calls with limit <= 0 and stop retrying once recursion limit is exhausted', () => {
      let rafCalls = 0
      window.requestAnimationFrame = (callback) => {
        rafCalls += 1
        callback(0)
        return rafCalls
      }

      const label = document.createElement('div')
      const fieldSize = new FieldSize(ref(label), new DesignName('field.class'))

      fieldSize.update(0)
      fieldSize.update(-5)
      expect(rafCalls).toBe(0)

      fieldSize.update(3)
      expect(rafCalls).toBe(3)
      expect(label.style.getPropertyValue('--field-class-sys-left')).toBe('')
    })

    it('should reset stale offsets and retry instead of writing title 0px when space element disappears', () => {
      let rafCalls = 0
      window.requestAnimationFrame = (callback) => {
        rafCalls += 1
        callback(0)
        return rafCalls
      }

      const label = document.createElement('div')
      const spaceElement = document.createElement('span')
      spaceElement.className = 'field-class__body__scoreboard__space'
      Object.defineProperty(spaceElement, 'offsetLeft', { value: 12, configurable: true })
      Object.defineProperty(spaceElement, 'offsetWidth', { value: 60, configurable: true })

      const parentElement = document.createElement('span')
      Object.defineProperty(parentElement, 'offsetWidth', { value: 120, configurable: true })
      parentElement.appendChild(spaceElement)
      label.appendChild(parentElement)

      const fieldSize = new FieldSize(ref(label), new DesignName('field.class'))
      fieldSize.update(2)
      expect(label.style.getPropertyValue('--field-class-sys-left')).toBe('12px')
      expect(label.style.getPropertyValue('--field-class-sys-title')).toBe('12px')

      parentElement.remove()
      rafCalls = 0
      fieldSize.update(2)
      expect(rafCalls).toBe(2)
      expect(label.style.getPropertyValue('--field-class-sys-title')).toBe('12px')
    })
  })

  describe('Lifecycle, SSR safety, and resource cleanup', () => {
    it('should register resize listener via EventItem, cancel pending animation frames, and clean up on unmount', () => {
      const queuedCallbacks: FrameRequestCallback[] = []
      const cancelSpy = vi.fn()
      const addListenerSpy = vi.spyOn(window, 'addEventListener')
      const removeListenerSpy = vi.spyOn(window, 'removeEventListener')

      window.requestAnimationFrame = (callback) => {
        queuedCallbacks.push(callback)
        return queuedCallbacks.length
      }
      window.cancelAnimationFrame = cancelSpy

      const scope = effectScope()
      const label = document.createElement('div')
      let fieldSize!: FieldSize

      scope.run(() => {
        fieldSize = new FieldSize(ref(label), new DesignName('field.class'))
        fieldSize.onMounted()
      })
      cleanups.push(() => scope.stop())

      expect(addListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function), undefined)
      expect(queuedCallbacks).toHaveLength(1)

      fieldSize.onUnmounted()

      expect(removeListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function), undefined)
      expect(cancelSpy).toHaveBeenCalledWith(1)
    })

    it('should stop element watcher on unmount so subsequent element ref changes do not trigger update', async () => {
      const rafSpy = vi.fn(() => 1)
      window.requestAnimationFrame = rafSpy
      window.cancelAnimationFrame = vi.fn()

      const firstElement = document.createElement('div')
      const secondElement = document.createElement('div')
      const elementRef = ref<HTMLDivElement | undefined>(firstElement)
      const fieldSize = new FieldSize(elementRef, new DesignName('field.class'))

      fieldSize.onMounted()
      expect(rafSpy).toHaveBeenCalledTimes(1)

      fieldSize.onUnmounted()
      elementRef.value = secondElement
      await nextTick()

      expect(rafSpy).toHaveBeenCalledTimes(1)
    })

    it('should trigger update on window resize while mounted and stop reacting after unmount', () => {
      const rafSpy = vi.fn(() => 1)
      window.requestAnimationFrame = rafSpy
      window.cancelAnimationFrame = vi.fn()

      const label = document.createElement('div')
      const fieldSize = new FieldSize(ref(label), new DesignName('field.class'))

      fieldSize.onMounted()
      expect(rafSpy).toHaveBeenCalledTimes(1)

      window.dispatchEvent(new Event('resize'))
      expect(rafSpy).toHaveBeenCalledTimes(2)

      fieldSize.onUnmounted()
      window.dispatchEvent(new Event('resize'))
      expect(rafSpy).toHaveBeenCalledTimes(2)
    })

    it('should clean up prior listeners and watchers via stopAll when onMounted is invoked repeatedly', () => {
      const rafSpy = vi.fn(() => 1)
      window.requestAnimationFrame = rafSpy
      window.cancelAnimationFrame = vi.fn()

      const label = document.createElement('div')
      const fieldSize = new FieldSize(ref(label), new DesignName('field.class'))

      fieldSize.onMounted()
      fieldSize.onMounted()
      expect(rafSpy).toHaveBeenCalledTimes(2)

      window.dispatchEvent(new Event('resize'))
      expect(rafSpy).toHaveBeenCalledTimes(3)

      fieldSize.onUnmounted()
    })

    it('should skip window resize registration and animation frames when isDomRuntime returns false', () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const addListenerSpy = vi.spyOn(window, 'addEventListener')
      const rafSpy = vi.fn(() => 1)
      window.requestAnimationFrame = rafSpy

      const label = document.createElement('div')
      const fieldSize = new FieldSize(ref(label), new DesignName('field.class'))

      expect(() => fieldSize.onMounted()).not.toThrow()
      expect(addListenerSpy).not.toHaveBeenCalled()
      expect(rafSpy).not.toHaveBeenCalled()

      expect(() => fieldSize.onUnmounted()).not.toThrow()
    })
  })

  describe('Visibility changes', () => {
    it('should measure again when the field element changes size and stop on unmount', () => {
      const disconnect = vi.fn()
      let resize: () => void = () => undefined

      vi.stubGlobal('ResizeObserver', class {
        constructor(callback: () => void) {
          resize = callback
        }

        observe(): void {}

        readonly disconnect = disconnect
      })

      const fieldSize = new FieldSize(ref(document.createElement('div')), new DesignName('field.class'))
      const update = vi.fn()

      fieldSize.onMounted()
      Object.defineProperty(fieldSize, 'update', { value: update })
      resize()
      fieldSize.onUnmounted()

      expect(update).toHaveBeenCalledTimes(1)
      expect(disconnect).toHaveBeenCalled()
      vi.unstubAllGlobals()
    })
  })
})
