// @vitest-environment node
import { describe, expect, expectTypeOf, it } from 'vitest'

import { toNumberOrUndefined } from '../toNumberOrUndefined'

describe('toNumberOrUndefined', () => {
  describe('Standard functional requirements (Numeric & string inputs)', () => {
    it('should preserve finite numbers including 0, negative numbers, and decimals', () => {
      expect(toNumberOrUndefined(0)).toBe(0)
      expect(Object.is(toNumberOrUndefined(-0), 0)).toBe(true)
      expect(toNumberOrUndefined(42)).toBe(42)
      expect(toNumberOrUndefined(-12.5)).toBe(-12.5)
      expect(toNumberOrUndefined(0.001)).toBe(0.001)
      expect(toNumberOrUndefined(Number.MAX_SAFE_INTEGER)).toBe(Number.MAX_SAFE_INTEGER)
      expectTypeOf(toNumberOrUndefined(42)).toEqualTypeOf<number | undefined>()
    })

    it('should parse numeric, signed, zero, decimal, and formatted strings', () => {
      expect(toNumberOrUndefined('0')).toBe(0)
      expect(Object.is(toNumberOrUndefined('-0'), 0)).toBe(true)
      expect(toNumberOrUndefined('0.00')).toBe(0)
      expect(toNumberOrUndefined('$0.00')).toBe(0)
      expect(toNumberOrUndefined('0px')).toBe(0)
      expect(toNumberOrUndefined('15')).toBe(15)
      expect(toNumberOrUndefined('-5.5')).toBe(-5.5)
      expect(toNumberOrUndefined('0,5')).toBe(0.5)
      expect(toNumberOrUndefined('1 000,5')).toBe(1000.5)
      expect(toNumberOrUndefined('1,234.56')).toBe(1234.56)
      expect(toNumberOrUndefined('  100px  ')).toBe(100)
    })

    it('should convert finite bigint values to numbers and reject overflowing bigint', () => {
      expect(toNumberOrUndefined(0n)).toBe(0)
      expect(toNumberOrUndefined(100n)).toBe(100)
      expect(toNumberOrUndefined(-50n)).toBe(-50)
      expect(toNumberOrUndefined(10n ** 400n)).toBeUndefined()
    })
  })

  describe('Boundary values, empty, nullish, malformed, and non-numeric inputs', () => {
    it('should return undefined for omitted, undefined, null, empty, and whitespace-only values', () => {
      expect(toNumberOrUndefined()).toBeUndefined()
      expect(toNumberOrUndefined(undefined)).toBeUndefined()
      expect(toNumberOrUndefined(null)).toBeUndefined()
      expect(toNumberOrUndefined('')).toBeUndefined()
      expect(toNumberOrUndefined('   ')).toBeUndefined()
      expect(toNumberOrUndefined('\t\n\r')).toBeUndefined()
    })

    it('should return undefined for non-finite numbers, malformed/overflowing strings, and non-numeric runtime types', () => {
      expect(toNumberOrUndefined(Number.NaN)).toBeUndefined()
      expect(toNumberOrUndefined(Number.POSITIVE_INFINITY)).toBeUndefined()
      expect(toNumberOrUndefined(Number.NEGATIVE_INFINITY)).toBeUndefined()
      expect(toNumberOrUndefined('9'.repeat(400))).toBeUndefined()
      expect(toNumberOrUndefined('--5')).toBeUndefined()
      expect(toNumberOrUndefined('..5')).toBeUndefined()
      expect(toNumberOrUndefined('+-5')).toBeUndefined()
      expect(toNumberOrUndefined('any')).toBeUndefined()
      expect(toNumberOrUndefined('abc')).toBeUndefined()
      expect(toNumberOrUndefined('---')).toBeUndefined()
      expect(toNumberOrUndefined(true)).toBeUndefined()
      expect(toNumberOrUndefined(false)).toBeUndefined()
      expect(toNumberOrUndefined(Symbol('number'))).toBeUndefined()
      expect(toNumberOrUndefined(() => 42)).toBeUndefined()
      expect(toNumberOrUndefined({})).toBeUndefined()
      expect(toNumberOrUndefined([])).toBeUndefined()
    })
  })
})
