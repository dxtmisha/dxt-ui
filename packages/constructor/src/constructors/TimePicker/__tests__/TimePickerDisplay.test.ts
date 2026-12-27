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

  it('should show placeholders while nothing is chosen', () => {
    const { display, scope } = create({ locale: 'ru-RU' })

    expect(display.getSegments().map(segment => segment.text)).toEqual(['--', '--'])
    expect(display.title).toBe('Select time')
    scope.stop()
  })

  it('should show 12-hour values and seconds', () => {
    const { display, scope } = create({ value: '15:05:09', hourFormat: '12', showSeconds: true })

    expect(display.getSegments().map(segment => segment.text)).toEqual(['03', '05', '09'])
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
