// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartBulletSimple } from '../ChartBulletSimple'
import type { ChartBulletSimpleProps } from '../props'

describe('ChartBulletSimple (Unit)', () => {
  it('computes bar widths, target positions, achieved status, ranges, and keeps skeleton lazy', () => {
    const scope = effectScope()
    scope.run(() => {
      const props = reactive<ChartBulletSimpleProps>({
        ariaLabel: 'Quarterly KPIs',
        data: [
          { label: 'Revenue', value: 85, target: 80, max: 100, ranges: [50, 80, 100] },
          { label: 'Signups', value: 40, target: 80, max: 100 }
        ]
      })

      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.chartBulletSimple')
      const instance = new ChartBulletSimple(props, element, naming)

      expect(instance.hasInstance('skeleton')).toBe(false)
      expect(instance.isEmpty()).toBe(false)

      const items = instance.i('data').items.value
      expect(items).toHaveLength(2)
      expect(items[0].barWidthPercent).toBe('85%')
      expect(items[0].targetPositionPercent).toBe('80%')
      expect(items[0].isAchieved).toBe(true)
      expect(items[0].ranges).toHaveLength(3)
      expect(items[1].isAchieved).toBe(false)
      expect(items[1].completionPercent).toBe(50)

      props.isSkeleton = true
      expect(instance.getSkeletonBackgroundClass()).toBe('d1-skeleton__background')
      expect(instance.hasInstance('skeleton')).toBe(true)

      props.data = []
      expect(instance.isEmpty()).toBe(true)
      expect(instance.classes['d1-chartBulletSimple--empty']).toBe(true)
    })
    scope.stop()
  })
})
