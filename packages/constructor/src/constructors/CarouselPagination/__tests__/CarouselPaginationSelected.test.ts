// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { nextTick, reactive } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { ModelInclude } from '../../../classes/ModelInclude'
import { CarouselPaginationSelected } from '../CarouselPaginationSelected'
import type { CarouselPaginationProps } from '../props'
import type { CarouselPaginationEmits } from '../types'

describe('CarouselPaginationSelected', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  const createInstance = (
    customProps: Partial<CarouselPaginationProps> = {},
    withModel: boolean = true
  ) => {
    const props = reactive<CarouselPaginationProps>({
      count: 5,
      ...customProps
    })
    const emits = vi.fn()
    const model = new ModelInclude<number>('selected', emits)
    const modelGetter = withModel ? vi.fn(() => model) : undefined
    const selected = new CarouselPaginationSelected(
      props,
      modelGetter,
      emits as unknown as ConstrEmit<CarouselPaginationEmits>
    )

    return { selected, props, emits, model, modelGetter }
  }

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should compute total count from numeric and string props', () => {
      const { selected, props } = createInstance({ count: 5 })

      expectTypeOf(selected.get()).toEqualTypeOf<number>()
      expectTypeOf(selected.total.value).toEqualTypeOf<number>()
      expectTypeOf(selected.item.value).toEqualTypeOf<number>()
      expectTypeOf(selected.set).toEqualTypeOf<(index: number | string) => void>()
      expectTypeOf(selected.next).toEqualTypeOf<() => void>()
      expectTypeOf(selected.previous).toEqualTypeOf<() => void>()

      expect(selected.total.value).toBe(5)

      props.count = '12'
      expect(selected.total.value).toBe(12)

      props.count = 3.9
      expect(selected.total.value).toBe(3)
    })

    it('should initialize active slide synchronously from selected or modelSelected without invoking model eagerly', () => {
      const { selected, modelGetter } = createInstance({ count: 5, selected: 3 })

      expect(selected.get()).toBe(3)
      expect(selected.item.value).toBe(3)
      expect(modelGetter).not.toHaveBeenCalled()

      const { selected: fromModel } = createInstance({ count: 5, modelSelected: 4 })
      expect(fromModel.get()).toBe(4)
    })

    it('should update item, emit change, and emit model updates on set', () => {
      const { selected, emits, modelGetter } = createInstance({ count: 5, selected: 1 })

      selected.set(3)
      expect(selected.get()).toBe(3)
      expect(modelGetter).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('change', 3)
      expect(emits).toHaveBeenCalledWith('update:selected', 3)
      expect(emits).toHaveBeenCalledWith('update:modelSelected', 3)

      // Setting the same index should be a no-op
      emits.mockClear()
      selected.set(3)
      expect(emits).not.toHaveBeenCalled()
    })

    it('should handle next and previous transitions within bounds', () => {
      const { selected, emits } = createInstance({ count: 3, selected: 2 })

      selected.next()
      expect(selected.get()).toBe(3)
      expect(emits).toHaveBeenCalledWith('change', 3)

      emits.mockClear()
      selected.next()
      expect(selected.get()).toBe(3)
      expect(emits).not.toHaveBeenCalled()

      selected.previous()
      expect(selected.get()).toBe(2)

      selected.previous()
      expect(selected.get()).toBe(1)

      emits.mockClear()
      selected.previous()
      expect(selected.get()).toBe(1)
      expect(emits).not.toHaveBeenCalled()
    })

    it('should maintain uncontrolled state and preserve or clamp active slide when count changes', async () => {
      const { selected, props } = createInstance({ count: 5 })
      selected.onMounted()

      expect(selected.get()).toBe(1)

      selected.set(4)
      expect(selected.get()).toBe(4)

      // Increasing count in uncontrolled mode must preserve current active slide
      props.count = 8
      await nextTick()
      expect(selected.get()).toBe(4)

      // Shrinking count below current slide must clamp active slide to new total
      props.count = 2
      await nextTick()
      expect(selected.get()).toBe(2)

      selected.stopWatch()
    })
  })

  describe('Boundary values, zero/falsy traps, and limit thresholds', () => {
    it('should safely handle 0, negative, NaN, and Infinity for count and index', () => {
      const { selected, props } = createInstance({ count: -3, selected: 2 })

      expect(selected.total.value).toBe(0)
      expect(selected.get()).toBe(1)

      props.count = Number.NaN
      expect(selected.total.value).toBe(0)

      props.count = Number.POSITIVE_INFINITY
      expect(selected.total.value).toBe(0)

      props.count = ''
      expect(selected.total.value).toBe(0)

      props.count = '   '
      expect(selected.total.value).toBe(0)

      props.count = 'invalid'
      expect(selected.total.value).toBe(0)

      props.count = undefined
      expect(selected.total.value).toBe(0)

      props.count = 4
      selected.set(10)
      expect(selected.get()).toBe(4)

      selected.set(0)
      expect(selected.get()).toBe(1)

      selected.set(-5)
      expect(selected.get()).toBe(1)

      selected.set(Number.POSITIVE_INFINITY)
      expect(selected.get()).toBe(1)

      selected.set(Number.NEGATIVE_INFINITY)
      expect(selected.get()).toBe(1)

      selected.set(Number.NaN)
      expect(selected.get()).toBe(1)
    })

    it('should prioritize modelSelected over selected including numeric 0 and fall back to selected when modelSelected becomes undefined', async () => {
      const { selected, props } = createInstance({
        count: 5,
        selected: 4,
        modelSelected: 0
      })
      selected.onMounted()

      expect(selected.get()).toBe(1)

      props.modelSelected = 3
      await nextTick()
      expect(selected.get()).toBe(3)

      props.modelSelected = undefined
      await nextTick()
      expect(selected.get()).toBe(4)

      selected.stopWatch()
    })

    it('should clamp floating point and string indices correctly in both props and set()', () => {
      const { selected } = createInstance({ count: 5, selected: '3' })
      expect(selected.get()).toBe(3)

      selected.set(2.9)
      expect(selected.get()).toBe(2)

      selected.set('4')
      expect(selected.get()).toBe(4)
    })
  })

  describe('Lifecycle, reactivity, and resource cleanup', () => {
    it('should synchronize props reactively only after onMounted and stop watching on onUnmounted', async () => {
      const { selected, props } = createInstance({ count: 5, selected: 2 }, false)

      // Before onMounted, no watcher is active yet
      props.selected = 4
      await nextTick()
      expect(selected.get()).toBe(2)

      // Mounting syncs immediately and activates reactive watcher
      selected.onMounted()
      expect(selected.get()).toBe(4)

      props.selected = 5
      await nextTick()
      expect(selected.get()).toBe(5)

      props.selected = 10
      await nextTick()
      expect(selected.get()).toBe(5)

      props.count = 3
      await nextTick()
      expect(selected.get()).toBe(3)

      // Calling onMounted repeatedly must replace previous watcher cleanly without duplicates
      selected.onMounted()

      props.selected = 2
      await nextTick()
      expect(selected.get()).toBe(2)

      // Unmounting / stopAll stops watcher cleanly
      selected.stopAll()

      props.selected = 1
      await nextTick()
      expect(selected.get()).toBe(2)
    })

    it('should operate safely without optional model and emits callbacks and handle stopAll when unmounted', () => {
      const props = reactive<CarouselPaginationProps>({ count: 4 })
      const selected = new CarouselPaginationSelected(props)

      expect(selected.get()).toBe(1)
      selected.set(3)
      expect(selected.get()).toBe(3)

      selected.next()
      expect(selected.get()).toBe(4)

      selected.previous()
      expect(selected.get()).toBe(3)

      // Calling stopAll without prior onMounted should be a safe no-op
      expect(() => selected.stopAll()).not.toThrow()
    })

    it('should not emit events when calling set while total is 0 or fractional below 1', () => {
      const { selected, props, emits } = createInstance({ count: 0.9, selected: 3 })

      expect(selected.total.value).toBe(0)
      expect(selected.get()).toBe(1)

      selected.set(3)
      expect(selected.get()).toBe(1)
      expect(emits).not.toHaveBeenCalled()

      selected.next()
      selected.previous()
      expect(selected.get()).toBe(1)
      expect(emits).not.toHaveBeenCalled()

      props.count = 3
      selected.set('  2  ')
      expect(selected.get()).toBe(2)
      expect(emits).toHaveBeenCalledWith('change', 2)
    })

    it('should emit update:selected when controlled selected exceeds shrinking count after mount', async () => {
      const { selected, props, emits } = createInstance({ count: 10, modelSelected: 8 })
      selected.onMounted()

      props.count = 5
      await nextTick()
      expect(selected.get()).toBe(5)
      expect(emits).toHaveBeenCalledWith('change', 5)
      expect(emits).toHaveBeenCalledWith('update:selected', 5)
      expect(emits).toHaveBeenCalledWith('update:modelSelected', 5)

      selected.stopAll()
    })

    it('should clamp initial selected exceeding count and isolate state between separate instances', () => {
      const clamped = createInstance({ count: 3, selected: 10 })
      expect(clamped.selected.get()).toBe(3)

      const first = createInstance({ count: 5, selected: 2 })
      const second = createInstance({ count: 5, selected: 4 })

      first.selected.set(5)
      expect(first.selected.get()).toBe(5)
      expect(second.selected.get()).toBe(4)
    })
  })
})
