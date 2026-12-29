// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { shallowRef } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { mount } from './mount'
import type { WidgetGridEdit } from '../WidgetGridEdit'
import type { WidgetGridItems } from '../WidgetGridItems'
import { WidgetGridWidget } from '../WidgetGridWidget'
import type { WidgetGridRenderItem } from '../basicTypes'
import type { WidgetGridProps } from '../props'

describe('WidgetGridWidget', () => {
  const create = (isManual: boolean = true, isEditable: boolean = true, props: WidgetGridProps = {}) => {
    const drag = shallowRef()
    const picked = shallowRef()
    const preview = shallowRef()
    const widget = new WidgetGridWidget(
      props,
      new DesignName('test.widgetGrid'),
      () => ({ isEditable: () => isEditable, drag, getPicked: () => picked.value, preview }) as unknown as WidgetGridEdit,
      () => ({ isManual: () => isManual }) as unknown as WidgetGridItems,
      'hint',
      'hint-resize'
    )

    return { widget, drag, picked, preview }
  }
  const renderItem = (item: Partial<WidgetGridRenderItem['item']> = {}): WidgetGridRenderItem => ({
    item: { value: 'a', label: 'Sales', ...item },
    index: 0,
    placement: { x: 1, width: 2 },
    adaptive: { md: { width: 4 } }
  })

  it('passes the place and makes an editable widget focusable and described', () => {
    expect(create().widget.getBinds(renderItem())).toMatchObject({
      'key': 'a',
      'value': 'a',
      'x': 1,
      'width': 2,
      'adaptive': { md: { width: 4 } },
      'editing': true,
      'resizable': true,
      'tabindex': 0,
      'role': 'group',
      'aria-label': 'Sales',
      'aria-describedby': 'hint',
      'handleDescribedby': 'hint-resize'
    })
  })

  it('keeps pinned widgets and the read-only grid out of the focus order', () => {
    const pinned = create().widget.getBinds(renderItem({ static: true }))
    const readonly = create(true, false).widget.getBinds(renderItem())

    for (const binds of [pinned, readonly]) {
      expect(binds).toMatchObject({ editing: false, resizable: false })
      expect(binds).not.toHaveProperty('tabindex')
    }

    expect(pinned.class).toMatchObject({ 'test-widgetGrid__widget--static': true })
    expect(create().widget.getBinds(renderItem({ noResize: true }))).toMatchObject({ resizable: false, editing: true })
  })

  let mountedGrid: ReturnType<typeof mount> | undefined

  afterEach(() => {
    mountedGrid?.app.unmount()
    mountedGrid = undefined
    document.body.innerHTML = ''
  })

  it('marks the widgets which cannot be taken by their body', () => {
    const name = 'test-widgetGrid__widget--noDrag'

    expect(create().widget.getBinds(renderItem()).class).toMatchObject({ [name]: false })
    expect(create().widget.getBinds(renderItem({ noMove: true })).class).toMatchObject({ [name]: true })
    expect(create(true, true, { dragHandle: '.grip' }).widget.getBinds(renderItem()).class).toMatchObject({ [name]: true })
    expect(create(true, false).widget.getBinds(renderItem({ noMove: true })).class).toMatchObject({ [name]: false })
  })

  it('marks the chosen and dragged widget and positions the dragged one', () => {
    const { widget, drag, picked } = create()

    picked.value = { value: 'a' }
    drag.value = { value: 'a', style: { left: 1, top: 2, width: 3, height: 4 } }

    expect(widget.getBinds(renderItem())).toMatchObject({
      class: { 'test-widgetGrid__widget--picked': true, 'test-widgetGrid__widget--dragging': true },
      style: { left: '1px', top: '2px', width: '3px', height: '4px' }
    })
  })

  it('shows the placeholder of the dragged widget at the previewed place', () => {
    const manual = create()

    expect(manual.widget.getPlaceholder('a')).toBeUndefined()

    manual.drag.value = { value: 'a' }
    manual.preview.value = { placements: new Map([['a', { x: 1, y: 2, width: 2, height: 3 }]]) }

    expect(manual.widget.getPlaceholder('a')).toMatchObject({
      'data-placeholder': '',
      'aria-hidden': 'true',
      'style': {
        'grid-column': '2 / span min(2, var(--test-widgetGrid-sys-columns-active, 2))',
        'grid-row': '3 / span 3'
      }
    })

    const auto = create(false)

    auto.drag.value = { value: 'a' }

    expect(auto.widget.getPlaceholder('a')?.style).toEqual({
      'grid-column-end': 'span min(1, var(--test-widgetGrid-sys-columns-active, 1))',
      'grid-row-end': 'span 1'
    })
  })
})
