// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import type { WidgetGridGeometry } from '../WidgetGridGeometry'
import { WidgetGridItems } from '../WidgetGridItems'
import { WidgetGridSettings } from '../WidgetGridSettings'
import type { WidgetGridProps } from '../props'
import type { WidgetGridItem, WidgetGridPreview } from '../basicTypes'
import { createInScope, stopScopes } from './mocks'

describe('WidgetGridItems', () => {
  afterEach(() => {
    stopScopes()
  })

  const create = (props: WidgetGridProps) => {
    const emits = vi.fn()
    const settings = createInScope(() => new WidgetGridSettings(
      props,
      ref(),
      new DesignName('test.widgetGrid'),
      () => ({}) as WidgetGridGeometry
    ))

    return {
      emits,
      items: createInScope(() => new WidgetGridItems(props, () => settings, emits))
    }
  }

  /** Creates a preview from the current state / Создаёт предпросмотр из текущего состояния */
  const preview = (items: WidgetGridItems, value: string, level: WidgetGridPreview['level'] = 'base'): WidgetGridPreview => ({
    value,
    type: 'move',
    level,
    list: [...items.list],
    placements: items.getPlacements(level)
  })

  it('declares the levels of the grid and of the widgets', () => {
    const { items } = create({
      list: [{ value: 'a', adaptive: { xl: { width: 2 } } }],
      adaptive: { md: { columns: 6 } }
    })

    expect(items.getLevels()).toEqual(['base', 'md', 'xl'])
    expect(items.getLevel('base')).toBe('base')
    expect(items.getLevel('lg')).toBe('md')
    expect(items.getLevel('2xl')).toBe('xl')
  })

  it('keeps only the sizes in the automatic modes', () => {
    const { items } = create({ list: [{ value: 'a', x: 3, y: 1, width: 2 }] })

    expect(items.isManual()).toBe(false)
    expect(items.rendered.value).toEqual([
      { item: items.list[0], index: 0, placement: { width: 2 }, adaptive: undefined }
    ])
  })

  it('arranges the manual layout of every declared level', () => {
    const { items } = create({
      mode: 'free',
      columns: 4,
      list: [{ value: 'a', width: 2 }, { value: 'b', width: 2 }],
      adaptive: { md: { columns: 2 } }
    })

    expect(items.rendered.value[1]).toMatchObject({
      placement: { x: 2, y: 0, width: 2, height: 1 },
      adaptive: { md: { x: 0, y: 1, width: 2, height: 1 } }
    })
  })

  it('keeps the raw coordinates until the automatic columns are measured', () => {
    const { items } = create({ mode: 'free', columns: 'auto', list: [{ value: 'a', x: 5 }] })

    expect(items.getRules('base')).toBeUndefined()
    expect(items.getPlacements('base').get('a')).toEqual({ x: 5 })
  })

  it('writes the changes and freezes the former layout of the wider breakpoints', () => {
    const list: WidgetGridItem[] = [
      { value: 'a', x: 0, y: 0, width: 1, height: 1, adaptive: { md: { width: 2 } } },
      { value: 'b', x: 3, y: 0, width: 1, height: 1 }
    ]
    const { items, emits } = create({ mode: 'free', columns: 4, list })
    const next = preview(items, 'a')

    next.placements = new Map(next.placements).set('a', { x: 1, y: 0, width: 1, height: 1 })
    items.save(next)

    expect(items.list[0]).toEqual({
      value: 'a',
      x: 1,
      y: 0,
      width: 1,
      height: 1,
      adaptive: { md: { width: 2, x: 0 } }
    })
    expect(items.list[1]).toBe(list[1])
    expect(emits).toHaveBeenCalledWith('update:list', items.list)
    expect(emits).toHaveBeenCalledWith('change', { type: 'move', value: 'a', item: items.list[0] })
  })

  it('writes into the edited breakpoint only', () => {
    const { items } = create({ mode: 'free', columns: 4, list: [{ value: 'a', x: 0, y: 0 }], adaptive: { md: { columns: 4 } } })
    const next = preview(items, 'a', 'md')

    next.placements = new Map([['a', { x: 2, y: 0, width: 1, height: 1 }]])
    items.save(next)

    expect(items.list[0]).toEqual({ value: 'a', x: 0, y: 0, adaptive: { md: { x: 2 } } })
  })

  it('keeps the changed list until the parent passes another one', () => {
    const props = reactive<WidgetGridProps>({ list: [{ value: 'a' }, { value: 'b' }] })
    const { items } = create(props)
    const next = preview(items, 'a')

    next.list = [next.list[1]!, next.list[0]!]
    items.save(next)

    expect(items.list.map(item => item.value)).toEqual(['b', 'a'])

    props.list = [...props.list!]
    expect(items.list.map(item => item.value)).toEqual(['b', 'a'])

    props.list = [{ value: 'c' }]
    expect(items.list.map(item => item.value)).toEqual(['c'])
  })

  it('shows the former list again when the parent returns it, as an undo does', () => {
    const source: WidgetGridItem[] = [{ value: 'a' }, { value: 'b' }]
    const props = reactive<WidgetGridProps>({ list: source })
    const { items } = create(props)
    const next = preview(items, 'a')

    next.list = [next.list[1]!, next.list[0]!]
    items.save(next)

    props.list = items.list
    expect(items.list.map(item => item.value)).toEqual(['b', 'a'])

    props.list = source
    expect(items.list.map(item => item.value)).toEqual(['a', 'b'])
  })
})
