// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { mount } from './mount'
import { stopScopes } from './mocks'

describe('WidgetGridDesign', () => {
  let grid: ReturnType<typeof mount> | undefined

  afterEach(() => {
    grid?.app.unmount()
    grid = undefined
    stopScopes()
    document.body.innerHTML = ''
  })

  it('renders the default slot without a list', () => {
    grid = mount()

    expect(grid.body.textContent).toBe('static content')
    expect(grid.widgets()).toEqual([])
  })

  it('renders the widgets of the list with the slot content and no editing controls', () => {
    grid = mount({ columns: 4, list: [{ value: 'a', width: 2 }, { value: 'b' }] })

    expect(grid.order()).toEqual(['a', 'b'])
    expect(grid.body.textContent).toBe('0:a:false1:b:false')
    expect(grid.find('a').classList.contains('test-widgetGrid__widget')).toBe(true)
    expect(grid.find('a').style.getPropertyValue('--test-widget-sys-width')).toBe('2')
    expect(grid.body.style.getPropertyValue('--test-widgetGrid-sys-columns')).toBe('4')
    expect(grid.root.querySelector('[role="status"]')).toBeNull()
    expect(grid.find('a').hasAttribute('tabindex')).toBe(false)
  })

  it('adds the hint, the status and the focus order while editing', async () => {
    grid = mount({ list: [{ value: 'a', label: 'Sales' }] })
    grid.props.editable = true
    await nextTick()

    const widget = grid.find('a')
    const hint = grid.root.querySelector('.test-widgetGrid__hint')!
    const status = grid.root.querySelector('.test-widgetGrid__status')!

    expect(widget.getAttribute('tabindex')).toBe('0')
    expect(widget.getAttribute('aria-label')).toBe('Sales')
    expect(widget.getAttribute('aria-describedby')).toBe(hint.id)
    expect(hint.textContent).toBe('Use arrow keys to move the widget, Shift with arrow keys to resize it')
    expect(status.getAttribute('aria-live')).toBe('polite')
    expect(widget.querySelector('[data-handle="resize"]')).not.toBeNull()
  })

  it('blocks the content of the widgets while editing, except the active ones', async () => {
    grid = mount({ list: [{ value: 'a' }, { value: 'b', static: true }, { value: 'c', contentActive: true }] })

    const getInert = () => grid!.widgets().map(widget => widget.firstElementChild!.hasAttribute('inert'))

    expect(getInert()).toEqual([false, false, false])

    grid.props.editable = true
    await nextTick()

    expect(getInert()).toEqual([true, true, false])
  })

  it('exposes moving and resizing', async () => {
    grid = mount({ list: [{ value: 'a' }, { value: 'b' }] })

    expect(grid.expose.move('a', 1)).toBe(true)
    expect(grid.expose.resize('b', 3, 2)).toBe(true)
    await nextTick()

    expect(grid.order()).toEqual(['b', 'a'])
    expect(grid.find('b').style.getPropertyValue('--test-widget-sys-width')).toBe('3')
  })
})
