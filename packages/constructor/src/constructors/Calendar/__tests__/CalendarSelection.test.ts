// @vitest-environment node
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { computed, effectScope, reactive } from 'vue'

import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { CalendarSelection } from '../CalendarSelection'
import type { CalendarValue } from '../basicTypes'
import type { CalendarProps } from '../props'

describe('CalendarSelection', () => {
  it('handles single-date selection and clearing', () => {
    const scope = effectScope()
    const emitsSpy = vi.fn()
    const props = reactive<CalendarProps>({
      value: '2026-06-10',
      range: false
    })

    scope.run(() => {
      const model = new ModelValueInclude<CalendarValue>(
        'value',
        emitsSpy,
        undefined,
        computed(() => props.modelValue ?? props.value),
        () => props.readonly
      )
      const selection = new CalendarSelection(props, () => model)

      expect(selection.isSelected('2026-06-10')).toBe(true)
      expect(selection.isSelected('2026-06-11')).toBe(false)
      expect(selection.selectedRange.value).toBeUndefined()
      expect(selection.pendingRangeStart.value).toBeUndefined()

      expect(selection.select('2026-06-18')).toBe('2026-06-18')
      expect(selection.isSelected('2026-06-18')).toBe(true)
      expect(selection.isSelected('2026-06-10')).toBe(false)

      selection.clear()
      expect(selection.get()).toBeUndefined()
    })

    scope.stop()
  })

  it('handles range selection with reverse sorting and restart without mutating input arrays', () => {
    const scope = effectScope()
    const initialRange = ['2026-06-20', '2026-06-10']
    const props = reactive<CalendarProps>({
      value: initialRange,
      range: true
    })

    scope.run(() => {
      const model = new ModelValueInclude<CalendarValue>(
        'value',
        undefined,
        undefined,
        computed(() => props.modelValue ?? props.value),
        () => props.readonly
      )
      const selection = new CalendarSelection(props, () => model)

      // Input array must remain untouched while normalized range is sorted ascending
      expect(initialRange).toEqual(['2026-06-20', '2026-06-10'])
      expect(selection.selectedRange.value).toEqual(['2026-06-10', '2026-06-20'])
      expect(selection.isRangeStart('2026-06-10')).toBe(true)
      expect(selection.isRangeEnd('2026-06-20')).toBe(true)
      expect(selection.isInRange('2026-06-15')).toBe(true)
      expect(selection.isInRange('2026-06-09')).toBe(false)

      // Selecting on a completed range starts a brand-new range
      const restarted = selection.select('2026-06-14')
      expect(restarted).toEqual(['2026-06-14'])
      expect(selection.pendingRangeStart.value).toBe('2026-06-14')
      expect(selection.selectedRange.value).toBeUndefined()

      // Selecting an earlier second date sorts ascending
      const completed = selection.select('2026-06-05')
      expect(completed).toEqual(['2026-06-05', '2026-06-14'])
      expect(selection.selectedRange.value).toEqual(['2026-06-05', '2026-06-14'])
      expect(initialRange).toEqual(['2026-06-20', '2026-06-10'])
    })

    scope.stop()
  })
})
