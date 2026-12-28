// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'

import { ImageZoomControl } from '../ImageZoomControl'
import type { ImageZoomState } from '../ImageZoomState'
import type { ImageZoomProps } from '../props'

describe('ImageZoomControl', () => {
  const createControl = (props: ImageZoomProps = {}, zoomed = false) => {
    const state = {
      isPannable: vi.fn(() => zoomed),
      zoomIn: vi.fn(),
      zoomOut: vi.fn(),
      reset: vi.fn(),
      toggle: vi.fn(),
      pan: vi.fn()
    }

    return {
      state,
      control: new ImageZoomControl(props, () => state as unknown as ImageZoomState)
    }
  }

  const press = (control: ImageZoomControl, key: string, init: KeyboardEventInit = {}) => {
    const element = document.createElement('div')
    const event = new KeyboardEvent('keydown', { key, cancelable: true, bubbles: true, ...init })

    element.addEventListener('keydown', control.onKeydown)
    element.dispatchEvent(event)

    return event
  }

  it.each([
    ['+', 'zoomIn'],
    ['=', 'zoomIn'],
    ['-', 'zoomOut'],
    ['_', 'zoomOut'],
    ['0', 'reset'],
    ['Enter', 'toggle'],
    [' ', 'toggle']
  ] as const)('runs the action of the "%s" key', (key, action) => {
    const { control, state } = createControl()
    const event = press(control, key)

    expect(state[action]).toHaveBeenCalledTimes(1)
    expect(event.defaultPrevented).toBe(true)
  })

  it.each([
    ['ArrowLeft', { x: 40, y: 0 }],
    ['ArrowRight', { x: -40, y: 0 }],
    ['ArrowUp', { x: 0, y: 40 }],
    ['ArrowDown', { x: 0, y: -40 }]
  ])('moves a zoomed image with %s', (key, delta) => {
    const { control, state } = createControl({}, true)

    press(control, key)

    expect(state.pan).toHaveBeenCalledExactlyOnceWith(delta)
  })

  it('leaves arrows to the parents until the image is zoomed', () => {
    const { control, state } = createControl()
    const event = press(control, 'ArrowRight')

    expect(state.pan).not.toHaveBeenCalled()
    expect(event.defaultPrevented).toBe(false)
  })

  it.each([
    ['disabled component', { disabled: true }, {}],
    ['Ctrl', {}, { ctrlKey: true }],
    ['Meta', {}, { metaKey: true }],
    ['Alt', {}, { altKey: true }],
    ['IME composition', {}, { isComposing: true }]
  ])('ignores keys with %s', (_name, props, init) => {
    const { control, state } = createControl(props)
    const event = press(control, '+', init)

    expect(state.zoomIn).not.toHaveBeenCalled()
    expect(event.defaultPrevented).toBe(false)
  })

  it('keeps the keys of a text field', () => {
    const { control, state } = createControl()
    const parent = document.createElement('div')
    const input = parent.appendChild(document.createElement('input'))
    const event = new KeyboardEvent('keydown', { key: '0', bubbles: true, cancelable: true })

    parent.addEventListener('keydown', control.onKeydown)
    input.dispatchEvent(event)

    expect(state.reset).not.toHaveBeenCalled()
    expect(event.defaultPrevented).toBe(false)
  })

  it('does not toggle when Enter comes from a child element', () => {
    const { control, state } = createControl()
    const parent = document.createElement('div')
    const child = parent.appendChild(document.createElement('button'))

    parent.addEventListener('keydown', control.onKeydown)
    child.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))

    expect(state.toggle).not.toHaveBeenCalled()
  })
})
