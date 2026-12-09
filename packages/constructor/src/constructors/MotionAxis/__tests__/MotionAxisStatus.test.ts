// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { type Ref, ref } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { MotionAxisStatus } from '../MotionAxisStatus'
import type { MotionAxisElement } from '../MotionAxisElement'
import type { MotionAxisPrevious } from '../MotionAxisPrevious'
import type { MotionAxisSelected } from '../MotionAxisSelected'
import type { MotionAxisStyles } from '../MotionAxisStyles'
import type { MotionAxisSelectedValue } from '../basicTypes'
import type { MotionAxisEmits } from '../types'

describe('MotionAxisStatus', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  function createDependencies(initialSelected?: string) {
    const selectedValue = ref<MotionAxisSelectedValue>(initialSelected)
    const preparationElement = document.createElement('div')
    Object.defineProperty(preparationElement, 'offsetHeight', {
      configurable: true,
      get: () => 120
    })

    const mockElement = {
      clearEvent: vi.fn(),
      toStart: vi.fn(),
      toEnd: vi.fn(),
      toMove: vi.fn(),
      toStop: vi.fn(),
      blockScroll: vi.fn(),
      returnScroll: vi.fn(),
      initEvent: vi.fn(),
      getElementPreparation: vi.fn(() => preparationElement),
      get: vi.fn(() => document.createElement('div'))
    } as unknown as MotionAxisElement

    const mockPrevious = {
      get: vi.fn(() => undefined as MotionAxisSelectedValue),
      set: vi.fn()
    } as unknown as MotionAxisPrevious

    const mockSelected = {
      item: selectedValue,
      is: (value?: MotionAxisSelectedValue) => selectedValue.value === value,
      set: vi.fn((value?: MotionAxisSelectedValue) => {
        selectedValue.value = value
        return mockSelected
      })
    } as unknown as MotionAxisSelected

    const mockStyles = {
      addNext: vi.fn()
    } as unknown as MotionAxisStyles

    const emits = vi.fn() as unknown as ConstrEmit<MotionAxisEmits>
    const elementGetter = vi.fn(() => mockElement)
    const previousGetter = vi.fn(() => mockPrevious)
    const selectedGetter = vi.fn(() => mockSelected)
    const stylesGetter = vi.fn(() => mockStyles)

    return {
      selectedValue,
      preparationElement,
      mockElement,
      mockPrevious,
      mockSelected,
      mockStyles,
      emits,
      elementGetter,
      previousGetter,
      selectedGetter,
      stylesGetter
    }
  }

  function mockAnimationFrameQueue() {
    const rafQueue: FrameRequestCallback[] = []
    let nextId = 0
    const rafSpy = vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((callback) => {
      rafQueue.push(callback)
      return ++nextId
    })
    const cancelSpy = vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {})

    return {
      rafQueue,
      rafSpy,
      cancelSpy
    }
  }

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should initialize active state from modelSelected ?? selected, support setFlash(), and skip duplicate set()', () => {
      const deps = createDependencies('slide-1')
      const status = new MotionAxisStatus(
        { selected: 'slide-1' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter,
        deps.emits
      )

      expect(status.isActive('slide-1')).toBe(true)
      expect(status.isPreparation('slide-1')).toBe(false)
      expect(status.get()).toBe('slide-1')

      // Same slide should short-circuit without starting animation
      const chained = status.set('slide-1')
      expect(chained).toBe(status)
      expect(deps.elementGetter).not.toHaveBeenCalled()

      // setFlash updates active immediately without instantiating element/previous when idle
      const flashChained = status.setFlash('slide-3')
      expect(flashChained).toBe(status)
      expect(status.isActive('slide-3')).toBe(true)
      expect(deps.mockSelected.set).toHaveBeenCalledWith('slide-3')
      expect(deps.elementGetter).not.toHaveBeenCalled()
      expect(deps.previousGetter).not.toHaveBeenCalled()

      // modelSelected takes precedence over selected (including empty string)
      const modelStatus = new MotionAxisStatus(
        { modelSelected: 'model-slide', selected: 'fallback-slide' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter
      )
      expect(modelStatus.isActive('model-slide')).toBe(true)
      expect(modelStatus.isActive('fallback-slide')).toBe(false)

      const emptyModelStatus = new MotionAxisStatus(
        { modelSelected: '', selected: 'fallback-slide' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter
      )
      expect(emptyModelStatus.isActive('')).toBe(true)
      expect(emptyModelStatus.isActive('fallback-slide')).toBe(false)
    })

    it('should execute full animation transition sequence and emit start/end events', () => {
      const { rafQueue } = mockAnimationFrameQueue()
      const deps = createDependencies('slide-1')
      vi.mocked(deps.mockPrevious.get).mockReturnValue('slide-1')

      const status = new MotionAxisStatus(
        { selected: 'slide-1' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter,
        deps.emits
      )

      status.set('slide-2')

      expect(deps.mockElement.clearEvent).toHaveBeenCalledTimes(1)
      expect(deps.mockElement.toStop).toHaveBeenCalledTimes(1)
      expect(deps.mockElement.toStart).toHaveBeenCalledTimes(1)
      expect(deps.mockPrevious.set).toHaveBeenCalledWith('slide-1')
      expect(status.isPreparation('slide-2')).toBe(true)
      expect(deps.mockElement.blockScroll).toHaveBeenCalledTimes(1)
      expect(rafQueue).toHaveLength(1)

      // Frame 1: preparation element ready -> addNext() and schedule Frame 2
      rafQueue.shift()!(0)
      expect(deps.mockStyles.addNext).toHaveBeenCalledTimes(1)
      expect(rafQueue).toHaveLength(1)

      // Frame 2: toEnd(), toMove(), initEvent(), active updated, emit start
      rafQueue.shift()!(16)
      expect(deps.mockElement.toEnd).toHaveBeenCalledTimes(1)
      expect(deps.mockElement.toMove).toHaveBeenCalledTimes(1)
      expect(status.isActive('slide-2')).toBe(true)
      expect(deps.emits).toHaveBeenCalledWith('start', 'slide-2')
      expect(deps.emits).toHaveBeenCalledWith('motionAxis', {
        type: 'start',
        selected: 'slide-2',
        previous: 'slide-1',
        preparation: 'slide-2',
        active: 'slide-2'
      })

      // Transition end callback
      const endCallback = vi.mocked(deps.mockElement.initEvent).mock.calls[0]?.[0]
      expect(endCallback).toBeTypeOf('function')
      endCallback!()

      expect(deps.mockPrevious.set).toHaveBeenCalledWith(undefined)
      expect(status.isPreparation('slide-2')).toBe(false)
      expect(deps.emits).toHaveBeenCalledWith('end', 'slide-2')
      expect(deps.mockElement.returnScroll).toHaveBeenCalledTimes(1)
    })

    it('should preserve exact TypeScript method and reactive property contracts', () => {
      const deps = createDependencies('slide-1')
      const status = new MotionAxisStatus(
        { selected: 'slide-1' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter
      )

      expectTypeOf(status.active).toEqualTypeOf<Ref<MotionAxisSelectedValue>>()
      expectTypeOf(status.preparation).toEqualTypeOf<Ref<MotionAxisSelectedValue>>()
      expectTypeOf(status.isActive).toEqualTypeOf<(key?: MotionAxisSelectedValue) => boolean>()
      expectTypeOf(status.isPreparation).toEqualTypeOf<(key?: MotionAxisSelectedValue) => boolean>()
      expectTypeOf(status.get).toEqualTypeOf<() => MotionAxisSelectedValue>()
      expectTypeOf(status.set).toEqualTypeOf<(selected?: MotionAxisSelectedValue) => MotionAxisStatus>()
      expectTypeOf(status.setFlash).toEqualTypeOf<(selected?: MotionAxisSelectedValue) => MotionAxisStatus>()
    })
  })

  describe('Rapid switching, setFlash() interruption, and race-condition guards', () => {
    it('should clear active transition listener and move state before starting a rapid subsequent transition', () => {
      const { rafQueue, cancelSpy } = mockAnimationFrameQueue()
      const deps = createDependencies('slide-1')
      const status = new MotionAxisStatus(
        { selected: 'slide-1' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter,
        deps.emits
      )

      // Transition 1 enters active motion phase
      status.set('slide-2')
      rafQueue.shift()!(0)
      rafQueue.shift()!(16)
      expect(status.isActive('slide-2')).toBe(true)

      // Rapidly switch to slide-3 while Transition 1 is mid-animation
      status.set('slide-3')
      expect(deps.mockElement.clearEvent).toHaveBeenCalledTimes(2)
      expect(deps.mockElement.toStop).toHaveBeenCalledTimes(2)
      expect(deps.mockPrevious.set).toHaveBeenLastCalledWith('slide-2')
      expect(status.isPreparation('slide-3')).toBe(true)

      // Rapidly switch again during Frame 1 expectation -> cancels pending rAF
      status.set('slide-4')
      expect(cancelSpy).toHaveBeenCalledTimes(1)
      expect(status.isPreparation('slide-4')).toBe(true)
    })

    it('should abort an in-flight transition cleanly when setFlash() is called mid-transition', () => {
      const { rafQueue, cancelSpy } = mockAnimationFrameQueue()
      const deps = createDependencies('slide-1')
      const status = new MotionAxisStatus(
        { selected: 'slide-1' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter,
        deps.emits
      )

      status.set('slide-2')
      expect(rafQueue).toHaveLength(1)
      expect(status.isPreparation('slide-2')).toBe(true)

      status.setFlash('slide-5')

      expect(cancelSpy).toHaveBeenCalledTimes(1)
      expect(deps.mockElement.clearEvent).toHaveBeenCalledTimes(2)
      expect(deps.mockElement.toEnd).toHaveBeenCalledTimes(1)
      expect(deps.mockElement.toStop).toHaveBeenCalledTimes(2)
      expect(deps.mockElement.returnScroll).toHaveBeenCalledTimes(1)
      expect(deps.mockPrevious.set).toHaveBeenLastCalledWith(undefined)
      expect(status.isPreparation('slide-2')).toBe(false)
      expect(status.isActive('slide-5')).toBe(true)
      expect(deps.emits).not.toHaveBeenCalled()
    })
  })

  describe('Boundary values, expectation bailouts, and lifecycle cleanup', () => {
    it('should clean up locked states and sync active when expectation limit is exhausted without emitting end', () => {
      const { rafQueue } = mockAnimationFrameQueue()
      const deps = createDependencies('slide-1')
      vi.mocked(deps.mockElement.getElementPreparation).mockReturnValue(null)

      const status = new MotionAxisStatus(
        { selected: 'slide-1' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter,
        deps.emits
      )

      status.set('slide-2')

      let iterations = 0
      while (rafQueue.length > 0 && iterations < 100) {
        iterations++
        rafQueue.shift()!(iterations * 16)
      }

      expect(iterations).toBe(64)
      expect(rafQueue).toHaveLength(0)
      expect(deps.mockStyles.addNext).not.toHaveBeenCalled()
      expect(status.isActive('slide-2')).toBe(true)
      expect(status.isPreparation('slide-2')).toBe(false)
      expect(deps.mockPrevious.set).toHaveBeenLastCalledWith(undefined)
      expect(deps.mockElement.toEnd).toHaveBeenCalledTimes(1)
      expect(deps.mockElement.returnScroll).toHaveBeenCalledTimes(1)
      expect(deps.emits).not.toHaveBeenCalled()
    })

    it('should abort cleanly without querying preparation when container element disappears before Frame 1', () => {
      const { rafQueue } = mockAnimationFrameQueue()
      const deps = createDependencies('slide-1')
      const status = new MotionAxisStatus(
        { selected: 'slide-1' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter,
        deps.emits
      )

      status.onMounted()
      status.set('slide-2')
      vi.mocked(deps.mockElement.get).mockReturnValue(undefined)

      rafQueue.shift()!(0)

      expect(deps.mockElement.getElementPreparation).not.toHaveBeenCalled()
      expect(deps.mockStyles.addNext).not.toHaveBeenCalled()
      expect(status.isActive('slide-2')).toBe(true)
      expect(status.isPreparation('slide-2')).toBe(false)
      expect(deps.mockElement.toEnd).toHaveBeenCalledTimes(1)
      expect(deps.mockElement.returnScroll).toHaveBeenCalledTimes(1)
      expect(deps.emits).not.toHaveBeenCalled()
    })

    it('should handle transition to undefined immediately without burning expectation frames', () => {
      const { rafSpy } = mockAnimationFrameQueue()
      const deps = createDependencies('slide-1')
      const status = new MotionAxisStatus(
        { selected: 'slide-1' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter,
        deps.emits
      )

      status.set()

      expect(rafSpy).not.toHaveBeenCalled()
      expect(deps.mockElement.blockScroll).not.toHaveBeenCalled()
      expect(status.isActive(undefined)).toBe(true)
      expect(status.get()).toBeUndefined()
    })

    it('should support empty string slide key in transitions and event emissions', () => {
      const { rafQueue } = mockAnimationFrameQueue()
      const deps = createDependencies('slide-1')
      const status = new MotionAxisStatus(
        { selected: 'slide-1' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter,
        deps.emits
      )

      status.set('')
      expect(status.isPreparation('')).toBe(true)

      rafQueue.shift()!(0)
      rafQueue.shift()!(16)

      expect(status.isActive('')).toBe(true)
      expect(deps.emits).toHaveBeenCalledWith('start', '')

      const endCallback = vi.mocked(deps.mockElement.initEvent).mock.calls[0]?.[0]
      endCallback!()
      expect(deps.emits).toHaveBeenCalledWith('end', '')
    })

    it('should cancel pending frames on unmount and stopAll() and block stale Frame 1 and Frame 2 callbacks', () => {
      const { rafQueue, cancelSpy } = mockAnimationFrameQueue()
      const deps = createDependencies('slide-1')
      const status = new MotionAxisStatus(
        { selected: 'slide-1' },
        deps.elementGetter,
        deps.previousGetter,
        deps.selectedGetter,
        deps.stylesGetter
      )

      status.onMounted()
      status.set('slide-2')
      expect(rafQueue).toHaveLength(1)

      status.onUnmounted()
      expect(cancelSpy).toHaveBeenCalledTimes(1)

      // Manual flush of stale Frame 1 after unmount must do nothing
      rafQueue.shift()!(0)
      expect(deps.mockStyles.addNext).not.toHaveBeenCalled()

      // Remount, reach Frame 2, then unmount before Frame 2 fires
      status.onMounted()
      status.start()
      rafQueue.shift()!(0)
      expect(deps.mockStyles.addNext).toHaveBeenCalledTimes(1)
      expect(rafQueue).toHaveLength(1)

      status.onUnmounted()
      rafQueue.shift()!(16)
      expect(deps.mockElement.initEvent).not.toHaveBeenCalled()

      // stopAll() cancels active pending frame directly
      status.onMounted()
      status.start()
      const cancelCountBefore = cancelSpy.mock.calls.length
      status.stopAll()
      expect(cancelSpy).toHaveBeenCalledTimes(cancelCountBefore + 1)
    })
  })
})
