// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'

import { GalleryThumbnailsControl } from '../GalleryThumbnailsControl'
import type { GalleryThumbnailsSelected } from '../GalleryThumbnailsSelected'
import type { GalleryThumbnailsProps } from '../props'
import { list } from './mocks'

describe('GalleryThumbnailsControl', () => {
  const createControl = (current = 2, props: GalleryThumbnailsProps = {}) => {
    const set = vi.fn()
    const control = new GalleryThumbnailsControl(
      { list, ...props },
      ref(document.createElement('div')),
      () => ({ get: () => current, set } as unknown as GalleryThumbnailsSelected)
    )
    const press = (key: string) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true })

      control.binds.onKeydown?.(event)

      return event
    }

    return { control, set, press }
  }

  it.each([
    ['ArrowRight', 3],
    ['ArrowLeft', 1],
    ['Home', 1],
    ['End', 3]
  ])('selects the image for %s', (key, expected) => {
    const { set, press } = createControl()
    const event = press(key)

    expect(set).toHaveBeenCalledExactlyOnceWith(expected)
    expect(event.defaultPrevented).toBe(true)
  })

  it.each([
    ['ArrowLeft', 1],
    ['ArrowRight', 3]
  ])('does not leave the list with %s', (key, current) => {
    const { set, press } = createControl(current)

    press(key)

    expect(set).not.toHaveBeenCalled()
  })

  it('binds nothing when keyboard control is switched off', () => {
    expect(createControl(2, { control: false }).control.binds).toEqual({})
  })
})
