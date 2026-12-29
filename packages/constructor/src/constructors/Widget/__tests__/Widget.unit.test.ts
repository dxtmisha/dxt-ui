// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { effectScope, ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { Widget } from '../Widget'
import type { WidgetProps } from '../props'

describe('Widget (orchestrator)', () => {
  const scopes: Array<ReturnType<typeof effectScope>> = []

  afterEach(() => {
    scopes.splice(0).forEach(scope => scope.stop())
  })

  /** Creates the orchestrator inside an effect scope, as a component setup does */
  const createItem = (props: WidgetProps = {}) => {
    const scope = effectScope()
    let item!: Widget

    scopes.push(scope)
    scope.run(() => {
      item = new Widget(props, ref(), new DesignName('test.widget'), new DesignComponents())
    })

    return item
  }

  it('turns the place and size of all breakpoints into CSS variables', () => {
    const item = createItem({ x: 0, y: 1, width: 3, adaptive: { md: { width: 6, height: 2 } } })

    expect(item.styles).toEqual({
      '--test-widget-sys-x': '0',
      '--test-widget-sys-y': '1',
      '--test-widget-sys-width': '3',
      '--test-widget-sys-width-md': '6',
      '--test-widget-sys-height-md': '2'
    })
    expect(createItem().styles).toEqual({})
  })

  it('binds the identifier only when it is set', () => {
    expect(createItem({ value: 'sales' }).binds).toEqual({ 'data-value': 'sales' })
    expect(createItem().binds).toEqual({})
  })

  it('returns the root tag', () => {
    expect(createItem().tag).toBe('div')
    expect(createItem({ tag: 'section' }).tag).toBe('section')
  })

  it.each([
    [false, false, false],
    [true, false, false],
    [false, true, false],
    [true, true, true]
  ])('shows the handle only while editing a resizable widget: %s, %s', (editing, resizable, expected) => {
    expect(createItem({ editing, resizable }).isHandle()).toBe(expected)
  })

  it('returns the default and the custom label of the handle', () => {
    expect(createItem().getTextResize()).toBe('Resize widget')
    expect(createItem({ textWidgetResize: 'Scale' }).getTextResize()).toBe('Scale')
  })
})
