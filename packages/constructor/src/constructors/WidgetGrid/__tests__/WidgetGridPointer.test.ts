// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick, shallowRef } from 'vue'

import type { WidgetGridEdit } from '../WidgetGridEdit'
import type { WidgetGridGeometry } from '../WidgetGridGeometry'
import type { WidgetGridItems } from '../WidgetGridItems'
import { WidgetGridPointer } from '../WidgetGridPointer'
import type { WidgetGridProps } from '../props'
import { createPointerEvent, setRect } from './mocks'

describe('WidgetGridPointer', () => {
  let pointer: WidgetGridPointer | undefined

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    pointer?.onUnmounted()
    pointer = undefined
    vi.useRealTimers()
    document.body.innerHTML = ''
  })

  const create = (props: WidgetGridProps = {}, isManual: boolean = true) => {
    document.body.innerHTML = `
      <div class="body">
        <div data-value="a"><i class="grip"></i><a href="#">link</a><button data-handle="resize"></button></div>
      </div>
    `

    const body = document.body.firstElementChild as HTMLElement
    const widget = body.firstElementChild as HTMLElement
    const picked = shallowRef<{ value: string, type: string }>()
    const edit = {
      picked,
      drag: shallowRef(),
      isEditable: vi.fn(() => true),
      start: vi.fn(() => true),
      pick: vi.fn((value?: string, type: string = 'move') => {
        picked.value = value ? { value, type } : undefined
      }),
      getPicked: () => picked.value,
      toggleResize: vi.fn((value: string) => {
        picked.value = picked.value ? undefined : { value, type: 'resize' }
      }),
      place: vi.fn(),
      move: vi.fn(() => true),
      reorder: vi.fn(() => true),
      resize: vi.fn(),
      commit: vi.fn(),
      cancel: vi.fn()
    }
    const geometry = {
      getBody: () => body,
      getWidget: () => widget,
      getWidgetByTarget: (target: Element | null | undefined) => target && widget.contains(target) ? widget : undefined,
      getMetrics: () => ({
        columns: 4,
        columnWidth: 100,
        rowHeight: 50,
        columnGap: 10,
        rowGap: 10,
        isRtl: false,
        rect: { left: 0, top: 0, width: 430 }
      }),
      getNearestCell: () => ({ x: 1, y: 2 }),
      getSize: vi.fn(() => ({ x: 3, y: 2 })),
      getCell: () => ({ x: 3, y: 1 })
    }

    setRect(widget, 0, 0, 100, 50)
    const createPointer = () => new WidgetGridPointer(
      props,
      () => edit as unknown as WidgetGridEdit,
      () => geometry as unknown as WidgetGridGeometry,
      () => ({ isManual: () => isManual }) as unknown as WidgetGridItems
    )

    pointer = createPointer()

    const down = (target: Element = widget, pointerType: string = 'mouse', clientX: number = 10, clientY: number = 10) => {
      const event = createPointerEvent('pointerdown', clientX, clientY, pointerType)

      Object.defineProperty(event, 'target', { value: target })
      pointer!.onPointerdown(event)
    }
    const fire = (type: string, clientX: number = 10, clientY: number = 10) => {
      const event = createPointerEvent(type, clientX, clientY)

      window.dispatchEvent(event)

      return event
    }

    return { edit, geometry, body, widget, createPointer, down, fire, find: (selector: string) => widget.querySelector(selector)! }
  }

  it('drags with the mouse after a small distance and saves on release', async () => {
    const { edit, down, fire } = create()

    down()
    fire('pointermove', 12, 10)
    expect(edit.start).not.toHaveBeenCalled()

    expect(fire('pointermove', 130, 80).defaultPrevented).toBe(true)
    expect(edit.start).toHaveBeenCalledWith('a', 'move')
    expect(edit.drag.value).toEqual({ value: 'a', style: { left: 120, top: 70, width: 100, height: 50 } })
    expect(edit.move).toHaveBeenLastCalledWith({ x: 1, y: 2 })

    fire('pointerup', 130, 80)
    await nextTick()

    expect(edit.commit).toHaveBeenCalledTimes(1)
    fire('pointermove', 200, 200)
    expect(edit.move).toHaveBeenCalledTimes(2)
  })

  it('reorders in the automatic modes over another widget only', () => {
    const { edit, down, fire } = create({}, false)

    document.elementFromPoint = vi.fn(() => null)
    down()
    fire('pointermove', 100, 100)

    expect(edit.reorder).not.toHaveBeenCalled()
    Reflect.deleteProperty(document, 'elementFromPoint')
  })

  it('resizes by the handle', () => {
    const { edit, geometry, down, fire, find } = create()

    down(find('[data-handle="resize"]'))
    fire('pointermove', 215, 115)

    expect(edit.start).toHaveBeenCalledWith('a', 'resize')
    expect(geometry.getSize).toHaveBeenLastCalledWith(expect.anything(), 215, 115)
    expect(edit.resize).toHaveBeenCalledWith(3, 2)
  })

  it('treats a press without movement as a tap: choose, then place', () => {
    const { edit, down, fire, body } = create()

    down()
    fire('pointerup')
    expect(edit.pick).toHaveBeenLastCalledWith('a')

    down(body)
    fire('pointerup')
    expect(edit.place).toHaveBeenCalledWith({ x: 3, y: 1 }, undefined)
  })

  it('drops the choice by a second tap on the same widget', () => {
    const { edit, down, fire } = create()

    down()
    fire('pointerup')
    down()
    fire('pointerup')

    expect(edit.picked.value).toBeUndefined()
    expect(edit.place).not.toHaveBeenCalled()
  })

  it('toggles resizing by a tap on the handle', () => {
    const { edit, down, fire, find } = create()

    down(find('[data-handle="resize"]'))
    fire('pointerup')
    expect(edit.picked.value).toEqual({ value: 'a', type: 'resize' })

    down(find('[data-handle="resize"]'))
    fire('pointerup')
    expect(edit.picked.value).toBeUndefined()
  })

  it('starts dragging by touch only after a long press', () => {
    const { edit, down, widget } = create()

    down(widget, 'touch')
    vi.advanceTimersByTime(249)
    expect(edit.start).not.toHaveBeenCalled()

    vi.advanceTimersByTime(1)
    expect(edit.start).toHaveBeenCalledWith('a', 'move')
  })

  it('leaves a quick touch movement to the scrolling', () => {
    const { edit, down, fire, widget } = create()

    down(widget, 'touch')
    fire('pointermove', 10, 40)
    vi.advanceTimersByTime(500)
    fire('pointerup', 10, 40)

    expect(edit.start).not.toHaveBeenCalled()
    expect(edit.pick).not.toHaveBeenCalled()
  })

  it.each([
    ['Escape', () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))],
    ['pointercancel', () => window.dispatchEvent(createPointerEvent('pointercancel'))],
    ['the loss of the window focus', () => window.dispatchEvent(new Event('blur'))]
  ])('cancels dragging by %s', (_name, cancel) => {
    const { edit, down, fire } = create()

    down()
    fire('pointermove', 100, 100)
    cancel()
    fire('pointerup', 100, 100)

    expect(edit.cancel).toHaveBeenCalled()
    expect(edit.commit).not.toHaveBeenCalled()
  })

  it('ignores presses on interactive content, outside the drag handle and without editing', () => {
    const listener = vi.spyOn(window, 'addEventListener')

    const content = create()

    content.down(content.find('a'))
    expect(listener).not.toHaveBeenCalled()

    const handle = create({ dragHandle: '.grip' })

    handle.down(handle.widget)
    expect(listener).not.toHaveBeenCalled()

    handle.down(handle.find('.grip'))
    expect(listener).toHaveBeenCalled()

    pointer!.onUnmounted()
    listener.mockClear()

    const disabled = create()

    disabled.edit.isEditable.mockReturnValue(false)
    disabled.down()
    expect(listener).not.toHaveBeenCalled()
  })

  it('does not let the Escape of a drag reach a dialog around the grid', () => {
    const { down, fire } = create()
    const dialog = vi.fn()
    const press = () => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))

    document.addEventListener('keydown', dialog)
    down()
    fire('pointermove', 100, 100)

    press()
    expect(dialog).not.toHaveBeenCalled()

    press()
    expect(dialog).toHaveBeenCalledTimes(1)
    document.removeEventListener('keydown', dialog)
  })

  it('takes a press only once, so that nested grids do not drag together', () => {
    const { createPointer, widget } = create()
    const outer = createPointer()
    const listener = vi.spyOn(window, 'addEventListener')
    const event = createPointerEvent('pointerdown', 10, 10)

    Object.defineProperty(event, 'target', { value: widget })
    pointer!.onPointerdown(event)

    const count = listener.mock.calls.length

    expect(count).toBeGreaterThan(0)
    outer.onPointerdown(event)
    expect(listener).toHaveBeenCalledTimes(count)
    outer.onUnmounted()
  })

  it('does not treat the handle of a nested widget as its own', () => {
    const { edit, down, fire, widget, find } = create()

    widget.insertAdjacentHTML('beforeend', '<div data-value="inner"><button data-handle="resize"></button></div>')
    down(find('[data-value="inner"] button'))
    fire('pointermove', 215, 115)

    expect(edit.start).not.toHaveBeenCalled()
  })

  it('removes the listeners when unmounted', () => {
    const { edit, down, fire } = create()

    down()
    pointer!.onUnmounted()
    fire('pointermove', 100, 100)

    expect(edit.start).not.toHaveBeenCalled()
  })
})
