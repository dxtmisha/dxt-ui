// @vitest-environment jsdom
import './testWarnings'

import { effectScope, reactive, ref } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { DesignName } from '@dxtmisha/functional'

import { CalendarBoardViews } from '../CalendarBoardViews'
import type { CalendarBoardViewsProps } from '../props'

describe('CalendarBoardViews unit', () => {
  describe('resolveViews', () => {
    it('returns all 4 default views in canonical order when no props are provided', () => {
      expect(CalendarBoardViews.resolveViews({})).toEqual(['day', 'week', 'month', 'year'])
    })

    it('falls back to default views when views array is empty', () => {
      expect(CalendarBoardViews.resolveViews({ views: [] })).toEqual(['day', 'week', 'month', 'year'])
    })

    it('deduplicates views while preserving custom order and applying visibility toggles', () => {
      expect(
        CalendarBoardViews.resolveViews({
          views: ['year', 'month', 'year', 'day', 'week', 'month'],
          showWeek: false,
          showYear: true
        })
      ).toEqual(['year', 'month', 'day'])
    })

    it('returns an empty array when all views are hidden by toggles', () => {
      expect(
        CalendarBoardViews.resolveViews({
          showDay: false,
          showWeek: false,
          showMonth: false,
          showYear: false
        })
      ).toEqual([])
    })
  })

  describe('orchestrator behavior', () => {
    it('lazily instantiates dependencies only when accessed', () => {
      const scope = effectScope()
      const props = reactive<CalendarBoardViewsProps>({
        modelValue: 'month'
      })

      scope.run(() => {
        const element = ref<HTMLDivElement>()
        const naming = new DesignName('d.calendarBoardViews')
        const instance = new CalendarBoardViews(props, element, naming)

        expect(instance.hasInstance('enabled')).toBe(false)
        expect(instance.hasInstance('model')).toBe(false)
        expect(instance.hasInstance('segmentControl')).toBe(false)
        expect(instance.hasInstance('text')).toBe(false)

        expect(instance.isVisible()).toBe(true)
        expect(instance.hasInstance('model')).toBe(false)

        expect(instance.getValue()).toBe('month')
        expect(instance.hasInstance('model')).toBe(true)
        expect(instance.hasInstance('text')).toBe(false)
      })

      scope.stop()
    })

    it('falls back to the first visible view when current modelValue is not in visible views', () => {
      const scope = effectScope()
      const props = reactive<CalendarBoardViewsProps>({
        modelValue: 'year',
        showYear: false,
        showDay: false
      })

      scope.run(() => {
        const element = ref<HTMLDivElement>()
        const naming = new DesignName('d.calendarBoardViews')
        const instance = new CalendarBoardViews(props, element, naming)

        expect(instance.views.value).toEqual(['week', 'month'])
        expect(instance.getValue()).toBe('week')
      })

      scope.stop()
    })

    it('propagates disabled and readonly flags to options and builds valid WAI-ARIA group attributes', () => {
      const scope = effectScope()
      const props = reactive<CalendarBoardViewsProps>({
        views: ['day', 'month'],
        readonly: true,
        disabled: false,
        textCalendar: 'View switcher',
        textDay: '1D',
        textMonth: '1M'
      })

      scope.run(() => {
        const element = ref<HTMLDivElement>()
        const naming = new DesignName('d.calendarBoardViews')
        const instance = new CalendarBoardViews(props, element, naming)

        expect(instance.options.value).toEqual([
          { label: '1D', value: 'day', disabled: false, readonly: true },
          { label: '1M', value: 'month', disabled: false, readonly: true }
        ])

        expect(instance.aria).toEqual({
          'role': 'group',
          'aria-label': 'View switcher',
          'aria-disabled': 'true'
        })
        expect('aria-readonly' in instance.aria).toBe(false)
      })

      scope.stop()
    })

    it('emits select always and change only when value changes, ignoring unavailable views', () => {
      const scope = effectScope()
      const emits = vi.fn()
      const props = reactive<CalendarBoardViewsProps>({
        modelValue: 'month',
        views: ['day', 'month']
      })

      scope.run(() => {
        const element = ref<HTMLDivElement>()
        const naming = new DesignName('d.calendarBoardViews')
        const instance = new CalendarBoardViews(props, element, naming, undefined, undefined, emits)

        // Unavailable view is ignored
        instance.setValue('year')
        expect(emits).not.toHaveBeenCalled()

        // Same view emits select, not change
        instance.setValue('month')
        expect(emits).toHaveBeenCalledWith('select', 'month')
        expect(emits).not.toHaveBeenCalledWith('change', 'month')

        emits.mockClear()

        // Different view emits update:modelValue, update:value, select, and change
        instance.setValue('day')
        expect(emits).toHaveBeenCalledWith('select', 'day')
        expect(emits).toHaveBeenCalledWith('change', 'day')
      })

      scope.stop()
    })

    it('blocks onSelect when disabled, readonly, or receiving non-string values', () => {
      const scope = effectScope()
      const emits = vi.fn()
      const props = reactive<CalendarBoardViewsProps>({
        modelValue: 'month',
        readonly: true
      })

      scope.run(() => {
        const element = ref<HTMLDivElement>()
        const naming = new DesignName('d.calendarBoardViews')
        const instance = new CalendarBoardViews(props, element, naming, undefined, undefined, emits)

        instance.onSelect('week')
        expect(emits).not.toHaveBeenCalled()

        props.readonly = false
        props.disabled = true
        instance.onSelect('week')
        expect(emits).not.toHaveBeenCalled()

        props.disabled = false
        instance.onSelect(['week'])
        expect(emits).not.toHaveBeenCalled()

        instance.onSelect('week')
        expect(emits).toHaveBeenCalledWith('select', 'week')
        expect(emits).toHaveBeenCalledWith('change', 'week')
      })

      scope.stop()
    })

    it('respects hideSingle for 0, 1, and 2+ visible views', () => {
      const scope = effectScope()
      const props = reactive<CalendarBoardViewsProps>({
        views: ['month'],
        hideSingle: true
      })

      scope.run(() => {
        const element = ref<HTMLDivElement>()
        const naming = new DesignName('d.calendarBoardViews')
        const instance = new CalendarBoardViews(props, element, naming)

        expect(instance.isVisible()).toBe(false)

        props.hideSingle = false
        expect(instance.isVisible()).toBe(true)

        props.showMonth = false
        expect(instance.isVisible()).toBe(false)
      })

      scope.stop()
    })
  })
})
