// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi, type Mock } from 'vitest'
import type { ConstrEmit } from '@dxtmisha/functional'

import type { DraggableWrapperClient } from '../DraggableWrapperClient'
import { DraggableWrapperEmit } from '../DraggableWrapperEmit'
import type { DraggableWrapperItem } from '../DraggableWrapperItem'
import type { DraggableWrapperSquare } from '../DraggableWrapperSquare'
import type { DraggableWrapperEmits } from '../types'

interface MockEmitDependencies {
  activeElement?: HTMLElement
  goElement?: HTMLElement
  selectionElements?: HTMLElement[]
  values?: (string | undefined)[]
  isDrop?: boolean
  isBefore?: boolean
  emits?: Mock
}

/**
 * Helper creating DraggableWrapperEmit with strictly typed mock dependencies.
 *
 * Вспомогательная функция для создания DraggableWrapperEmit со строго типизированными мок-зависимостями.
 */
function createEmitContext(options: MockEmitDependencies = {}) {
  const client = {
    hasDrop: () => options.isDrop ?? false
  } as unknown as DraggableWrapperClient

  const item = {
    getActive: () => ({ get: () => options.activeElement }),
    getGo: () => ({ get: () => options.goElement }),
    getSelection: () => ({ get: () => options.selectionElements }),
    getValues: () => options.values ?? []
  } as unknown as DraggableWrapperItem

  const square = {
    isBefore: () => options.isBefore ?? false
  } as unknown as DraggableWrapperSquare

  const clientGetter = vi.fn(() => client)
  const itemGetter = vi.fn(() => item)
  const squareGetter = vi.fn(() => square)

  const emitHelper = new DraggableWrapperEmit(
    clientGetter,
    itemGetter,
    squareGetter,
    options.emits as unknown as ConstrEmit<DraggableWrapperEmits> | undefined
  )

  return {
    emitHelper,
    clientGetter,
    itemGetter,
    squareGetter
  }
}

