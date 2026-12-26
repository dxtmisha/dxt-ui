// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive } from 'vue'

import { MotionScrollState } from '../MotionScrollState'
import type { MotionScrollProps } from '../props'

describe('MotionScrollState', () => {
  it('should clamp initial page and shift within minPage and maxPage bounds', () => {
    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<MotionScrollProps>({
      page: -5,
      minPage: -2,
      maxPage: 2,
      step: 1
    })

    const state = scope.run(() => new MotionScrollState(props, emits))!

    expect(state.getPage()).toBe(-2)
    expect(state.isAtMin()).toBe(true)
    expect(state.isAtMax()).toBe(false)
    expect(state.shift('previous')).toBeUndefined()

    const forward = state.shift('next')
    expect(forward).toEqual({ page: -1, previousPage: -2, direction: 'next' })
    expect(emits).toHaveBeenCalledWith('update:page', -1)
    expect(emits).toHaveBeenCalledWith('update:modelPage', -1)
    expect(emits).toHaveBeenCalledWith('reachBottom', { page: -1, previousPage: -2, direction: 'next' })

    state.setPage(10)
    expect(state.getPage()).toBe(2)
    expect(state.isAtMax()).toBe(true)
    expect(state.shift('next')).toBeUndefined()

    const backward = state.shift('previous')
    expect(backward).toEqual({ page: 1, previousPage: 2, direction: 'previous' })
    expect(emits).toHaveBeenCalledWith('reachTop', { page: 1, previousPage: 2, direction: 'previous' })

    scope.stop()
  })

  it('should sync external modelPage changes when mounted and ignore invalid steps', async () => {
    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<MotionScrollProps>({
      modelPage: 0,
      step: 0
    })

    const state = scope.run(() => new MotionScrollState(props, emits))!
    state.onMounted()

    expect(state.shift('next')).toEqual({ page: 1, previousPage: 0, direction: 'next' })

    props.modelPage = 5
    await nextTick()
    expect(state.getPage()).toBe(5)

    // Reactive minPage/maxPage change re-clamps currentPage even without page prop update
    props.modelPage = undefined
    props.maxPage = 3
    await nextTick()
    expect(state.getPage()).toBe(3)

    // Fractional step falls back to 1 instead of stalling
    props.step = 0.5
    props.maxPage = 10
    expect(state.shift('next')).toEqual({ page: 4, previousPage: 3, direction: 'next' })

    state.stopAll()
    scope.stop()
  })
})
