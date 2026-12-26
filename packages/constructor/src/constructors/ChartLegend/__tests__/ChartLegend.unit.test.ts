// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartLegend } from '../ChartLegend'
import type { ChartLegendProps } from '../props'

describe('ChartLegend (Unit)', () => {
  it('exposes ARIA list semantics and emits select on item activation', () => {
    const scope = effectScope()
    const emits = vi.fn()
    const entry = { name: 'revenue', label: 'Revenue', palette: 'teal' }
    const props = reactive<ChartLegendProps>({
      ariaLabel: 'Series legend',
      items: [entry]
    })

    scope.run(() => {
      const logic = new ChartLegend(
        props,
        ref<HTMLUListElement>(),
        new DesignName('d1.chartLegend'),
        undefined,
        undefined,
        emits
      )

      expect(logic.aria['role']).toBe('list')
      expect(logic.aria['aria-label']).toBe('Series legend')
      expect(logic.items.value).toEqual([entry])
      logic.onSelect(entry)
      expect(emits).toHaveBeenCalledWith('select', entry)
    })

    scope.stop()
  })
})
