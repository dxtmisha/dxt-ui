// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import { ChartSeriesLineLabels } from '../ChartSeriesLineLabels'
import { ChartSeriesLinePath } from '../ChartSeriesLinePath'
import type { ChartSeriesLineProps } from '../props'

describe('ChartSeriesLineLabels', () => {
  it('hides labels in subtle variant or none mode and preserves 0%/100% labels', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesLineProps>({
      minX: 0,
      maxX: 10,
      minY: 0,
      maxY: 100,
      paddingX: 0,
      paddingY: 0,
      paddingTop: 0,
      labelVisibility: 'edge',
      data: [{ x: 0, y: 10 }, { x: 5, y: 50 }, { x: 10, y: 90 }]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const path = new ChartSeriesLinePath(props, () => context)
      const labels = new ChartSeriesLineLabels(props, () => path)

      expect(labels.items.value.map(item => item.isVisible)).toEqual([true, false, true])
      expect(labels.items.value[0].percentX).toBe('0%')
      expect(labels.items.value[2].percentX).toBe('100%')

      props.variant = 'subtle'
      expect(labels.items.value).toEqual([])
    })

    scope.stop()
  })
})
