// @vitest-environment node
import './testWarnings'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { ImagePositionValue } from '../ImagePositionValue'

describe('ImagePositionValue', () => {
  it.each([undefined, null, '', 'left;inset:0', '10%;\nposition:fixed'])('should use center for %j', (value) => {
    expect(ImagePositionValue.get(value)).toBe('center')
  })

  it.each([
    [0, '0'],
    ['0', '0'],
    [-1.5, '-1.5'],
    ['25%', '25%'],
    ['calc(50% - 1px)', 'calc(50% - 1px)']
  ] as const)('should preserve a single coordinate %j', (value, expected) => {
    expectTypeOf(ImagePositionValue.get(value)).toEqualTypeOf<string>()
    expect(ImagePositionValue.get(value)).toBe(expected)
  })
})
