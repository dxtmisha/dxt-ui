import { describe, expect, expectTypeOf, it } from 'vitest'
import type { AiCliUsage } from '../../types/aiCliTypes'
import { toAiUsage, toFiniteNumber, type AiUsageInput } from '../toAiUsage'

const EMPTY_USAGE: AiCliUsage = {
  inputTokens: {
    total: undefined,
    noCache: undefined,
    cacheRead: undefined,
    cacheWrite: undefined
  },
  outputTokens: {
    total: undefined,
    text: undefined,
    reasoning: undefined
  }
}

describe('toFiniteNumber', () => {
  describe('Standard functional requirements (Happy path and types)', () => {
    it('returns finite positive integers, decimals, and safe boundary numbers unchanged', () => {
      expect(toFiniteNumber(1)).toBe(1)
      expect(toFiniteNumber(42.5)).toBe(42.5)
      expect(toFiniteNumber(Number.MAX_SAFE_INTEGER)).toBe(Number.MAX_SAFE_INTEGER)
      expect(toFiniteNumber(Number.MIN_SAFE_INTEGER)).toBe(Number.MIN_SAFE_INTEGER)
      expect(toFiniteNumber(Number.EPSILON)).toBe(Number.EPSILON)
    })

    it('infers number | undefined return type with and without arguments', () => {
      const fromValue = toFiniteNumber(128)
      const fromOmitted = toFiniteNumber()

      expectTypeOf(fromValue).toEqualTypeOf<number | undefined>()
      expectTypeOf(fromOmitted).toEqualTypeOf<number | undefined>()
    })
  })

  describe('Boundary values, zero/falsy traps, and numeric extremes', () => {
    it('preserves numeric 0 and negative finite numbers without dropping falsy 0', () => {
      expect(toFiniteNumber(0)).toBe(0)
      expect(toFiniteNumber(-1)).toBe(-1)
      expect(toFiniteNumber(-0.25)).toBe(-0.25)
      expect(toFiniteNumber(-Number.MAX_VALUE)).toBe(-Number.MAX_VALUE)
    })

    it('returns undefined for NaN, Infinity, and -Infinity', () => {
      expect(toFiniteNumber(Number.NaN)).toBeUndefined()
      expect(toFiniteNumber(Number.POSITIVE_INFINITY)).toBeUndefined()
      expect(toFiniteNumber(Number.NEGATIVE_INFINITY)).toBeUndefined()
    })
  })

  describe('Empty, nullish, and non-numeric inputs', () => {
    it.each([
      ['omitted / undefined', undefined],
      ['null', null],
      ['numeric string zero', '0'],
      ['numeric string integer', '42'],
      ['numeric string float', '3.14'],
      ['empty string', ''],
      ['whitespace string', '   '],
      ['boolean true', true],
      ['boolean false', false],
      ['bigint zero', 0n],
      ['bigint positive', 100n],
      ['symbol', Symbol('tokens')],
      ['empty object', {}],
      ['empty array', []],
      ['single-number array', [42]],
      ['function', () => 42],
      ['boxed Number object', Object(42)]
    ])('returns undefined for %s', (_label, candidate) => {
      expect(toFiniteNumber(candidate)).toBeUndefined()
    })

    it('returns undefined when called with no arguments', () => {
      expect(toFiniteNumber()).toBeUndefined()
    })
  })
})

