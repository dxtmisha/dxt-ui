// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import { ChartSeriesBarConnectors } from '../ChartSeriesBarConnectors'
import { ChartSeriesBarItems } from '../ChartSeriesBarItems'
import type { ChartSeriesBarProps } from '../props'

describe('ChartSeriesBarConnectors', () => {
  it('returns empty array when viewport dimensions are non-positive and builds ribbons otherwise', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesBarProps>({
      name: 'ribbon',
      direction: 'x',
      showConnectors: true,
      data: [
        { x: 1, y: 20 },
        { x: 2, y: 80 }
      ]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const barItems = new ChartSeriesBarItems(props, () => context)
      const connectors = new ChartSeriesBarConnectors(
        props,
        new DesignName('d1.chartSeriesBar'),
        () => context,
        () => barItems
      )

      expect(connectors.items.value).toEqual([])

      props.width = 200
      props.height = 100
      expect(connectors.items.value).toHaveLength(1)
      expect(connectors.items.value[0].points).toBe('0,0 200,0 200,100 0,100')
    })

    scope.stop()
  })
})