describe('DraggableWrapperEmit', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path)', () => {
    it('should not invoke dependency getters inside constructor', () => {
      const emits = vi.fn<ConstrEmit<DraggableWrapperEmits>>()
      const { clientGetter, itemGetter, squareGetter } = createEmitContext({ emits })

      expect(clientGetter).not.toHaveBeenCalled()
      expect(itemGetter).not.toHaveBeenCalled()
      expect(squareGetter).not.toHaveBeenCalled()
    })

    it('should emit position event after 240ms when hasDrop() is false', () => {
      vi.useFakeTimers()

      const activeElement = document.createElement('div')
      activeElement.dataset.value = 'active-item'
      const goElement = document.createElement('div')
      goElement.dataset.value = 'target-item'
      const emits = vi.fn<ConstrEmit<DraggableWrapperEmits>>()

      const { emitHelper } = createEmitContext({
        activeElement,
        goElement,
        selectionElements: [],
        values: ['active-item'],
        isDrop: false,
        isBefore: true,
        emits
      })

      emitHelper.on()

      expect(emits).not.toHaveBeenCalled()
      vi.advanceTimersByTime(239)
      expect(emits).not.toHaveBeenCalled()

      vi.advanceTimersByTime(1)
      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('position', {
        active: activeElement,
        selection: [],
        to: goElement,
        value: ['active-item', 'target-item'],
        valueActive: 'active-item',
        valueSelection: ['active-item'],
        valueTo: 'target-item',
        before: true
      })
    })

    it('should emit drop event when hasDrop() is true', () => {
      vi.useFakeTimers()

      const activeElement = document.createElement('div')
      activeElement.dataset.value = 'card-1'
      const goElement = document.createElement('div')
      goElement.dataset.value = 'zone-2'
      const emits = vi.fn<ConstrEmit<DraggableWrapperEmits>>()

      const { emitHelper } = createEmitContext({
        activeElement,
        goElement,
        selectionElements: [activeElement],
        values: ['card-1'],
        isDrop: true,
        isBefore: false,
        emits
      })

      emitHelper.on()
      vi.advanceTimersByTime(240)

      expect(emits).toHaveBeenCalledWith('drop', expect.objectContaining({
        valueActive: 'card-1',
        valueTo: 'zone-2',
        before: false
      }))
    })
  })

  describe('Boundary values and edge cases', () => {
    it('should not emit if active element is missing', () => {
      vi.useFakeTimers()

      const goElement = document.createElement('div')
      const emits = vi.fn<ConstrEmit<DraggableWrapperEmits>>()
      const { emitHelper } = createEmitContext({
        goElement,
        selectionElements: [],
        values: [],
        isDrop: false,
        isBefore: true,
        emits
      })

      emitHelper.on()
      vi.advanceTimersByTime(300)
      expect(emits).not.toHaveBeenCalled()
    })

    it('should not emit if target drop element is missing', () => {
      vi.useFakeTimers()

      const activeElement = document.createElement('div')
      const emits = vi.fn<ConstrEmit<DraggableWrapperEmits>>()
      const { emitHelper } = createEmitContext({
        activeElement,
        selectionElements: [],
        values: [],
        isDrop: false,
        isBefore: true,
        emits
      })

      emitHelper.on()
      vi.advanceTimersByTime(300)
      expect(emits).not.toHaveBeenCalled()
    })

    it('should safely execute without throws when emits callback is undefined', () => {
      vi.useFakeTimers()

      const activeElement = document.createElement('div')
      const goElement = document.createElement('div')
      const { emitHelper } = createEmitContext({
        activeElement,
        goElement,
        isDrop: false,
        isBefore: true
      })

      expect(() => {
        emitHelper.on()
        vi.advanceTimersByTime(300)
      }).not.toThrow()
    })

    it('should handle elements without dataset.value gracefully', () => {
      vi.useFakeTimers()

      const activeElement = document.createElement('div')
      const goElement = document.createElement('div')
      const emits = vi.fn<ConstrEmit<DraggableWrapperEmits>>()
      const { emitHelper } = createEmitContext({
        activeElement,
        goElement,
        isDrop: false,
        isBefore: false,
        emits
      })

      emitHelper.on()
      vi.advanceTimersByTime(240)

      expect(emits).toHaveBeenCalledWith('position', expect.objectContaining({
        value: [undefined, undefined],
        valueActive: undefined,
        valueTo: undefined
      }))
    })
  })

  describe('Lifecycle and cleanup', () => {
    it('should cancel pending emit timeout on stop(), onUnmounted(), and stopAll()', () => {
      vi.useFakeTimers()

      const activeElement = document.createElement('div')
      activeElement.dataset.value = 'item-1'
      const goElement = document.createElement('div')
      goElement.dataset.value = 'item-2'
      const emits = vi.fn<ConstrEmit<DraggableWrapperEmits>>()

      const { emitHelper } = createEmitContext({
        activeElement,
        goElement,
        selectionElements: [],
        values: ['item-1'],
        isDrop: true,
        isBefore: false,
        emits
      })

      // Direct stop() cancels pending timeout
      emitHelper.on()
      vi.advanceTimersByTime(100)
      emitHelper.stop()
      vi.advanceTimersByTime(500)
      expect(emits).not.toHaveBeenCalled()

      // onUnmounted() cancels pending timeout
      emitHelper.on()
      vi.advanceTimersByTime(100)
      emitHelper.onUnmounted()
      vi.advanceTimersByTime(500)
      expect(emits).not.toHaveBeenCalled()

      // stopAll() inherited from DesignLifecycleDelayAbstract cancels pending timeout and clears pending callback
      emitHelper.on()
      vi.advanceTimersByTime(100)
      emitHelper.stopAll()
      emitHelper.flush()
      vi.advanceTimersByTime(500)
      expect(emits).not.toHaveBeenCalled()

      // Replacing pending timer on repeated on() calls fires only once
      emitHelper.on()
      vi.advanceTimersByTime(100)
      emitHelper.on()
      vi.advanceTimersByTime(240)
      expect(emits).toHaveBeenCalledTimes(1)
    })

    it('should synchronously flush pending emission once, ignore empty/cancelled flushes, and resist re-entrant flush calls', () => {
      vi.useFakeTimers()

      const activeElement = document.createElement('div')
      activeElement.dataset.value = 'item-a'
      const goElement = document.createElement('div')
      goElement.dataset.value = 'item-b'
      const helperHolder: { current?: DraggableWrapperEmit } = {}

      const emits = vi.fn(() => {
        helperHolder.current?.flush()
      })

      const options: MockEmitDependencies = {
        activeElement,
        goElement,
        selectionElements: [activeElement],
        values: ['item-a'],
        isDrop: false,
        isBefore: true,
        emits
      }

      const { emitHelper } = createEmitContext(options)
      helperHolder.current = emitHelper

      // Empty flush is a safe no-op
      expect(() => emitHelper.flush()).not.toThrow()
      expect(emits).not.toHaveBeenCalled()

      // Schedule emission then immediately reset underlying state (simulating position.reset())
      emitHelper.on()
      options.activeElement = undefined
      options.goElement = undefined
      options.isDrop = true

      // Flush emits snapshotted payload synchronously and cancels timer
      emitHelper.flush()
      expect(emits).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('position', expect.objectContaining({
        active: activeElement,
        to: goElement,
        valueActive: 'item-a',
        valueTo: 'item-b',
        before: true
      }))

      // Repeated flush and advancing timers must not re-emit
      emitHelper.flush()
      vi.advanceTimersByTime(500)
      expect(emits).toHaveBeenCalledTimes(1)

      // Flush after stop() or onUnmounted() must not emit
      options.activeElement = activeElement
      options.goElement = goElement
      emitHelper.on()
      emitHelper.stop()
      emitHelper.flush()
      expect(emits).toHaveBeenCalledTimes(1)

      emitHelper.on()
      emitHelper.onUnmounted()
      emitHelper.flush()
      expect(emits).toHaveBeenCalledTimes(1)
    })
  })
})
