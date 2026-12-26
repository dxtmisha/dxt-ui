// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartReferenceLine } from '../ChartReferenceLine'
import type { ChartReferenceLineProps } from '../props'

describe('ChartReferenceLine (Unit)', () => {
  it('maps threshold coordinates and respects showLabel', () => {
    const scope = effectScope()
    const props = reactive<ChartReferenceLineProps>({
      name: 'threshold',
      minValueY: 0,
      maxValueY: 100,
      showLabel: true,
      palette: 'warning',
      data: [{ x: 0, y: 75, label: 'Limit' }]
    })

    scope.run(() => {
      const logic = new ChartReferenceLine(props, ref<HTMLDivElement>(), new DesignName('d1.chartReferenceLine'))
      const items = logic.i('items').items.value

      expect(logic.classes['d1-palette--warning']).toBe(true)
      expect(items).toHaveLength(1)
      expect(items[0].percentY).toBe('25%')
      expect(items[0].label).toBe('Limit')

      props.showLabel = false
      expect(logic.i('items').items.value[0].label).toBeUndefined()
    })

    scope.stop()
  })
})
