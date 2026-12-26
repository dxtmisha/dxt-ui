// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'

import type { CarouselAutoplay } from '../CarouselAutoplay'
import { CarouselControl } from '../CarouselControl'
import type { CarouselSelected } from '../CarouselSelected'
import type { CarouselProps } from '../props'

describe('CarouselControl', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  const createControl = (customProps: Partial<CarouselProps> = {}) => {
    const props = reactive<CarouselProps>({ ...customProps })
    const track = document.createElement('div')
    document.body.appendChild(track)
    const next = vi.fn()
    const previous = vi.fn()
    const first = vi.fn()
    const last = vi.fn()
    const onInteraction = vi.fn()

    const control = new CarouselControl(
      props,
      ref(track),
      () => ({ onInteraction } as unknown as CarouselAutoplay),
      () => ({ next, previous, first, last } as unknown as CarouselSelected)
    )

    return { control, props, track, next, previous, first, last, onInteraction }
  }

  it('returns empty binds when control is false', () => {
    const { control } = createControl({ control: false })
    expect(CarouselControl.is({ control: false })).toBe(false)
    expect(control.binds).toEqual({})
  })

  it('navigates arrows in LTR, RTL, vertical, Home, and End and notifies autoplay', () => {
    const { control, props, track, next, previous, first, last, onInteraction } = createControl()
    const onKeydown = control.binds.onKeydown as (event: KeyboardEvent) => void

    onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true }))
    expect(next).toHaveBeenCalledTimes(1)
    onKeydown(new KeyboardEvent('keydown', { key: 'ArrowLeft', cancelable: true }))
    expect(previous).toHaveBeenCalledTimes(1)
    onKeydown(new KeyboardEvent('keydown', { key: 'Home', cancelable: true }))
    expect(first).toHaveBeenCalledTimes(1)
    onKeydown(new KeyboardEvent('keydown', { key: 'End', cancelable: true }))
    expect(last).toHaveBeenCalledTimes(1)

    props.vertical = true
    onKeydown(new KeyboardEvent('keydown', { key: 'ArrowDown', cancelable: true }))
    expect(next).toHaveBeenCalledTimes(2)
    onKeydown(new KeyboardEvent('keydown', { key: 'ArrowUp', cancelable: true }))
    expect(previous).toHaveBeenCalledTimes(2)

    props.vertical = false
    track.setAttribute('dir', 'rtl')
    onKeydown(new KeyboardEvent('keydown', { key: 'ArrowLeft', cancelable: true }))
    expect(next).toHaveBeenCalledTimes(3)
    onKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true }))
    expect(previous).toHaveBeenCalledTimes(3)

    expect(onInteraction).toHaveBeenCalledTimes(8)
  })

  it('ignores keys during IME composition, with modifier keys, or inside editable elements', () => {
    const { control, next, previous, first, last } = createControl()
    const onKeydown = control.binds.onKeydown as (event: KeyboardEvent) => void

    const composing = new KeyboardEvent('keydown', { key: 'ArrowRight', isComposing: true })
    onKeydown(composing)

    const withMeta = new KeyboardEvent('keydown', { key: 'ArrowRight', ctrlKey: true })
    onKeydown(withMeta)

    const input = document.createElement('input')
    document.body.appendChild(input)
    const fromInput = new KeyboardEvent('keydown', { key: 'ArrowRight' })
    Object.defineProperty(fromInput, 'target', { value: input })
    onKeydown(fromInput)

    expect(next).not.toHaveBeenCalled()
    expect(previous).not.toHaveBeenCalled()
    expect(first).not.toHaveBeenCalled()
    expect(last).not.toHaveBeenCalled()
  })
})
