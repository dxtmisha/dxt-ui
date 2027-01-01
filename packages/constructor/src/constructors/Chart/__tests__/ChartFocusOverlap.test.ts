// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartFocus } from '../ChartFocus'
import { ChartOverlap } from '../ChartOverlap'
import type { ChartScale } from '../../../classes/Chart/ChartScale'
import type { ChartSeries } from '../ChartSeries'

/** Deterministic pseudo random generator / Детерминированный генератор псевдослучайных чисел */
const createRandom = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}

type Point = { valueX: number, valueY: number, isNull: boolean }

class FocusProbe extends ChartFocus {
  nearest(x: number, y: number) {
    return this.findNearest(x, y)
  }

  groupIndex(name: string, active: { name: string, index: number }) {
    this.keyboardFocus.value = active

    return this.getFocusIndex(name)
  }

  fromElement(element: HTMLElement) {
    return this.resolveFocusFromElement(element)
  }

  pointsAt(value: number) {
    return this.getPointsAt(value)
  }
}

describe('ChartFocus nearest point', () => {
  it.each(['x', 'y'] as const)('should match the full scan for direction %s, including ties', (direction) => {
    const random = createRandom(7)
    const value = () => Math.floor(random() * 12) * 10

    for (let run = 0; run < 200; run++) {
      const list = Array.from({ length: 1 + Math.floor(random() * 4) }, (_, series) => ({
        name: `s${series}`,
        coordinates: Array.from({ length: Math.floor(random() * 25) }, (): Point => ({
          valueX: random() < 0.05 ? Number.NaN : value(),
          valueY: random() < 0.05 ? Number.NaN : value(),
          isNull: random() < 0.1
        }))
      }))
      const probe = new FocusProbe(
        { groupTooltip: true },
        ref(),
        () => ({ direction }) as unknown as ChartScale,
        () => ({ list: ref(list) }) as unknown as ChartSeries
      )
      const pointerX = value() + (random() < 0.5 ? 0 : 5)
      const pointerY = value() + (random() < 0.5 ? 0 : 5)

      let expected: { name: string, x: number, y: number, index: number } | undefined
      let minDistance = Number.POSITIVE_INFINITY

      for (const entry of list) {
        entry.coordinates.forEach((point, index) => {
          const distance = (point.valueX - pointerX) ** 2 + (point.valueY - pointerY) ** 2

          if (!point.isNull && distance < minDistance) {
            expected = { name: entry.name, x: point.valueX, y: point.valueY, index }
            minDistance = distance
          }
        })
      }

      expect(probe.nearest(pointerX, pointerY)).toEqual(expected)

      const key = direction === 'x' ? 'valueX' : 'valueY'
      for (const source of list) {
        const sourceIndex = source.coordinates.findIndex(point => !point.isNull && Number.isFinite(point[key]))

        if (sourceIndex < 0) {
          continue
        }

        for (const entry of list) {
          const index = entry.coordinates.findIndex(point => !point.isNull && point[key] === source.coordinates[sourceIndex][key])
          const expectedIndex = entry === source ? sourceIndex : (index > -1 ? index : undefined)

          expect(probe.groupIndex(entry.name, { name: source.name, index: sourceIndex })).toBe(expectedIndex)
        }
      }

      expect(probe.pointsAt(pointerX)).toEqual(
        list.flatMap(entry => entry.coordinates.filter(point => point[key] === pointerX))
      )
    }
  })
})

