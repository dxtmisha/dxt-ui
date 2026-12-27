// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ClockInput } from '../ClockInput'
import type { ClockInputProps } from '../props'

describe('ClockInput (orchestrator)', () => {
  const create = (initial: ClockInputProps = {}) => {
    const props = reactive<ClockInputProps>({ locale: 'en-US', ...initial })
    const scope = effectScope()
    const item = scope.run(() => new ClockInput(
      props,
      { value: undefined } as never,
      new DesignName('d-clock-input')
    ))!

    return { props, item, scope }
  }

  it('should name the group by the mode or the label', () => {
    const { props, item, scope } = create()

    expect(item.aria).toEqual({ 'role': 'group', 'aria-label': 'Enter time' })

    props.mode = 'button'
    expect(item.aria['aria-label']).toBe('Select time')

    props.label = 'Departure'
    expect(item.aria['aria-label']).toBe('Departure')
    scope.stop()
  })

  it('should describe the field and the button of a unit', () => {
    const { item, scope } = create({ value: '10:15', hourFormat: '24', min: '11:00' })
    const [hour] = item.i('display').getSegments()

    expect(item.getAriaField(hour)).toEqual({
      'role': 'spinbutton',
      'aria-label': 'Hour',
      'aria-valuenow': 10,
      'aria-valuemin': 0,
      'aria-valuemax': 23,
      'aria-invalid': 'true'
    })
    expect(item.getAriaButton(hour)).toEqual({
      'aria-pressed': 'true',
      'aria-label': 'Hour: 10'
    })
    expect(item.ariaDecoration).toEqual({ 'aria-hidden': 'true' })
    scope.stop()
  })

  it('should show 12-hour values and seconds', () => {
    const { item, scope } = create({ value: '15:05:09', hourFormat: '12', showSeconds: true })

    expect(item.i('display').getSegments().map(segment => [segment.text, segment.min, segment.max])).toEqual([
      ['03', 1, 12],
      ['05', 0, 59],
      ['09', 0, 59]
    ])
    expect(item.i('state').period).toBe('pm')
    scope.stop()
  })

  it('should take the period of the earliest time while empty', () => {
    const { item, scope } = create({ min: '13:00' })

    expect(item.i('state').period).toBe('pm')
    scope.stop()
  })
})
