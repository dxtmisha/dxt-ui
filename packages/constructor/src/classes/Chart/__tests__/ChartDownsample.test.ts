// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartDownsample } from '../ChartDownsample'
import { Chart } from '../../../constructors/Chart/Chart'
import type { ChartProps } from '../../../constructors/Chart/props'
import { ChartSparkline } from '../../../constructors/ChartSparkline/ChartSparkline'
import type { ChartSparklineProps } from '../../../constructors/ChartSparkline/props'
import type { ChartDataPoint } from '../../../types/chartTypes'

describe('ChartDownsample', () => {
  it('validates static is() predicate strictly for finite maxPoints >= 2', () => {
    expect(ChartDownsample.is(undefined)).toBe(false)
    expect(ChartDownsample.is({})).toBe(false)
    expect(ChartDownsample.is({ maxPoints: 0 })).toBe(false)
    expect(ChartDownsample.is({ maxPoints: 1 })).toBe(false)
    expect(ChartDownsample.is({ maxPoints: -10 })).toBe(false)
    expect(ChartDownsample.is({ maxPoints: Number.NaN })).toBe(false)
    expect(ChartDownsample.is({ maxPoints: Number.POSITIVE_INFINITY })).toBe(false)
    expect(ChartDownsample.is({ maxPoints: 2 })).toBe(true)
    expect(ChartDownsample.is({ maxPoints: 300 })).toBe(true)
  })

  it('returns the exact original array reference when points are within limit', () => {
    const downsampler = new ChartDownsample({ maxPoints: 50 })
    const points: ChartDataPoint[] = [
      { x: 0, y: 10 },
      { x: 1, y: 20 },
      { x: 2, y: 30 }
    ]

    const result = downsampler.downsampleData(points, 'line', 'x')

    expect(result).toBe(points)
  })

  it('compresses large scalar series via LTTB while preserving endpoints and major spikes', () => {
    const points: ChartDataPoint[] = Array.from({ length: 2000 }, (_, index) => ({
      x: index,
      y: index === 1000 ? 500 : Math.sin(index / 40) * 10
    }))
    const downsampler = new ChartDownsample({ maxPoints: 80 })
    const compressed = downsampler.downsampleData(points, 'line', 'x')

    expect(compressed).toHaveLength(80)
    expect(compressed[0]).toBe(points[0])
    expect(compressed[compressed.length - 1]).toBe(points[points.length - 1])
    expect(compressed.some(point => point.x === 1000 && point.y === 500)).toBe(true)
  })

  it('preserves null gap separators during LTTB downsampling', () => {
    const firstRun: ChartDataPoint[] = Array.from({ length: 40 }, (_, index) => ({
      x: index,
      y: index * 2
    }))
    const secondRun: ChartDataPoint[] = Array.from({ length: 40 }, (_, index) => ({
      x: index + 41,
      y: (40 - index) * 2
    }))
    const points: ChartDataPoint[] = [...firstRun, { x: 40, y: null }, ...secondRun]
    const downsampler = new ChartDownsample({ maxPoints: 21 })
    const compressed = downsampler.downsampleData(points, 'line', 'x')

    expect(compressed.filter(point => point.y === null)).toHaveLength(1)
    expect(compressed.length).toBeLessThanOrEqual(22)
    expect(compressed[0].x).toBe(0)
    expect(compressed[compressed.length - 1].x).toBe(80)
  })

  it('aggregates range bands using Min–Max bucket envelopes without losing extremes', () => {
    const points: ChartDataPoint[] = Array.from({ length: 100 }, (_, index) => ({
      x: index,
      y: index === 42 ? [-50, 250] : [10, 40]
    }))
    const downsampler = new ChartDownsample({ maxPoints: 10 })
    const compressed = downsampler.downsampleData(points, 'range', 'x')

    expect(compressed).toHaveLength(10)
    const peakBucket = compressed.find(
      point => Array.isArray(point.y) && point.y[0] === -50 && point.y[1] === 250
    )
    expect(peakBucket).toBeDefined()
  })

  it('aggregates candlestick series using authentic OHLC bucket rules', () => {
    const candles: ChartDataPoint[] = [
      { x: 0, open: 100, high: 120, low: 95, close: 110 },
      { x: 1, open: 110, high: 135, low: 90, close: 105 },
      { x: 2, open: 105, high: 115, low: 100, close: 112 },
      { x: 3, open: 112, high: 140, low: 108, close: 130 }
    ]
    const downsampler = new ChartDownsample({ maxPoints: 2 })
    const compressed = downsampler.downsampleData(candles, 'candlestick', 'x')

    expect(compressed).toHaveLength(2)
    expect(compressed[0]).toMatchObject({ open: 100, high: 135, low: 90, close: 105 })
    expect(compressed[1]).toMatchObject({ open: 105, high: 140, low: 100, close: 130 })
  })

  it('leaves categorical, matrix, and cumulative series untouched', () => {
    const points: ChartDataPoint[] = Array.from({ length: 50 }, (_, index) => ({
      x: index,
      y: index,
      value: index
    }))
    const downsampler = new ChartDownsample({ maxPoints: 5 })

    expect(downsampler.downsampleData(points, 'heatmap', 'x')).toBe(points)
    expect(downsampler.downsampleData(points, 'boxplot', 'x')).toBe(points)
    expect(downsampler.downsampleData(points, 'waterfall', 'x')).toBe(points)
    expect(downsampler.downsampleData(points, 'reference', 'x')).toBe(points)
  })

  it('compresses sparkline points via LTTB preserving endpoints and peak', () => {
    const points = Array.from({ length: 1000 }, (_, index) => ({
      value: index === 500 ? 999 : (index % 20)
    }))
    const downsampler = new ChartDownsample({ maxPoints: 40 })
    const compressed = downsampler.downsampleSparkline(points)

    expect(compressed).toHaveLength(40)
    expect(compressed[0]).toBe(points[0])
    expect(compressed[compressed.length - 1]).toBe(points[points.length - 1])
    expect(compressed.some(point => point.value === 999)).toBe(true)
  })

  it('lazily instantiates ChartDownsample in Chart only when maxPoints >= 2', () => {
    const scope = effectScope()

    scope.run(() => {
      const props = reactive<ChartProps>({
        type: 'line',
        data: Array.from({ length: 500 }, (_, index) => ({ x: index, y: index % 50 }))
      })
      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chart')
      const chart = new Chart(props, element, naming)

      expect(chart.i('data').list.value[0].data).toHaveLength(500)
      expect(chart.hasInstance('downsample')).toBe(false)

      props.maxPoints = 60

      expect(chart.i('data').list.value[0].data).toHaveLength(60)
      expect(chart.hasInstance('downsample')).toBe(true)
    })

    scope.stop()
  })

  it('lazily instantiates ChartDownsample in ChartSparkline only when maxPoints >= 2', () => {
    const scope = effectScope()

    scope.run(() => {
      const props = reactive<ChartSparklineProps>({
        data: Array.from({ length: 400 }, (_, index) => index % 30)
      })
      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartSparkline')
      const sparkline = new ChartSparkline(props, element, naming)

      expect(sparkline.i('data').items.value).toHaveLength(400)
      expect(sparkline.hasInstance('downsample')).toBe(false)

      props.maxPoints = 50

      expect(sparkline.i('data').items.value).toHaveLength(50)
      expect(sparkline.hasInstance('downsample')).toBe(true)
    })

    scope.stop()
  })
})
