// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarMultipleMonths } from '../CalendarMultipleMonths'
import type { CalendarMultipleProps } from '../props'

describe('CalendarMultipleMonths', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('should compute consecutive desktop months and bounded mobile sliding windows', () => {
    const emits = vi.fn()
    const props = reactive<CalendarMultipleProps>({
      locale: 'en-US',
      today: '2026-06-15',
      viewDate: '2026-06-01',
      columns: 2,
      mobileWindowSize: 5,
      min: '2026-05-01',
      max: '2026-08-31'
    })
    const months = new CalendarMultipleMonths(props, emits, ref(true))

    expect(months.desktopMonths.value.map(item => item.key)).toEqual(['2026-06', '2026-07'])
    expect(months.canGoPrevious.value).toBe(true)
    expect(months.canGoNext.value).toBe(true)

    months.nextMonth()
    expect(months.desktopMonths.value.map(item => item.key)).toEqual(['2026-07', '2026-08'])
    expect(months.canGoNext.value).toBe(false)

    months.onCalendarNavigate({ date: '2026-06-01', month: '2026-06' })
    expect(months.baseViewDate.value).toBe('2026-06-01')

    expect(months.minPage.value).toBe(-1)
    expect(months.maxPage.value).toBe(2)
    expect(months.mobileMonths.value.map(item => item.key)).toEqual([
      '2026-05',
      '2026-06',
      '2026-07',
      '2026-08'
    ])
  })
})
