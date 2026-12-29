// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import type { GallerySelected } from '../GallerySelected'
import { GallerySwipe } from '../GallerySwipe'

describe('GallerySwipe', () => {
  const createSwipe = () => {
    const selected = { next: vi.fn(), previous: vi.fn() }
    const swipe = new GallerySwipe(() => selected as unknown as GallerySelected)
    const touch = (x: number, y: number, fingers = 1) => {
      const point = { clientX: x, clientY: y }

      return {
        touches: Array.from({ length: fingers }, () => point),
        changedTouches: [point]
      } as unknown as TouchEvent
    }

    return { selected, swipe, touch }
  }

  afterEach(() => {
    document.documentElement.removeAttribute('dir')
  })

  it.each([
    { name: 'to the left', end: 40, next: 1, previous: 0 },
    { name: 'to the right', end: 360, next: 0, previous: 1 }
  ])('changes the image on a swipe $name', ({ end, next, previous }) => {
    const { selected, swipe, touch } = createSwipe()

    swipe.onTouchStart(touch(200, 300))
    swipe.onTouchEnd(touch(end, 310))

    expect(selected.next).toHaveBeenCalledTimes(next)
    expect(selected.previous).toHaveBeenCalledTimes(previous)
  })

  it.each([
    { name: 'a tap', x: 201, y: 300, fingers: 1 },
    { name: 'a vertical movement', x: 140, y: 500, fingers: 1 },
    { name: 'a pinch', x: 40, y: 300, fingers: 2 }
  ])('ignores $name', ({ x, y, fingers }) => {
    const { selected, swipe, touch } = createSwipe()

    swipe.onTouchStart(touch(200, 300, fingers))
    swipe.onTouchEnd(touch(x, y))

    expect(selected.next).not.toHaveBeenCalled()
    expect(selected.previous).not.toHaveBeenCalled()
  })

  it('ignores a touch cancelled by the browser', () => {
    const { selected, swipe, touch } = createSwipe()

    swipe.onTouchStart(touch(200, 300))
    swipe.onTouchCancel()
    swipe.onTouchEnd(touch(40, 300))

    expect(selected.next).not.toHaveBeenCalled()
  })
})
