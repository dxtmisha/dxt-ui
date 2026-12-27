// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { ChartContextInclude } from '../../../classes/Chart/ChartContextInclude'
import { ChartReferenceLineItems } from '../ChartReferenceLineItems'
import type { ChartReferenceLineProps } from '../props'

describe('ChartReferenceLineItems', () => {
  it('preserves numeric 0 labels, suppresses empty strings and null, and honors showLabel=false', () => {
    const scope = effectScope()
    const props = reactive<ChartReferenceLineProps>({
      name: 'limits',
      minY: 0,
      maxY: 100,
      showLabel: true,
      data: [
        { x: 0, y: 0, label: 0 },
        { x: 0, y: 25, label: '' },
        { x: 0, y: 50, label: undefined },
        { x: 0, y: 75, label: 'Target' }
      ]
    })

    scope.run(() => {
      const context = new ChartContextInclude(() => props)
      const itemsController = new ChartReferenceLineItems(props, () => context)
      const items = itemsController.items.value

      expect(items).toHaveLength(4)
      expect(items[0].percentY).toBe('100%')
      expect(items[0].label).toBe('0')
      expect(items[1].label).toBeUndefined()
      expect(items[2].label).toBeUndefined()
      expect(items[3].label).toBe('Target')

      props.showLabel = false
      expect(itemsController.items.value.every(item => item.label === undefined)).toBe(true)
    })

    scope.stop()
  })
})
