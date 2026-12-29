// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { WidgetGridGeometry } from '../WidgetGridGeometry'
import { setComputedStyle, setRect } from './mocks'

describe('WidgetGridGeometry', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  const create = () => {
    document.body.innerHTML = `
      <div>
        <div class="test-widgetGrid__body">
          <div data-value="a">
            <span></span>
            <div class="test-widgetGrid__body"><div data-value="nested"><b></b></div></div>
          </div>
          <div data-value="b"></div>
        </div>
      </div>
    `

    const root = document.body.firstElementChild as HTMLElement
    const body = root.firstElementChild as HTMLElement

    return {
      body,
      geometry: new WidgetGridGeometry(ref(root), new DesignName('test.widgetGrid')),
      find: (selector: string) => root.querySelector(selector) as HTMLElement
    }
  }

  it('finds its own body and widgets, ignoring nested grids', () => {
    const { geometry, body, find } = create()

    expect(geometry.getBody()).toBe(body)
    expect(geometry.getWidget('a')).toBe(find('[data-value="a"]'))
    expect(geometry.getWidget('nested')).toBeUndefined()
    expect(geometry.getWidgetByTarget(find('b'))).toBe(find('[data-value="a"]'))
    expect(geometry.getWidgetByTarget(body)).toBeUndefined()
    expect(geometry.getWidgetByTarget(null)).toBeUndefined()
  })

  it('reads the sizes of the cells', () => {
    const { geometry, body } = create()

    setComputedStyle()
    setRect(body, 20, 40, 430, 200)

    expect(geometry.getMetrics()).toMatchObject({
      columns: 4,
      columnWidth: 100,
      rowHeight: 50,
      columnGap: 10,
      rowGap: 10,
      isRtl: false
    })
  })

  it('takes the row height from the explicit rows and has no metrics without columns', () => {
    const { geometry, body } = create()

    setRect(body, 0, 0, 430, 200)
    setComputedStyle({ gridTemplateRows: '70px 70px' })
    expect(geometry.getMetrics()?.rowHeight).toBe(70)

    setComputedStyle({ gridTemplateColumns: 'none' })
    expect(geometry.getMetrics()).toBeUndefined()
  })

  it.each([
    ['430px', 100, {}, 4],
    ['429px', 100, {}, 3],
    ['80px', 100, {}, 1],
    ['450px', 100, { boxSizing: 'border-box', paddingLeft: '10px', paddingRight: '10px' }, 4],
    ['auto', 100, {}, undefined],
    ['0px', 100, {}, undefined]
  ])('fits automatic columns into a width of %s', (width, cellWidth, values, columns) => {
    const { geometry } = create()

    // The computed template also counts the columns added outside the grid and must not be used
    // Вычисленный шаблон учитывает и колонки, добавленные за краем сетки, и не должен использоваться
    setComputedStyle({ width, gridTemplateColumns: '10px 10px 10px 10px 10px 10px 10px', ...values })

    expect(geometry.getAutoColumns(cellWidth)).toBe(columns)
  })

  it.each([
    [false, 135, 1],
    [false, 5000, 3],
    [true, 135, 2]
  ])('converts a point into a cell, right-to-left: %s', (isRtl, clientX, x) => {
    const { geometry, body } = create()

    setComputedStyle({ direction: isRtl ? 'rtl' : 'ltr' })
    setRect(body, 0, 0, 430, 200)

    expect(geometry.getCell(geometry.getMetrics()!, clientX, 70)).toEqual({ x, y: 1 })
  })

  it.each([
    ['the exact size of two cells', 210, 110, { x: 2, y: 2 }],
    ['a size before the middle of the next cell', 264, 79, { x: 2, y: 1 }],
    ['a size past the middle of the next cell', 266, 100, { x: 3, y: 2 }],
    ['a negative size', -500, -500, { x: 1, y: 1 }]
  ])('converts %s into cells', (_, width, height, size) => {
    const { geometry, body } = create()

    setComputedStyle()
    setRect(body, 0, 0, 430, 200)

    expect(geometry.getSize(geometry.getMetrics()!, width, height)).toEqual(size)
  })

  it('returns the rectangle of a widget in cells', () => {
    const { geometry, body, find } = create()

    setComputedStyle()
    setRect(body, 0, 0, 430, 200)
    setRect(find('[data-value="b"]'), 110, 60, 210, 110)

    expect(geometry.getBox(geometry.getMetrics()!, find('[data-value="b"]')))
      .toEqual({ value: 'b', x: 1, y: 1, width: 2, height: 2 })
  })

  it.each([
    ['md', 'md'],
    [' 2xl ', '2xl'],
    ['unknown', 'base']
  ])('reads the active breakpoint from the CSS mark "%s"', (mark, level) => {
    const { geometry } = create()

    setComputedStyle({}, mark)

    expect(geometry.getLevel()).toBe(level)
  })

  it('returns nothing before the render', () => {
    const geometry = new WidgetGridGeometry(ref(), new DesignName('test.widgetGrid'))

    expect(geometry.getBody()).toBeUndefined()
    expect(geometry.getMetrics()).toBeUndefined()
    expect(geometry.getAutoColumns(100)).toBeUndefined()
    expect(geometry.getLevel()).toBe('base')
    expect(geometry.getWidget('a')).toBeUndefined()
  })
})
