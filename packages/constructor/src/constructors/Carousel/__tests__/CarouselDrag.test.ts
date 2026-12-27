// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'

import { CarouselDrag } from '../CarouselDrag'
import type { CarouselProps } from '../props'

const createPointerEvent = (
  type: string,
  init: Partial<{
    pointerId: number
    pointerType: string
    button: number
    clientX: number
    clientY: number
  }> = {}
): Event => {
  const event = new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    button: init.button ?? 0,
    clientX: init.clientX ?? 0,
    clientY: init.clientY ?? 0
  }) as MouseEvent & { pointerId: number, pointerType: string }

  event.pointerId = init.pointerId ?? 1
  event.pointerType = init.pointerType ?? 'mouse'
  return event
}

describe('CarouselDrag', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('drags horizontally after threshold, suppresses synthetic click, and calls onDragEnd', () => {
    const track = document.createElement('div')
    document.body.appendChild(track)
    track.scrollLeft = 100
    const onDragEnd = vi.fn()
    const drag = new CarouselDrag({ drag: true } as CarouselProps, ref(track), onDragEnd)
    drag.onMounted()

    track.dispatchEvent(createPointerEvent('pointerdown', { clientX: 200 }))
    expect(drag.isDragging.value).toBe(false)

    // Movement below threshold does not start dragging
    window.dispatchEvent(createPointerEvent('pointermove', { clientX: 196 }))
    expect(drag.isDragging.value).toBe(false)

    window.dispatchEvent(createPointerEvent('pointermove', { clientX: 150 }))
    expect(drag.isDragging.value).toBe(true)
    expect(track.scrollLeft).toBe(150)

    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true })
    track.dispatchEvent(clickEvent)
    expect(clickEvent.defaultPrevented).toBe(true)

    window.dispatchEvent(createPointerEvent('pointerup'))
    expect(drag.isDragging.value).toBe(false)
    expect(onDragEnd).toHaveBeenCalledTimes(1)

    drag.onUnmounted()
  })

  it('supports vertical dragging when vertical is enabled', () => {
    const track = document.createElement('div')
    document.body.appendChild(track)
    track.scrollTop = 50
    const drag = new CarouselDrag({ drag: true, vertical: true } as CarouselProps, ref(track))
    drag.onMounted()

    track.dispatchEvent(createPointerEvent('pointerdown', { clientY: 200 }))
    window.dispatchEvent(createPointerEvent('pointermove', { clientY: 160 }))
    expect(drag.isDragging.value).toBe(true)
    expect(track.scrollTop).toBe(90)

    window.dispatchEvent(createPointerEvent('pointerup'))
    drag.onUnmounted()
  })

  it('ignores touch pointers, right click, and nested interactive controls', () => {
    const track = document.createElement('div')
    const button = document.createElement('button')
    track.appendChild(button)
    document.body.appendChild(track)

    const drag = new CarouselDrag({ drag: true } as CarouselProps, ref(track))
    drag.onMounted()

    track.dispatchEvent(createPointerEvent('pointerdown', { pointerType: 'touch', clientX: 200 }))
    window.dispatchEvent(createPointerEvent('pointermove', { clientX: 100 }))
    expect(drag.isDragging.value).toBe(false)

    track.dispatchEvent(createPointerEvent('pointerdown', { button: 2, clientX: 200 }))
    window.dispatchEvent(createPointerEvent('pointermove', { clientX: 100 }))
    expect(drag.isDragging.value).toBe(false)

    button.dispatchEvent(createPointerEvent('pointerdown', { clientX: 200 }))
    window.dispatchEvent(createPointerEvent('pointermove', { clientX: 100 }))
    expect(drag.isDragging.value).toBe(false)

    drag.onUnmounted()
  })

  it('resets drag state on pointercancel, lostpointercapture, and window blur', () => {
    const track = document.createElement('div')
    document.body.appendChild(track)
    const onDragEnd = vi.fn()
    const drag = new CarouselDrag({ drag: true } as CarouselProps, ref(track), onDragEnd)
    drag.onMounted()

    // pointercancel
    track.dispatchEvent(createPointerEvent('pointerdown', { clientX: 200 }))
    window.dispatchEvent(createPointerEvent('pointermove', { clientX: 150 }))
    expect(drag.isDragging.value).toBe(true)
    window.dispatchEvent(createPointerEvent('pointercancel'))
    expect(drag.isDragging.value).toBe(false)

    // lostpointercapture
    track.dispatchEvent(createPointerEvent('pointerdown', { clientX: 200 }))
    window.dispatchEvent(createPointerEvent('pointermove', { clientX: 150 }))
    expect(drag.isDragging.value).toBe(true)
    track.dispatchEvent(createPointerEvent('lostpointercapture'))
    expect(drag.isDragging.value).toBe(false)

    // window blur
    track.dispatchEvent(createPointerEvent('pointerdown', { clientX: 200 }))
    window.dispatchEvent(createPointerEvent('pointermove', { clientX: 150 }))
    expect(drag.isDragging.value).toBe(true)
    window.dispatchEvent(new Event('blur'))
    expect(drag.isDragging.value).toBe(false)
    expect(onDragEnd).toHaveBeenCalledTimes(3)

    drag.onUnmounted()
  })

  it('does not attach listeners when drag is disabled', () => {
    const track = document.createElement('div')
    const drag = new CarouselDrag({ drag: false } as CarouselProps, ref(track))
    drag.onMounted()

    track.dispatchEvent(createPointerEvent('pointerdown', { clientX: 200 }))
    window.dispatchEvent(createPointerEvent('pointermove', { clientX: 100 }))
    expect(drag.isDragging.value).toBe(false)

    drag.onUnmounted()
  })

  it('prevents native browser dragstart and image pointerdown default when dragging over img elements', () => {
    const track = document.createElement('div')
    const image = document.createElement('img')
    track.appendChild(image)
    document.body.appendChild(track)

    const drag = new CarouselDrag({ drag: true } as CarouselProps, ref(track))
    drag.onMounted()

    const dragStartEvent = new Event('dragstart', { bubbles: true, cancelable: true })
    image.dispatchEvent(dragStartEvent)
    expect(dragStartEvent.defaultPrevented).toBe(true)

    const pointerDownEvent = createPointerEvent('pointerdown', { clientX: 200 })
    image.dispatchEvent(pointerDownEvent)
    expect(pointerDownEvent.defaultPrevented).toBe(true)

    drag.onUnmounted()
  })

  it('does not block a subsequent CTA button click when drag ends outside the track', () => {
    vi.useFakeTimers()
    try {
      const track = document.createElement('div')
      const button = document.createElement('button')
      const onButtonClick = vi.fn()
      button.addEventListener('click', onButtonClick)
      track.appendChild(button)
      document.body.appendChild(track)

      const drag = new CarouselDrag({ drag: true } as CarouselProps, ref(track))
      drag.onMounted()

      // Start drag on track, drag past threshold, release on window (no click dispatched on track)
      track.dispatchEvent(createPointerEvent('pointerdown', { clientX: 200 }))
      window.dispatchEvent(createPointerEvent('pointermove', { clientX: 120 }))
      expect(drag.isDragging.value).toBe(true)
      window.dispatchEvent(createPointerEvent('pointerup'))

      // Immediately clicking a nested button via pointerdown + click must not be eaten
      button.dispatchEvent(createPointerEvent('pointerdown', { clientX: 10 }))
      const buttonClick = new MouseEvent('click', { bubbles: true, cancelable: true })
      button.dispatchEvent(buttonClick)
      expect(buttonClick.defaultPrevented).toBe(false)
      expect(onButtonClick).toHaveBeenCalledTimes(1)

      // Also verify keyboard-triggered click (no pointerdown) after macrotask flush
      track.dispatchEvent(createPointerEvent('pointerdown', { clientX: 200 }))
      window.dispatchEvent(createPointerEvent('pointermove', { clientX: 120 }))
      window.dispatchEvent(createPointerEvent('pointerup'))
      vi.advanceTimersByTime(0)

      const keyboardClick = new MouseEvent('click', { bubbles: true, cancelable: true })
      button.dispatchEvent(keyboardClick)
      expect(keyboardClick.defaultPrevented).toBe(false)
      expect(onButtonClick).toHaveBeenCalledTimes(2)

      drag.onUnmounted()
    } finally {
      vi.useRealTimers()
    }
  })
})
