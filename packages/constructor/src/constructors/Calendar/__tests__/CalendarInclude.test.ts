// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { CalendarInclude } from '../CalendarInclude'
import type { CalendarPropsInclude } from '../basicTypes'

describe('CalendarInclude', () => {
  it('forwards shared parent props and gives precedence to calendarAttrs', () => {
    const naming = new DesignName('d1.datePicker')
    const props = reactive<CalendarPropsInclude>({
      min: '2026-01-01',
      max: '2026-12-31',
      locale: 'en-US',
      range: true,
      disabled: false,
      readonly: true,
      calendarAttrs: {
        locale: 'ru-RU',
        fixedWeeks: true
      }
    })

    const include = new CalendarInclude(
      props,
      naming
    )

    expect(include.is).toBe(true)
    expect(include.binds.value).toMatchObject({
      min: '2026-01-01',
      max: '2026-12-31',
      locale: 'ru-RU',
      range: true,
      disabled: false,
      readonly: true,
      fixedWeeks: true
    })
  })
})
