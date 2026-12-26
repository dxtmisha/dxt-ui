// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartSeriesBar } from '../ChartSeriesBar'
import type { ChartSeriesBarProps } from '../props'

describe('ChartSeriesBar (Unit)', () => {
  it('computes vertical bars for positive, negative, and range values', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesBarProps>({
      name: 'bars',
      direction: 'x',
      width: 200,
      height: 100,
      factor: 1,
      minValueX: 0,
      maxValueX: 4,
      minValueY: -50,
      maxValueY: 50,
      data: [
        { x: 1, y: 25 },
        { x: 2, y: -25 },
        { x: 3, y: [-10, 40] }
      ]
    })

    scope.run(() => {
      const logic = new ChartSeriesBar(props, ref<HTMLDivElement>(), new DesignName('d1.chartSeriesBar'))
      const bars = logic.i('items').bars.value

      expect(bars).toHaveLength(3)
      // Zero line is at 50%
      expect(bars[0].y).toBe('25%')
      expect(bars[0].sizeNumber).toBeCloseTo(25)
      expect(bars[1].isNegative).toBe(true)
      expect(bars[1].y).toBe('50%')
      expect(bars[1].sizeNumber).toBeCloseTo(25)
      expect(bars[2].isMinMax).toBe(true)
      expect(bars[2].sizeNumber).toBeCloseTo(50)
    })

    scope.stop()
  })

  it('computes fixed horizontal bars (direction=y) for positive, negative, and range values', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesBarProps>({
      name: 'hbars',
      direction: 'y',
      width: 200,
      height: 100,
      factor: 1,
      minValueX: -50,
      maxValueX: 50,
      minValueY: 0,
      maxValueY: 4,
      data: [
        { x: 25, y: 1 },
        { x: -25, y: 2 },
        { x: [-10, 40], y: 3 }
      ]
    })

    scope.run(() => {
      const logic = new ChartSeriesBar(props, ref<HTMLDivElement>(), new DesignName('d1.chartSeriesBar'))
      const bars = logic.i('items').bars.value

      // Zero line X is at 50%
      expect(bars[0].x).toBe('50%')
      expect(bars[0].sizeNumber).toBeCloseTo(25)
      expect(bars[1].x).toBe('25%')
      expect(bars[1].sizeNumber).toBeCloseTo(25)
      expect(bars[2].x).toBe('40%')
      expect(bars[2].sizeNumber).toBeCloseTo(50)
    })

    scope.stop()
  })

  it('keeps stacked ribbons lazy when isStacked is false and computes them when true', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesBarProps>({
      name: 'stacked',
      direction: 'x',
      width: 200,
      height: 100,
      isStacked: false,
      data: [
        { x: 1, y: 20 },
        { x: 2, y: 80 }
      ]
    })

    scope.run(() => {
      const logic = new ChartSeriesBar(props, ref<HTMLDivElement>(), new DesignName('d1.chartSeriesBar'))

      expect(logic.callInstanceArray('stacked', item => item.list.value)).toEqual([])
      expect(logic.hasInstance('stacked')).toBe(false)

      props.isStacked = true
      const ribbons = logic.callInstanceArray('stacked', item => item.list.value)
      expect(logic.hasInstance('stacked')).toBe(true)
      expect(ribbons).toHaveLength(1)
    })

    scope.stop()
  })
})
