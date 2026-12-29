// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartSeriesLine } from '../ChartSeriesLine'
import type { ChartSeriesLineProps } from '../props'

describe('ChartSeriesLine (Unit)', () => {
  it('computes smooth and linear paths, area fill, and boundary labels including 0% and 100%', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesLineProps>({
      name: 'revenue',
      width: 200,
      height: 100,
      resolution: 1,
      minX: 0,
      maxX: 10,
      minY: 0,
      maxY: 100,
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

      props.curve = 'linear'
      expect(path.linePath.value).toContain('L')
      expect(path.linePath.value).not.toContain('C')

      props.curve = 'step'
      expect(path.linePath.value).toBe('M0,80 H50 V20 H100 H150 V50 H200')

      props.curve = 'stepBefore'
      expect(path.linePath.value).toBe('M0,80 V20 H100 V50 H200')

      props.curve = 'stepAfter'
      expect(path.linePath.value).toBe('M0,80 H100 V20 H200 V50')

      props.areaStyle = 'none'
      expect(path.areaPath.value).toBeUndefined()
    })

    scope.stop()
  })

  it('computes stepped curves along vertical direction (direction=y)', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesLineProps>({
      name: 'vertical',
      direction: 'y',
      width: 100,
      height: 200,
      resolution: 1,
      minX: 0,
      maxX: 100,
      minY: 0,
      maxY: 10,
      paddingX: 0,
      paddingY: 0,
      paddingTop: 0,
      data: [
        { x: 20, y: 0 },
        { x: 80, y: 10 }
      ]
    })

    scope.run(() => {
      const logic = new ChartSeriesLine(props, ref<HTMLDivElement>(), new DesignName('d1.chartSeriesLine'))
      const path = logic.i('path')

      props.curve = 'step'
      expect(path.linePath.value).toBe('M20,200 V100 H80 V0')

      props.curve = 'stepBefore'
      expect(path.linePath.value).toBe('M20,200 H80 V0')

      props.curve = 'stepAfter'
      expect(path.linePath.value).toBe('M20,200 V0 H80')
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

      expect(logic.classes['d1-chartSeriesLine--empty']).toBe(true)
      expect(logic.classes['d1-palette--teal']).toBe(true)
      expect(logic.i('path').hasPoints()).toBe(false)
    })

    scope.stop()
  })
})
