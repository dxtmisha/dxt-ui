// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartFunnelSimple } from '../ChartFunnelSimple'
import type { ChartFunnelSimpleProps } from '../props'

describe('ChartFunnelSimple (Unit)', () => {
  it('computes stage widths, step-to-step conversion rates, and keeps skeleton lazy', () => {
    const scope = effectScope()
    scope.run(() => {
      const props = reactive<ChartFunnelSimpleProps>({
        ariaLabel: 'Checkout funnel',
        data: [
          { label: 'Visits', value: 1000 },
          { label: 'Cart', value: 400 },
          { label: 'Purchase', value: 100 }
        ]
      })

      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartFunnelSimple')
      const instance = new ChartFunnelSimple(props, element, naming)

      expect(instance.hasInstance('skeleton')).toBe(false)
      expect(instance.isEmpty()).toBe(false)

      const stages = instance.i('data').stages.value
      expect(stages).toHaveLength(3)
      expect(stages[0].widthPercent).toBe('100%')
      expect(stages[0].conversionPercent).toBeUndefined()
      expect(stages[1].widthPercent).toBe('40%')
      expect(stages[1].conversionPercent).toBe(40)
      expect(stages[2].widthPercent).toBe('10%')
      expect(stages[2].conversionPercent).toBe(25)

      props.isSkeleton = true
      expect(instance.getSkeletonBackgroundClass()).toBe('d1-skeleton__background')
      expect(instance.hasInstance('skeleton')).toBe(true)

      props.data = []
      expect(instance.isEmpty()).toBe(true)
      expect(instance.classes['d1-chartFunnelSimple--empty']).toBe(true)
    })
    scope.stop()
  })
})
