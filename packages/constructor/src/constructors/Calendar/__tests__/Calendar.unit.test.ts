// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Calendar } from '../Calendar'
import { CalendarDate } from '../CalendarDate'
import type { CalendarProps } from '../props'

describe('Calendar (Orchestrator Unit)', () => {
  const naming = new DesignName('d1.calendar')

  it('exposes ARIA grid attributes, lazy sub-constructor instantiation, and getItemBinds', () => {
    const scope = effectScope()
    const element = ref<HTMLDivElement>()
    const props = reactive<CalendarProps>({
      viewDate: '2026-06-01',
      locale: 'en-US',
      range: false,
      today: '2026-06-10',
      showOutsideDays: false
    })

    scope.run(() => {
      const calendar = new Calendar(props, element, naming)

      expect(calendar.aria.role).toBe('grid')
      expect(calendar.aria['aria-label']).toBe('June 2026')
      expect(calendar.aria['aria-multiselectable']).toBeUndefined()
      expect(calendar.binds.role).toBe('grid')

      // Lazy helpers and sub-component includes stay unallocated before access
      expect(calendar.hasInstance('control')).toBe(false)
      expect(calendar.hasInstance('event')).toBe(false)
      expect(calendar.hasInstance('emit')).toBe(false)
      expect(calendar.hasInstance('hover')).toBe(false)
      expect(calendar.hasInstance('calendarItem')).toBe(false)
      expect(calendar.hasInstance('calendarWeekdays')).toBe(false)

      expect(calendar.getActiveFocusedDate()).toBe('2026-06-10')

      const juneFirst = calendar.i('grid').getDay('2026-06-01')!
      const juneFirstView = calendar.getDayView(juneFirst)
      expect(calendar.getItemBinds(juneFirstView)).toMatchObject({
        hidden: false,
        disabled: false,
        edgeStart: true
      })

      const outsideDay = calendar.i('grid').getDay('2026-05-31')!
      const outsideView = calendar.getDayView(outsideDay)
      expect(calendar.getItemBinds(outsideView)).toMatchObject({
        hidden: true,
        disabled: true
      })

      props.range = true
      expect(calendar.aria['aria-multiselectable']).toBe('true')

      props.showDays = false
      expect(calendar.aria['aria-label']).toBe('Calendar')
    })

    scope.stop()
  })

  it('supports dependency injection overrides via constructors parameter', () => {
    class CustomCalendarDate extends CalendarDate {
      override isToday(date: string): boolean {
        return date === '2026-06-22'
      }
    }

    const scope = effectScope()
    const element = ref<HTMLDivElement>()
    const props = reactive<CalendarProps>({
      viewDate: '2026-06-01',
      locale: 'en-US'
    })

    scope.run(() => {
      const calendar = new Calendar(
        props,
        element,
        naming,
        undefined,
        undefined,
        undefined,
        { date: CustomCalendarDate }
      )

      expect(calendar.i('date').isToday('2026-06-22')).toBe(true)
      expect(calendar.i('date').isToday('2026-06-10')).toBe(false)
    })

    scope.stop()
  })
})
