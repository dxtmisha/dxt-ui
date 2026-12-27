// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import { ChartSeriesLinePath } from '../ChartSeriesLinePath'
import { ChartSeriesLinePoints } from '../ChartSeriesLinePoints'
import type { ChartSeriesLineProps } from '../props'

describe('ChartSeriesLinePoints', () => {
  it('filters point visibility modes and computes radius and focus state', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesLineProps>({
      width: 200,
      height: 100,
      resolution: 2,
      lineSize: 'lg',
      focusIndex: 1,
      pointVisibility: 'edge',
      data: [{ x: 0, y: 10 }, { x: 5, y: 50 }, { x: 10, y: 90 }]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const path = new ChartSeriesLinePath(props, () => context)
      const points = new ChartSeriesLinePoints(props, () => context, () => path)

      expect(points.radius).toBe(4)
      expect(points.focusRadius).toBe(6)
      expect(points.strokeWidth).toBe(2.5)
      expect(points.items.value.map(item => item.isVisible)).toEqual([true, false, true])
      expect(points.items.value[1].isFocus).toBe(true)

      props.pointVisibility = 'none'
      expect(points.items.value).toEqual([])
    })

    scope.stop()
  })
})
