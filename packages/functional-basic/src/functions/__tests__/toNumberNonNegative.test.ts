import { describe, expect, expectTypeOf, it } from 'vitest'
import { toNumberNonNegative } from '../toNumberNonNegative'

describe('toNumberNonNegative', () => {
  describe('Standard functional requirements (Happy path)', () => {
    it('should return finite non-negative numbers and preserve exact return type', () => {
      expect(toNumberNonNegative(15)).toBe(15)
      expect(toNumberNonNegative(150.5)).toBe(150.5)
      expect(toNumberNonNegative('450')).toBe(450)
      expect(toNumberNonNegative('  450  ')).toBe(450)
      expect(toNumberNonNegative('1 234,56')).toBe(1234.56)
      expect(toNumberNonNegative(100n)).toBe(100)

      expectTypeOf(toNumberNonNegative(15)).toEqualTypeOf<number>()
      expectTypeOf(toNumberNonNegative('15', 640)).toEqualTypeOf<number>()
    })
  })

  describe('Boundary values, zero/falsy traps, and negative thresholds', () => {
    it('should preserve numeric 0 and string "0" as valid non-negative values (no falsy zero trap)', () => {
      expect(toNumberNonNegative(0)).toBe(0)
      expect(toNumberNonNegative(0, 640)).toBe(0)
      expect(toNumberNonNegative(-0, 640)).toBe(0)
      expect(toNumberNonNegative('0', 640)).toBe(0)
      expect(toNumberNonNegative(' 0 ', 640)).toBe(0)
      expect(toNumberNonNegative(0n, 640)).toBe(0)
    })

    it('should return defaultValue for negative numbers, NaN, and non-finite values', () => {
      expect(toNumberNonNegative(-1)).toBe(0)
      expect(toNumberNonNegative(-50, 640)).toBe(640)
      expect(toNumberNonNegative(-0.001, 640)).toBe(640)
      expect(toNumberNonNegative('-10', 640)).toBe(640)
      expect(toNumberNonNegative(-5n, 640)).toBe(640)
      expect(toNumberNonNegative(Number.NaN, 640)).toBe(640)
      expect(toNumberNonNegative(Number.POSITIVE_INFINITY, 640)).toBe(640)
      expect(toNumberNonNegative(Number.NEGATIVE_INFINITY, 640)).toBe(640)
      expect(toNumberNonNegative('Infinity', 640)).toBe(640)
    })
  })

  describe('Empty, whitespace-only, nullish, and non-numeric inputs', () => {
    it('should return defaultValue (0 or custom) for empty, nullish, and non-numeric values', () => {
      expect(toNumberNonNegative()).toBe(0)
      expect(toNumberNonNegative(undefined, 640)).toBe(640)
      expect(toNumberNonNegative(null, 640)).toBe(640)
      expect(toNumberNonNegative('', 640)).toBe(640)
      expect(toNumberNonNegative('   ', 640)).toBe(640)
      expect(toNumberNonNegative('\t\n', 640)).toBe(640)
      expect(toNumberNonNegative('invalid', 640)).toBe(640)
      expect(toNumberNonNegative(false, 640)).toBe(640)
      expect(toNumberNonNegative(true, 640)).toBe(640)
      expect(toNumberNonNegative([], 640)).toBe(640)
      expect(toNumberNonNegative({}, 640)).toBe(640)
    })
  })
})
