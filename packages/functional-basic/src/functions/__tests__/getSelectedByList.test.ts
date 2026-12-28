import { describe, expect, expectTypeOf, it } from 'vitest'

import { getSelectedByList } from '../getSelectedByList'

describe('getSelectedByList', () => {
  it('returns matching scalar value from the allowed list', () => {
    const list = ['email', 'sms'] as const
    const result = getSelectedByList('sms', list)

    expectTypeOf(result).toEqualTypeOf<'email' | 'sms' | undefined>()
    expect(result).toBe('sms')
  })

  it('extracts the first item when an array is passed', () => {
    const list = ['auto', 'light', 'dark'] as const

    expect(getSelectedByList(['dark', 'light'], list)).toBe('dark')
    expect(getSelectedByList([], list)).toBeUndefined()
  })

  it('returns undefined when the value is not in the allowed list or list is empty', () => {
    expect(getSelectedByList('invalid', ['email', 'sms'])).toBeUndefined()
    expect(getSelectedByList(['invalid', 'email'], ['email', 'sms'])).toBeUndefined()
    expect(getSelectedByList(undefined, ['email', 'sms'])).toBeUndefined()
    expect(getSelectedByList(null, ['email', 'sms'])).toBeUndefined()
    expect(getSelectedByList('email', [])).toBeUndefined()
  })

  it('preserves falsy values when present in the allowed list', () => {
    expect(getSelectedByList(0, [0, 1, 2])).toBe(0)
    expect(getSelectedByList(false, [false, true])).toBe(false)
    expect(getSelectedByList('', ['', 'filled'])).toBe('')
  })
})
