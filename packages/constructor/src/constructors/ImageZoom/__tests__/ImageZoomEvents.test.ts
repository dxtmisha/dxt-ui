// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'

import { ImageZoomEvents } from '../ImageZoomEvents'
import type { ImageZoomState } from '../ImageZoomState'
import type { ImageZoomProps } from '../props'

describe('ImageZoomEvents', () => {
  const created: ImageZoomEvents[] = []

  afterEach(() => {
    created.splice(0).forEach((events) => {
      events.onUnmounted()
      events.stopAll()
    })
    document.body.innerHTML = ''
  })

  const createEvents = (props: ImageZoomProps = {}, zoomed = false) => {
    const viewport = document.createElement('div')
    const state = {
      isZoomed: vi.fn(() => zoomed),
      isPannable: vi.fn(() => zoomed),
      get: vi.fn(() => 2),
      set: vi.fn(),
      pan: vi.fn(),
      toggle: vi.fn(),
      update: vi.fn()
    }

    // jsdom rejects the capture of synthetic pointers
    viewport.setPointerCapture = vi.fn()
    document.body.appendChild(viewport)

    const events = new ImageZoomEvents(props, ref(viewport), () => state as unknown as ImageZoomState)

    events.onMounted()
    created.push(events)

    return { events, viewport, state }
  }

  const pointer = (type: string, x = 0, y = 0, pointerId = 1) => {
    const event = new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, clientX: x, clientY: y })

    Object.defineProperty(event, 'pointerId', { value: pointerId })

    return event
  }

  const tap = (viewport: HTMLElement, x = 0) => {
    viewport.dispatchEvent(pointer('pointerdown', x))
    viewport.dispatchEvent(pointer('pointerup', x))
  }

  it('toggles the zoom on a double tap only', () => {
    const { viewport, state } = createEvents()

    tap(viewport)
    expect(state.toggle).not.toHaveBeenCalled()

    tap(viewport)
    expect(state.toggle).toHaveBeenCalledTimes(1)
  })

  it('does not treat two distant taps as a double tap', () => {
    const { viewport, state } = createEvents()

    tap(viewport, 0)
    tap(viewport, 100)

    expect(state.toggle).not.toHaveBeenCalled()
  })

  it('pans a zoomed image and hides the drag from the parents', () => {
    const { events, viewport, state } = createEvents({}, true)
    const parent = vi.fn()

    document.body.addEventListener('pointermove', parent)
    viewport.dispatchEvent(pointer('pointerdown', 10, 10))
    viewport.dispatchEvent(pointer('pointermove', 30, 15))
    document.body.removeEventListener('pointermove', parent)

    expect(state.pan).toHaveBeenCalledExactlyOnceWith({ x: 20, y: 5 })
    expect(events.isDragging.value).toBe(true)
    expect(parent).not.toHaveBeenCalled()

    viewport.dispatchEvent(pointer('pointerup', 30, 15))
    expect(events.isDragging.value).toBe(false)
  })

  it('leaves the drag of an image that is not zoomed to the parents', () => {
    const { events, viewport, state } = createEvents()

    viewport.dispatchEvent(pointer('pointerdown', 10))
    viewport.dispatchEvent(pointer('pointermove', 60))

    expect(state.pan).not.toHaveBeenCalled()
    expect(events.isDragging.value).toBe(false)
  })

  it('zooms by the distance between two pointers', () => {
    const { viewport, state } = createEvents()

    viewport.dispatchEvent(pointer('pointerdown', 0, 0, 1))
    viewport.dispatchEvent(pointer('pointerdown', 100, 0, 2))
    viewport.dispatchEvent(pointer('pointermove', 200, 0, 2))

    expect(state.set).toHaveBeenCalledExactlyOnceWith(4, { x: 50, y: 0 })
  })

  it.each([
    ['pointercancel', (viewport: HTMLElement) => viewport.dispatchEvent(pointer('pointercancel'))],
    ['lostpointercapture', (viewport: HTMLElement) => viewport.dispatchEvent(pointer('lostpointercapture'))],
    ['window blur', () => window.dispatchEvent(new Event('blur'))]
  ])('drops the gesture on %s', (_name, interrupt) => {
    const { events, viewport, state } = createEvents({}, true)

    viewport.dispatchEvent(pointer('pointerdown', 10))
    viewport.dispatchEvent(pointer('pointermove', 30))
    interrupt(viewport)
    viewport.dispatchEvent(pointer('pointermove', 90))

    expect(events.isDragging.value).toBe(false)
    expect(state.pan).toHaveBeenCalledTimes(1)
  })

  it('keeps the gesture when a child loses its implicit capture', () => {
    const { viewport, state } = createEvents({}, true)
    const child = viewport.appendChild(document.createElement('span'))

    viewport.dispatchEvent(pointer('pointerdown', 10))
    child.dispatchEvent(pointer('lostpointercapture'))
    viewport.dispatchEvent(pointer('pointermove', 30))

    expect(state.pan).toHaveBeenCalledTimes(1)
  })

  it('keeps the gestures inside a link or a button around the component', () => {
    const { viewport, state } = createEvents()
    const link = document.body.appendChild(document.createElement('a'))
    link.href = '/photo'
    link.appendChild(viewport)
    const image = viewport.appendChild(document.createElement('img'))

    image.dispatchEvent(pointer('pointerdown'))
    image.dispatchEvent(pointer('pointerup'))
    image.dispatchEvent(pointer('pointerdown'))
    image.dispatchEvent(pointer('pointerup'))

    expect(state.toggle).toHaveBeenCalledTimes(1)
  })

  it('ignores presses on interactive content', () => {
    const { viewport, state } = createEvents()
    const button = viewport.appendChild(document.createElement('button'))

    button.dispatchEvent(pointer('pointerdown'))
    button.dispatchEvent(pointer('pointerup'))
    button.dispatchEvent(pointer('pointerdown'))
    button.dispatchEvent(pointer('pointerup'))

    expect(state.toggle).not.toHaveBeenCalled()
  })

  it('zooms with the wheel and keeps the page scroll at the minimum scale', () => {
    const { viewport, state } = createEvents()
    const out = new WheelEvent('wheel', { deltaY: 100, cancelable: true })
    const zoomIn = new WheelEvent('wheel', { deltaY: -100, cancelable: true })

    viewport.dispatchEvent(out)
    expect(out.defaultPrevented).toBe(false)
    expect(state.set).not.toHaveBeenCalled()

    viewport.dispatchEvent(zoomIn)
    expect(zoomIn.defaultPrevented).toBe(true)
    expect(state.set.mock.calls[0]?.[0]).toBeGreaterThan(2)
  })

  it('leaves horizontal scrolling to the parents until the image is zoomed', () => {
    const still = createEvents()
    const zoomed = createEvents({}, true)
    const first = new WheelEvent('wheel', { deltaX: 50, cancelable: true })
    const second = new WheelEvent('wheel', { deltaX: 50, cancelable: true })

    still.viewport.dispatchEvent(first)
    zoomed.viewport.dispatchEvent(second)

    expect(first.defaultPrevented).toBe(false)
    expect(second.defaultPrevented).toBe(true)
    expect(zoomed.state.pan).toHaveBeenCalledExactlyOnceWith({ x: -50, y: -0 })
  })

  it.each([
    ['disabled', { disabled: true }],
    ['wheel switched off', { wheel: false }]
  ])('ignores the wheel when %s', (_name, props) => {
    const { viewport, state } = createEvents(props)

    viewport.dispatchEvent(new WheelEvent('wheel', { deltaY: -100, cancelable: true }))

    expect(state.set).not.toHaveBeenCalled()
  })

  it('removes the listeners after stopping', () => {
    const { events, viewport, state } = createEvents()

    events.stopAll()
    tap(viewport)
    tap(viewport)

    expect(state.toggle).not.toHaveBeenCalled()
  })
})
