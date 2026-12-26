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
      resolution: 1,
      minX: 0,
      maxX: 4,
      minY: -50,
      maxY: 50,
      data: [
        { x: 1, y: 25 },
        { x: 2, y: -25 },
        { x: 3, y: [-10, 40] }
      ]
    })

    scope.run(() => {
      const logic = new ChartSeriesBar(props, ref<HTMLDivElement>(), new DesignName('d1.chartSeriesBar'))
      const bars = logic.i('items').items.value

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
      resolution: 1,
      minX: -50,
      maxX: 50,
      minY: 0,
      maxY: 4,
      data: [
        { x: 25, y: 1 },
        { x: -25, y: 2 },
        { x: [-10, 40], y: 3 }
      ]
    })

    scope.run(() => {
      const logic = new ChartSeriesBar(props, ref<HTMLDivElement>(), new DesignName('d1.chartSeriesBar'))
      const bars = logic.i('items').items.value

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

  it('keeps connector ribbons lazy when showConnectors is false and computes them when true', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesBarProps>({
      name: 'connectors',
      direction: 'x',
      width: 200,
      height: 100,
      showConnectors: false,
      data: [
        { x: 1, y: 20 },
        { x: 2, y: 80 }
      ]
    })

    scope.run(() => {
      const logic = new ChartSeriesBar(props, ref<HTMLDivElement>(), new DesignName('d1.chartSeriesBar'))

      expect(logic.callInstanceArray('connectors', item => item.items.value)).toEqual([])
      expect(logic.hasInstance('connectors')).toBe(false)

      props.showConnectors = true
      const ribbons = logic.callInstanceArray('connectors', item => item.items.value)
      expect(logic.hasInstance('connectors')).toBe(true)
      expect(ribbons).toHaveLength(1)
    })

    scope.stop()
  })
})
