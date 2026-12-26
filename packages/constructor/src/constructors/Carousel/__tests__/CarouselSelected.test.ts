// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import type { ModelInclude } from '../../../classes/ModelInclude'
import { CarouselSelected } from '../CarouselSelected'
import type { CarouselTrack } from '../CarouselTrack'
import type { CarouselProps } from '../props'
import type { CarouselEmits } from '../types'

describe('CarouselSelected', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).reverse().forEach(scope => scope.stop())
    vi.restoreAllMocks()
  })

  const createSelected = (
    customProps: Partial<CarouselProps> = {},
    initialTotal: number = 5
  ) => {
    const scope = effectScope()
    scopes.push(scope)
    const props = reactive<CarouselProps>({ ...customProps })
    const total = reactive({ value: initialTotal })
    const emits = vi.fn()
    const modelEmit = vi.fn()
    const scrollToSlide = vi.fn()

    let selected!: CarouselSelected
    scope.run(() => {
      selected = new CarouselSelected(
        props,
        () => total.value,
        () => 1,
        () => total.value,
        () => 1,
        () => ({ emit: modelEmit } as unknown as ModelInclude<number>),
        () => ({ scrollToSlide } as unknown as CarouselTrack),
        emits as unknown as ConstrEmit<CarouselEmits>
      )
    })

    return { selected, props, total, emits, modelEmit, scrollToSlide }
  }

  it('clamps invalid, zero, negative, NaN, and oversized values in list mode', () => {
    const { selected } = createSelected({ list: [{}, {}, {}], selected: 10 }, 3)
    expect(selected.get()).toBe(3)

    selected.set(0)
    expect(selected.get()).toBe(1)

    selected.set(-5)
    expect(selected.get()).toBe(1)

    selected.set('abc')
    expect(selected.get()).toBe(1)

    selected.set('2')
    expect(selected.get()).toBe(2)
  })

  it('preserves slotted initial selected before mount and clamps on clamp()', () => {
    const { selected, total, scrollToSlide } = createSelected({ selected: 3 }, 0)
    expect(selected.get()).toBe(3)

    // After DOM measures 5 slides, 3 remains valid
    total.value = 5
    selected.clamp()
    expect(selected.get()).toBe(3)

    // If slides shrink to 2, clamp adjusts to 2 and scrolls immediately
    total.value = 2
    selected.clamp()
    expect(selected.get()).toBe(2)
    expect(scrollToSlide).toHaveBeenCalledWith(2, 'auto')
  })

  it('handles syncFromScroll without triggering programmatic scroll', () => {
    const { selected, emits, modelEmit, scrollToSlide } = createSelected({ selected: 1 }, 4)
    selected.syncFromScroll(3)

    expect(selected.get()).toBe(3)
    expect(emits).toHaveBeenCalledWith('change', 3, {
      selected: 3,
      previous: 1,
      total: 4,
      visible: 1
    })
    expect(modelEmit).toHaveBeenCalledWith(3)
    expect(scrollToSlide).not.toHaveBeenCalled()
  })

  it('syncs external selected and modelSelected prop updates after mount', async () => {
    const { selected, props, scrollToSlide } = createSelected({ selected: 1 }, 5)
    selected.onMounted()

    props.selected = 4
    await nextTick()
    expect(selected.get()).toBe(4)
    expect(scrollToSlide).toHaveBeenCalledWith(4)

    props.modelSelected = 2
    await nextTick()
    expect(selected.get()).toBe(2)
    expect(scrollToSlide).toHaveBeenCalledWith(2)

    selected.stopAll()
  })

  it('handles loop wrap on next/previous and respects disabled loop', () => {
    const { selected, props } = createSelected({ selected: 1, loop: false }, 3)
    selected.previous()
    expect(selected.get()).toBe(1)

    selected.last()
    expect(selected.get()).toBe(3)
    selected.next()
    expect(selected.get()).toBe(3)

    props.loop = true
    selected.next()
    expect(selected.get()).toBe(1)
    selected.previous()
    expect(selected.get()).toBe(3)
  })
})
