// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'

import { ModelValueInclude } from '../../../classes/ModelValueInclude'
import type { ClockInputInclude } from '../../ClockInput/ClockInputInclude'
import { ClockPeriodType } from '../../ClockPeriod/basicTypes'
import { TimePickerLimits } from '../TimePickerLimits'
import { TimePickerState } from '../TimePickerState'
import type { TimePickerProps } from '../props'

describe('TimePickerState', () => {
  let scope: ReturnType<typeof effectScope> | undefined

  afterEach(() => scope?.stop())

  const create = (initial: TimePickerProps = {}) => {
    const props = reactive<TimePickerProps>({ ...initial })
    const emits = vi.fn()
    const reset = vi.fn()
    const clockInput = { expose: { reset } } as unknown as ClockInputInclude
    scope = effectScope()

    const { state, model } = scope.run(() => {
      const model = new ModelValueInclude<string>('value', emits, undefined, ref(props.value))
      const limits = new TimePickerLimits(props)
      const state = new TimePickerState(props, () => clockInput, () => limits, () => model, emits)

      return { state, model }
    })!

    const getEvents = (name: string) => emits.mock.calls.filter(call => call[0] === name)

    return { props, state, model, emits, reset, getEvents }
  }

  it('should start empty without a value, so nothing can be confirmed', () => {
    const { state, getEvents } = create()

    expect(state.value).toBeUndefined()
    expect(state.isValid()).toBe(false)

    state.confirm()

    expect(getEvents('confirm')).toHaveLength(0)
  })

  it('should build the value from dial picks and emit input', () => {
    const { state, getEvents } = create()

    state.setDialValue(14, true)
    state.setView('minute')
    state.setDialValue(30, true)

    expect(state.value).toBe('14:30')
    expect(getEvents('input').map(call => call[2])).toEqual(['14:00', '14:30'])
  })

  it('should keep the period for 12-hour dial values and switch it', () => {
    const { state } = create({ value: '15:20' })

    state.setDialValue(12, false)
    expect(state.value).toBe('12:20')

    state.setPeriod(ClockPeriodType.am)
    expect(state.value).toBe('00:20')
  })

  it('should remember a period chosen before the hour', () => {
    const { state } = create()

    state.setPeriod(ClockPeriodType.pm)
    state.setDialValue(3, false)

    expect(state.value).toBe('15:00')
  })

  it('should clamp a dial pick to the allowed range', () => {
    const { state } = create({ min: '09:30' })

    state.setDialValue(9, true)

    expect(state.value).toBe('09:30')
  })

  it('should not clamp typed values but mark them invalid', () => {
    const { state } = create({ value: '12:00', min: '09:30' })

    state.applyInput({ hour: 8, minute: 0 })

    expect(state.value).toBe('08:00')
    expect(state.isValid()).toBe(false)
  })

  it('should block confirmation while the typed text is incorrect', () => {
    const { state } = create({ value: '12:00' })

    state.setTextCorrect(false)
    expect(state.isValid()).toBe(false)

    state.setTextCorrect(true)
    expect(state.isValid()).toBe(true)
  })

  it('should take the typed units and emit input only when the value changes', () => {
    const { state, getEvents } = create()

    state.applyInput({ minute: 30, value: undefined })
    expect(state.value).toBeUndefined()
    expect(getEvents('input')).toHaveLength(0)

    state.applyInput({ hour: 8, minute: 30, value: '08:30' })
    expect(state.value).toBe('08:30')
    expect(getEvents('input').map(call => call[2])).toEqual(['08:30'])
  })

  it('should drop the typed text on cancel', () => {
    const { state, reset } = create({ value: '12:00' })

    state.setTextCorrect(false)
    state.cancel()

    expect(reset).toHaveBeenCalledTimes(1)
    expect(state.isValid()).toBe(true)
  })

  it('should commit on confirm and restore the committed value on cancel', () => {
    const { state, model, getEvents } = create({ value: '10:00' })

    state.setDialValue(11, true)
    state.confirm()
    expect(model.get()).toBe('11:00')
    expect(getEvents('change')[0]?.[2]).toBe('11:00')
    expect(getEvents('confirm')[0]?.[1]).toBe('11:00')

    state.setDialValue(12, true)
    state.cancel()
    expect(state.value).toBe('11:00')
    expect(getEvents('cancel')).toHaveLength(1)
  })

  it.each(['disabled', 'readonly'] as const)('should not be editable when %s', (flag) => {
    const { state, getEvents } = create({ value: '10:00', [flag]: true })

    state.setDialValue(11, true)
    state.applyInput({ hour: 11, minute: 0 })
    state.setPeriod(ClockPeriodType.pm)
    state.confirm()

    expect(state.value).toBe('10:00')
    expect(getEvents('input')).toHaveLength(0)
    expect(getEvents('confirm')).toHaveLength(0)
  })

  it('should walk hour, minute and second only with showSeconds', () => {
    const { state, props, getEvents } = create()

    expect(state.nextView()).toBe(true)
    expect(state.view).toBe('minute')
    expect(state.nextView()).toBe(false)

    props.showSeconds = true
    expect(state.nextView()).toBe(true)
    expect(state.view).toBe('second')
    expect(getEvents('viewChange').map(call => call[1])).toEqual(['minute', 'second'])
  })

  it('should not switch to input mode when allowInput is false', () => {
    const { state, getEvents } = create({ allowInput: false })

    state.toggleMode()

    expect(state.mode).toBe('dial')
    expect(getEvents('modeChange')).toHaveLength(0)
  })
})
