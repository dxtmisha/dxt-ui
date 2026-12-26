// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartGrid } from '../ChartGrid'
import type { ChartGridProps } from '../props'

describe('ChartGrid (Unit)', () => {
  it('computes auto tick and custom grid lines safely including numeric zero', () => {
    const scope = effectScope()
    const props = reactive<ChartGridProps>({
      width: 400,
      height: 200,
      factor: 2,
      lineX: 3,
      lineY: 3,
      minValueX: 0,
      maxValueX: 10,
      minValueY: 0,
      maxValueY: 100,
      dasharray: true,
      directionLineLower: false,
      gridLine: [
        { name: 'zero', x: 0, y: 0 },
        { name: 'hidden', x: 5, line: false }
      ]
    })

    scope.run(() => {
      const logic = new ChartGrid(props, ref<HTMLDivElement>(), new DesignName('d1.chartGrid'))
      const lines = logic.i('lines')

      expect(lines.strokeWidth.value).toBe(0.5)
      expect(lines.linesX.value.map(line => line.key)).toEqual([
        'tick-x-0%',
        'tick-x-50%',
        'tick-x-100%',
        'custom-x-zero'
      ])
      expect(lines.linesY.value.map(line => line.key)).toEqual([
        'tick-y-100%',
        'tick-y-50%',
        'tick-y-0%',
        'custom-y-zero'
      ])
      expect(logic.classes['d1-chartGrid--dasharray']).toBe(true)
      expect(logic.classes['d1-chartGrid--directionLineLower']).toBe(false)
      expect(logic.aria['aria-hidden']).toBe('true')
    })

    scope.stop()
  })

  it('filters lines by directionLine prop', () => {
    const scope = effectScope()
    const props = reactive<ChartGridProps>({
      lineX: 3,
      lineY: 3,
      directionLine: 'x'
    })

    scope.run(() => {
      const logic = new ChartGrid(props, ref<HTMLDivElement>(), new DesignName('d1.chartGrid'))
      const lines = logic.i('lines')

      expect(lines.isShowX()).toBe(true)
      expect(lines.isShowY()).toBe(false)
      expect(lines.linesY.value).toEqual([])

      props.directionLine = 'none'
      expect(lines.allLines.value).toEqual([])
    })

    scope.stop()
  })
})
