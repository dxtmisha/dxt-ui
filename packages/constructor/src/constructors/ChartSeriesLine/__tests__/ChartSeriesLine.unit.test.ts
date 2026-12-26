// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartSeriesLine } from '../ChartSeriesLine'
import type { ChartSeriesLineProps } from '../props'

describe('ChartSeriesLine (Unit)', () => {
  it('computes Bezier and direct paths, area fill, and boundary labels including 0% and 100%', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesLineProps>({
      name: 'revenue',
      width: 200,
      height: 100,
      factor: 1,
      minValueX: 0,
      maxValueX: 10,
      minValueY: 0,
      maxValueY: 100,
      paddingX: 0,
      paddingY: 0,
      paddingTop: 0,
      data: [
        { x: 0, y: 20 },
        { x: 5, y: 80 },
        { x: 10, y: 50 }
      ]
    })

    scope.run(() => {
      const logic = new ChartSeriesLine(props, ref<HTMLDivElement>(), new DesignName('d1.chartSeriesLine'))
      const path = logic.i('path')
      const labels = logic.i('labels')

      expect(path.linePath.value).toContain('C')
      expect(path.areaPath.value).toContain('Z')
      expect(labels.items.value).toHaveLength(3)
      expect(labels.items.value[0].percentX).toBe('0%')
      expect(labels.items.value[2].percentX).toBe('100%')

      props.direct = true
      expect(path.linePath.value).toContain('L')
      expect(path.linePath.value).not.toContain('C')

      props.showBackground = false
      expect(path.areaPath.value).toBeUndefined()
    })

    scope.stop()
  })

  it('handles empty data state and palette classes', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesLineProps>({
      name: 'empty',
      width: 200,
      height: 100,
      palette: 'teal',
      data: []
    })

    scope.run(() => {
      const logic = new ChartSeriesLine(props, ref<HTMLDivElement>(), new DesignName('d1.chartSeriesLine'))

      expect(logic.classes['d1-chartSeriesLine--none']).toBe(true)
      expect(logic.classes['d1-palette--teal']).toBe(true)
      expect(logic.i('path').hasPoints.value).toBe(false)
    })

    scope.stop()
  })
})
