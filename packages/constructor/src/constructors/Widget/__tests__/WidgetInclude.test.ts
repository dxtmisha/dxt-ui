import './testWarnings'
import { describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { WidgetInclude } from '../WidgetInclude'

describe('WidgetInclude', () => {
  const component = defineComponent({ props: ['value', 'width', 'tag'], render: () => null })

  it('renders one widget per key with the shared attributes and no shared ref', () => {
    const include = new WidgetInclude(
      { widgetAttrs: { tag: 'section' } },
      new DesignName('test.widgetGrid'),
      new DesignComponents({ widget: component })
    )
    const [node] = include.render(undefined, { value: 'sales', width: 2 }, undefined, 'sales')

    expect(node?.key).toContain('sales')
    expect(node?.props).toMatchObject({
      value: 'sales',
      width: 2,
      tag: 'section',
      class: 'test-widgetGrid__widget'
    })
    expect(node?.ref).toBeNull()
  })

  it('renders nothing without a registered component', () => {
    const include = new WidgetInclude({}, new DesignName('test.widgetGrid'), new DesignComponents())

    expect(include.render()).toEqual([])
  })

  it('renders nothing when hidden or without the registry of components', () => {
    const naming = new DesignName('test.widgetGrid')
    const hidden = new WidgetInclude({}, naming, new DesignComponents({ widget: component }))

    expect(hidden.render(undefined, undefined, () => false)).toEqual([])
    expect(new WidgetInclude({}, naming).render(undefined, undefined, () => true)).toEqual([])
  })
})
