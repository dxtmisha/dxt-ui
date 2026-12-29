// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, shallowRef } from 'vue'

import type { WidgetGridEdit } from '../WidgetGridEdit'
import type { WidgetGridGeometry } from '../WidgetGridGeometry'
import { WidgetGridKeyboard } from '../WidgetGridKeyboard'

describe('WidgetGridKeyboard', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  const create = (isRtl: boolean = false, isEditable: boolean = true) => {
    document.body.innerHTML = '<div data-value="a" tabindex="0"><input><button data-handle="resize"></button></div>'

    const widget = document.body.firstElementChild as HTMLElement
    const handle = widget.querySelector('button')!
    const step = vi.fn(() => true)
    const pick = vi.fn()
    const picked = shallowRef<{ value: string }>()
    const isAllowed = vi.fn(() => true)
    const toggleResize = vi.fn()
    const getPicked = () => picked.value
    const keyboard = new WidgetGridKeyboard(
      () => ({ isEditable: () => isEditable, step, pick, getPicked, isAllowed, toggleResize }) as unknown as WidgetGridEdit,
      () => ({
        getWidgetByTarget: () => widget,
        getWidget: () => widget,
        getMetrics: () => ({ isRtl })
      }) as unknown as WidgetGridGeometry
    )
    const press = (key: string, target: Element = widget, init: KeyboardEventInit = {}) => {
      const event = new KeyboardEvent('keydown', { key, cancelable: true, ...init })

      Object.defineProperty(event, 'target', { value: target })
      keyboard.onKeydown(event)

      return event
    }

    return { widget, handle, step, pick, picked, isAllowed, toggleResize, press }
  }

  it.each([
    ['ArrowUp', 0, -1],
    ['ArrowDown', 0, 1],
    ['ArrowLeft', -1, 0],
    ['ArrowRight', 1, 0]
  ])('moves the focused widget by %s', (key, deltaX, deltaY) => {
    const { press, step } = create()

    expect(press(key).defaultPrevented).toBe(true)
    expect(step).toHaveBeenCalledWith('a', 'move', deltaX, deltaY)
  })

  it('resizes with Shift or on the handle and mirrors right-to-left', () => {
    const { press, step, handle } = create(true)

    press('ArrowRight', undefined, { shiftKey: true })
    expect(step).toHaveBeenLastCalledWith('a', 'resize', -1, 0)

    press('ArrowDown', handle)
    // Mirroring turns a zero horizontal step into -0
    expect(step).toHaveBeenLastCalledWith('a', 'resize', -0, 1)
  })

  it('returns the focus after the change', async () => {
    const { press, handle } = create()

    press('ArrowDown', handle)
    await nextTick()

    expect(document.activeElement).toBe(handle)
  })

  it('leaves the keys of the content, shortcuts and other keys alone', () => {
    const { press, step, widget } = create()

    expect(press('ArrowLeft', widget.querySelector('input')!).defaultPrevented).toBe(false)
    press('ArrowLeft', widget, { ctrlKey: true })
    press('ArrowLeft', widget, { altKey: true })
    press('ArrowLeft', widget, { metaKey: true })
    press('Enter')

    expect(step).not.toHaveBeenCalled()
  })

  it.each(['Enter', ' '])('chooses the widget by "%s" on the handle once', (key) => {
    const { press, handle, toggleResize, step } = create()

    expect(press(key, handle).defaultPrevented).toBe(true)
    expect(press(key, handle, { repeat: true }).defaultPrevented).toBe(true)
    expect(toggleResize).toHaveBeenCalledTimes(1)
    expect(toggleResize).toHaveBeenCalledWith('a')
    expect(step).not.toHaveBeenCalled()
  })

  it('leaves the arrows to the browser when the change is forbidden', () => {
    const { press, isAllowed, step } = create()

    isAllowed.mockReturnValue(false)

    expect(press('ArrowDown').defaultPrevented).toBe(false)
    expect(isAllowed).toHaveBeenCalledWith('a', 'move')
    expect(step).not.toHaveBeenCalled()
  })

  it('ignores the handle of a widget of a nested grid', () => {
    const { press, step, widget } = create()

    widget.insertAdjacentHTML('beforeend', '<div><button data-handle="resize"></button></div>')

    expect(press('ArrowDown', widget.querySelector(':scope > div > button')!).defaultPrevented).toBe(false)
    expect(step).not.toHaveBeenCalled()
  })

  it('drops the choice by Escape and does nothing without editing', () => {
    const { press, pick, picked } = create()
    const stop = vi.spyOn(KeyboardEvent.prototype, 'stopPropagation')

    press('Escape')
    expect(pick).not.toHaveBeenCalled()

    picked.value = { value: 'a' }
    expect(press('Escape').defaultPrevented).toBe(true)
    expect(pick).toHaveBeenCalledWith()
    expect(stop).toHaveBeenCalledTimes(1)

    const disabled = create(false, false)

    disabled.press('ArrowUp')
    expect(disabled.step).not.toHaveBeenCalled()
  })
})
