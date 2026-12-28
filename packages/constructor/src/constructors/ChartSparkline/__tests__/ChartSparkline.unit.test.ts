// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartSparkline } from '../ChartSparkline'
import type { ChartSparklineProps } from '../props'

describe('ChartSparkline (Unit)', () => {
  it('normalizes numbers and structured points, builds curves, and keeps gradient/skeleton lazy', () => {
    const scope = effectScope()
    scope.run(() => {
      const props = reactive<ChartSparklineProps>({
        ariaLabel: 'Weekly revenue trend',
        variant: 'line',
        curve: 'smooth',
        data: [10, 25, 15, { value: 40, label: 'Peak', palette: 'emerald' }]
      })

      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartSparkline')
      const instance = new ChartSparkline(props, element, naming)

      expect(instance.hasInstance('gradient')).toBe(false)
      expect(instance.hasInstance('skeleton')).toBe(false)
      expect(instance.isEmpty()).toBe(false)
      expect(instance.aria).toEqual({
        'role': 'img',
        'aria-label': 'Weekly revenue trend'
      })

      const data = instance.i('data')
      expect(data.items.value).toHaveLength(4)
      expect(data.items.value[0].isMin).toBe(true)
      expect(data.items.value[3].isMax).toBe(true)
      expect(data.items.value[3].isLast).toBe(true)
      expect(data.linePath.value).toContain('C ')
      expect(data.highlightedPoints.value).toHaveLength(1)

      props.curve = 'linear'
      expect(data.linePath.value).toContain('L ')

      props.curve = 'step'
      expect(data.linePath.value).toContain('H ')

      props.showMinMax = true
      expect(data.highlightedPoints.value).toHaveLength(2)

      props.isSkeleton = true
      expect(instance.getSkeletonBackgroundClass()).toBe('d1-skeleton__background')
      expect(instance.hasInstance('skeleton')).toBe(true)
    })
    scope.stop()
  })

  it('handles empty, single-point, and flat series cleanly', () => {
    const scope = effectScope()
    scope.run(() => {
      const props = reactive<ChartSparklineProps>({
        data: []
      })

      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartSparkline')
      const instance = new ChartSparkline(props, element, naming)

      expect(instance.isEmpty()).toBe(true)
      expect(instance.classes['d1-chartSparkline--empty']).toBe(true)

      props.data = [42]
      expect(instance.isEmpty()).toBe(false)
      expect(instance.i('data').linePath.value).toContain('L ')

      props.data = [10, 10, 10]
      expect(instance.i('data').items.value[0].y).toBe(instance.i('data').items.value[2].y)
    })
    scope.stop()
  })
})
