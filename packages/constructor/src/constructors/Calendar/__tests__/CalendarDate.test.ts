// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarDate } from '../CalendarDate'
import type { CalendarProps } from '../props'

describe('CalendarDate', () => {
  beforeEach(() => {
    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
    vi.useRealTimers()
  })

  it('normalizes valid dates and rejects impossible or blank inputs', () => {
    expect(CalendarDate.normalize('2026-05-14')).toBe('2026-05-14')
    expect(CalendarDate.normalize(' 2026-02-28 ')).toBe('2026-02-28')
    expect(CalendarDate.normalize('2024-02-29')).toBe('2024-02-29')
    expect(CalendarDate.normalize(new Date(2026, 11, 25, 10, 30))).toBe('2026-12-25')
    expect(CalendarDate.normalize('2026-03-07T15:45:00')).toBe('2026-03-07')

    expect(CalendarDate.normalize('2026-02-29')).toBeUndefined()
    expect(CalendarDate.normalize('2026-02-31')).toBeUndefined()
    expect(CalendarDate.normalize('2026-13-01')).toBeUndefined()
    expect(CalendarDate.normalize('   ')).toBeUndefined()
    expect(CalendarDate.normalize('')).toBeUndefined()
    expect(CalendarDate.normalize(undefined)).toBeUndefined()
    expect(CalendarDate.normalize(null)).toBeUndefined()
  })

  it('formats and parses canonical ISO dates accurately', () => {
    expect(CalendarDate.formatIsoDate(2026, 1, 5)).toBe('2026-01-05')
    expect(CalendarDate.parseYearMonthDay('2026-08-19')).toEqual([2026, 8, 19])
    expect(CalendarDate.parseYearMonthDay('invalid')).toEqual([2000, 1, 1])
  })

  it('enforces min, max, disabledDates list, and disabledDates predicate', () => {
    const scope = effectScope()
    const props = reactive<CalendarProps>({
      min: '2026-06-05',
      max: '2026-06-20',
      disabledDates: ['2026-06-10', '2026-06-12']
    })

    scope.run(() => {
      const calendarDate = new CalendarDate(props)

      expect(calendarDate.isDateDisabled('2026-06-04')).toBe(true)
      expect(calendarDate.isDateDisabled('2026-06-05')).toBe(false)
      expect(calendarDate.isDateDisabled('2026-06-10')).toBe(true)
      expect(calendarDate.isDateDisabled('2026-06-11')).toBe(false)
      expect(calendarDate.isDateDisabled('2026-06-20')).toBe(false)
      expect(calendarDate.isDateDisabled('2026-06-21')).toBe(true)

      props.disabledDates = (date: string) => date.endsWith('-15')
      expect(calendarDate.isDateDisabled('2026-06-10')).toBe(false)
      expect(calendarDate.isDateDisabled('2026-06-15')).toBe(true)
    })

    scope.stop()
  })

  it('keeps today undefined before mount without explicit today prop for SSR safety', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 4, 10, 12, 0, 0))

    const scope = effectScope()
    const isMounted = ref(false)
    const props = reactive<CalendarProps>({
      showToday: true
    })

    scope.run(() => {
      const calendarDate = new CalendarDate(props, isMounted)

      expect(calendarDate.todayDate.value).toBeUndefined()
      expect(calendarDate.isToday('2026-05-10')).toBe(false)

      isMounted.value = true
      expect(calendarDate.todayDate.value).toBe('2026-05-10')
      expect(calendarDate.isToday('2026-05-10')).toBe(true)

      props.today = '2026-05-18'
      expect(calendarDate.todayDate.value).toBe('2026-05-18')

      props.showToday = false
      expect(calendarDate.todayDate.value).toBeUndefined()
    })

    scope.stop()
  })

  it('prioritizes viewDate over selected value over today for anchorDate', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 0, 15, 12, 0, 0))

    const scope = effectScope()
    const props = reactive<CalendarProps>({
      locale: 'en-US'
    })

    scope.run(() => {
      const calendarDate = new CalendarDate(props)

      expect(calendarDate.anchorDate.value).toBe('2026-01-15')

      props.today = '2026-03-04'
      expect(calendarDate.anchorDate.value).toBe('2026-03-04')

      props.value = ['2026-07-08', '2026-07-20']
      expect(calendarDate.anchorDate.value).toBe('2026-07-08')

      props.viewDate = '2026-11-01'
      expect(calendarDate.anchorDate.value).toBe('2026-11-01')
      expect(calendarDate.viewYear.value).toBe(2026)
      expect(calendarDate.viewMonth.value).toBe(11)
      expect(calendarDate.monthLabel.value.toLowerCase()).toContain('2026')
    })

    scope.stop()
  })

  it('resolves firstDayOfWeek from locale and respects explicit override', () => {
    const scope = effectScope()
    const props = reactive<CalendarProps>({
      viewDate: '2026-06-01',
      locale: 'en-US'
    })

    scope.run(() => {
      const calendarDate = new CalendarDate(props)

      expect(calendarDate.firstDayOfWeek.value).toBe(0)

      props.locale = 'ru-RU'
      expect(calendarDate.firstDayOfWeek.value).toBe(1)

      props.firstDayOfWeek = 6
      expect(calendarDate.firstDayOfWeek.value).toBe(6)
    })

    scope.stop()
  })
})
