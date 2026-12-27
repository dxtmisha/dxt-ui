// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { effectScope } from 'vue'

import { InputTimeValueInclude } from '../InputTimeValueInclude'

describe('InputTimeValueInclude', () => {
  it.each([
    ['9:30', ['09:30']],
    ['2026-12-27T12:15:00', ['12:15']],
    ['12:15:30', ['12:15:30']],
    ['abc', ['abc']]
  ])('should pass %s to validation as %o', (value, expected) => {
    const scope = effectScope()
    const item = scope.run(() => new InputTimeValueInclude({ value }))!

    expect(item.getToArray()).toEqual(expected)
    expect(item.item.value).toBe(value)
    scope.stop()
  })
})
