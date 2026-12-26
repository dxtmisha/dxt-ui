// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { CalendarWeekdaysInclude } from '../CalendarWeekdaysInclude'
import type { CalendarWeekdaysPropsInclude } from '../basicTypes'

describe('CalendarWeekdaysInclude', () => {
  it('forwards locale, firstDayOfWeek, weekdayFormat, and isSkeleton with weekdaysAttrs precedence', () => {
    const naming = new DesignName('d1.calendar')
    const props = reactive<CalendarWeekdaysPropsInclude>({
      locale: 'en-US',
      firstDayOfWeek: 1,
      weekdayFormat: 'short',
      isSkeleton: true,
      weekdaysAttrs: {
        locale: 'ru-RU'
      }
    })

    const include = new CalendarWeekdaysInclude(props, naming)

    expect(include.binds.value).toMatchObject({
      locale: 'ru-RU',
      firstDayOfWeek: 1,
      weekdayFormat: 'short',
      isSkeleton: true,
      class: 'd1-calendar__weekdays'
    })
  })
})
