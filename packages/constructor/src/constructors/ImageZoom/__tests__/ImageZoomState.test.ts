// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import type { ModelInclude } from '../../../classes/ModelInclude'
import { ImageZoomState } from '../ImageZoomState'
import type { ImageZoomProps } from '../props'
import type { ImageZoomEmits } from '../types'

describe('ImageZoomState', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
    document.body.innerHTML = ''
  })

  const createViewport = (width = 200, height = 100, natural?: [number, number]) => {
    const viewport = document.createElement('div')

    Object.defineProperty(viewport, 'clientWidth', { value: width })
    Object.defineProperty(viewport, 'clientHeight', { value: height })

    if (natural) {
      const image = document.createElement('img')

      Object.defineProperty(image, 'naturalWidth', { value: natural[0] })
      Object.defineProperty(image, 'naturalHeight', { value: natural[1] })
      viewport.appendChild(image)
    }

    return viewport
  }

  const createState = (custom: ImageZoomProps = {}, viewport = createViewport()) => {
    const props = reactive<ImageZoomProps>({ ...custom })
    const emits = vi.fn()
    const modelEmit = vi.fn()
    const scope = effectScope()
    let state!: ImageZoomState

    scopes.push(scope)
    scope.run(() => {
      state = new ImageZoomState(
        props,
        ref(viewport),
        () => ({ emit: modelEmit } as unknown as ModelInclude<number>),
        emits as unknown as ConstrEmit<ImageZoomEmits>
      )
      state.onMounted()
    })

    return { state, props, emits, modelEmit }
  }

  it('starts at the minimum scale with documented limits', () => {
    const { state } = createState()

    expect(state.get()).toBe(1)
    expect(state.getMin()).toBe(1)
    expect(state.getMax()).toBe(4)
    expect(state.isZoomed()).toBe(false)
    expect(state.isMax()).toBe(false)
  })

  it('moves the content at a minimum above 1', () => {
    const { state } = createState({ minZoom: 1.5 })

    expect(state.isZoomed()).toBe(false)
    expect(state.isPannable()).toBe(true)

    state.pan({ x: 500, y: 500 })

    expect(state.offset.value).toEqual({ x: 50, y: 25 })
  })

  it('takes modelZoom before zoom and keeps it within the limits', () => {
    expect(createState({ modelZoom: 3, zoom: 2 }).state.get()).toBe(3)
    expect(createState({ zoom: 99 }).state.get()).toBe(4)
    expect(createState({ zoom: 0 }).state.get()).toBe(1)
  })

  it.each([
    ['below the minimum', 0.5, 1],
    ['at the maximum', 4, 4],
    ['above the maximum', 4.1, 4]
  ])('limits a scale %s', (_name, input, expected) => {
    const { state } = createState()
    state.set(input)

    expect(state.get()).toBe(expected)
  })

  it('emits the detail and the model only when the scale changes', () => {
    const { state, emits, modelEmit } = createState()

    state.set(1)
    expect(emits).not.toHaveBeenCalled()

    state.zoomIn()
    expect(emits).toHaveBeenCalledExactlyOnceWith('zoom', { zoom: 1.5, minZoom: 1, maxZoom: 4, zoomed: true })
    expect(modelEmit).toHaveBeenCalledExactlyOnceWith(1.5)
  })

  it('steps back with zoomOut and resets the offset', () => {
    const { state } = createState({ zoomStep: 1 })

    state.zoomIn()
    state.zoomIn()
    state.zoomOut()
    expect(state.get()).toBe(2)

    state.pan({ x: 30, y: 10 })
    state.reset()
    expect(state.get()).toBe(1)
    expect(state.offset.value).toEqual({ x: 0, y: 0 })
  })

  it('toggles between the minimum and the double-click scale', () => {
    const { state } = createState({ doubleClickZoom: 3 })

    state.toggle()
    expect(state.get()).toBe(3)

    state.toggle()
    expect(state.get()).toBe(1)
  })

  it('keeps the focal point in place while zooming', () => {
    const { state } = createState()
    state.set(2, { x: 50, y: 20 })

    expect(state.offset.value).toEqual({ x: -50, y: -20 })
  })

  it('limits panning to the edges of the scaled content', () => {
    const { state } = createState()
    state.set(2)
    state.pan({ x: 500, y: -500 })

    expect(state.offset.value).toEqual({ x: 100, y: -50 })
  })

  it('measures the bounds by the contain-fitted image', () => {
    // A square image in a 200x100 viewport is 100x100, so it has no horizontal room at scale 2
    const { state } = createState({}, createViewport(200, 100, [500, 500]))
    state.set(2)
    state.pan({ x: 500, y: 500 })

    expect(state.offset.value).toEqual({ x: 0, y: 50 })
  })

  it('applies an external scale without emitting it back', async () => {
    const { state, props, emits, modelEmit } = createState({ zoom: 1 })

    props.zoom = 2.5
    await nextTick()

    expect(state.get()).toBe(2.5)
    expect(emits).not.toHaveBeenCalled()
    expect(modelEmit).not.toHaveBeenCalled()
  })

  it('keeps the zoom when the image object is recreated and resets it for a new source', async () => {
    const { state, props } = createState({ image: { value: 'first.jpg' } })

    state.set(2)
    props.image = { value: 'first.jpg' }
    await nextTick()
    expect(state.get()).toBe(2)

    props.image = { value: 'second.jpg' }
    await nextTick()
    expect(state.get()).toBe(1)
  })

  it('reduces the scale when the maximum is lowered', async () => {
    const { state, props } = createState()

    state.set(4)
    props.maxZoom = 2
    await nextTick()

    expect(state.get()).toBe(2)
  })
})
