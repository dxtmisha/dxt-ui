import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { ChartScale } from '../ChartScale'
import type { ChartScalePropsInclude, ChartSeriesList } from '../../../types/chartTypes'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('ChartScale', () => {
  it('aligns ticks and coordinates across X and Y with padding and resolution', () => {
    const scope = effectScope()
    const props = reactive<ChartScalePropsInclude>({
      direction: 'x',
      minX: 0,
      maxX: 100,
      minY: 0,
      maxY: 100,
      paddingX: 10,
      paddingY: 0,
      paddingTop: 5,
      tickCountX: 5,
      tickCountY: 5,
      resolution: 2
    })

    scope.run(() => {
      const scale = new ChartScale(() => props, {
        getRawWidth: () => 400,
        getRawHeight: () => 200
      })

      expect(scale.width).toBe(200)
      expect(scale.height).toBe(100)
      expect(scale.viewBox).toBe('0 0 200 100')

      const origin = scale.toCoordinateItem({ x: 0, y: 0 })
      const topRight = scale.toCoordinateItem({ x: 100, y: 100 })

      expect(origin.percentNumberX).toBeCloseTo(10)
      expect(topRight.percentNumberX).toBeCloseTo(90)
      expect(origin.percentNumberY).toBeCloseTo(100)
      expect(topRight.percentNumberY).toBeCloseTo(10)

      expect(scale.tickListX.value).toHaveLength(5)
      expect(scale.tickListX.value[0].position).toBeCloseTo(10)
      expect(scale.tickListX.value[4].position).toBeCloseTo(90)

      expect(scale.tickListY.value).toHaveLength(5)
      expect(scale.tickListY.value[0].position).toBeCloseTo(100)
      expect(scale.tickListY.value[4].position).toBeCloseTo(10)
    })

    scope.stop()
  })

  it('auto-scales from series data and handles empty data and falsy-zero grid bounds', () => {
    const scope = effectScope()
    const seriesList = reactive<ChartSeriesList>([])
    const props = reactive<ChartScalePropsInclude>({
      gridLines: [
        { name: 'zero', y: 0 },
        { name: 'top', y: 100 }
      ]
    })

    scope.run(() => {
      const scale = new ChartScale(() => props, {
        getSeriesList: () => seriesList
      })

      expect(scale.minY.value).toBe(0)
      expect(scale.maxY.value).toBe(100)

      props.gridLines = undefined
      expect(scale.minX.value).toBe(0)
      expect(scale.maxX.value).toBe(100)
      expect(scale.minY.value).toBe(0)
      expect(scale.maxY.value).toBe(100)
    })

    scope.stop()
  })

  it('centers coordinates when min and max bounds are equal (single-point or flat series)', () => {
    const scope = effectScope()
    const seriesList = reactive<ChartSeriesList>([
      { name: 'single', data: [{ x: 1, y: 100 }] }
    ])
    const props = reactive<ChartScalePropsInclude>({})

    scope.run(() => {
      const scale = new ChartScale(() => props, {
        getRawWidth: () => 200,
        getRawHeight: () => 200,
        getSeriesList: () => seriesList
      })

      const point = scale.toCoordinateItem({ x: 1, y: 100 })

      expect(point.percentNumberX).toBe(50)
      expect(point.percentNumberY).toBe(50)
    })

    scope.stop()
  })

  it('converts empty and multi-point coordinate batches consistently', () => {
    const scope = effectScope()
    const props = reactive<ChartScalePropsInclude>({
      minX: 0,
      maxX: 100,
      minY: 0,
      maxY: 100
    })

    scope.run(() => {
      const scale = new ChartScale(() => props, {
        getRawWidth: () => 200,
        getRawHeight: () => 100
      })

      expect(scale.toCoordinates([])).toEqual([])

      const coordinates = scale.toCoordinates([
        { x: 0, y: 0 },
        { x: 50, y: 50 },
        { x: 100, y: 100 }
      ])

      expect(coordinates).toHaveLength(3)
      expect(coordinates[0].percentX).toBe('0%')
      expect(coordinates[1].percentX).toBe('50%')
      expect(coordinates[2].percentY).toBe('0%')
    })

    scope.stop()
  })

  it('rounds auto-generated tick labels using tickRounding with default 0.1 and 0 to disable', () => {
    const scope = effectScope()
    const props = reactive<ChartScalePropsInclude>({
      minY: 0,
      maxY: 100,
      tickCountY: 4
    })

    scope.run(() => {
      const scale = new ChartScale(() => props)

      expect(scale.tickRounding).toBe(0.1)
      expect(scale.tickListY.value.map(tick => tick.label)).toEqual(['0', '33.3', '66.7', '100'])

      props.tickRounding = 1
      expect(scale.tickListY.value.map(tick => tick.label)).toEqual(['0', '33', '67', '100'])

      props.tickRounding = 0.01
      expect(scale.tickListY.value.map(tick => tick.label)).toEqual(['0', '33.33', '66.67', '100'])

      props.tickRounding = 0
      expect(scale.tickListY.value.map(tick => tick.label)).toEqual(['0', '33.333', '66.667', '100'])
    })

    scope.stop()
  })

  it('expands bounds to include series data exceeding partial gridLines so bars never overflow', () => {
    const scope = effectScope()
    const seriesList = reactive<ChartSeriesList>([
      {
        name: 'monthly',
        data: [
          { x: 1, y: -6566 },
          { x: 4, y: 5464 },
          { x: 12, y: 14565 }
        ]
      }
    ])
    const props = reactive<ChartScalePropsInclude>({
      tickCountX: 0,
      tickCountY: 4,
      gridLines: [
        { name: 'm1', x: 1 },
        { name: 'm4', x: 4 },
        { name: 'y0', y: 0 }
      ]
    })

    scope.run(() => {
      const scale = new ChartScale(() => props, {
        getSeriesList: () => seriesList
      })

      expect(scale.minX.value).toBeLessThanOrEqual(1)
      expect(scale.maxX.value).toBeGreaterThanOrEqual(12)
      expect(scale.minY.value).toBeLessThanOrEqual(-6566)
      expect(scale.maxY.value).toBeGreaterThanOrEqual(14565)

      const lastPoint = scale.toCoordinateItem({ x: 12, y: 14565 })
      expect(lastPoint.percentNumberX).toBeLessThanOrEqual(100)
      expect(lastPoint.percentNumberY).toBeGreaterThanOrEqual(0)
    })

    scope.stop()
  })
})
