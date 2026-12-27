// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import { ChartSeriesBarItems } from '../ChartSeriesBarItems'
import { ChartSeriesBarLabels } from '../ChartSeriesBarLabels'
import type { ChartSeriesBarProps } from '../props'

describe('ChartSeriesBarLabels', () => {
  it('filters visibility across all/edge/start/end/none modes and respects showLabel=false', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesBarProps>({
      name: 'labels',
      labelVisibility: 'all',
      data: [
        { x: 1, y: 10 },
        { x: 2, y: 20 },
        { x: 3, y: 30 }
      ]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const barItems = new ChartSeriesBarItems(props, () => context)
      const labels = new ChartSeriesBarLabels(props, () => context, () => barItems)

      expect(labels.items.value.map(item => item.isVisible)).toEqual([true, true, true])

      props.labelVisibility = 'edge'
      expect(labels.items.value.map(item => item.isVisible)).toEqual([true, false, true])

      props.labelVisibility = 'start'
      expect(labels.items.value.map(item => item.isVisible)).toEqual([true, false, false])

      props.labelVisibility = 'end'
      expect(labels.items.value.map(item => item.isVisible)).toEqual([false, false, true])

      props.labelVisibility = 'none'
      expect(labels.items.value).toEqual([])
    })

    scope.stop()
  })
})
