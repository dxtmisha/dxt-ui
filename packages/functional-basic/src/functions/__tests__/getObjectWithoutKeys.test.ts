import { describe, expect, expectTypeOf, it } from 'vitest'
import { getObjectWithoutKeys } from '../getObjectWithoutKeys'

describe('getObjectWithoutKeys', () => {
  describe('Standard functional requirements (Happy path)', () => {
    it('should exclude matching keys in both camelCase and kebab-case', () => {
      const attrs: Record<string, unknown> = {
        'input-attrs': { maxlength: 10 },
        'inputAttrs': { placeholder: 'Name' },
        'field-attrs': { class: 'field' },
        'fieldAttrs': { id: 'field-id' },
        'id': 'root-id',
        'class': 'root-class',
        'data-test': 'input'
      }

      expect(getObjectWithoutKeys(attrs, ['inputAttrs', 'fieldAttrs'])).toEqual({
        'id': 'root-id',
        'class': 'root-class',
        'data-test': 'input'
      })

      expect(getObjectWithoutKeys(attrs, ['input-attrs', 'field-attrs'])).toEqual({
        'id': 'root-id',
        'class': 'root-class',
        'data-test': 'input'
      })
    })

    it('should convert snake_case input keys to camelCase and kebab-case when excluding', () => {
      const attrs = {
        'inputAttrs': 2,
        'input-attrs': 3,
        'aria-label': 'Input'
      }

      expect(getObjectWithoutKeys(attrs, ['input_attrs'])).toEqual({
        'aria-label': 'Input'
      })
    })

    it('should support readonly as const keys, duplicate keys, and TypeScript interfaces without index signatures', () => {
      interface InputComponentProps {
        'id': string
        'inputAttrs'?: Record<string, unknown>
        'input-attrs'?: Record<string, unknown>
        'disabled': boolean
      }

      const props: InputComponentProps = {
        'id': 'email',
        'inputAttrs': { maxlength: 50 },
        'input-attrs': { autocomplete: 'email' },
        'disabled': false
      }
      const keys = ['inputAttrs', 'inputAttrs'] as const
      const result = getObjectWithoutKeys(props, keys)

      expectTypeOf(result).toEqualTypeOf<Partial<InputComponentProps>>()
      expect(result).toEqual({ id: 'email', disabled: false })
    })

    it('should copy own properties from a null-prototype object while ignoring inherited properties', () => {
      const nullProtoData = Object.create(null) as Record<string, unknown>
      nullProtoData['input-attrs'] = { hidden: true }
      nullProtoData.visible = 'yes'

      expect(getObjectWithoutKeys(nullProtoData, ['inputAttrs'])).toEqual({
        visible: 'yes'
      })

      const prototypeObject = { inheritedKey: 'fromPrototype' }
      const derivedData = Object.create(prototypeObject) as Record<string, unknown>
      derivedData.ownKey = 'fromOwn'
      derivedData.excludedKey = 'remove'

      expect(getObjectWithoutKeys(derivedData, ['excluded-key'])).toEqual({
        ownKey: 'fromOwn'
      })
    })
  })

  describe('Boundary values, separator-only keys, and falsy property values', () => {
    it('should preserve undefined, null, 0, -0, false, empty string, NaN, and Infinity values for non-excluded keys', () => {
      const data = {
        undefinedValue: undefined,
        nullValue: null,
        zero: 0,
        negativeZero: -0,
        booleanFalse: false,
        emptyString: '',
        notANumber: Number.NaN,
        positiveInfinity: Number.POSITIVE_INFINITY,
        negativeInfinity: Number.NEGATIVE_INFINITY,
        skipMe: 'excluded'
      }

      expect(getObjectWithoutKeys(data, ['skip-me'])).toEqual({
        undefinedValue: undefined,
        nullValue: null,
        zero: 0,
        negativeZero: -0,
        booleanFalse: false,
        emptyString: '',
        notANumber: Number.NaN,
        positiveInfinity: Number.POSITIVE_INFINITY,
        negativeInfinity: Number.NEGATIVE_INFINITY
      })
    })
  })

  describe('Empty, missing keys, and non-plain-object inputs', () => {
    it('should return a shallow clone when keys are empty, omitted, undefined, or null, and coerce numeric keys to string', () => {
      const data = { 123: 'numeric', a: 1, b: 2 }

      expect(getObjectWithoutKeys(data)).toEqual({ 123: 'numeric', a: 1, b: 2 })
      expect(getObjectWithoutKeys(data, undefined)).toEqual({ 123: 'numeric', a: 1, b: 2 })
      expect(getObjectWithoutKeys(data, null)).toEqual({ 123: 'numeric', a: 1, b: 2 })
      expect(getObjectWithoutKeys(data, [])).toEqual({ 123: 'numeric', a: 1, b: 2 })
      expect(getObjectWithoutKeys(data, [123])).toEqual({
        a: 1,
        b: 2
      })
    })

    it('should return an empty object when data is omitted, null, undefined, array, or primitive', () => {
      expect(getObjectWithoutKeys()).toEqual({})
      expect(getObjectWithoutKeys(null, ['a'])).toEqual({})
      expect(getObjectWithoutKeys(undefined, ['a'])).toEqual({})
      // @ts-expect-error testing runtime guard for array input
      expect(getObjectWithoutKeys(['a', 'b'], ['0'])).toEqual({})
      // @ts-expect-error testing runtime guard for numeric primitive
      expect(getObjectWithoutKeys(42, ['a'])).toEqual({})
      // @ts-expect-error testing runtime guard for string primitive
      expect(getObjectWithoutKeys('hello', ['a'])).toEqual({})
      // @ts-expect-error testing runtime guard for boolean primitive
      expect(getObjectWithoutKeys(true, ['a'])).toEqual({})
    })
  })

  describe('Prototype integrity', () => {
    it('should exclude prototype pollution keys (__proto__, constructor, prototype) even when not listed in keys', () => {
      const data = JSON.parse(
        '{"safeKey":"safeValue","input-attrs":{},"__proto__":{"polluted":true},"constructor":"blocked","prototype":"blocked"}'
      ) as Record<string, unknown>

      const result = getObjectWithoutKeys(data, ['inputAttrs'])

      expect(result).toEqual({ safeKey: 'safeValue' })
      expect(Object.getPrototypeOf(result)).toBe(Object.prototype)
      expect(Object.hasOwn(result, '__proto__')).toBe(false)
      expect(Object.hasOwn(result, 'constructor')).toBe(false)
      expect(Object.hasOwn(result, 'prototype')).toBe(false)
      expect('polluted' in result).toBe(false)
    })
  })

  describe('Multilingual and Unicode values', () => {
    it('should preserve Cyrillic, Vietnamese, CJK, and Emoji values on remaining keys', () => {
      const data = {
        'title-ru': 'Иван',
        'title-vi': 'Học tiếng Việt',
        'title-zh': '世界',
        'status-emoji': '🚀',
        'input-attrs': 'excluded'
      }

      expect(getObjectWithoutKeys(data, ['inputAttrs'])).toEqual({
        'title-ru': 'Иван',
        'title-vi': 'Học tiếng Việt',
        'title-zh': '世界',
        'status-emoji': '🚀'
      })
    })
  })

  describe('Immutability and reference isolation', () => {
    it('should return a new object reference, preserve nested references, remain deterministic, and not mutate frozen inputs', () => {
      const nestedObject = { deep: true }
      const nestedArray = [1, 2, 3]
      const data = Object.freeze({
        nestedObject,
        nestedArray,
        'input-attrs': { disabled: true }
      })
      const keys = Object.freeze(['inputAttrs'])
      const firstResult = getObjectWithoutKeys(data, keys)
      const secondResult = getObjectWithoutKeys(data, keys)

      expect(firstResult).not.toBe(data)
      expect(firstResult).not.toBe(secondResult)
      expect(firstResult).toEqual(secondResult)
      expect(firstResult.nestedObject).toBe(nestedObject)
      expect(firstResult.nestedArray).toBe(nestedArray)
      expect(data).toEqual({
        nestedObject,
        nestedArray,
        'input-attrs': { disabled: true }
      })
      expect(keys).toEqual(['inputAttrs'])
    })
  })
})
