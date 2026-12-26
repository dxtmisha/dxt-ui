// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { computed, effectScope, reactive, ref } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { EnabledInclude } from '../../../classes/EnabledInclude'
import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import { CalendarControl } from '../CalendarControl'
import { CalendarDate } from '../CalendarDate'
import { CalendarEmit } from '../CalendarEmit'
import { CalendarEvent } from '../CalendarEvent'
import { CalendarGrid } from '../CalendarGrid'
import { CalendarHover } from '../CalendarHover'
import { CalendarSelection } from '../CalendarSelection'
import type { CalendarDayItem, CalendarDayView, CalendarValue } from '../basicTypes'
import type { CalendarProps } from '../props'
import type { CalendarEmits } from '../types'

describe('CalendarEvent', () => {
  const createEventContext = (initialProps: CalendarProps) => {
    const props = reactive<CalendarProps>({ ...initialProps })
    const element = ref<HTMLDivElement>()
    const emitsSpy = vi.fn()
    const enabled = new EnabledInclude(props)
    const model = new ModelValueInclude<CalendarValue>(
      'value',
      emitsSpy as unknown as ConstrEmit<CalendarEmits>,
      undefined,
      computed(() => props.modelValue ?? props.value),
      () => props.readonly
    )
    const date = new CalendarDate(props)
    const grid = new CalendarGrid(props, () => date)
    const selection = new CalendarSelection(props, () => model)
    const hover = new CalendarHover(props, () => selection)
    const emit = new CalendarEmit(emitsSpy as unknown as ConstrEmit<CalendarEmits>)
    const focusedDateState = ref<string | undefined>(undefined)
    const control = new CalendarControl(
      props,
      element,
      () => date,
      () => emit,
      () => enabled,
      () => grid,
      () => hover,
      () => selection,
      focusedDateState
    )
    const toDayView = (item: CalendarDayItem): CalendarDayView => ({
      ...item,
      selected: selection.isSelected(item.value),
      rangeStart: selection.isRangeStart(item.value),
      rangeEnd: selection.isRangeEnd(item.value),
      inRange: selection.isInRange(item.value),
      inHoverRange: hover.isInHoverRange(item.value),
      hoverStart: hover.isHoverStart(item.value),
      hoverEnd: hover.isHoverEnd(item.value),
      focused: control.getFocusedDate() === item.value
    })
    const event = new CalendarEvent(
      () => control,
      () => date,
      () => emit,
      () => enabled,
      () => grid,
      () => hover,
      () => selection,
      toDayView
    )

    return { props, emitsSpy, grid, selection, hover, control, event }
  }

  it('blocks selection when disabled, readonly, invalid, or on disabled dates', () => {
    const scope = effectScope()

    scope.run(() => {
      const context = createEventContext({
        viewDate: '2026-06-01',
        min: '2026-06-10',
        disabled: true
      })

      context.event.selectDate('2026-06-15')
      expect(context.emitsSpy).not.toHaveBeenCalled()

      context.props.disabled = false
      context.props.readonly = true
      context.event.selectDate('2026-06-15')
      expect(context.emitsSpy).not.toHaveBeenCalled()

      context.props.readonly = false
      context.event.selectDate('2026-02-31')
      context.event.selectDate('2026-06-05')
      expect(context.emitsSpy).not.toHaveBeenCalled()

      const outsideDay = context.grid.getDay('2026-05-31')!
      context.event.onDayClick(outsideDay)
      expect(context.emitsSpy).not.toHaveBeenCalled()
    })

    scope.stop()
  })

  it('handles range hover previews, clears hover on disabled day or leave, and supports off-grid selectDate', () => {
    const scope = effectScope()

    scope.run(() => {
      const context = createEventContext({
        viewDate: '2026-06-01',
        value: ['2026-06-10'],
        range: true,
        disabledDates: ['2026-06-12']
      })

      const day15 = context.grid.getDay('2026-06-15')!
      const day12 = context.grid.getDay('2026-06-12')!

      context.event.onDayMouseenter(day15)
      expect(context.hover.get()).toBe('2026-06-15')
      expect(context.emitsSpy).toHaveBeenCalledWith('hover', expect.objectContaining({ date: '2026-06-15' }), '2026-06-15')

      context.event.onDayMouseenter(day12)
      expect(context.hover.get()).toBeUndefined()
      expect(context.emitsSpy).toHaveBeenCalledWith('hover', { item: undefined, date: undefined }, undefined)

      context.event.onDayFocus(day15)
      expect(context.control.getFocusedDate()).toBe('2026-06-15')
      expect(context.hover.get()).toBe('2026-06-15')

      context.event.onBodyMouseleave()
      expect(context.hover.get()).toBeUndefined()

      // Programmatic selection of date outside the active month
      context.event.selectDate('2026-07-20')
      expect(context.selection.get()).toEqual(['2026-06-10', '2026-07-20'])
      expect(context.emitsSpy).toHaveBeenCalledWith(
        'select',
        expect.objectContaining({ date: '2026-07-20', value: ['2026-06-10', '2026-07-20'] }),
        ['2026-06-10', '2026-07-20']
      )
    })

    scope.stop()
  })
})
