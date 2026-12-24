// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { nextTick, reactive, ref } from 'vue'
import * as functional from '@dxtmisha/functional'

import { MotionStickyElement } from '../MotionStickyElement'
import { MotionStickyScroll } from '../MotionStickyScroll'
import type { MotionStickyProps } from '../props'

describe('MotionStickyScroll', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  describe('Standard functional requirements (Happy path & Scroll events)', () => {
    it('should not invoke stickyElement getter or register listeners during construction', () => {
      const elementSpy = vi.fn(() => new MotionStickyElement({}, ref()))
      const addListenerSpy = vi.spyOn(window, 'addEventListener')

      const scroll = new MotionStickyScroll({}, elementSpy)

      expect(scroll).toBeDefined()
      expect(elementSpy).not.toHaveBeenCalled()
      expect(addListenerSpy).not.toHaveBeenCalled()
    })

    it('should attach passive scroll listener, evaluate status on mount, and react to live scroll events', () => {
      const target = document.createElement('div')
      const container = document.createElement('div')
      container.appendChild(target)
      document.body.appendChild(container)

      const addListenerSpy = vi.spyOn(container, 'addEventListener')
      const stickyElement = new MotionStickyElement({ elementScroll: container }, ref(target))

      vi.spyOn(stickyElement, 'getPositionStyle').mockReturnValue({ top: 0, bottom: undefined })
      const positionSpy = vi.spyOn(stickyElement, 'getPositionElement')
        .mockReturnValue({ top: 0, bottom: 200 })
      const setStatusSpy = vi.spyOn(stickyElement, 'setStatus')

      const scroll = new MotionStickyScroll({}, () => stickyElement)
      scroll.onMounted()

      expect(addListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })

      vi.runAllTimers()
      expect(setStatusSpy).toHaveBeenCalledTimes(1)
      expect(setStatusSpy).toHaveBeenLastCalledWith(true)

      positionSpy.mockReturnValue({ top: 45, bottom: 200 })
      container.dispatchEvent(new Event('scroll'))
      expect(setStatusSpy).toHaveBeenCalledTimes(2)
      expect(setStatusSpy).toHaveBeenLastCalledWith(false)

      scroll.onUnmounted()
    })

    it('should preserve exact method signatures and return types', () => {
      const stickyElement = new MotionStickyElement({}, ref())
      const scroll = new MotionStickyScroll({}, () => stickyElement)

      expectTypeOf(scroll.update).returns.toEqualTypeOf<void>()
      expectTypeOf(scroll.onMounted).returns.toEqualTypeOf<void>()
      expectTypeOf(scroll.onUnmounted).returns.toEqualTypeOf<void>()
      expectTypeOf(scroll.stopAll()).toEqualTypeOf<MotionStickyScroll>()
    })
  })

  describe('Sticky boundary matching and short-circuit guards', () => {
    it('should set status false when element position does not match sticky boundaries or both offsets are undefined', () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      document.body.appendChild(container)
      const stickyElement = new MotionStickyElement({ elementScroll: container }, ref(target))

      const styleSpy = vi.spyOn(stickyElement, 'getPositionStyle')
        .mockReturnValue({ top: 10, bottom: 20 })
      vi.spyOn(stickyElement, 'getPositionElement').mockReturnValue({ top: 50, bottom: 100 })
      const setStatusSpy = vi.spyOn(stickyElement, 'setStatus')

      const scroll = new MotionStickyScroll({}, () => stickyElement)
      scroll.onMounted()
      vi.runAllTimers()
      expect(setStatusSpy).toHaveBeenLastCalledWith(false)

      styleSpy.mockReturnValue({ top: undefined, bottom: undefined })
      container.dispatchEvent(new Event('scroll'))
      expect(setStatusSpy).toHaveBeenLastCalledWith(false)

      scroll.onUnmounted()
    })

    it('should match both boundaries within half a CSS pixel including zero', () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      document.body.appendChild(container)
      const stickyElement = new MotionStickyElement({ elementScroll: container }, ref(target))

      const styleSpy = vi.spyOn(stickyElement, 'getPositionStyle')
      const positionSpy = vi.spyOn(stickyElement, 'getPositionElement')
      const setStatusSpy = vi.spyOn(stickyElement, 'setStatus')

      const scroll = new MotionStickyScroll({}, () => stickyElement)
      scroll.onMounted()

      styleSpy.mockReturnValue({ top: 10, bottom: undefined })
      positionSpy.mockReturnValue({ top: 10.6, bottom: 200 })
      container.dispatchEvent(new Event('scroll'))
      expect(setStatusSpy).toHaveBeenLastCalledWith(false)

      positionSpy.mockReturnValue({ top: 9.6, bottom: 200 })
      container.dispatchEvent(new Event('scroll'))
      expect(setStatusSpy).toHaveBeenLastCalledWith(true)

      styleSpy.mockReturnValue({ top: undefined, bottom: 20 })
      positionSpy.mockReturnValue({ top: 100, bottom: 19.4 })
      container.dispatchEvent(new Event('scroll'))
      expect(setStatusSpy).toHaveBeenLastCalledWith(false)

      positionSpy.mockReturnValue({ top: 100, bottom: 20.4 })
      container.dispatchEvent(new Event('scroll'))
      expect(setStatusSpy).toHaveBeenLastCalledWith(true)

      // Bottom zero boundary (0 is valid, not falsy)
      styleSpy.mockReturnValue({ top: undefined, bottom: 0 })
      positionSpy.mockReturnValue({ top: 100, bottom: 0 })
      container.dispatchEvent(new Event('scroll'))
      expect(setStatusSpy).toHaveBeenLastCalledWith(true)

      scroll.onUnmounted()
    })

    it.each([
      { side: 'top', offset: 12.5 },
      { side: 'top', offset: -8 },
      { side: 'bottom', offset: 12.5 }
    ] as const)('should detect $side at $offset px from the actual rectangle', ({ side, offset }) => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      container.appendChild(target)
      document.body.appendChild(container)
      target.style.position = 'sticky'
      target.style[side] = `${offset}px`
      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 300, 200))
      const top = side === 'top' ? offset : 160 - offset
      vi.spyOn(target, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, top, 300, 40))
      const stickyElement = new MotionStickyElement({ elementScroll: container, classActivity: 'pinned' }, ref(target))
      const scroll = new MotionStickyScroll({}, () => stickyElement)
      scroll.onMounted()
      vi.runAllTimers()

      expect(target.dataset.sticky).toBe('sticky')
      expect(target.classList.contains('pinned')).toBe(true)
      scroll.onUnmounted()
    })

    it('should refresh on resize and clear the active state once when sticky positioning is disabled', () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      container.appendChild(target)
      document.body.appendChild(container)
      target.style.position = 'sticky'
      target.style.top = '0px'
      container.scrollTop = 79
      const emits = vi.fn()
      const stickyElement = new MotionStickyElement({ elementScroll: container, classActivity: 'pinned' }, ref(target), emits)
      const position = vi.spyOn(stickyElement, 'getPositionElement').mockReturnValue({ top: 0, bottom: 100 })
      const scroll = new MotionStickyScroll({}, () => stickyElement)
      scroll.onMounted()
      vi.runAllTimers()

      position.mockReturnValue({ top: 9, bottom: 91 })
      window.dispatchEvent(new Event('resize'))
      vi.runAllTimers()
      expect(target.dataset.sticky).toBe('none')
      expect(target.classList.contains('pinned')).toBe(false)

      position.mockReturnValue({ top: 0, bottom: 100 })
      container.dispatchEvent(new Event('scroll'))
      target.style.position = 'static'
      container.scrollTop = 0
      container.dispatchEvent(new Event('scroll'))
      container.dispatchEvent(new Event('scroll'))
      expect(target.dataset.sticky).toBe('none')
      expect(target.dataset.stickyScroll).toBe('zero')
      expect(target.classList.contains('pinned')).toBe(false)
      expect(emits.mock.calls).toEqual([['sticky', true], ['sticky', false], ['sticky', true], ['sticky', false]])

      scroll.onUnmounted()
      window.dispatchEvent(new Event('resize'))
      vi.runAllTimers()
      expect(vi.getTimerCount()).toBe(0)
    })

    it('should not falsely match top=0 when CSS top is auto (undefined)', () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      const stickyElement = new MotionStickyElement({ elementScroll: container }, ref(target))

      vi.spyOn(stickyElement, 'getPositionStyle').mockReturnValue({ top: undefined, bottom: 16 })
      vi.spyOn(stickyElement, 'getPositionElement').mockReturnValue({ top: 0, bottom: 200 })
      const setStatusSpy = vi.spyOn(stickyElement, 'setStatus')

      const scroll = new MotionStickyScroll({}, () => stickyElement)
      scroll.onMounted()
      vi.runAllTimers()

      expect(setStatusSpy).toHaveBeenCalledWith(false)

      scroll.onUnmounted()
    })

    it('should short-circuit getPositionElement when positionStyle is undefined and skip setStatus when positionElement is undefined', () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      document.body.appendChild(container)
      const stickyElement = new MotionStickyElement({ elementScroll: container }, ref(target))

      const styleSpy = vi.spyOn(stickyElement, 'getPositionStyle').mockReturnValue(undefined)
      const positionSpy = vi.spyOn(stickyElement, 'getPositionElement')
      const setStatusSpy = vi.spyOn(stickyElement, 'setStatus')

      const scroll = new MotionStickyScroll({}, () => stickyElement)
      scroll.onMounted()
      vi.runAllTimers()

      expect(positionSpy).not.toHaveBeenCalled()
      expect(setStatusSpy).not.toHaveBeenCalled()

      styleSpy.mockReturnValue({ top: 0, bottom: undefined })
      positionSpy.mockReturnValue(undefined)
      container.dispatchEvent(new Event('scroll'))

      expect(positionSpy).toHaveBeenCalledTimes(1)
      expect(setStatusSpy).not.toHaveBeenCalled()

      scroll.onUnmounted()
    })
  })

  describe('Lifecycle, reactive rebinding, and resource cleanup', () => {
    it('should clean up old listener when reactive eventElement or target element changes', async () => {
      const containerA = document.createElement('div')
      const containerB = document.createElement('div')
      const targetA = document.createElement('div')
      const targetB = document.createElement('div')
      document.body.append(containerA, containerB)

      const removeASpy = vi.spyOn(containerA, 'removeEventListener')
      const addBSpy = vi.spyOn(containerB, 'addEventListener')
      const removeBSpy = vi.spyOn(containerB, 'removeEventListener')

      const props = reactive<MotionStickyProps>({ elementScroll: containerA })
      const elementRef = ref<HTMLElement | undefined>(targetA)
      const stickyElement = new MotionStickyElement(props, elementRef)

      const scroll = new MotionStickyScroll(props, () => stickyElement)
      scroll.onMounted()

      props.elementScroll = containerB
      await nextTick()

      expect(removeASpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })
      expect(addBSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })

      elementRef.value = targetB
      await nextTick()

      expect(removeBSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })
      expect(addBSpy.mock.calls.filter(([event]) => event === 'scroll')).toHaveLength(2)
      expect(addBSpy.mock.calls.filter(([event]) => event === 'resize')).toHaveLength(2)
      expect(removeBSpy.mock.calls.filter(([event]) => event === 'resize')).toHaveLength(1)

      scroll.onUnmounted()
    })

    it('should stop listeners, watcher, and cancel pending animation frame on unmount', async () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      document.body.appendChild(container)

      const removeSpy = vi.spyOn(container, 'removeEventListener')
      const cancelFrameSpy = vi.spyOn(window, 'cancelAnimationFrame')

      const elementRef = ref<HTMLElement | undefined>(target)
      const stickyElement = new MotionStickyElement({ elementScroll: container }, elementRef)
      const setStatusSpy = vi.spyOn(stickyElement, 'setStatus')
      vi.spyOn(stickyElement, 'getPositionStyle').mockReturnValue({ top: 0, bottom: 0 })
      vi.spyOn(stickyElement, 'getPositionElement').mockReturnValue({ top: 0, bottom: 0 })

      const scroll = new MotionStickyScroll({}, () => stickyElement)
      scroll.onMounted()

      scroll.onUnmounted()

      expect(removeSpy).toHaveBeenCalledWith('scroll', expect.any(Function), { passive: true })
      expect(cancelFrameSpy).toHaveBeenCalled()

      vi.runAllTimers()
      expect(setStatusSpy).not.toHaveBeenCalled()

      const addSpyAfterUnmount = vi.spyOn(container, 'addEventListener')
      elementRef.value = document.createElement('div')
      await nextTick()
      expect(addSpyAfterUnmount).not.toHaveBeenCalled()
    })

    it('should coalesce repeated update calls by canceling previous animation frames via DesignLifecycleAbstract', () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      document.body.appendChild(container)

      const cancelFrameSpy = vi.spyOn(window, 'cancelAnimationFrame')
      const stickyElement = new MotionStickyElement({ elementScroll: container }, ref(target))
      vi.spyOn(stickyElement, 'getPositionStyle').mockReturnValue({ top: 0, bottom: 0 })
      vi.spyOn(stickyElement, 'getPositionElement').mockReturnValue({ top: 0, bottom: 100 })
      const setStatusSpy = vi.spyOn(stickyElement, 'setStatus')

      const scroll = new MotionStickyScroll({}, () => stickyElement)
      scroll.update()
      scroll.update()

      expect(cancelFrameSpy).toHaveBeenCalled()

      vi.runAllTimers()
      expect(setStatusSpy).toHaveBeenCalledTimes(1)

      scroll.stopAll()
    })

    it('should cleanly replace listeners and watchers on repeated onMounted and stop everything via stopAll', async () => {
      const container = document.createElement('div')
      const target = document.createElement('div')
      document.body.appendChild(container)

      const removeSpy = vi.spyOn(container, 'removeEventListener')
      const elementRef = ref<HTMLElement | undefined>(target)
      const stickyElement = new MotionStickyElement({ elementScroll: container }, elementRef)

      const scroll = new MotionStickyScroll({}, () => stickyElement)
      scroll.onMounted()
      scroll.onMounted()

      expect(removeSpy.mock.calls.map(([event]) => event).sort()).toEqual(['resize', 'scroll'])

      removeSpy.mockClear()
      scroll.stopAll()
      expect(removeSpy.mock.calls.map(([event]) => event).sort()).toEqual(['resize', 'scroll'])

      const addSpyAfterStop = vi.spyOn(container, 'addEventListener')
      elementRef.value = document.createElement('div')
      await nextTick()
      expect(addSpyAfterStop).not.toHaveBeenCalled()
    })
  })

  describe('Instance isolation and non-DOM runtime safety', () => {
    it('should isolate scroll listeners and status updates across independent instances', () => {
      const containerA = document.createElement('div')
      const containerB = document.createElement('div')
      const targetA = document.createElement('div')
      const targetB = document.createElement('div')
      document.body.append(containerA, containerB)

      const stickyA = new MotionStickyElement({ elementScroll: containerA }, ref(targetA))
      const stickyB = new MotionStickyElement({ elementScroll: containerB }, ref(targetB))

      vi.spyOn(stickyA, 'getPositionStyle').mockReturnValue({ top: 0, bottom: undefined })
      vi.spyOn(stickyA, 'getPositionElement').mockReturnValue({ top: 0, bottom: 100 })
      vi.spyOn(stickyB, 'getPositionStyle').mockReturnValue({ top: 0, bottom: undefined })
      vi.spyOn(stickyB, 'getPositionElement').mockReturnValue({ top: 50, bottom: 100 })

      const setStatusA = vi.spyOn(stickyA, 'setStatus')
      const setStatusB = vi.spyOn(stickyB, 'setStatus')

      const scrollA = new MotionStickyScroll({}, () => stickyA)
      const scrollB = new MotionStickyScroll({}, () => stickyB)

      scrollA.onMounted()
      scrollB.onMounted()

      containerA.dispatchEvent(new Event('scroll'))
      expect(setStatusA).toHaveBeenCalledTimes(1)
      expect(setStatusA).toHaveBeenCalledWith(true)
      expect(setStatusB).not.toHaveBeenCalled()

      scrollA.onUnmounted()
      containerB.dispatchEvent(new Event('scroll'))
      expect(setStatusB).toHaveBeenCalledTimes(1)
      expect(setStatusB).toHaveBeenCalledWith(false)

      scrollB.onUnmounted()
    })

    it('should not throw or register listeners when update runs in non-DOM runtime', () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const addListenerSpy = vi.spyOn(window, 'addEventListener')
      const stickyElement = new MotionStickyElement({}, ref())
      const scroll = new MotionStickyScroll({}, () => stickyElement)

      expect(() => scroll.update()).not.toThrow()
      expect(addListenerSpy).not.toHaveBeenCalled()
    })
  })
})
