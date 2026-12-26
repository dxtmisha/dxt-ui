// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { CalendarMultiple } from '../CalendarMultiple'
import type { CalendarMultiplePropsBasic } from '../props'

class CalendarMultipleInspectable extends CalendarMultiple {
  hasCreated(name: 'calendar' | 'layout' | 'model' | 'months' | 'motionAxis' | 'motionScroll' | 'text' | 'weekdays'): boolean {
    return this.hasInstance(name)
  }
}

describe('CalendarMultiple unit', () => {
  it('should compute layout modifier class and lazily instantiate model/months', () => {
    const scope = effectScope()
    const props = reactive<CalendarMultiplePropsBasic>({
      locale: 'en-US',
      today: '2026-06-15'
    })
    const element = ref<HTMLDivElement>()
    const naming = new DesignName('d-calendar-multiple')

    const instance = scope.run(() => new CalendarMultipleInspectable(props, element, naming))!

    expect(instance.hasCreated('months')).toBe(false)
    expect(instance.hasCreated('model')).toBe(false)
    expect(instance.classes).toEqual({ [naming.getStatusClass('layout', 'desktop')]: true })

    instance.setValue(['2026-06-10', '2026-06-20'])
    expect(instance.i('model').get()).toEqual(['2026-06-10', '2026-06-20'])

    instance.clear()
    expect(instance.i('model').get()).toBeUndefined()

    scope.stop()
  })
})
