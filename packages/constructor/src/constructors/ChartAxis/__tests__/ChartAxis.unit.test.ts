// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ChartAxis } from '../ChartAxis'
import type { ChartAxisProps } from '../props'

describe('ChartAxis (Unit)', () => {
  it('formats explicit items, preserves numeric 0, and suppresses null or empty labels', () => {
    const scope = effectScope()
    const props = reactive<ChartAxisProps>({
      axis: 'x',
      items: [
        { label: 0, position: '0%', priority: true },
        { label: null, position: '25%' },
        { label: '', position: '50%' },
        { label: 'May', labelShort: 'M', labelSecondary: '2026', position: '100%', priority: true }
      ]
    })

    scope.run(() => {
      const logic = new ChartAxis(props, ref<HTMLDivElement>(), new DesignName('d1.chartAxis'))
      const items = logic.i('items').items.value

      expect(logic.classes['d1-chartAxis--axis--x']).toBe(true)
      expect(items).toHaveLength(2)
      expect(items[0].label).toBe('0')
      expect(items[0].priority).toBe(true)
      expect(items[1].label).toBe('May')
      expect(items[1].labelShort).toBe('M')
      expect(items[1].labelSecondary).toBe('2026')
    })

    scope.stop()
  })

  it('builds ticks and custom grid labels when items prop is omitted', () => {
    const scope = effectScope()
    const props = reactive<ChartAxisProps>({
      axis: 'y',
      minValueY: 0,
      maxValueY: 100,
      lineY: 3,
      gridLine: [{ name: 'target', y: 50, label: 'Target' }]
    })

    scope.run(() => {
      const logic = new ChartAxis(props, ref<HTMLDivElement>(), new DesignName('d1.chartAxis'))
      const items = logic.i('items').items.value

      expect(logic.classes['d1-chartAxis--axis--y']).toBe(true)
      expect(items.some(item => item.label === 'Target')).toBe(true)
      expect(items.length).toBe(4)
    })

    scope.stop()
  })
})
