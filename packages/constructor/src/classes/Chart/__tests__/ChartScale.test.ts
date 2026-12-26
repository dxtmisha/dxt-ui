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
  it('aligns ticks and coordinates across X and Y with padding and factor', () => {
    const scope = effectScope()
    const props = reactive<ChartScalePropsInclude>({
      direction: 'x',
      minValueX: 0,
      maxValueX: 100,
      minValueY: 0,
      maxValueY: 100,
      paddingX: 10,
      paddingY: 0,
      paddingTop: 5,
      lineX: 5,
      lineY: 5,
      factor: 2
    })

    scope.run(() => {
      const scale = new ChartScale(() => props, {
        getRawWidth: () => 400,
        getRawHeight: () => 200
      })

      expect(scale.width.value).toBe(200)
      expect(scale.height.value).toBe(100)
      expect(scale.viewBox.value).toBe('0 0 200 100')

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
      gridLine: [
        { name: 'zero', y: 0 },
        { name: 'top', y: 100 }
      ]
    })

    scope.run(() => {
      const scale = new ChartScale(() => props, {
        getSeriesList: () => seriesList
      })

      expect(scale.minValueY.value).toBe(0)
      expect(scale.maxValueY.value).toBe(100)

      props.gridLine = undefined
      expect(scale.minValueX.value).toBe(0)
      expect(scale.maxValueX.value).toBe(100)
      expect(scale.minValueY.value).toBe(0)
      expect(scale.maxValueY.value).toBe(100)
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
})
