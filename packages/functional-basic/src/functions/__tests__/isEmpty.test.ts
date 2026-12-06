import { describe, expect, expectTypeOf, it } from 'vitest'

import { isEmpty } from '../isEmpty'

describe('isEmpty', () => {
  describe('Standard functional requirements (Nullish & empty string values)', () => {
    it('should return true for null, undefined, void 0, omitted argument, and empty string', () => {
      expect(isEmpty()).toBe(true)
      expect(isEmpty(null)).toBe(true)
      expect(isEmpty(undefined)).toBe(true)
      expect(isEmpty(void 0)).toBe(true)
      expect(isEmpty('')).toBe(true)
    })
  })

  describe('Non-empty primitives, Unicode, and binary/object instances', () => {
    it('should return false for whitespace strings, zero, false, NaN, symbols, and Unicode strings', () => {
      expect(isEmpty(' ')).toBe(false)
      expect(isEmpty('\t\n')).toBe(false)
      expect(isEmpty('0')).toBe(false)
      expect(isEmpty('null')).toBe(false)
      expect(isEmpty('undefined')).toBe(false)
      expect(isEmpty('Привет Мир')).toBe(false)
      expect(isEmpty('tiếng Việt')).toBe(false)
      expect(isEmpty('🚀')).toBe(false)
      expect(isEmpty(0)).toBe(false)
      expect(isEmpty(-0)).toBe(false)
      expect(isEmpty(0n)).toBe(false)
      expect(isEmpty(Number.NaN)).toBe(false)
      expect(isEmpty(false)).toBe(false)
      expect(isEmpty(Symbol('empty'))).toBe(false)
    })

    it('should return false for objects, arrays, functions, Date, RegExp, Map, Set, Blob, and ArrayBuffer', () => {
      expect(isEmpty({})).toBe(false)
      expect(isEmpty(Object.create(null))).toBe(false)
      expect(isEmpty([])).toBe(false)
      expect(isEmpty(() => null)).toBe(false)
      expect(isEmpty(new Date())).toBe(false)
      expect(isEmpty(/regex/)).toBe(false)
      expect(isEmpty(new Map())).toBe(false)
      expect(isEmpty(new Set())).toBe(false)
      expect(isEmpty(new Blob(['data']))).toBe(false)
      expect(isEmpty(new ArrayBuffer(8))).toBe(false)
      expect(isEmpty(new Uint8Array(0))).toBe(false)
    })
  })

  describe('TypeScript type narrowing verification', () => {
    it('should narrow unknown values to null, undefined, or empty string', () => {
      const value = ((): unknown => '')()

      if (isEmpty(value)) {
        expectTypeOf(value).toEqualTypeOf<null | undefined | ''>()
        expect(value).toBe('')
      } else {
        expect.unreachable('Expected an empty value')
      }
    })

    it('should narrow union and binary types correctly in conditional branches', () => {
      const textValue = ((): string | null | undefined => 'sample')()

      if (isEmpty(textValue)) {
        expectTypeOf(textValue).toEqualTypeOf<null | undefined | ''>()
      } else {
        expectTypeOf(textValue).toEqualTypeOf<string>()
      }

      const roleValue = ((): 'admin' | '' | undefined => 'admin')()

      if (isEmpty(roleValue)) {
        expectTypeOf(roleValue).toEqualTypeOf<'' | undefined>()
      } else {
        expectTypeOf(roleValue).toEqualTypeOf<'admin'>()
      }

      const binaryValue = ((): Blob | null | undefined => new Blob(['a']))()

      if (isEmpty(binaryValue)) {
        expectTypeOf(binaryValue).toEqualTypeOf<null | undefined>()
      } else {
        expectTypeOf(binaryValue).toEqualTypeOf<Blob>()
      }
    })
  })
})