describe('toAiUsage', () => {
  describe('Standard functional requirements (Happy path and types)', () => {
    it('maps all seven AiUsageInput metrics into normalized AiCliUsage structure', () => {
      const result = toAiUsage({
        inputTotal: 1500,
        inputNoCache: 1000,
        inputCacheRead: 300,
        inputCacheWrite: 200,
        outputTotal: 640,
        outputText: 400,
        outputReasoning: 240
      })

      expectTypeOf(result).toEqualTypeOf<AiCliUsage>()
      expect(result).toEqual({
        inputTokens: {
          total: 1500,
          noCache: 1000,
          cacheRead: 300,
          cacheWrite: 200
        },
        outputTokens: {
          total: 640,
          text: 400,
          reasoning: 240
        }
      })
    })

    it('maps partial metrics and leaves omitted keys as undefined', () => {
      const result = toAiUsage({
        inputTotal: 256,
        outputText: 128
      })

      expect(result).toEqual({
        inputTokens: {
          total: 256,
          noCache: undefined,
          cacheRead: undefined,
          cacheWrite: undefined
        },
        outputTokens: {
          total: undefined,
          text: 128,
          reasoning: undefined
        }
      })
    })

    it('accepts readonly as-const AiUsageInput objects and preserves AiCliUsage return type', () => {
      const readonlyMetrics = {
        inputTotal: 120,
        inputNoCache: 100,
        inputCacheRead: 20,
        outputTotal: 80,
        outputText: 60,
        outputReasoning: 20
      } as const

      const result = toAiUsage(readonlyMetrics)

      expectTypeOf(result).toEqualTypeOf<AiCliUsage>()
      expectTypeOf<AiUsageInput>().toMatchTypeOf<{
        inputTotal?: number
        inputNoCache?: number
        inputCacheRead?: number
        inputCacheWrite?: number
        outputTotal?: number
        outputText?: number
        outputReasoning?: number
      }>()
      expect(result).toEqual({
        inputTokens: {
          total: 120,
          noCache: 100,
          cacheRead: 20,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 80,
          text: 60,
          reasoning: 20
        }
      })
    })
  })

  describe('Boundary values, zero/falsy traps, and non-finite metrics', () => {
    it('preserves explicit 0 across all seven token counters', () => {
      const result = toAiUsage({
        inputTotal: 0,
        inputNoCache: 0,
        inputCacheRead: 0,
        inputCacheWrite: 0,
        outputTotal: 0,
        outputText: 0,
        outputReasoning: 0
      })

      expect(result).toEqual({
        inputTokens: {
          total: 0,
          noCache: 0,
          cacheRead: 0,
          cacheWrite: 0
        },
        outputTokens: {
          total: 0,
          text: 0,
          reasoning: 0
        }
      })
    })

    it('preserves negative and floating-point finite metrics when provided', () => {
      const result = toAiUsage({
        inputTotal: -10,
        inputNoCache: 12.5,
        outputTotal: -0.5
      })

      expect(result).toEqual({
        inputTokens: {
          total: -10,
          noCache: 12.5,
          cacheRead: undefined,
          cacheWrite: undefined
        },
        outputTokens: {
          total: -0.5,
          text: undefined,
          reasoning: undefined
        }
      })
    })

    it('normalizes NaN, Infinity, and -Infinity to undefined while keeping valid sibling fields', () => {
      const result = toAiUsage({
        inputTotal: Number.NaN,
        inputNoCache: Number.POSITIVE_INFINITY,
        inputCacheRead: 15,
        inputCacheWrite: Number.NEGATIVE_INFINITY,
        outputTotal: 42,
        outputText: Number.NaN,
        outputReasoning: Number.POSITIVE_INFINITY
      })

      expect(result).toEqual({
        inputTokens: {
          total: undefined,
          noCache: undefined,
          cacheRead: 15,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 42,
          text: undefined,
          reasoning: undefined
        }
      })
    })
  })

  describe('Empty, nullish, and malformed runtime inputs', () => {
    it('returns an all-undefined usage object for omitted, undefined, null, and empty object inputs', () => {
      expect(toAiUsage()).toEqual(EMPTY_USAGE)
      expect(toAiUsage(undefined)).toEqual(EMPTY_USAGE)
      expect(toAiUsage(null)).toEqual(EMPTY_USAGE)
      expect(toAiUsage({})).toEqual(EMPTY_USAGE)
    })

    it('converts runtime non-numeric field values to undefined safely', () => {
      const malformedMetrics = {
        inputTotal: '100',
        inputNoCache: null,
        inputCacheRead: true,
        inputCacheWrite: {},
        outputTotal: [],
        outputText: '0',
        outputReasoning: 50
      } as unknown as AiUsageInput

      expect(toAiUsage(malformedMetrics)).toEqual({
        inputTokens: {
          total: undefined,
          noCache: undefined,
          cacheRead: undefined,
          cacheWrite: undefined
        },
        outputTokens: {
          total: undefined,
          text: undefined,
          reasoning: 50
        }
      })
    })
  })

  describe('Immutability, determinism, and instance isolation', () => {
    it('does not mutate caller-passed frozen input object', () => {
      const input: Readonly<AiUsageInput> = Object.freeze({
        inputTotal: 300,
        outputTotal: 150
      })

      const result = toAiUsage(input)

      expect(input).toEqual({ inputTotal: 300, outputTotal: 150 })
      expect(result.inputTokens.total).toBe(300)
      expect(result.outputTokens.total).toBe(150)
    })

    it('returns fresh independent objects on every invocation', () => {
      const first = toAiUsage()
      const second = toAiUsage()

      expect(first).not.toBe(second)
      expect(first.inputTokens).not.toBe(second.inputTokens)
      expect(first.outputTokens).not.toBe(second.outputTokens)

      first.inputTokens.total = 999
      first.outputTokens.text = 555

      expect(second).toEqual(EMPTY_USAGE)
    })
  })
})
