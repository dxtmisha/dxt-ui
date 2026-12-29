// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { TextInclude } from '../../../classes/TextInclude'
import { WidgetGridEdit } from '../WidgetGridEdit'
import type { WidgetGridGeometry } from '../WidgetGridGeometry'
import { WidgetGridItems } from '../WidgetGridItems'
import { WidgetGridSettings } from '../WidgetGridSettings'
import type { WidgetGridProps } from '../props'
import { createInScope, stopScopes } from './mocks'

describe('WidgetGridEdit', () => {
  afterEach(() => {
    stopScopes()
  })

  const create = (props: WidgetGridProps, geometryValues: Partial<Record<keyof WidgetGridGeometry, unknown>> = {}) => {
    const emits = vi.fn()
    const geometry = {
      getLevel: () => 'base',
      getMetrics: () => undefined,
      getWidget: () => undefined,
      ...geometryValues
    } as unknown as WidgetGridGeometry
    const settings = createInScope(() => new WidgetGridSettings(props, ref(), new DesignName('test.widgetGrid'), () => geometry))
    const items = createInScope(() => new WidgetGridItems(props, () => settings, emits))
    const text = createInScope(() => new TextInclude(props))
    const edit = createInScope(() => new WidgetGridEdit(props, () => geometry, () => items, () => text))

    return {
      edit,
      emits,
      items,
      order: () => items.list.map(item => item.value),
      places: () => items.list.map(item => `${item.value}:${item.x},${item.y} ${item.width ?? 1}x${item.height ?? 1}`)
    }
  }

  it.each([
    [{ editable: true, list: [] }, true],
    [{ editable: true }, false],
    [{ list: [] }, false]
  ])('is editable only with the flag and the list: %o', (props, expected) => {
    expect(create(props).edit.isEditable()).toBe(expected)
  })

  it('reorders widgets in the automatic modes and refuses the place of a pinned one', () => {
    const { edit, order, emits } = create({ list: [{ value: 'a' }, { value: 'b' }, { value: 'c', static: true }] })

    expect(edit.moveTo('a', 1)).toBe(true)
    expect(order()).toEqual(['b', 'a', 'c'])

    emits.mockClear()
    expect(edit.moveTo('a', 2)).toBe(false)
    expect(edit.moveTo('c', 0)).toBe(false)
    expect(edit.moveTo('missing', 0)).toBe(false)
    expect(emits).not.toHaveBeenCalled()
  })

  it.each([
    [['a', 'p', 'b', 'c'], 'a', 1, ['b', 'p', 'a', 'c']],
    [['a', 'b', 'p', 'c'], 'c', 2, ['a', 'b', 'p', 'c']],
    [['a', 'b', 'c', 'p'], 'a', 3, ['b', 'c', 'a', 'p']]
  ])('takes the nearest movable place instead of a pinned one in %o', (values, value, index, expected) => {
    const { edit, order } = create({ list: values.map(item => ({ value: item, static: item === 'p' })) })

    edit.moveTo(value, index)
    expect(order()).toEqual(expected)
  })

  it('forgets a choice which is no longer allowed', () => {
    const props: WidgetGridProps = { list: [{ value: 'a' }, { value: 'b' }] }
    const { edit, emits } = create(props)

    edit.pick('a')
    props.list![0]!.noMove = true
    expect(edit.getPicked()).toBeUndefined()

    edit.place({ x: 1, y: 0 }, 'b')
    expect(emits).not.toHaveBeenCalled()
    expect(edit.picked.value).toBeUndefined()
  })

  it('toggles the choice of resizing and announces the hint', () => {
    const { edit } = create({ list: [{ value: 'a' }, { value: 'b', noResize: true }] })

    edit.toggleResize('a')
    expect(edit.getPicked()).toEqual({ value: 'a', type: 'resize' })
    expect(edit.status.value).toBe('Use arrow keys to change the size of the widget')

    edit.toggleResize('a')
    expect(edit.getPicked()).toBeUndefined()
    expect(edit.status.value).toBe('')

    edit.toggleResize('b')
    expect(edit.getPicked()).toBeUndefined()
  })

  it('keeps the place of pinned widgets while the others are reordered', () => {
    const { edit, order } = create({ list: [{ value: 'a' }, { value: 'b', static: true }, { value: 'c' }] })

    expect(edit.step('a', 'move', 1, 0)).toBe(true)
    expect(order()).toEqual(['c', 'b', 'a'])

    expect(edit.moveTo('a', 0)).toBe(true)
    expect(order()).toEqual(['a', 'b', 'c'])

    edit.pick('a')
    edit.place({ x: 0, y: 9 })
    expect(order()).toEqual(['c', 'b', 'a'])
  })

  it('saves the change onto the list which the parent replaced during the editing', () => {
    const list = [{ value: 'a', x: 0, y: 0 }, { value: 'b', x: 1, y: 0 }, { value: 'c', x: 2, y: 0 }]
    const props: WidgetGridProps = { mode: 'free', columns: 4, list }
    const { edit, places } = create(props)

    edit.start('a', 'move')
    edit.move({ x: 0, y: 2 })
    // The parent moves "b", removes "c" and adds "d" while "a" is dragged
    props.list = [list[0]!, { value: 'b', x: 3, y: 0 }, { value: 'd', x: 2, y: 0 }]

    expect(edit.commit()).toBe(true)
    expect(places()).toEqual(['a:0,2 1x1', 'b:3,0 1x1', 'd:2,0 1x1'])
  })

  it('does not bring back a widget which the parent removed during the editing', () => {
    const props: WidgetGridProps = { mode: 'free', columns: 4, list: [{ value: 'a', x: 0, y: 0 }] }
    const { edit, emits } = create(props)

    edit.start('a', 'move')
    edit.move({ x: 1, y: 0 })
    props.list = [{ value: 'b' }]

    expect(edit.commit()).toBe(false)
    expect(emits).not.toHaveBeenCalled()
  })

  it('moves and resizes widgets in the manual modes', () => {
    const { edit, places } = create({ mode: 'free', columns: 4, list: [{ value: 'a', x: 0, y: 0 }] })

    expect(edit.moveTo('a', 2, 3)).toBe(true)
    expect(edit.resizeTo('a', 2, 2)).toBe(true)
    expect(places()).toEqual(['a:2,3 2x2'])
    expect(edit.resizeTo('a', 2, 2)).toBe(false)
  })

  it('limits the size in the automatic modes', () => {
    const { edit, items } = create({ columns: 4, list: [{ value: 'a', minHeight: 2, maxWidth: 3 }] })

    expect(edit.resizeTo('a', 9, 1)).toBe(true)
    expect(items.list[0]).toMatchObject({ width: 3, height: 2 })
  })

  it('obeys the bans of the user, but not for the changes from the code', () => {
    const { edit, order } = create({ list: [{ value: 'a', noMove: true, noResize: true }, { value: 'b' }] })

    expect(edit.start('a', 'move')).toBe(false)
    expect(edit.start('a', 'resize')).toBe(false)
    edit.pick('a')
    expect(edit.picked.value).toBeUndefined()

    expect(edit.moveTo('a', 1)).toBe(true)
    expect(order()).toEqual(['b', 'a'])
  })

  it('does not start a manual change while the automatic columns are unknown', () => {
    const { edit } = create({ mode: 'free', columns: 'auto', list: [{ value: 'a' }] })

    expect(edit.start('a', 'move')).toBe(false)
    expect(edit.moveTo('a', 1, 1)).toBe(false)
  })

  it('drops the preview on cancel without informing the parent', () => {
    const { edit, emits } = create({ mode: 'free', columns: 4, list: [{ value: 'a', x: 0, y: 0 }] })

    edit.start('a', 'move')
    expect(edit.move({ x: 1, y: 0 })).toBe(true)
    expect(edit.move({ x: 1, y: 0 })).toBe(false)
    expect(edit.isChanged()).toBe(true)

    edit.cancel()

    expect(edit.preview.value).toBeUndefined()
    expect(edit.commit()).toBe(false)
    expect(emits).not.toHaveBeenCalled()
  })

  it('places the chosen widget into the tapped cell', () => {
    const manual = create({ mode: 'free', columns: 4, list: [{ value: 'a', x: 0, y: 0 }] })

    manual.edit.pick('a')
    manual.edit.place({ x: 3, y: 1 })

    expect(manual.places()).toEqual(['a:3,1 1x1'])
    expect(manual.edit.picked.value).toBeUndefined()

    const auto = create({ list: [{ value: 'a' }, { value: 'b' }, { value: 'c' }] })

    auto.edit.pick('a')
    auto.edit.place({ x: 0, y: 9 })
    expect(auto.order()).toEqual(['b', 'c', 'a'])

    auto.edit.pick('a')
    auto.edit.place({ x: 0, y: 0 }, 'b')
    expect(auto.order()).toEqual(['a', 'b', 'c'])
  })

  it('resizes the chosen widget up to the tapped cell', () => {
    const element = document.createElement('div')
    const { edit, places } = create(
      { mode: 'free', columns: 4, list: [{ value: 'a', x: 1, y: 0 }] },
      {
        getMetrics: () => ({}),
        getWidget: () => element,
        getBox: () => ({ value: 'a', x: 1, y: 0, width: 1, height: 1 })
      }
    )

    edit.pick('a', 'resize')
    edit.place({ x: 2, y: 1 })

    expect(places()).toEqual(['a:1,0 2x2'])
  })

  it('moves by one step, jumping over the positions the mode returns from', () => {
    const list = [{ value: 'a', x: 0, y: 0 }, { value: 'b', x: 0, y: 1 }]
    const compact = create({ mode: 'compact', columns: 4, list })

    expect(compact.edit.step('a', 'move', 0, 1)).toBe(true)
    expect(compact.places()).toEqual(['a:0,1 1x1', 'b:0,0 1x1'])
    expect(compact.edit.step('a', 'resize', 1, 0)).toBe(true)
    expect(compact.places()).toEqual(['a:0,1 2x1', 'b:0,0 1x1'])

    const rows = create({ mode: 'rows', columns: 4, list: [{ value: 'a', x: 0, y: 0 }] })

    expect(rows.edit.step('a', 'move', 0, 1)).toBe(false)
    expect(rows.emits).not.toHaveBeenCalled()
  })

  it('steps through the list in the automatic modes', () => {
    const { edit, order, items } = create({ list: [{ value: 'a' }, { value: 'b' }] })

    expect(edit.step('b', 'move', 0, -1)).toBe(true)
    expect(order()).toEqual(['b', 'a'])
    expect(edit.step('b', 'move', -1, 0)).toBe(false)
    expect(edit.step('b', 'resize', 1, 0)).toBe(true)
    expect(items.list[0]).toEqual({ value: 'b', width: 2 })
  })

  it('announces the new place after the render', async () => {
    const element = document.createElement('div')
    const { edit } = create(
      { list: [{ value: 'a' }, { value: 'b' }] },
      {
        getMetrics: () => ({}),
        getWidget: () => element,
        getBox: () => ({ value: 'a', x: 1, y: 0, width: 2, height: 1 })
      }
    )

    edit.moveTo('a', 1)
    await nextTick()

    expect(edit.status.value).toBe('Column 2, row 1, width 2, height 1')
  })
})
