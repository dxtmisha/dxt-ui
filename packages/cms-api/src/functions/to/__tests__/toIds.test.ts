import { describe, expect, expectTypeOf, it } from 'vitest'
import { toIds } from '../toIds'

describe('toIds', () => {
  describe('Standard functional requirements (Filtering, deduplication & immutability)', () => {
    it('deduplicates positive safe integers in first-seen order without mutating frozen caller arrays', () => {
      const input = Object.freeze([3, 1, 3, -5, 2, 1, 0, 2.5, Number.MAX_SAFE_INTEGER])

      const result = toIds(input)
      expectTypeOf(result).toEqualTypeOf<number[]>()
      expect(result).toEqual([3, 1, 2, Number.MAX_SAFE_INTEGER])
      expect(input).toEqual([3, 1, 3, -5, 2, 1, 0, 2.5, Number.MAX_SAFE_INTEGER])
    })
  })

  describe('Boundary values, nullish, sparse arrays & invalid inputs', () => {
    it('returns empty array for missing, empty, or non-array runtime inputs', () => {
      expect(toIds()).toEqual([])
      expect(toIds(undefined)).toEqual([])
      expect(toIds([])).toEqual([])
      expect(toIds(null as unknown as readonly unknown[])).toEqual([])
      expect(toIds(123 as unknown as readonly unknown[])).toEqual([])
    })

    it('filters out zero, negative, fractional, non-finite, unsafe integers, booleans, strings, and sparse holes', () => {
      const sparseInput: unknown[] = [10]
      sparseInput[2] = 20

      expect(toIds([
        ...sparseInput,
        10,
        0,
        -0,
        -1,
        1.5,
        Number.NaN,
        Number.POSITIVE_INFINITY,
        Number.NEGATIVE_INFINITY,
        Number.MAX_SAFE_INTEGER + 1,
        '2',
        false,
        true,
        null,
        undefined,
        {}
      ])).toEqual([10, 20])
    })
  })
})
