// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { computed, effectScope, nextTick, reactive } from 'vue'

import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { CalendarHover } from '../CalendarHover'
import { CalendarSelection } from '../CalendarSelection'
import type { CalendarValue } from '../basicTypes'
import type { CalendarProps } from '../props'

describe('CalendarHover', () => {
  it('computes forward and reverse hover ranges while pending range endpoint', () => {
    const scope = effectScope()
    const props = reactive<CalendarProps>({
      value: ['2026-06-10'],
      range: true
    })

    scope.run(() => {
      const model = new ModelValueInclude<CalendarValue>(
        'value',
        undefined,
        undefined,
        computed(() => props.modelValue ?? props.value)
      )
      const selection = new CalendarSelection(props, () => model)
      const hover = new CalendarHover(props, () => selection)

      expect(hover.hoverRange.value).toBeUndefined()

      expect(hover.set('2026-06-15')).toBe(true)
      expect(hover.set('2026-06-15')).toBe(false)
      expect(hover.hoverRange.value).toEqual(['2026-06-10', '2026-06-15'])
      expect(hover.isInHoverRange('2026-06-12')).toBe(true)
      expect(hover.isHoverStart('2026-06-10')).toBe(true)
      expect(hover.isHoverEnd('2026-06-15')).toBe(true)

      // Reverse direction
      expect(hover.set('2026-06-05')).toBe(true)
      expect(hover.hoverRange.value).toEqual(['2026-06-05', '2026-06-10'])
      expect(hover.isHoverStart('2026-06-05')).toBe(true)
      expect(hover.isHoverEnd('2026-06-10')).toBe(true)

      expect(hover.clear()).toBe(true)
      expect(hover.clear()).toBe(false)
      expect(hover.hoverRange.value).toBeUndefined()
    })

    scope.stop()
  })

  it('prefers controlled hoveredDate prop and disables preview outside pending range mode', async () => {
    const scope = effectScope()
    const props = reactive<CalendarProps>({
      value: ['2026-06-10'],
      range: true,
      hoveredDate: '2026-06-18'
    })

    await scope.run(async () => {
      const model = new ModelValueInclude<CalendarValue>(
        'value',
        undefined,
        undefined,
        computed(() => props.modelValue ?? props.value)
      )
      const selection = new CalendarSelection(props, () => model)
      const hover = new CalendarHover(props, () => selection)

      hover.set('2026-06-12')
      expect(hover.get()).toBe('2026-06-18')
      expect(hover.hoverRange.value).toEqual(['2026-06-10', '2026-06-18'])

      props.value = ['2026-06-10', '2026-06-14']
      await nextTick()
      expect(hover.hoverRange.value).toBeUndefined()

      props.value = ['2026-06-10']
      props.range = false
      await nextTick()
      expect(hover.hoverRange.value).toBeUndefined()
    })

    scope.stop()
  })
})
