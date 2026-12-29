// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartStackedSimple } from '../ChartStackedSimple'
import type { ChartStackedSimpleProps } from '../props'

describe('ChartStackedSimple (Unit)', () => {
  it('computes 100% proportional segments, emits select, and keeps skeleton lazy', () => {
    const scope = effectScope()
    scope.run(() => {
      const emits = vi.fn()
      const props = reactive<ChartStackedSimpleProps>({
        ariaLabel: 'Language breakdown',
        palettes: ['blue', 'amber'],
        data: [
          { label: 'TypeScript', value: 75 },
          { label: 'SCSS', value: 25 }
        ]
      })

      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartStackedSimple')
      const instance = new ChartStackedSimple(props, element, naming, undefined, undefined, emits)

      expect(instance.hasInstance('skeleton')).toBe(false)
      expect(instance.isEmpty()).toBe(false)

      const segments = instance.i('data').segments.value
      expect(segments).toHaveLength(2)
      expect(segments[0].widthPercent).toBe('75%')
      expect(segments[1].widthPercent).toBe('25%')
      expect(segments[0].palette).toBe('blue')

      instance.onSegmentSelect(1)
      expect(instance.activeIndex).toBe(1)
      expect(emits).toHaveBeenCalledWith('select', segments[1])

      props.isSkeleton = true
      expect(instance.getSkeletonBackgroundClass()).toBe('d1-skeleton__background')
      expect(instance.getSkeletonNoneClass()).toBe('d1-skeleton__none')
      expect(instance.hasInstance('skeleton')).toBe(true)

      props.data = []
      expect(instance.isEmpty()).toBe(true)
      expect(instance.classes['d1-chartStackedSimple--empty']).toBe(true)
    })
    scope.stop()
  })
})
