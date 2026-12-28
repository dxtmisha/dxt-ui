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
      minBarWidth: 34,
      barGap: 8,
      showPercent: false,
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

      expect(items.some(item => item.isOverflow)).toBe(true)
      const overflow = items.find(item => item.isOverflow)
      expect(overflow?.label?.startsWith('+')).toBe(true)
      expect(overflow?.value).toBeGreaterThan(0)

      props.width = 400
      expect(logic.i('data').items.value).toHaveLength(4)

      props.showPercent = true
      expect(logic.i('data').items.value[0].formattedValue).toContain('%')

      props.width = 120
      props.orientation = 'horizontal'
      expect(logic.i('data').items.value).toHaveLength(4)
      expect(logic.i('data').items.value.some(item => item.isOverflow)).toBe(false)

      props.maxItems = 3
      expect(logic.i('data').items.value).toHaveLength(3)
      expect(logic.i('data').items.value[2].isOverflow).toBe(true)
    })

    scope.stop()
  })

  it('keeps SkeletonInclude lazy until isSkeleton is enabled and resolves emptyText via TextInclude', () => {
    const scope = effectScope()
    const props = reactive<ChartBarSimpleProps>({
      data: []
    })

    scope.run(() => {
      const logic = new ChartBarSimple(props, ref<HTMLDivElement>(), new DesignName('d1.chartBarSimple'))

      expect(logic.isEmpty()).toBe(true)
      expect(logic.classes['d1-chartBarSimple--empty']).toBe(true)
      expect(logic.emptyText).toBe('No data')
      expect(logic.hasInstance('skeleton')).toBe(false)
      expect(logic.getSkeletonBackgroundClass()).toBe('')

      props.textNoData = 'Nothing to display'
      expect(logic.emptyText).toBe('Nothing to display')

      props.isSkeleton = true
      expect(logic.getSkeletonBackgroundClass()).toBe('d1-skeleton__background')
      expect(logic.getSkeletonTextClass()).toBe('d1-skeleton__text')
      expect(logic.getSkeletonTextVariantClass()).toBe('d1-skeleton__textVariant')
      expect(logic.getSkeletonNoneClass()).toBe('d1-skeleton__none')
      expect(logic.hasInstance('skeleton')).toBe(true)
    })

    scope.stop()
  })
})
