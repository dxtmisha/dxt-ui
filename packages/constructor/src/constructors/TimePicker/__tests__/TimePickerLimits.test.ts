// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'

import { TimePickerLimits } from '../TimePickerLimits'

const time = (hour: number, minute = 0, second = 0) => ({ hour, minute, second })

describe('TimePickerLimits', () => {
  it('should allow everything without restrictions', () => {
    const limits = new TimePickerLimits({})

    expect(limits.isDisabled(time(0))).toBe(false)
    expect(limits.isDisabled(time(23, 59))).toBe(false)
  })

  it('should include both bounds', () => {
    const limits = new TimePickerLimits({ min: '09:30', max: '18:00' })

    expect(limits.isDisabled(time(9, 29))).toBe(true)
    expect(limits.isDisabled(time(9, 30))).toBe(false)
    expect(limits.isDisabled(time(18, 0))).toBe(false)
    expect(limits.isDisabled(time(18, 1))).toBe(true)
    expect(limits.isDisabledHour(8)).toBe(true)
    expect(limits.isDisabledHour(9)).toBe(false)
    expect(limits.isDisabledMinute(9, 0)).toBe(true)
    expect(limits.isDisabledMinute(10, 0)).toBe(false)
  })

  it('should pass midnight when min is later than max', () => {
    const limits = new TimePickerLimits({ min: '22:00', max: '02:00' })

    expect(limits.isDisabled(time(23))).toBe(false)
    expect(limits.isDisabled(time(1))).toBe(false)
    expect(limits.isDisabled(time(12))).toBe(true)
  })

  it('should allow only multiples of minuteStep', () => {
    const limits = new TimePickerLimits({ minuteStep: '15' })

    expect(limits.isDisabled(time(10, 15))).toBe(false)
    expect(limits.isDisabled(time(10, 20))).toBe(true)
    expect(limits.isDisabledMinute(10, 20)).toBe(true)
  })

  it.each([0, -5, 'abc'])('should treat minuteStep %s as 1', (minuteStep) => {
    expect(new TimePickerLimits({ minuteStep }).step).toBe(1)
  })

  it.each([
    [time(8), time(9, 30)],
    [time(20), time(18)],
    [time(12, 7), time(12)]
  ])('should clamp %o to the closest allowed time', (value, expected) => {
    const limits = new TimePickerLimits({ min: '09:30', max: '18:00', minuteStep: 15 })

    expect(limits.clamp(value)).toEqual(expected)
  })

  it('should respect seconds of the bounds with showSeconds', () => {
    const limits = new TimePickerLimits({ min: '10:00:30', max: '10:01:10', showSeconds: true })

    expect(limits.isDisabledSecond(time(10, 0, 29))).toBe(true)
    expect(limits.isDisabledSecond(time(10, 0, 30))).toBe(false)
    expect(limits.clamp(time(10, 1, 40))).toEqual(time(10, 1, 10))
  })
})
