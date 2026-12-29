// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { GalleryControl } from '../GalleryControl'
import type { GallerySelected } from '../GallerySelected'
import type { GalleryZoom } from '../GalleryZoom'

describe('GalleryControl', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  const createControl = () => {
    const selected = { next: vi.fn(), previous: vi.fn() }
    const zoom = { zoomIn: vi.fn(), zoomOut: vi.fn(), reset: vi.fn() }
    const control = new GalleryControl(
      () => selected as unknown as GallerySelected,
      () => zoom as unknown as GalleryZoom
    )
    const element = document.body.appendChild(document.createElement('div'))

    element.addEventListener('keydown', control.onKeydown)

    const press = (key: string, init: KeyboardEventInit = {}, prevented = false) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true, ...init })

      if (prevented) {
        event.preventDefault()
      }

      element.dispatchEvent(event)

      return event
    }

    return { selected, zoom, element, press }
  }

  it('switches images with the arrows', () => {
    const { selected, press } = createControl()

    expect(press('ArrowRight').defaultPrevented).toBe(true)
    press('ArrowLeft')

    expect(selected.next).toHaveBeenCalledTimes(1)
    expect(selected.previous).toHaveBeenCalledTimes(1)
  })

  it('mirrors the arrows in a right-to-left layout', () => {
    const { selected, element, press } = createControl()

    element.style.direction = 'rtl'
    element.dir = 'rtl'
    press('ArrowLeft')

    expect(selected.next).toHaveBeenCalledTimes(1)
    expect(selected.previous).not.toHaveBeenCalled()
  })

  it.each([
    ['+', 'zoomIn'],
    ['-', 'zoomOut'],
    ['0', 'reset']
  ] as const)('runs the zoom action of "%s"', (key, action) => {
    const { zoom, press } = createControl()

    press(key)

    expect(zoom[action]).toHaveBeenCalledTimes(1)
  })

  it('keeps the keys of a text field', () => {
    const { selected, zoom, element } = createControl()
    const input = element.appendChild(document.createElement('input'))

    for (const key of ['ArrowRight', '0']) {
      const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })

      input.dispatchEvent(event)

      expect(event.defaultPrevented).toBe(false)
    }

    expect(selected.next).not.toHaveBeenCalled()
    expect(zoom.reset).not.toHaveBeenCalled()
  })

  it.each([
    ['handled by a child', {}, true],
    ['with Ctrl', { ctrlKey: true }, false],
    ['with Alt', { altKey: true }, false],
    ['with Meta', { metaKey: true }, false],
    ['during IME composition', { isComposing: true }, false]
  ])('ignores a key %s', (_name, init, prevented) => {
    const { selected, press } = createControl()

    press('ArrowRight', init, prevented)

    expect(selected.next).not.toHaveBeenCalled()
  })
})
