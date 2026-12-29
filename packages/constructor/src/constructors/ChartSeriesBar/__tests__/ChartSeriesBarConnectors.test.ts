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
  it('builds CSS polygon clip ribbons for adjacent vertical bars even without explicit viewport dimensions', () => {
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

      expect(connectors.items.value).toHaveLength(1)
      expect(connectors.items.value[0].clip).toContain('polygon(')
      expect(connectors.items.value[0].clip).toContain('--d1-chartSeriesBar-sys-connectorShift')

      props.direction = 'y'
      expect(connectors.items.value).toEqual([])

      props.direction = 'x'
      props.data = [{ x: 1, y: 20 }]
      expect(connectors.items.value).toEqual([])
    })

    scope.stop()
  })
})
