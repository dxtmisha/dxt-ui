// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { TimePicker } from '../TimePicker'
import type { TimePickerProps } from '../props'

describe('TimePickerDisplay', () => {
  const create = (props: TimePickerProps) => {
    const scope = effectScope()
    const item = scope.run(() => new TimePicker(
      reactive<TimePickerProps>(props),
      { value: undefined } as never,
      new DesignName('d-time-picker')
    ))!

    return { item, display: item.i('display'), scope }
  }

  it('should use the dial title while nothing is chosen', () => {
    const { display, scope } = create({ locale: 'ru-RU' })

    expect(display.title).toBe('Select time')
    expect(display.formattedValue.value).toBeUndefined()
    scope.stop()
  })

  it('should show the 12-hour dial value', () => {
    const { display, scope } = create({ value: '15:05:09', hourFormat: '12', showSeconds: true })

    expect(display.dialType).toBe('12')
    expect(display.dialValue).toBe(3)
    scope.stop()
  })

  it('should disable dial marks of the edited unit', () => {
    const { item, display, scope } = create({ value: '09:45', min: '09:30', hourFormat: '24' })

    expect(display.isDisabledDialValue(8)).toBe(true)
    expect(display.isDisabledDialValue(9)).toBe(false)

    item.i('state').setView('minute')
    expect(display.isDisabledDialValue(29)).toBe(true)
    expect(display.isDisabledDialValue(30)).toBe(false)
    scope.stop()
  })

  it('should prefer the custom label', () => {
    const { display, scope } = create({ label: 'Departure' })

    expect(display.title).toBe('Departure')
    scope.stop()
  })
})
