// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { effectScope, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { TimePicker } from '../TimePicker'
import type { TimePickerProps } from '../props'

class TimePickerInspectable extends TimePicker {
  hasCreated(name: 'actions' | 'bars' | 'clockPeriod'): boolean {
    return this.hasInstance(name)
  }
}

describe('TimePicker unit', () => {
  const create = (props: TimePickerProps, emits = vi.fn()) => {
    const scope = effectScope()
    const item = scope.run(() => new TimePickerInspectable(
      reactive<TimePickerProps>(props),
      { value: undefined } as never,
      new DesignName('d-time-picker'),
      undefined,
      undefined,
      emits
    ))!

    return { item, scope, emits }
  }

  it('should skip optional helpers that are switched off', () => {
    const { item, scope } = create({ hourFormat: '24', showActions: false, barsHide: true })

    item.i('display')
    item.callInstance('actions', actions => actions)
    item.callInstance('bars', bars => bars)
    item.callInstance('clockPeriod', period => period)

    expect(item.hasCreated('actions')).toBe(false)
    expect(item.hasCreated('bars')).toBe(false)
    expect(item.hasCreated('clockPeriod')).toBe(false)
    scope.stop()
  })

  it('should advance through units on dial picks and confirm with autoConfirm', () => {
    const { item, scope, emits } = create({ hourFormat: '24', autoConfirm: true })

    item.onDialInput(16)
    item.onDialPick()
    expect(item.i('state').view).toBe('minute')

    item.onDialInput(40)
    item.onDialPick()
    expect(emits).toHaveBeenCalledWith('confirm', '16:40')
    scope.stop()
  })

  it('should not confirm on the last pick without autoConfirm', () => {
    const { item, scope, emits } = create({ value: '10:00' })

    item.i('state').setView('minute')
    item.onDialPick()

    expect(emits.mock.calls.some(call => call[0] === 'confirm')).toBe(false)
    scope.stop()
  })
})
