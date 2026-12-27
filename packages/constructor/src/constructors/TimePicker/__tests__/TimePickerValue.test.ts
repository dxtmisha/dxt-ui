// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'

import { ClockPeriodType } from '../../ClockPeriod/basicTypes'
import { TimePickerValue } from '../TimePickerValue'

describe('TimePickerValue', () => {
  it.each([
    ['09:05', { hour: 9, minute: 5, second: 0 }],
    ['9:05', { hour: 9, minute: 5, second: 0 }],
    ['23:59:58', { hour: 23, minute: 59, second: 58 }],
    ['2026-12-27T07:30:00Z', { hour: 7, minute: 30, second: 0 }],
    ['2026-12-27 18:45', { hour: 18, minute: 45, second: 0 }]
  ])('should parse %s', (value, parts) => {
    expect(TimePickerValue.parse(value)).toEqual(parts)
  })

  it.each([undefined, '', 'abc', '24:00', '10:60', '10:10:60', '1030', 930])('should reject %s', (value) => {
    expect(TimePickerValue.parse(value)).toBeUndefined()
  })

  it('should serialize with and without seconds', () => {
    const parts = { hour: 7, minute: 4, second: 9 }

    expect(TimePickerValue.serialize(parts)).toBe('07:04')
    expect(TimePickerValue.serialize(parts, true)).toBe('07:04:09')
  })

  it.each([
    ['en-US', false, false, /^07:04\sPM$/],
    ['en-US', true, false, /^19:04$/],
    ['ru-RU', true, true, /^19:04:09$/]
  ])('should format the time for %s, 24-hour %s, seconds %s', (locale, is24, withSeconds, expected) => {
    expect(TimePickerValue.format({ hour: 19, minute: 4, second: 9 }, locale, is24, withSeconds)).toMatch(expected)
  })

  it.each([
    [0, 12, ClockPeriodType.am],
    [11, 11, ClockPeriodType.am],
    [12, 12, ClockPeriodType.pm],
    [23, 11, ClockPeriodType.pm]
  ])('should convert the hour %i between the scales', (hour, hour12, period) => {
    expect(TimePickerValue.toHour12(hour)).toBe(hour12)
    expect(TimePickerValue.toPeriod(hour)).toBe(period)
    expect(TimePickerValue.toHour24(hour12, period)).toBe(hour)
  })

  it.each([
    ['12', 'ru-RU', false],
    ['24', 'en-US', true],
    ['auto', 'en-US', false],
    ['auto', 'ru-RU', true]
  ] as const)('should resolve hourFormat %s for %s', (hourFormat, locale, is24) => {
    expect(TimePickerValue.isHour24(hourFormat, locale)).toBe(is24)
  })
})
