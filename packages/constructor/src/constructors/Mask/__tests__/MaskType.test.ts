import { describe, it, expect, expectTypeOf, beforeEach } from 'vitest'
import type { GeoDate } from '@dxtmisha/functional'
import { MaskType } from '../MaskType'
import type { MaskTypeItem } from '../basicTypes'
import type { MaskProps } from '../props'

const TIME_TYPES: readonly GeoDate[] = [
  'full',
  'datetime',
  'time',
  'hour-minute',
  'hour',
  'minute',
  'second'
]

const DATE_ONLY_TYPES: readonly GeoDate[] = [
  'date',
  'year',
  'year-month',
  'month',
  'day',
  'day-month'
]

const NUMERIC_TYPES: readonly MaskTypeItem[] = [
  'number',
  'number-format',
  'currency'
]

describe('MaskType', () => {
  let mockProps: MaskProps
  let maskType: MaskType

  beforeEach(() => {
    mockProps = {}
    maskType = new MaskType(mockProps)
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should default to text type when props.type is omitted or undefined', () => {
      expect(maskType.item).toBe('text')
      expect(maskType.isCurrency()).toBe(false)
      expect(maskType.isCurrencyOrNumber()).toBe(false)
      expect(maskType.isDate()).toBe(false)
      expect(maskType.isNumber()).toBe(false)
      expect(maskType.isNumberFormat()).toBe(false)
      expect(maskType.isTime()).toBe(false)
      expect(maskType.getByDate()).toBe('date')

      mockProps.type = undefined
      expect(maskType.item).toBe('text')
    })

    it('should preserve exact return types across public API', () => {
      expectTypeOf(maskType.item).toEqualTypeOf<MaskTypeItem>()
      expectTypeOf(maskType.isCurrency()).toEqualTypeOf<boolean>()
      expectTypeOf(maskType.isCurrencyOrNumber()).toEqualTypeOf<boolean>()
      expectTypeOf(maskType.isDate()).toEqualTypeOf<boolean>()
      expectTypeOf(maskType.isNumber()).toEqualTypeOf<boolean>()
      expectTypeOf(maskType.isNumberFormat()).toEqualTypeOf<boolean>()
      expectTypeOf(maskType.isTime()).toEqualTypeOf<boolean>()
      expectTypeOf(maskType.getByDate()).toEqualTypeOf<GeoDate>()
    })

    it('should detect number, number-format, and currency types accurately', () => {
      mockProps.type = 'number'
      expect(maskType.item).toBe('number')
      expect(maskType.isNumber()).toBe(true)
      expect(maskType.isNumberFormat()).toBe(false)
      expect(maskType.isCurrency()).toBe(false)
      expect(maskType.isCurrencyOrNumber()).toBe(true)
      expect(maskType.isDate()).toBe(false)
      expect(maskType.isTime()).toBe(false)

      mockProps.type = 'number-format'
      expect(maskType.item).toBe('number-format')
      expect(maskType.isNumber()).toBe(false)
      expect(maskType.isNumberFormat()).toBe(true)
      expect(maskType.isCurrency()).toBe(false)
      expect(maskType.isCurrencyOrNumber()).toBe(true)
      expect(maskType.isDate()).toBe(false)
      expect(maskType.isTime()).toBe(false)

      mockProps.type = 'currency'
      expect(maskType.item).toBe('currency')
      expect(maskType.isNumber()).toBe(false)
      expect(maskType.isNumberFormat()).toBe(false)
      expect(maskType.isCurrency()).toBe(true)
      expect(maskType.isCurrencyOrNumber()).toBe(true)
      expect(maskType.isDate()).toBe(false)
      expect(maskType.isTime()).toBe(false)
    })
  })

  describe('Union exhaustiveness across all GeoDate and MaskTypeItem variants', () => {
    it.each(TIME_TYPES)('should classify time variant "%s" as both time and date and return itself via getByDate()', (typeVariant) => {
      mockProps.type = typeVariant

      expect(maskType.item).toBe(typeVariant)
      expect(maskType.isTime()).toBe(true)
      expect(maskType.isDate()).toBe(true)
      expect(maskType.isCurrencyOrNumber()).toBe(false)
      expect(maskType.getByDate()).toBe(typeVariant)
    })

    it.each(DATE_ONLY_TYPES)('should classify date-only variant "%s" as date, not time, and return itself via getByDate()', (typeVariant) => {
      mockProps.type = typeVariant

      expect(maskType.item).toBe(typeVariant)
      expect(maskType.isDate()).toBe(true)
      expect(maskType.isTime()).toBe(false)
      expect(maskType.isCurrencyOrNumber()).toBe(false)
      expect(maskType.getByDate()).toBe(typeVariant)
    })

    it.each<MaskTypeItem>(['text', ...NUMERIC_TYPES])('should fall back to "date" in getByDate() for non-date variant "%s"', (typeVariant) => {
      mockProps.type = typeVariant

      expect(maskType.isDate()).toBe(false)
      expect(maskType.isTime()).toBe(false)
      expect(maskType.getByDate()).toBe('date')
    })
  })

  describe('Dynamic transitions and instance isolation', () => {
    it('should reflect live props.type transitions dynamically', () => {
      expect(maskType.item).toBe('text')

      mockProps.type = 'currency'
      expect(maskType.isCurrency()).toBe(true)
      expect(maskType.isDate()).toBe(false)

      mockProps.type = 'datetime'
      expect(maskType.isCurrency()).toBe(false)
      expect(maskType.isTime()).toBe(true)
      expect(maskType.getByDate()).toBe('datetime')

      mockProps.type = undefined
      expect(maskType.item).toBe('text')
      expect(maskType.isDate()).toBe(false)
      expect(maskType.getByDate()).toBe('date')
    })

    it('should maintain independent state across separate MaskType instances', () => {
      const currencyType = new MaskType({ type: 'currency' })
      const timeType = new MaskType({ type: 'hour-minute' })

      expect(currencyType.isCurrency()).toBe(true)
      expect(currencyType.isTime()).toBe(false)

      expect(timeType.isCurrency()).toBe(false)
      expect(timeType.isTime()).toBe(true)
      expect(timeType.getByDate()).toBe('hour-minute')
    })
  })
})
