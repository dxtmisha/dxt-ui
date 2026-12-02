// @vitest-environment node
import { describe, expect, expectTypeOf, it } from 'vitest'

import { roundDecimal } from '../roundDecimal'

describe('roundDecimal', () => {
  describe('Standard functional requirements (Floating-point precision)', () => {
    it('should eliminate IEEE-754 drift using reference operand precision', () => {
      expect(roundDecimal(0.1 + 0.2, 0.1, 0.2)).toBe(0.3)
      expect(roundDecimal(0.3 - 0.1, 0.3, 0.1)).toBe(0.2)
      expect(roundDecimal(0.1 + 0.05, 0.1, 0.05)).toBe(0.15)
      expect(roundDecimal(1.005 + 0.01, 1.005, 0.01)).toBe(1.015)
      expect(roundDecimal(0.7 + 0.1, 0.7, 0.1)).toBe(0.8)
      expect(roundDecimal(-0.1 - 0.2, -0.1, -0.2)).toBe(-0.3)
      expectTypeOf(roundDecimal(0.1 + 0.2, 0.1, 0.2)).toEqualTypeOf<number>()
    })

    it('should handle scientific notation reference values accurately', () => {
      expect(roundDecimal(1e-7 + 1e-7, 1e-7, 1e-7)).toBe(2e-7)
      expect(roundDecimal(1.5e-8 + 0.5e-8, 1.5e-8, 0.5e-8)).toBe(2e-8)
      expect(roundDecimal(1e21 + 1e20, 1e21, 1e20)).toBe(1.1e21)
      expect(roundDecimal(1e21, 0.1)).toBe(1e21)
    })

    it('should preserve integer calculations and normalize -0 to 0', () => {
      expect(roundDecimal(10 + 5, 10, 5)).toBe(15)
      expect(roundDecimal(Number.MAX_SAFE_INTEGER, 0.1)).toBe(Number.MAX_SAFE_INTEGER)
      expect(Object.is(roundDecimal(-0, 0.1), 0)).toBe(true)
      expect(Object.is(roundDecimal(-0), 0)).toBe(true)
      expect(Object.is(roundDecimal(0.1 - 0.1, 0.1, 0.1), 0)).toBe(true)
    })
  })

  describe('Boundary values, optional references, non-finite inputs, and precision cap', () => {
    it('should return original value when no reference values or only integers/undefined are provided', () => {
      expect(roundDecimal(1.23456)).toBe(1.23456)
      expect(roundDecimal(1.23456, 1, 2)).toBe(1.23456)
      expect(roundDecimal(1.23456, undefined, 0)).toBe(1.23456)
    })

    it('should accept undefined reference operands and ignore non-finite references', () => {
      const optionalMin: number | undefined = undefined
      expect(roundDecimal(0.1 + 0.2, 0.1, optionalMin)).toBe(0.3)
      expect(roundDecimal(0.1 + 0.2, Number.NaN, Number.POSITIVE_INFINITY, undefined, 0.1)).toBe(0.3)
      expect(Number.isNaN(roundDecimal(Number.NaN, 0.1))).toBe(true)
      expect(Number.isNaN(roundDecimal(Number.NaN))).toBe(true)
      expect(roundDecimal(Number.POSITIVE_INFINITY, 0.1)).toBe(Number.POSITIVE_INFINITY)
      expect(roundDecimal(Number.NEGATIVE_INFINITY, 0.1)).toBe(Number.NEGATIVE_INFINITY)
    })

    it('should clamp excessive decimal precision safely and keep determinism with readonly tuples', () => {
      const refs = [1e-25, 0.1] as const
      expect(() => roundDecimal(1e-25, ...refs)).not.toThrow()
      expect(roundDecimal(1e-25, ...refs)).toBe(0)
      expect(roundDecimal(0.1234567890123456, 0.1234567890123456, 0.1)).toBe(0.123456789012346)
    })
  })
})
