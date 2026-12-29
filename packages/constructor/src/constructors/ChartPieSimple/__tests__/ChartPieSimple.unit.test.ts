// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartPieSimple } from '../ChartPieSimple'
import type { ChartPieSimpleProps } from '../props'

describe('ChartPieSimple (Unit)', () => {
  it('computes slices, donut arc paths, center display, emits select, and keeps skeleton lazy', () => {
    const scope = effectScope()
    scope.run(() => {
      const emits = vi.fn()
      const props = reactive<ChartPieSimpleProps>({
        ariaLabel: 'Traffic sources',
        donut: true,
        centerLabel: 'Sessions',
        showPercent: true,
        palettes: ['teal', 'indigo'],
        data: [
          { label: 'Organic', value: 75 },
          { label: 'Paid', value: 25 }
        ]
      })

      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartPieSimple')
      const instance = new ChartPieSimple(props, element, naming, undefined, undefined, emits)

      expect(instance.hasInstance('skeleton')).toBe(false)
      expect(instance.isDonut()).toBe(true)
      expect(instance.isEmpty()).toBe(false)

      const slices = instance.i('data').slices.value
      expect(slices).toHaveLength(2)
      expect(slices[0].percent).toBe(75)
      expect(slices[0].palette).toBe('teal')
      expect(slices[1].palette).toBe('indigo')
      expect(slices[0].path).toContain('A ')

      expect(instance.centerDisplayValue).toBe('100')
      expect(instance.centerDisplayLabel).toBe('Sessions')

      instance.onSliceEnter(0)
      expect(instance.activeIndex).toBe(0)
      expect(instance.centerDisplayValue).toBe('75%')
      expect(instance.centerDisplayLabel).toBe('Organic')

      instance.onSliceSelect(1)
      expect(emits).toHaveBeenCalledWith('select', slices[1])

      props.isSkeleton = true
      expect(instance.getSkeletonBackgroundClass()).toBe('d1-skeleton__background')
      expect(instance.getSkeletonNoneClass()).toBe('d1-skeleton__none')
      expect(instance.getSkeletonTextClass()).toBe('d1-skeleton__text')
      expect(instance.getSkeletonTextVariantClass()).toBe('d1-skeleton__textVariant')
      expect(instance.hasInstance('skeleton')).toBe(true)
    })
    scope.stop()
  })

  it('handles single 100% slice and empty state cleanly', () => {
    const scope = effectScope()
    scope.run(() => {
      const props = reactive<ChartPieSimpleProps>({
        donut: true,
        data: [{ label: 'Only', value: 100 }]
      })

      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartPieSimple')
      const instance = new ChartPieSimple(props, element, naming)

      const slices = instance.i('data').slices.value
      expect(slices).toHaveLength(1)
      expect(slices[0].percent).toBe(100)
      expect(slices[0].path.match(/A /g)?.length).toBe(4)

      props.data = []
      expect(instance.isEmpty()).toBe(true)
      expect(instance.classes['d1-chartPieSimple--empty']).toBe(true)
      expect(instance.emptyText).toBe('No data')
    })
    scope.stop()
  })
})
