// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { SliderTouch } from '../SliderTouch'

import type { SliderDragEvent } from '../SliderDragEvent'
import type { SliderProps } from '../props'

/**
 * Creates the touch gesture helper with its collaborators.
 *
 * Создаёт помощник жеста касания и его зависимости.
 * @param vertical slider orientation / ориентация слайдера
 * @returns helper, press callback and drag stub / помощник, обработчик нажатия и заглушка перетаскивания
 */
const createSliderTouch = (vertical = false) => {
  const dragEvent = { onPointerEnd: vi.fn(), onPointerMove: vi.fn() } as unknown as SliderDragEvent
  const touch = new SliderTouch({ vertical } as SliderProps, () => dragEvent)
  const press = vi.fn()

  return { touch, press, dragEvent }
}

/**
 * Creates a touch event stub.
 *
 * Создаёт заглушку события касания.
 * @param x horizontal position / позиция по горизонтали
 * @param y vertical position / позиция по вертикали
 * @param count number of fingers / количество пальцев
 * @returns event stub / заглушка события
 */
const createEvent = (x: number, y: number, count = 1) => ({
  touches: Array.from({ length: count }, () => ({ clientX: x, clientY: y })),
  changedTouches: [{ clientX: x, clientY: y }],
  cancelable: true,
  preventDefault: vi.fn()
} as unknown as TouchEvent)

describe('SliderTouch', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should leave a swipe across the track to the page', () => {
    const { touch, press } = createSliderTouch()

    touch.wait(createEvent(100, 100), press)
    touch.onTouchMove(createEvent(102, 130))
    touch.onTouchMove(createEvent(160, 130))

    expect(press).not.toHaveBeenCalled()
  })

  it('should start dragging when the finger moves along the track', () => {
    const { touch, press, dragEvent } = createSliderTouch()
    const move = createEvent(120, 103)

    touch.wait(createEvent(100, 100), press)
    touch.onTouchMove(createEvent(102, 101))
    expect(press).not.toHaveBeenCalled()

    touch.onTouchMove(move)

    expect(press).toHaveBeenCalledWith(100)
    expect(dragEvent.onPointerMove).toHaveBeenCalledWith(move)
    expect(move.preventDefault).toHaveBeenCalledOnce()
    expect(dragEvent.onPointerEnd).not.toHaveBeenCalled()
  })

  it('should swap the axes for a vertical slider', () => {
    const { touch, press } = createSliderTouch(true)

    touch.wait(createEvent(100, 100), press)
    touch.onTouchMove(createEvent(130, 102))
    expect(press).not.toHaveBeenCalled()

    touch.wait(createEvent(100, 100), press)
    touch.onTouchMove(createEvent(103, 130))
    expect(press).toHaveBeenCalledWith(100)
  })

  it('should press and release on a tap and suppress the emulated mouse events', () => {
    const { touch, press, dragEvent } = createSliderTouch()
    const end = createEvent(101, 100, 0)

    touch.wait(createEvent(100, 100), press)
    touch.onTouchEnd(end)

    expect(press).toHaveBeenCalledWith(100)
    expect(dragEvent.onPointerEnd).toHaveBeenCalledOnce()
    expect(end.preventDefault).toHaveBeenCalledOnce()
  })

  it('should not treat a release away from the start as a tap, even without a touchmove', () => {
    const { touch, press } = createSliderTouch()

    touch.wait(createEvent(100, 100), press)
    touch.onTouchEnd(createEvent(105, 300, 0))

    touch.wait(createEvent(100, 100), press)
    touch.onTouchEnd({ ...createEvent(100, 100, 0), cancelable: false } as TouchEvent)

    expect(press).not.toHaveBeenCalled()
  })

  it('should ignore a second finger, a touch that stops scrolling, cancel and unmount', () => {
    const { touch, press } = createSliderTouch()

    touch.wait(createEvent(100, 100, 2), press)
    touch.onTouchEnd(createEvent(0, 0, 0))

    touch.wait({ ...createEvent(100, 100), cancelable: false } as TouchEvent, press)
    touch.onTouchEnd(createEvent(0, 0, 0))

    touch.wait(createEvent(100, 100), press)
    window.dispatchEvent(new Event('touchcancel'))
    window.dispatchEvent(new Event('touchend'))

    touch.wait(createEvent(100, 100), press)
    touch.onUnmounted()
    window.dispatchEvent(new Event('touchend'))

    expect(press).not.toHaveBeenCalled()
  })
})
