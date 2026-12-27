// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartTooltip } from '../ChartTooltip'
import type { ChartTooltipProps } from '../props'

describe('ChartTooltip (Unit)', () => {
  it('resolves open state, position styles, and ARIA live attributes', () => {
    const scope = effectScope()
    const props = reactive<ChartTooltipProps>({
      x: 120,
      y: 45,
      direction: 'y',
      items: [{ name: 's1', seriesLabel: 'Sales', label: '1,234', palette: 'teal' }]
    })

    scope.run(() => {
      const logic = new ChartTooltip(props, ref<HTMLDivElement>(), new DesignName('d1.chartTooltip'))

      expect(logic.aria['role']).toBe('status')
      expect(logic.aria['aria-live']).toBe('polite')
      expect(logic.isOpen()).toBe(true)
      expect(logic.classes['d1-chartTooltip--open']).toBe(true)
      expect(logic.classes['d1-chartTooltip--direction--y']).toBe(true)
      const styles = logic.styles as Record<string, string>
      expect(styles['--d1-chartTooltip-sys-x']).toBe('120px')
      expect(styles['--d1-chartTooltip-sys-y']).toBe('45px')

      props.disabled = true
      expect(logic.isOpen()).toBe(false)

      props.disabled = false
      props.x = Number.NaN
      expect(logic.positionX).toBeUndefined()
      expect(logic.isOpen()).toBe(false)
      expect((logic.styles as Record<string, string>)['--d1-chartTooltip-sys-x']).toBe('0px')
    })

    scope.stop()
  })
})
