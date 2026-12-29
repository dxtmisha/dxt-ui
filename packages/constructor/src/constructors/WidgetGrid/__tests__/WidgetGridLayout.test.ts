import './testWarnings'
import { describe, expect, it } from 'vitest'

import { WidgetGridLayout } from '../WidgetGridLayout'
import type { WidgetGridBox, WidgetGridItem, WidgetGridRules } from '../basicTypes'

/** Creates a box / Создаёт прямоугольник */
const box = (value: string, x: number, y: number, width: number = 1, height: number = 1, isStatic = false): WidgetGridBox => ({
  value,
  x,
  y,
  width,
  height,
  static: isStatic
})

/** Returns the places as short strings / Возвращает места в виде коротких строк */
const places = (boxes?: WidgetGridBox[]) => boxes?.map(item => `${item.value}:${item.x},${item.y} ${item.width}x${item.height}`)

const rules = (values: Partial<WidgetGridRules> = {}): WidgetGridRules => ({ mode: 'free', columns: 4, ...values })

describe('WidgetGridLayout', () => {
  describe('collisions', () => {
    it.each([
      ['overlapping', box('b', 1, 1, 2, 2), true],
      ['touching by the side', box('b', 2, 0), false],
      ['touching from below', box('b', 0, 2), false],
      ['the same widget', box('a', 0, 0), false]
    ])('detects %s boxes', (_name, second, expected) => {
      expect(WidgetGridLayout.isCollide(box('a', 0, 0, 2, 2), second)).toBe(expected)
    })
  })

  describe('arrange', () => {
    it('puts widgets without a place into the first free cells, keeping the list order', () => {
      const items: WidgetGridItem[] = [{ value: 'a', width: 2 }, { value: 'b', width: 3 }, { value: 'c' }]

      expect(places(WidgetGridLayout.arrange(items, rules()))).toEqual(['a:0,0 2x1', 'b:0,1 3x1', 'c:2,0 1x1'])
    })

    it('keeps the fixed column or row of a widget', () => {
      const items: WidgetGridItem[] = [{ value: 'a', width: 4 }, { value: 'b', x: 2 }, { value: 'c', y: 3 }]

      expect(places(WidgetGridLayout.arrange(items, rules()))).toEqual(['a:0,0 4x1', 'b:2,1 1x1', 'c:0,3 1x1'])
    })

    it('limits the size by the widget and the grid and keeps the widget inside the columns', () => {
      const items: WidgetGridItem[] = [{ value: 'a', x: 9, y: 0, width: 10, maxWidth: 3 }]

      expect(places(WidgetGridLayout.arrange(items, rules()))).toEqual(['a:1,0 3x1'])
    })

    it.each([
      ['free', ['a:0,1 1x1', 'b:0,4 1x1']],
      ['rows', ['a:0,0 1x1', 'b:0,1 1x1']],
      ['compact', ['a:0,0 1x1', 'b:0,1 1x1']]
    ] as const)('applies the %s mode', (mode, expected) => {
      const items: WidgetGridItem[] = [{ value: 'a', x: 0, y: 1 }, { value: 'b', x: 0, y: 4 }]

      expect(places(WidgetGridLayout.arrange(items, rules({ mode })))).toEqual(expected)
    })

    it('pushes down overlapping widgets, but never the pinned ones', () => {
      const items: WidgetGridItem[] = [{ value: 'a', x: 0, y: 0 }, { value: 'b', x: 0, y: 0, static: true }]

      expect(places(WidgetGridLayout.arrange(items, rules()))).toEqual(['a:0,1 1x1', 'b:0,0 1x1'])
    })
  })

  describe('move', () => {
    const boxes = [box('a', 0, 0, 2), box('b', 0, 1, 2)]

    it('pushes the overlapped widgets down', () => {
      expect(places(WidgetGridLayout.move(boxes, 'a', { x: 0, y: 1 }, rules()))).toEqual(['a:0,1 2x1', 'b:0,2 2x1'])
      expect(places(boxes)).toEqual(['a:0,0 2x1', 'b:0,1 2x1'])
    })

    it('swaps with the only overlapped widget', () => {
      const list = [box('a', 0, 0), box('b', 2, 0)]

      expect(places(WidgetGridLayout.move(list, 'a', { x: 2, y: 0 }, rules({ collision: 'swap' }))))
        .toEqual(['a:2,0 1x1', 'b:0,0 1x1'])
    })

    it('refuses to overlap in the prevent behavior', () => {
      expect(WidgetGridLayout.move(boxes, 'a', { x: 0, y: 1 }, rules({ collision: 'prevent' }))).toBeUndefined()
    })

    it('refuses to move a pinned widget or to move onto it', () => {
      const list = [box('a', 0, 0), box('b', 1, 0, 1, 1, true)]

      expect(WidgetGridLayout.move(list, 'b', { x: 2, y: 0 }, rules())).toBeUndefined()
      expect(WidgetGridLayout.move(list, 'a', { x: 1, y: 0 }, rules())).toBeUndefined()
      expect(WidgetGridLayout.move(list, 'missing', { x: 2, y: 0 }, rules())).toBeUndefined()
    })

    it('keeps the widget inside the columns and rows', () => {
      expect(places(WidgetGridLayout.move([box('a', 0, 0, 2)], 'a', { x: 9, y: 9 }, rules({ rows: 3 }))))
        .toEqual(['a:2,2 2x1'])
    })

    it('refuses a change which pushes widgets out of the limited rows', () => {
      expect(WidgetGridLayout.move(boxes, 'a', { x: 0, y: 1 }, rules({ rows: 2 }))).toBeUndefined()
    })

    it('swaps widgets by dragging down in the compact mode', () => {
      const list = [box('a', 0, 0), box('b', 0, 1)]

      expect(places(WidgetGridLayout.move(list, 'a', { x: 0, y: 1 }, rules({ mode: 'compact' }))))
        .toEqual(['a:0,1 1x1', 'b:0,0 1x1'])
    })
  })

  describe('resize', () => {
    const boxes = [box('a', 0, 0), box('b', 1, 0)]

    it('pushes the overlapped widgets and keeps the limits of the widget', () => {
      expect(places(WidgetGridLayout.resize(boxes, { value: 'a', maxWidth: 2 }, 10, 1, rules())))
        .toEqual(['a:0,0 2x1', 'b:1,1 1x1'])
    })

    it('limits the height by the rows of the grid', () => {
      expect(places(WidgetGridLayout.resize([box('a', 0, 1)], { value: 'a' }, 1, 9, rules({ rows: 3 }))))
        .toEqual(['a:0,1 1x2'])
    })

    it('refuses to resize a pinned widget', () => {
      expect(WidgetGridLayout.resize([box('a', 0, 0, 1, 1, true)], { value: 'a' }, 2, 2, rules())).toBeUndefined()
    })
  })

  describe('values', () => {
    it.each([
      [5, undefined, undefined, 3, 3],
      [1, 2, undefined, undefined, 2],
      [4, 1, 6, 2, 2],
      [5, undefined, 4, undefined, 4],
      [0, undefined, undefined, undefined, 1]
    ])('limits the size %s', (size, min, max, limit, expected) => {
      expect(WidgetGridLayout.limit(size, min, max, limit)).toBe(expected)
    })

    it.each([
      ['3', 3],
      [1.6, 2],
      [-2, 0],
      [0, 0],
      ['', undefined],
      ['wide', undefined],
      [undefined, undefined]
    ])('converts %s into a number of cells', (value, expected) => {
      expect(WidgetGridLayout.toNumber(value)).toBe(expected)
    })

    it('counts the occupied rows', () => {
      expect(WidgetGridLayout.getRows([box('a', 0, 2, 1, 3), box('b', 1, 0)])).toBe(5)
      expect(WidgetGridLayout.getRows([])).toBe(0)
    })
  })
})
