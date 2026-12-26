// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { CalendarSelect } from '../CalendarSelect'
import type { CalendarSelectPropsBasic } from '../props'

class CalendarSelectInspectable extends CalendarSelect {
  hasCreated(name: 'calendar' | 'model' | 'motionAxis' | 'period' | 'scrollbar' | 'text' | 'view'): boolean {
    return this.hasInstance(name)
  }
}

describe('CalendarSelect unit', () => {
  it('should lazily create subordinate helpers and update/clear model value', () => {
    const scope = effectScope()
    const props = reactive<CalendarSelectPropsBasic>({
      locale: 'en-US',
      today: '2026-06-15'
    })
    const element = ref<HTMLDivElement>()
    const naming = new DesignName('d-calendar-select')

    const instance = scope.run(() => new CalendarSelectInspectable(props, element, naming))!

    expect(instance.hasCreated('calendar')).toBe(false)
    expect(instance.hasCreated('period')).toBe(false)
    expect(instance.hasCreated('view')).toBe(false)
    expect(instance.hasCreated('model')).toBe(false)

    instance.setValue('2026-06-20')
    expect(instance.hasCreated('model')).toBe(true)
    expect(instance.i('model').get()).toBe('2026-06-20')

    instance.clear()
    expect(instance.i('model').get()).toBeUndefined()

    scope.stop()
  })
})
