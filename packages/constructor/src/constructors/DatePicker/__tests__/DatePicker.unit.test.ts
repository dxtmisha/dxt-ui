// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { DatePicker } from '../DatePicker'
import type { DatePickerPropsBasic } from '../props'

class DatePickerInspectable extends DatePicker {
  hasCreated(name: 'actions' | 'bars' | 'calendarMultiple' | 'calendarSelect' | 'display' | 'model' | 'motionAxis' | 'state' | 'text'): boolean {
    return this.hasInstance(name)
  }
}

describe('DatePicker unit', () => {
  it('should compute inputMode dynamic class and lazily allocate calendar includes', () => {
    const scope = effectScope()
    const props = reactive<DatePickerPropsBasic>({
      range: false,
      barsHide: true
    })
    const element = ref<HTMLDivElement>()
    const naming = new DesignName('d-date-picker')

    const instance = scope.run(() => new DatePickerInspectable(props, element, naming))!

    expect(instance.hasCreated('calendarMultiple')).toBe(false)
    expect(instance.hasCreated('calendarSelect')).toBe(false)
    expect(instance.classes).toEqual({ [naming.getStatusClass('inputMode')]: false })

    instance.i('state').setMode('input')
    expect(instance.classes).toEqual({ [naming.getStatusClass('inputMode')]: true })

    scope.stop()
  })

  it('should mark its own buttons as skeleton only in the loading state', () => {
    const scope = effectScope()
    const props = reactive<DatePickerPropsBasic>({ isSkeleton: false })
    const instance = scope.run(() => new DatePicker(props, ref<HTMLDivElement>(), new DesignName('d-date-picker')))!
    const flags = () => instance.i('actions').binds.value.list?.map(item => item.isSkeleton)

    expect(flags()).toEqual([undefined, undefined])

    props.isSkeleton = true

    expect(flags()).toEqual([true, true])

    scope.stop()
  })
})
