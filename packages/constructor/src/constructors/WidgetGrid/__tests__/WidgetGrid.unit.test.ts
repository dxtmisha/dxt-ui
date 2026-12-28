// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { WidgetGrid } from '../WidgetGrid'
import type { WidgetGridProps } from '../props'
import { createInScope, stopScopes } from './mocks'

describe('WidgetGrid (orchestrator)', () => {
  afterEach(() => {
    stopScopes()
  })

  const createItem = (props: WidgetGridProps = {}) => createInScope(() => new WidgetGrid(
    props,
    ref(),
    new DesignName('test.widgetGrid'),
    new DesignComponents()
  ))

  it('binds the input handlers only while editing', () => {
    expect(createItem({ list: [] }).binds).toEqual({})
    expect(Object.keys(createItem({ list: [], editable: true }).binds))
      .toEqual(['onPointerdown', 'onKeydown', 'onDragstart'])
  })

  it('adds the class of the free row only in manual modes without a limit of rows', () => {
    const extend = 'test-widgetGrid--extend'

    expect(createItem({ mode: 'auto' }).classes[extend]).toBe(false)
    expect(createItem({ mode: 'free' }).classes[extend]).toBe(true)
    expect(createItem({ mode: 'free', rows: 4 }).classes[extend]).toBe(false)
  })

  it('does not create the input helpers until they are needed', () => {
    const item = createItem({ list: [{ value: 'a' }] })

    expect(item.getRenderItems()).toHaveLength(1)
    expect(item.styles).toMatchObject({ '--test-widgetGrid-sys-columns': '12' })

    const instances = Reflect.get(item, 'instances') as Record<string, unknown>

    expect(instances.pointer).toBeUndefined()
    expect(instances.keyboard).toBeUndefined()
  })
})
