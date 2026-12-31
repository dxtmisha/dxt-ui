// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartSeriesScatter } from '../ChartSeriesScatter'
import type { ChartSeriesScatterProps } from '../props'

describe('ChartSeriesScatter (Unit)', () => {
  it('computes scatter coordinates, bubble sizes, and labels', () => {
    const scope = effectScope()
    scope.run(() => {
      const props = reactive<ChartSeriesScatterProps>({
        name: 'clusters',
        label: 'Clusters',
        palette: 'indigo',
        shape: 'diamond',
        pointStyle: 'tinted',
        labelVisibility: 'all',
        minPointSize: 10,
        maxPointSize: 30,
        width: 200,
        height: 100,
        data: [
          { x: 0, y: 10, size: 10 },
          { x: 50, y: 50, size: 55 },
          { x: 100, y: 90, size: 100 }
        ]
      })

      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartSeriesScatter')
      const instance = new ChartSeriesScatter(props, element, naming)

      expect(instance.hasInstance('context')).toBe(true)
      expect(instance.hasInstance('points')).toBe(false)
      expect(instance.hasInstance('labels')).toBe(false)
      expect(instance.getShape()).toBe('diamond')
      expect(instance.aria).toEqual({
        'aria-hidden': 'true'
      })

      const items = instance.i('points').items.value
      expect(items).toHaveLength(3)
      expect(items[0].sizePx).toBe('10px')
      expect(items[1].sizePx).toBe('20px')
      expect(items[2].sizePx).toBe('30px')

      const labels = instance.i('labels').items.value
      expect(labels).toHaveLength(3)
      expect(labels[0].priority).toBe(true)
      expect(labels[1].priority).toBe(false)
      expect(labels[2].priority).toBe(true)
    })
    scope.stop()
  })

  it('uses pointSize fallback when bubble sizes are absent and handles focusIndex', () => {
    const scope = effectScope()
    scope.run(() => {
      const props = reactive<ChartSeriesScatterProps>({
        name: 'points',
        pointSize: 14,
        focusIndex: 1,
        data: [
          { x: 1, y: 20 },
          { x: 2, y: 40 }
        ]
      })

      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartSeriesScatter')
      const instance = new ChartSeriesScatter(props, element, naming)

      const items = instance.i('points').items.value
      expect(items).toHaveLength(2)
      expect(items[0].sizePx).toBe('14px')
      expect(items[0].isFocus).toBe(false)
      expect(items[1].sizePx).toBe('14px')
      expect(items[1].isFocus).toBe(true)
    })
    scope.stop()
  })

  it('computes OLS trendLine, skips null gaps, and preserves per-point palette', () => {
    const scope = effectScope()
    scope.run(() => {
      const props = reactive<ChartSeriesScatterProps>({
        name: 'trend',
        showTrendLine: true,
        minX: 0,
        maxX: 100,
        minY: 0,
        maxY: 100,
        data: [
          { x: 0, y: 0, palette: 'teal' },
          { x: 50, y: null },
          { x: 100, y: 100, palette: 'rose' }
        ]
      })

      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartSeriesScatter')
      const instance = new ChartSeriesScatter(props, element, naming)

      const items = instance.i('points').items.value
      expect(items).toHaveLength(2)
      expect(items[0].palette).toBe('teal')
      expect(items[1].palette).toBe('rose')

      const trend = instance.i('points').trendLine.value
      expect(trend).toEqual({
        x1: '0%',
        y1: '100%',
        x2: '100%',
        y2: '0%'
      })
    })
    scope.stop()
  })

  it('excludes gaps and invalid weights while retaining zero and equal weights', ({ onTestFinished }) => {
    const scope = effectScope()
    onTestFinished(() => scope.stop())

    scope.run(() => {
      const props = reactive<ChartSeriesScatterProps>({
        pointSize: 8,
        minPointSize: 10,
        maxPointSize: 30,
        data: [
          { x: 0, y: 10, size: 0 },
          { x: 1, y: 12, size: -1 },
          { x: 2, y: 14, size: Number.POSITIVE_INFINITY },
          { x: 3, y: null, size: 200 },
          { x: 4, y: 18, size: 10 }
        ]
      })
      const chart = new ChartSeriesScatter(props, ref<HTMLDivElement>(), new DesignName('d1.chartSeriesScatter'))
      const points = chart.i('points')

      expect(points.items.value.map(item => item.sizePx)).toEqual(['10px', '8px', '8px', '30px'])
      props.data = [{ x: 1, y: 10, size: 0 }]
      expect(points.items.value[0].sizePx).toBe('20px')
    })
  })
})
