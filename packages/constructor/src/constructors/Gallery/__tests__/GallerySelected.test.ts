import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import type { ModelInclude } from '../../../classes/ModelInclude'
import { GallerySelected } from '../GallerySelected'
import type { GalleryZoom } from '../GalleryZoom'
import type { GalleryProps } from '../props'
import type { GalleryEmits } from '../types'
import { list } from './mocks'

describe('GallerySelected', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
  })

  const createSelected = (custom: GalleryProps = {}) => {
    const props = reactive<GalleryProps>({ list, ...custom })
    const emits = vi.fn()
    const modelEmit = vi.fn()
    const reset = vi.fn()
    const scope = effectScope()
    let selected!: GallerySelected

    scopes.push(scope)
    scope.run(() => {
      selected = new GallerySelected(
        props,
        () => ({ emit: modelEmit } as unknown as ModelInclude<number>),
        () => ({ reset } as unknown as GalleryZoom),
        emits as unknown as ConstrEmit<GalleryEmits>
      )
    })

    return { selected, props, emits, modelEmit, reset }
  }

  it('selects, resets the zoom, and emits once', () => {
    const { selected, emits, modelEmit, reset } = createSelected()

    selected.set(2)
    selected.set(2)

    expect(selected.get()).toBe(2)
    expect(reset).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledExactlyOnceWith('change', 2, list[1])
    expect(modelEmit).toHaveBeenCalledExactlyOnceWith(2)
  })

  it.each([
    ['next at the last image', 4, false, 'next', 4],
    ['next at the last image with loop', 4, true, 'next', 1],
    ['previous at the first image', 1, false, 'previous', 1],
    ['previous at the first image with loop', 1, true, 'previous', 4],
    ['next in the middle', 2, false, 'next', 3],
    ['previous in the middle', 2, false, 'previous', 1]
  ] as const)('handles %s', (_name, start, loop, action, expected) => {
    const { selected } = createSelected({ selected: start, loop })

    selected[action]()

    expect(selected.get()).toBe(expected)
  })

  it('follows the parent without emitting back', async () => {
    const { selected, props, emits, reset } = createSelected()

    selected.onMounted()
    props.modelSelected = 3
    await nextTick()

    expect(selected.get()).toBe(3)
    expect(reset).toHaveBeenCalledTimes(1)
    expect(emits).not.toHaveBeenCalled()
  })

  it('moves back into a shortened list', async () => {
    const { selected, props } = createSelected({ selected: 4 })

    selected.onMounted()
    props.list = list.slice(0, 2)
    await nextTick()

    expect(selected.get()).toBe(2)
  })

  it('keeps the requested index until the list arrives', () => {
    expect(createSelected({ list: [], selected: 3 }).selected.get()).toBe(3)
  })
})
