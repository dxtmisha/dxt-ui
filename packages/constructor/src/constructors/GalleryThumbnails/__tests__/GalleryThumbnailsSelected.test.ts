// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import type { ModelInclude } from '../../../classes/ModelInclude'
import { GalleryThumbnailsSelected } from '../GalleryThumbnailsSelected'
import type { GalleryThumbnailsProps } from '../props'
import type { GalleryThumbnailsEmits } from '../types'
import { list } from './mocks'

describe('GalleryThumbnailsSelected', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
    vi.useRealTimers()
  })

  const createSelected = (custom: GalleryThumbnailsProps = {}) => {
    const props = reactive<GalleryThumbnailsProps>({ list, ...custom })
    const element = document.createElement('div')
    const scrollTo = vi.fn()
    const emits = vi.fn()
    const modelEmit = vi.fn()
    const scope = effectScope()
    let selected!: GalleryThumbnailsSelected

    element.scrollTo = scrollTo
    element.innerHTML = '<button data-index="1"></button><button data-index="2"></button><button data-index="3"></button>'
    Object.defineProperty(element, 'clientWidth', { value: 100 })
    Object.defineProperty(element.children[2], 'offsetLeft', { value: 200 })
    Object.defineProperty(element.children[2], 'offsetWidth', { value: 40 })

    scopes.push(scope)
    scope.run(() => {
      selected = new GalleryThumbnailsSelected(
        props,
        ref(element),
        () => ({ emit: modelEmit } as unknown as ModelInclude<number>),
        emits as unknown as ConstrEmit<GalleryThumbnailsEmits>
      )
    })

    return { selected, props, scrollTo, emits, modelEmit }
  }

  it.each([
    ['nothing', undefined, 1],
    ['zero', 0, 1],
    ['a string', '2', 2],
    ['an oversized value', 9, 3]
  ])('starts within the list for %s', (_name, value, expected) => {
    expect(createSelected({ selected: value }).selected.get()).toBe(expected)
  })

  it('prefers the v-model value', () => {
    expect(createSelected({ selected: 1, modelSelected: 3 }).selected.get()).toBe(3)
  })

  it('emits the change once and centers the thumbnail', () => {
    const { selected, emits, modelEmit, scrollTo } = createSelected()

    selected.set(3)
    selected.set(3)
    vi.runAllTimers()

    expect(emits).toHaveBeenCalledExactlyOnceWith('change', 3, list[2])
    expect(modelEmit).toHaveBeenCalledExactlyOnceWith(3)
    expect(scrollTo).toHaveBeenCalledWith({ left: 170 })
  })

  it('follows external changes without emitting them back', async () => {
    const { selected, props, emits, scrollTo } = createSelected()

    selected.onMounted()
    props.selected = 3
    await nextTick()
    vi.runAllTimers()

    expect(selected.get()).toBe(3)
    expect(emits).not.toHaveBeenCalled()
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 170 })
  })

  it('moves the selection back into a shortened list', async () => {
    const { selected, props, emits } = createSelected({ selected: 3 })

    selected.onMounted()
    props.list = list.slice(0, 2)
    await nextTick()

    expect(selected.get()).toBe(2)
    expect(emits).toHaveBeenCalledWith('change', 2, list[1])
  })

  it('cancels the pending scroll on unmount', () => {
    const { selected, scrollTo } = createSelected()

    selected.set(3)
    selected.onUnmounted()
    vi.runAllTimers()

    expect(scrollTo).not.toHaveBeenCalled()
  })
})
