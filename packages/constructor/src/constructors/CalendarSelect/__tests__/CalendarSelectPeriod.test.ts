// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { reactive, ref } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarSelectPeriod } from '../CalendarSelectPeriod'
import { CalendarSelectView } from '../CalendarSelectView'
import type { CalendarSelectProps } from '../props'

describe('CalendarSelectPeriod', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('should generate 12 localized months and bounded years with selection and disabled flags', () => {
    const props = reactive<CalendarSelectProps>({
      locale: 'en-US',
      today: '2026-06-15',
      viewDate: '2026-06-01',
      min: '2026-04-01',
      max: '2027-09-30'
    })
    const isMounted = ref(true)
    const view = new CalendarSelectView(props, undefined, isMounted)
    const period = new CalendarSelectPeriod(props, () => view, isMounted)

    const months = period.months.value
    expect(months).toHaveLength(12)
    expect(months[2]?.disabled).toBe(true)
    expect(months[3]?.disabled).toBe(false)
    expect(months[5]?.selected).toBe(true)
    expect(months[5]?.current).toBe(true)

    const years = period.years.value
    expect(years.map(item => item.value)).toEqual([2026, 2027])
    expect(years[0]?.selected).toBe(true)
    expect(years[0]?.current).toBe(true)
    expect(years[1]?.selected).toBe(false)
  })
})
