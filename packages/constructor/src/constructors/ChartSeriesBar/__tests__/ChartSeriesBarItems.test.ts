// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import { ChartSeriesBarItems } from '../ChartSeriesBarItems'
import type { ChartSeriesBarProps } from '../props'

describe('ChartSeriesBarItems', () => {
  it('computes sparse domain slotCount without negative bar width and checks hasViewBox', () => {
    const scope = effectScope()
    const props = reactive<ChartSeriesBarProps>({
      name: 'sparse',
      direction: 'x',
      minX: 0,
      maxX: 100,
      minY: 0,
      maxY: 100,
      data: [
        { x: 0, y: 20 },
        { x: 50, y: 60 },
        { x: 100, y: 40 }
      ]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const items = new ChartSeriesBarItems(props, () => context)

      expect(items.hasViewBox()).toBe(false)
      expect(items.slotCount).toBe(3)

      props.width = 300
      props.height = 150
      expect(items.hasViewBox()).toBe(true)

      props.minX = 0
      props.maxX = 4
      props.data = [
        { x: 1, y: 20 },
        { x: 2, y: 40 },
        { x: 3, y: 60 }
      ]
      expect(items.slotCount).toBe(5)

      props.data = [{ x: 1, y: 20 }]
      expect(items.slotCount).toBe(1)
    })

    scope.stop()
  })
})
