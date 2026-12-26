// @vitest-environment node
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import type { ConstrEmit } from '@dxtmisha/functional'

import { CalendarEmit } from '../CalendarEmit'
import type { CalendarDayView } from '../basicTypes'
import type { CalendarEmits } from '../types'

const createDayView = (date: string): CalendarDayView => ({
  value: date,
  day: 12,
  month: 6,
  year: 2026,
  weekday: 5,
  label: '12',
  ariaLabel: 'Friday, June 12, 2026',
  outside: false,
  disabled: false,
  today: false,
  weekStart: false,
  weekEnd: false,
  monthStart: false,
  monthEnd: false,
  selected: true,
  rangeStart: false,
  rangeEnd: false,
  inRange: false,
  inHoverRange: false,
  hoverStart: false,
  hoverEnd: false,
  focused: true
})

describe('CalendarEmit', () => {
  it('emits select, input, change, hover, and navigate events with expected payloads', () => {
    const emitsSpy = vi.fn()
    const calendarEmit = new CalendarEmit(emitsSpy as unknown as ConstrEmit<CalendarEmits>)
    const dayView = createDayView('2026-06-12')

    calendarEmit.select(dayView, '2026-06-12')
    expect(emitsSpy).toHaveBeenCalledWith('select', { item: dayView, date: '2026-06-12', value: '2026-06-12' }, '2026-06-12')
    expect(emitsSpy).toHaveBeenCalledWith('input', { item: dayView, date: '2026-06-12', value: '2026-06-12' }, '2026-06-12')
    expect(emitsSpy).toHaveBeenCalledWith('change', { item: dayView, date: '2026-06-12', value: '2026-06-12' }, '2026-06-12')

    calendarEmit.hover(dayView)
    expect(emitsSpy).toHaveBeenCalledWith('hover', { item: dayView, date: '2026-06-12' }, '2026-06-12')

    calendarEmit.hover(undefined)
    expect(emitsSpy).toHaveBeenCalledWith('hover', { item: undefined, date: undefined }, undefined)

    calendarEmit.navigate('2026-07-01')
    expect(emitsSpy).toHaveBeenCalledWith('navigate', { date: '2026-07-01', month: '2026-07' })
  })

  it('safely does nothing when emits callback is omitted', () => {
    const calendarEmit = new CalendarEmit()

    expect(() => calendarEmit.select(createDayView('2026-06-12'), '2026-06-12')).not.toThrow()
    expect(() => calendarEmit.hover(undefined)).not.toThrow()
    expect(() => calendarEmit.navigate('2026-07-01')).not.toThrow()
  })
})
