// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarDate } from '../CalendarDate'
import { CalendarGrid } from '../CalendarGrid'
import type { CalendarProps } from '../props'

describe('CalendarGrid', () => {
  beforeEach(() => {
    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('builds 4-week, 5-week, 6-week, and fixedWeeks month grids accurately', () => {
    const scope = effectScope()
    const props = reactive<CalendarProps>({
      viewDate: '2026-02-01',
      locale: 'en-US',
      fixedWeeks: false
    })

    scope.run(() => {
      const calendarDate = new CalendarDate(props)
      const calendarGrid = new CalendarGrid(props, () => calendarDate)

      // February 2026 starts on Sunday and has 28 days -> exactly 4 weeks in en-US
      expect(calendarGrid.weeks.value).toHaveLength(4)
      expect(calendarGrid.days.value).toHaveLength(28)

      props.fixedWeeks = true
      expect(calendarGrid.weeks.value).toHaveLength(6)
      expect(calendarGrid.days.value).toHaveLength(42)

      // August 2026 starts on Saturday -> 6 natural weeks in en-US
      props.fixedWeeks = false
      props.viewDate = '2026-08-01'
      expect(calendarGrid.weeks.value).toHaveLength(6)

      // June 2026 starts on Monday -> 5 natural weeks in en-US
      props.viewDate = '2026-06-01'
      expect(calendarGrid.weeks.value).toHaveLength(5)
    })

    scope.stop()
  })

  it('sets outside, disabled, monthStart, monthEnd, weekStart, weekEnd, ariaLabel, and dayMap flags', () => {
    const scope = effectScope()
    const props = reactive<CalendarProps>({
      viewDate: '2026-06-01',
      locale: 'en-US',
      today: '2026-06-15',
      showOutsideDays: true,
      allowOutsideSelection: false
    })

    scope.run(() => {
      const calendarDate = new CalendarDate(props)
      const calendarGrid = new CalendarGrid(props, () => calendarDate)

      const firstCell = calendarGrid.days.value[0]
      expect(firstCell.value).toBe('2026-05-31')
      expect(firstCell.outside).toBe(true)
      expect(firstCell.disabled).toBe(true)
      expect(firstCell.weekStart).toBe(true)
      expect(firstCell.monthEnd).toBe(true)

      const juneFirst = calendarGrid.getDay('2026-06-01')
      expect(juneFirst?.monthStart).toBe(true)
      expect(juneFirst?.outside).toBe(false)
      expect(juneFirst?.disabled).toBe(false)
      expect(juneFirst?.ariaLabel).toContain('2026')

      const juneFifteen = calendarGrid.getDay('2026-06-15')
      expect(juneFifteen?.today).toBe(true)

      expect(calendarGrid.getFirstSelectableDay()?.value).toBe('2026-06-01')

      props.allowOutsideSelection = true
      expect(calendarGrid.getDay('2026-05-31')?.disabled).toBe(false)

      props.showOutsideDays = false
      expect(calendarGrid.getDay('2026-05-31')?.disabled).toBe(true)
    })

    scope.stop()
  })
})
