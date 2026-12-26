// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName, ServerStorage } from '@dxtmisha/functional'

import { CalendarWeekdays } from '../CalendarWeekdays'
import type { CalendarWeekdaysProps } from '../props'

describe('CalendarWeekdays (Unit)', () => {
  beforeEach(() => {
    const storage: Record<string, unknown> = {}
    ServerStorage.reset()
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('exposes row ARIA attributes and lazy skeleton include', () => {
    const scope = effectScope()
    const element = ref<HTMLDivElement>()
    const naming = new DesignName('d1.calendarWeekdays')
    const props = reactive<CalendarWeekdaysProps>({
      locale: 'en-US'
    })

    scope.run(() => {
      const weekdays = new CalendarWeekdays(props, element, naming)

      expect(weekdays.aria).toEqual({ role: 'row' })
      expect(weekdays.binds).toEqual({ role: 'row' })
      expect(weekdays.hasInstance('skeleton')).toBe(false)
      expect(weekdays.classes).toEqual({})
    })

    scope.stop()
  })
})
