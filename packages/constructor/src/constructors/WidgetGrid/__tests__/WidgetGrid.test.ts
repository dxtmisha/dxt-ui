// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import { mount } from './mount'
import { createPointerEvent, setComputedStyle, setRect, stopScopes } from './mocks'

describe('WidgetGrid (integration)', () => {
  let grid: ReturnType<typeof mount> | undefined

  afterEach(() => {
    grid?.app.unmount()
    grid = undefined
    stopScopes()
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  const press = async (element: Element, key: string, shiftKey: boolean = false) => {
    element.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true }))
    await nextTick()
    await nextTick()
  }

  const place = (value: string) => {
    const style = grid!.find(value).style

    return ['x', 'y', 'width', 'height']
      .map(name => style.getPropertyValue(`--test-widget-sys-${name}`) || '-')
      .join(' ')
  }

  it('moves and resizes by the keyboard through the v-model loop', async () => {
    setComputedStyle()
    grid = mount({
      editable: true,
      mode: 'free',
      columns: 4,
      list: [{ value: 'a', x: 0, y: 0 }, { value: 'b', x: 2, y: 0 }]
    })

    await press(grid.find('a'), 'ArrowRight')
    await press(grid.find('a'), 'ArrowRight')

    expect(place('a')).toBe('2 0 1 1')
    expect(place('b')).toBe('2 1 1 1')

    await press(grid.find('a'), 'ArrowRight', true)
    await press(grid.find('a').querySelector('[data-handle="resize"]')!, 'ArrowDown')

    expect(place('a')).toBe('2 0 2 2')
    expect(place('b')).toBe('2 2 1 1')
    expect(grid.props.list?.[0]).toMatchObject({ x: 2, y: 0, width: 2, height: 2 })
    expect(grid.onChange).toHaveBeenCalledTimes(4)
    expect(grid.onChange).toHaveBeenLastCalledWith(expect.objectContaining({ type: 'resize', value: 'a' }))
  })

  it('shows the placeholder while dragging and saves the order on release', async () => {
    setComputedStyle()
    grid = mount({ editable: true, list: [{ value: 'a' }, { value: 'b' }, { value: 'c' }] })
    setRect(grid.body, 0, 0, 430, 50)
    setRect(grid.find('a'), 0, 0, 100, 50)

    const target = grid.find('c')

    document.elementFromPoint = vi.fn(() => target)
    grid.find('a').dispatchEvent(createPointerEvent('pointerdown', 10, 10))
    window.dispatchEvent(createPointerEvent('pointermove', 240, 10))
    await nextTick()

    expect(grid.order()).toEqual(['b', 'c', 'a'])
    expect(grid.body.querySelector('[data-placeholder]')).not.toBeNull()
    expect(grid.find('a').classList.contains('test-widgetGrid__widget--dragging')).toBe(true)
    expect(grid.find('a').style.left).toBe('230px')
    expect(grid.root.classList.contains('test-widgetGrid--dragging')).toBe(true)
    expect(grid.onChange).not.toHaveBeenCalled()

    window.dispatchEvent(createPointerEvent('pointerup', 240, 10))
    await nextTick()

    expect(grid.props.list?.map(item => item.value)).toEqual(['b', 'c', 'a'])
    expect(grid.body.querySelector('[data-placeholder]')).toBeNull()
    expect(grid.find('a').style.left).toBe('')
    expect(grid.onChange).toHaveBeenCalledTimes(1)
    Reflect.deleteProperty(document, 'elementFromPoint')
  })

  it('restores the layout when dragging is cancelled by Escape', async () => {
    setComputedStyle()
    grid = mount({ editable: true, mode: 'free', columns: 4, list: [{ value: 'a', x: 0, y: 0 }] })
    setRect(grid.body, 0, 0, 430, 50)
    setRect(grid.find('a'), 0, 0, 100, 50)

    grid.find('a').dispatchEvent(createPointerEvent('pointerdown', 10, 10))
    window.dispatchEvent(createPointerEvent('pointermove', 230, 70))
    await nextTick()

    expect(place('a')).toBe('2 1 1 1')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    window.dispatchEvent(createPointerEvent('pointerup', 230, 70))
    await nextTick()

    expect(place('a')).toBe('0 0 1 1')
    expect(grid.onChange).not.toHaveBeenCalled()
  })

  it('moves a widget by two taps, without dragging', async () => {
    setComputedStyle()
    grid = mount({ editable: true, mode: 'free', columns: 4, list: [{ value: 'a', x: 0, y: 0 }] })
    setRect(grid.body, 0, 0, 430, 200)

    const tap = async (element: Element, clientX: number, clientY: number) => {
      element.dispatchEvent(createPointerEvent('pointerdown', clientX, clientY))
      window.dispatchEvent(createPointerEvent('pointerup', clientX, clientY))
      await nextTick()
    }

    await tap(grid.find('a'), 10, 10)
    expect(grid.find('a').classList.contains('test-widgetGrid__widget--picked')).toBe(true)

    await tap(grid.body, 340, 130)
    expect(place('a')).toBe('3 2 1 1')
    expect(grid.find('a').classList.contains('test-widgetGrid__widget--picked')).toBe(false)
  })

  it('ignores the input after editing is switched off', async () => {
    setComputedStyle()
    grid = mount({ editable: true, list: [{ value: 'a' }, { value: 'b' }] })
    grid.props.editable = false
    await nextTick()

    await press(grid.find('a'), 'ArrowRight')

    expect(grid.order()).toEqual(['a', 'b'])
    expect(grid.onChange).not.toHaveBeenCalled()
  })
})
