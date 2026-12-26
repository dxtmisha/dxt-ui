// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartBarSimple } from '../ChartBarSimple'
import type { ChartBarSimpleProps } from '../props'

describe('ChartBarSimple (Unit)', () => {
  it('collapses overflow bars into a +N item and computes percent labels', () => {
    const scope = effectScope()
    const props = reactive<ChartBarSimpleProps>({
      width: 120,
      minWidth: 34,
      gapWidth: 8,
      isLabelValuePercent: false,
      data: [
        { label: 'VN', value: 40, palette: 'teal' },
        { label: 'US', value: 30, palette: 'indigo' },
        { label: 'DE', value: 20, palette: 'cerise' },
        { label: 'JP', value: 10, palette: 'mint' }
      ]
    })

    scope.run(() => {
      const logic = new ChartBarSimple(props, ref<HTMLDivElement>(), new DesignName('d1.chartBarSimple'))
      const items = logic.i('data').items.value

      expect(items.some(item => item.isOther)).toBe(true)
      const other = items.find(item => item.isOther)
      expect(other?.label?.startsWith('+')).toBe(true)
      expect(other?.value).toBeGreaterThan(0)

      props.width = 400
      expect(logic.i('data').items.value).toHaveLength(4)

      props.isLabelValuePercent = true
      expect(logic.i('data').items.value[0].labelValueFormatted).toContain('%')
    })

    scope.stop()
  })
})
