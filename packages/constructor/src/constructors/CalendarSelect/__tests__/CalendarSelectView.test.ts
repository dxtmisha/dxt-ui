// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarSelectView } from '../CalendarSelectView'
import type { CalendarSelectProps } from '../props'

describe('CalendarSelectView', () => {
  let storage: Record<string, unknown> = {}

  beforeEach(() => {
    ServerStorage.reset()
    storage = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('should navigate months respecting min/max bounds and handle year/month drill-down', () => {
    const emits = vi.fn()
    const props = reactive<CalendarSelectProps>({
      locale: 'en-US',
      today: '2026-06-15',
      min: '2026-05-10',
      max: '2026-07-20'
    })
    const isMounted = ref(true)
    const view = new CalendarSelectView(props, emits, isMounted)

    expect(view.activeViewDate.value).toBe('2026-06-01')
    expect(view.canGoPrevious.value).toBe(true)
    expect(view.canGoNext.value).toBe(true)

    view.previousMonth()
    expect(view.activeViewDate.value).toBe('2026-05-01')
    expect(view.canGoPrevious.value).toBe(false)
    expect(view.transitionDirection.value).toBe('back')

    view.previousMonth()
    expect(view.activeViewDate.value).toBe('2026-05-01')

    view.toggleViewMode()
    expect(view.activeViewMode.value).toBe('years')

    view.selectYear(2027)
    expect(view.viewYear.value).toBe(2027)
    expect(view.activeViewMode.value).toBe('months')

    view.selectMonth(8)
    expect(view.activeViewDate.value).toBe('2027-08-01')
    expect(view.activeViewMode.value).toBe('days')

    view.onCalendarNavigate({ date: '2027-09-01', month: '2027-09' })
    expect(view.activeViewDate.value).toBe('2027-09-01')
    expect(emits).toHaveBeenCalledWith('update:viewDate', '2027-09-01')
  })

  it('should return deterministic SSR fallback date when unmounted and no date prop is given', () => {
    const view = new CalendarSelectView({ locale: 'en-US' }, undefined, ref(false))
    expect(view.activeViewDate.value).toBe('2000-01-01')
  })
})
