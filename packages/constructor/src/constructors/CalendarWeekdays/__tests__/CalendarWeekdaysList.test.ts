// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'
import { ServerStorage } from '@dxtmisha/functional'

import { CalendarWeekdaysList } from '../CalendarWeekdaysList'
import type { CalendarWeekdaysProps } from '../props'

describe('CalendarWeekdaysList', () => {
  beforeEach(() => {
    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('rotates weekday headers according to locale and firstDayOfWeek override', () => {
    const scope = effectScope()
    const props = reactive<CalendarWeekdaysProps>({
      locale: 'en-US',
      weekdayFormat: 'short'
    })

    scope.run(() => {
      const list = new CalendarWeekdaysList(props)

      expect(list.items.value.map(item => item.weekday)).toEqual([0, 1, 2, 3, 4, 5, 6])
      expect(list.items.value[0].fullLabel).toBe('Sunday')

      props.firstDayOfWeek = 1
      expect(list.items.value.map(item => item.weekday)).toEqual([1, 2, 3, 4, 5, 6, 0])

      props.firstDayOfWeek = 6
      expect(list.items.value.map(item => item.weekday)).toEqual([6, 0, 1, 2, 3, 4, 5])

      props.firstDayOfWeek = 5
      expect(list.items.value.map(item => item.weekday)).toEqual([5, 6, 0, 1, 2, 3, 4])

      props.weekdays = [
        { label: 'A', fullLabel: 'Day A', weekday: 1 },
        { label: 'B', fullLabel: 'Day B', weekday: 2 }
      ]
      expect(list.items.value).toHaveLength(2)
      expect(list.items.value[0].label).toBe('A')
    })

    scope.stop()
  })
})