describe('ChartFocus stretched canvas', () => {
  it.each([
    { title: 'stretched', rectangle: { left: 0, top: 0, width: 400, height: 50 }, pointer: { clientX: 300, clientY: 25 } },
    { title: 'not laid out', rectangle: { left: 0, top: 0, width: 0, height: 0 }, pointer: { clientX: 150, clientY: 50 } }
  ])('should match pointer and tooltip to the real canvas size when $title', ({ rectangle, pointer }) => {
    const canvas = document.createElement('div')
    canvas.getBoundingClientRect = () => rectangle as DOMRect

    const list = ref([{
      name: 'first',
      coordinates: [
        { valueX: 20, valueY: 20, valueByAxis: 1, isNull: false },
        { valueX: 150, valueY: 50, valueByAxis: 2, isNull: false }
      ]
    }])
    const focus = new ChartFocus(
      {},
      ref(canvas),
      () => ({ direction: 'x', resolution: 1, width: 200, height: 100 }) as unknown as ChartScale,
      () => ({ list }) as unknown as ChartSeries
    )

    focus.onPointerMove(pointer as MouseEvent)

    expect(focus.focus.value?.index).toBe(1)
    expect(focus.tooltipPosition.value).toEqual({ x: pointer.clientX, y: pointer.clientY })
  })
})

describe('ChartFocus keyboard selection', () => {
  const createPoint = (valueX: number, valueY: number, valueByAxis = valueX) => ({ valueX, valueY, valueByAxis, isNull: false })
  const create = () => {
    const list = ref([
      { name: 'first', coordinates: [createPoint(10, 20), createPoint(30, 40)] },
      { name: 'second', coordinates: [createPoint(10, 60), createPoint(30, 80)] }
    ])
    const focus = new FocusProbe(
      {},
      ref(),
      () => ({ direction: 'x', resolution: 1 }) as unknown as ChartScale,
      () => ({ list }) as unknown as ChartSeries
    )
    const press = (key: string) => focus.onKeydown({ key, preventDefault: () => undefined } as KeyboardEvent)

    return { list, focus, press }
  }

  it('should follow the selected point when data or size changes', () => {
    const { list, focus, press } = create()
    press('End')

    list.value = [{ name: 'first', coordinates: [createPoint(20, 25), createPoint(60, 45)] }]

    expect(focus.focus.value).toEqual({ name: 'first', index: 1, x: 60, y: 45 })
    expect(focus.tooltipPosition.value).toEqual({ x: 60, y: 45 })
  })

  it('should drop the focus when the selected point is removed', () => {
    const { list, focus, press } = create()
    press('End')

    list.value = [{ name: 'first', coordinates: [createPoint(10, 20)] }]

    expect(focus.focus.value).toBeUndefined()
  })

  it.each([['ArrowDown', 'first'], ['ArrowUp', 'second']])('should enter with %s from the %s series', (key, name) => {
    const { focus, press } = create()

    press(key)

    expect(focus.focus.value).toMatchObject({ name, index: 0 })
  })

  it('should resolve an element to the first point with its value', () => {
    const { list, focus } = create()
    list.value = [{ name: 'first', coordinates: [createPoint(10, 20, 5), createPoint(30, 40, 5)] }]
    const element = document.createElement('div')
    element.dataset.chartFocus = 'first'
    element.dataset.chartValue = '5'

    expect(focus.fromElement(element)).toEqual({ name: 'first', index: 0, x: 10, y: 20 })
  })
})

describe('ChartOverlap collisions', () => {
  const createLabels = (items: { left: number, priority?: boolean }[]) => {
    const root = document.createElement('div')

    for (const { left, priority } of items) {
      const label = document.createElement('span')
      label.dataset.chartLabel = 'true'
      label.dataset.chartLabelPriority = String(Boolean(priority))
      label.getBoundingClientRect = () => ({ left, top: 0, right: left + 40, bottom: 16, width: 40, height: 16 }) as DOMRect
      root.append(label)
    }

    return root
  }
  const check = (root: HTMLDivElement, gap?: number) => {
    new ChartOverlap({ labelCollisionGap: gap }, ref(root), new DesignName('d1.chart')).checkCollisions()

    return [...root.children].map(child => child.hasAttribute('data-chart-label-hidden'))
  }

  it('should keep the priority label over a regular one', () => {
    expect(check(createLabels([{ left: 0, priority: true }, { left: 20 }]))).toEqual([false, true])
  })

  it.each([Number.NaN, Number.POSITIVE_INFINITY])('should fall back to the default gap for %s', (gap) => {
    expect(check(createLabels([{ left: 0 }, { left: 100 }]), gap)).toEqual([false, false])
  })
})
