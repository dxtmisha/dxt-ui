import './testWarnings'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ServerStorage } from '@dxtmisha/functional'
import { MaskFormat } from '../MaskFormat'
import type { MaskType } from '../MaskType'
import type { MaskRubberItem } from '../MaskRubberItem'
import type { MaskSpecialList, MaskSpecialProp } from '../basicTypes'
import type { MaskProps } from '../props'
import type { FieldMaskItem, FieldMasks } from '../../../types/fieldTypes'

/**
 * Helper for creating strictly typed FieldMasks test fixtures.
 *
 * Вспомогательная функция для создания строго типизированных фикстур FieldMasks.
 * @param values group values map / карта значений групп
 * @returns typed FieldMasks object / типизированный объект FieldMasks
 */
function createMaskGroups(values: Record<string, string>): FieldMasks {
  const result: FieldMasks = {}

  for (const [groupName, groupValue] of Object.entries(values)) {
    const item: FieldMaskItem = {
      group: groupName,
      value: groupValue,
      maxLength: groupValue.length,
      full: true,
      end: false,
      chars: groupValue.split('')
    }

    result[groupName] = item
  }

  return result
}

describe('MaskFormat', () => {
  let mockProps: MaskProps
  let mockType: MaskType
  let mockRubberItem: MaskRubberItem
  let maskFormat: MaskFormat

  beforeEach(() => {
    ServerStorage.reset()
    const request: Record<string, unknown> = {}
    ServerStorage.init(() => request)

    mockProps = {
      fraction: 2,
      currency: 'USD',
      language: 'en-US'
    }

    mockType = {
      isNumber: vi.fn().mockReturnValue(false),
      isNumberFormat: vi.fn().mockReturnValue(false),
      isCurrency: vi.fn().mockReturnValue(false)
    } as unknown as MaskType

    mockRubberItem = {
      is: vi.fn().mockReturnValue(false),
      getByIndex: vi.fn().mockReturnValue(0)
    } as unknown as MaskRubberItem

    maskFormat = new MaskFormat(mockProps, () => mockRubberItem, () => mockType)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    ServerStorage.reset()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should preserve exact return types across public API', () => {
      expectTypeOf(maskFormat.special).toEqualTypeOf<MaskSpecialProp>()
      expectTypeOf(maskFormat.fraction).toEqualTypeOf<number>()
      expectTypeOf(maskFormat.mask).toEqualTypeOf<string[]>()
      expectTypeOf(maskFormat.rubber).toEqualTypeOf<MaskSpecialList>()
      expectTypeOf(maskFormat.view).toEqualTypeOf<string>()
      expectTypeOf(maskFormat.isFractionRubber()).toEqualTypeOf<boolean>()
      expectTypeOf(maskFormat.getCurrency()).toEqualTypeOf<string>()
      expectTypeOf(maskFormat.getDecimal()).toEqualTypeOf<string[]>()
      expectTypeOf(maskFormat.getNumber()).toEqualTypeOf<string>()
      expectTypeOf(maskFormat.getNumberFormat()).toEqualTypeOf<string>()
      expectTypeOf(maskFormat.getSpecial()).toEqualTypeOf<string[]>()
      expectTypeOf(maskFormat.getValueStandard({})).toEqualTypeOf<string>()
    })

    it('should provide special groups configuration and keys', () => {
      const specialList = maskFormat.special as MaskSpecialList
      expect(specialList.n).toEqual({})
      expect(specialList.f?.defaultValue).toBe('0')
      expect(maskFormat.getSpecial()).toEqual(['n', 'f'])
    })

    it('should return appropriate view symbol for number vs formatted/currency types', () => {
      expect(maskFormat.view).toBe('0')

      vi.mocked(mockType.isNumber).mockReturnValue(true)
      expect(maskFormat.view).toBe(String.fromCharCode(8288))
    })

    it('should provide rubber group instructions matching locale decimals and fraction mode', () => {
      mockProps.language = 'ru-RU'
      mockProps.fraction = true

      expect(maskFormat.rubber).toEqual({
        n: {
          rubber: true,
          transitionChar: [',', '.'],
          maxLength: 10
        },
        f: {
          rubber: true,
          maxLength: 4
        }
      })
    })

    it('should return deduplicated decimal delimiters per locale', () => {
      mockProps.language = 'en-US'
      expect(maskFormat.getDecimal()).toEqual(['.'])

      mockProps.language = 'ru-RU'
      expect(maskFormat.getDecimal()).toEqual([',', '.'])
    })

    it('should generate masks for number, number-format, currency, and currencyHide', () => {
      vi.mocked(mockRubberItem.getByIndex).mockImplementation((group: string) => (group === 'n' ? 3 : 0))

      vi.mocked(mockType.isNumber).mockReturnValue(true)
      expect(maskFormat.mask.join('')).toBe('nnnn.ff')

      vi.mocked(mockType.isNumber).mockReturnValue(false)
      vi.mocked(mockType.isNumberFormat).mockReturnValue(true)
      expect(maskFormat.mask.join('')).toBe('n,nnn.ff')

      vi.mocked(mockType.isNumberFormat).mockReturnValue(false)
      vi.mocked(mockType.isCurrency).mockReturnValue(true)
      expect(maskFormat.mask.join('')).toContain('$')
      expect(maskFormat.mask.join('')).toContain('n,nnn.ff')

      mockProps.currencyHide = true
      expect(maskFormat.mask.join('')).not.toContain('$')
      expect(maskFormat.mask.join('')).toContain('n,nnn.ff')
    })

    it.each([
      { language: 'en-US', integerIndex: 9, fraction: 6, negative: false, expected: 'n,nnn,nnn,nnn.ffffff' },
      { language: 'en-US', integerIndex: 6, fraction: 9, negative: false, expected: 'n,nnn,nnn.fffffffff' },
      { language: 'en-US', integerIndex: 8, fraction: 9, negative: false, expected: 'nnn,nnn,nnn.fffffffff' },
      { language: 'en-US', integerIndex: 0, fraction: 10, negative: false, expected: 'n.ffffffffff' },
      { language: 'en-US', integerIndex: 9, fraction: 6, negative: true, expected: '-n,nnn,nnn,nnn.ffffff' },
      { language: 'en-US', integerIndex: 3, fraction: 0, negative: false, expected: 'n,nnn' },
      { language: 'ru-RU', integerIndex: 9, fraction: 6, negative: false, expected: 'n\u00A0nnn\u00A0nnn\u00A0nnn,ffffff' }
    ])(
      'should preserve exact n/f slots without IEEE 754 rounding or 9-digit truncation ($language, n=$integerIndex, f=$fraction, negative=$negative)',
      ({ language, integerIndex, fraction, negative, expected }) => {
        mockProps.language = language
        mockProps.fraction = fraction
        maskFormat.setNegative(negative)
        vi.mocked(mockType.isNumberFormat).mockReturnValue(true)
        vi.mocked(mockRubberItem.getByIndex).mockImplementation((group: string) => (group === 'n' ? integerIndex : 0))

        expect(maskFormat.mask.join('')).toBe(expected)
      }
    )

    it('should format standardized numeric values via getValueStandard()', () => {
      const masks = createMaskGroups({ n: '100', f: '50' })
      expect(maskFormat.getValueStandard(masks)).toBe('100.50')

      expect(maskFormat.getValueStandard(createMaskGroups({ n: '0', f: '0' }))).toBe('0')
      expect(maskFormat.getValueStandard({})).toBe('0')

      vi.mocked(mockType.isNumber).mockReturnValue(true)
      expect(maskFormat.getValueStandard(masks)).toBe('100.50')

      mockProps.fraction = undefined
      expect(maskFormat.getValueStandard(masks)).toBe('100')
      expect(maskFormat.getValueStandard({})).toBe('')

      maskFormat.setNegative(true)
      expect(maskFormat.isNegative()).toBe(true)
      expect(maskFormat.getValueStandard(masks)).toBe('-100')
      expect(maskFormat.getNumber()).toBe('-9')

      mockProps.fraction = 2
      expect(maskFormat.getValueStandard(masks)).toBe('-100.50')
      expect(maskFormat.getValueStandard({})).toBe('')

      vi.mocked(mockType.isNumber).mockReturnValue(false)
      expect(maskFormat.getValueStandard(createMaskGroups({ n: '0', f: '0' }))).toBe('-0')

      maskFormat.toggleNegative()
      expect(maskFormat.isNegative()).toBe(false)
      maskFormat.toggleNegative()
      expect(maskFormat.isNegative()).toBe(true)
      maskFormat.resetNegative()
      expect(maskFormat.isNegative()).toBe(false)
    })

    it('should return integer standardized values without .0 when fraction is 0 (number-format and zero-decimal currencies)', () => {
      vi.mocked(mockType.isNumberFormat).mockReturnValue(true)
      mockProps.fraction = 0

      expect(maskFormat.getValueStandard(createMaskGroups({ n: '42' }))).toBe('42')
      expect(maskFormat.getValueStandard({})).toBe('0')

      maskFormat.setNegative(true)
      expect(maskFormat.getValueStandard(createMaskGroups({ n: '42' }))).toBe('-42')
      expect(maskFormat.getValueStandard({})).toBe('-0')
      maskFormat.resetNegative()

      vi.mocked(mockType.isNumberFormat).mockReturnValue(false)
      vi.mocked(mockType.isCurrency).mockReturnValue(true)

      mockProps.language = 'vi-VN'
      mockProps.currency = 'VND'
      expect(maskFormat.getValueStandard(createMaskGroups({ n: '50000' }))).toBe('50000')
      expect(maskFormat.getCurrency()).toContain('9')

      mockProps.currencyHide = true
      expect(maskFormat.getCurrency()).toBe('9')
      mockProps.currencyHide = false

      mockProps.language = 'ja-JP'
      mockProps.currency = 'JPY'
      maskFormat.setNegative(true)
      expect(maskFormat.getValueStandard(createMaskGroups({ n: '1500' }))).toBe('-1500')
      expect(maskFormat.getValueStandard(createMaskGroups({ n: '0' }))).toBe('-0')
    })
  })

  describe('Fraction parsing, rubber behavior, and crash resilience', () => {
    it('should resolve valid numeric, string, boolean, and currency fraction configurations', () => {
      expect(maskFormat.fraction).toBe(2)

      mockProps.fraction = 0
      expect(maskFormat.fraction).toBe(0)

      mockProps.fraction = 2.9
      expect(maskFormat.fraction).toBe(2)

      mockProps.fraction = '3'
      expect(maskFormat.fraction).toBe(3)

      mockProps.fraction = ' 4 '
      expect(maskFormat.fraction).toBe(4)

      mockProps.fraction = true
      expect(maskFormat.isFractionRubber()).toBe(true)
      expect(maskFormat.fraction).toBe(1)

      vi.mocked(mockRubberItem.is).mockReturnValue(true)
      vi.mocked(mockRubberItem.getByIndex).mockImplementation((group: string) => (group === 'f' ? 2 : 0))
      expect(maskFormat.fraction).toBe(3)

      vi.mocked(mockType.isCurrency).mockReturnValue(true)
      expect(maskFormat.fraction).toBe(2)
      expect(maskFormat.isFractionRubber()).toBe(false)
    })

    it.each([
      { language: 'vi-VN', currency: 'VND', expectedFraction: 0, expectedMask: 'n\u00A0₫' },
      { language: 'ja-JP', currency: 'JPY', expectedFraction: 0, expectedMask: '￥n' },
      { language: 'en-US', currency: 'JPY', expectedFraction: 0, expectedMask: '¥n' },
      { language: 'en-US', currency: 'BHD', expectedFraction: 3, expectedMask: 'BHD\u00A0n.fff' },
      { language: 'en-US', currency: 'KWD', expectedFraction: 3, expectedMask: 'KWD\u00A0n.fff' },
      { language: 'en-US', currency: 'USD', expectedFraction: 2, expectedMask: '$n.ff' },
      { language: 'ru-RU', currency: 'RUB', expectedFraction: 2, expectedMask: 'n,ff\u00A0₽' }
    ])(
      'should resolve ISO 4217 currency fraction digits and editable mask slots ($language, $currency)',
      ({ language, currency, expectedFraction, expectedMask }) => {
        mockProps.language = language
        mockProps.currency = currency
        vi.mocked(mockType.isCurrency).mockReturnValue(true)

        expect(maskFormat.fraction).toBe(expectedFraction)
        expect(maskFormat.mask.join('')).toBe(expectedMask)
      }
    )

    it('should fall back to 2 fraction digits when currency is missing or invalid', () => {
      vi.mocked(mockType.isCurrency).mockReturnValue(true)

      mockProps.currency = undefined
      expect(maskFormat.fraction).toBe(2)

      mockProps.currency = 'INVALID'
      expect(() => maskFormat.fraction).not.toThrow()
      expect(maskFormat.fraction).toBe(2)
    })

    it.each([
      { language: 'ar-EG', type: 'number-format', currency: undefined, integerIndex: 3, fraction: 2, expected: 'n٬nnn٫ff' },
      { language: 'fa-IR', type: 'number-format', currency: undefined, integerIndex: 3, fraction: 2, expected: 'n٬nnn٫ff' },
      { language: 'bn-BD', type: 'number-format', currency: undefined, integerIndex: 3, fraction: 2, expected: 'n,nnn.ff' },
      { language: 'ar-EG', type: 'currency', currency: 'EGP', integerIndex: 0, fraction: 2, expected: '\u200Fn٫ff\u00A0ج.م.\u200F' },
      { language: 'fa-IR', type: 'currency', currency: 'IRR', integerIndex: 0, fraction: 0, expected: '\u200Eریال\u00A0n' },
      { language: 'bn-BD', type: 'currency', currency: 'BDT', integerIndex: 0, fraction: 2, expected: 'n.ff৳' }
    ])(
      'should produce editable n/f slots for non-Latin numbering systems ($language, $type, $currency)',
      ({ language, type, currency, integerIndex, fraction, expected }) => {
        mockProps.language = language
        mockProps.currency = currency
        mockProps.fraction = fraction
        vi.mocked(mockType.isNumberFormat).mockReturnValue(type === 'number-format')
        vi.mocked(mockType.isCurrency).mockReturnValue(type === 'currency')
        vi.mocked(mockRubberItem.getByIndex).mockImplementation((group: string) => (group === 'n' ? integerIndex : 0))

        expect(maskFormat.mask.join('')).toBe(expected)
      }
    )

    it('should safely clamp negative, non-finite, and malformed fraction values to 0 without throwing RangeError', () => {
      const invalidFractions: Array<MaskProps['fraction']> = [
        -2,
        -0.5,
        Number.NaN,
        Number.POSITIVE_INFINITY,
        Number.NEGATIVE_INFINITY,
        '-2',
        '2px',
        'abc',
        ''
      ]

      for (const invalidFraction of invalidFractions) {
        mockProps.fraction = invalidFraction
        expect(maskFormat.fraction).toBe(0)
        expect(() => maskFormat.mask).not.toThrow()
        expect(maskFormat.getNumber()).toBe('9')
      }
    })

    it('should not leak stale rubberItem fraction count when props.fraction is disabled', () => {
      vi.mocked(mockRubberItem.is).mockReturnValue(true)
      vi.mocked(mockRubberItem.getByIndex).mockReturnValue(3)

      mockProps.fraction = false
      expect(maskFormat.isFractionRubber()).toBe(false)
      expect(maskFormat.fraction).toBe(0)

      mockProps.fraction = undefined
      expect(maskFormat.fraction).toBe(0)
    })
  })

  describe('Instance isolation', () => {
    it('should keep locale and currency formatting independent across separate instances', () => {
      const usFormat = new MaskFormat(
        { language: 'en-US', currency: 'USD' },
        () => mockRubberItem,
        () => ({ isNumber: () => false, isNumberFormat: () => false, isCurrency: () => true }) as unknown as MaskType
      )
      const ruFormat = new MaskFormat(
        { language: 'ru-RU', currency: 'EUR' },
        () => mockRubberItem,
        () => ({ isNumber: () => false, isNumberFormat: () => false, isCurrency: () => true }) as unknown as MaskType
      )

      expect(usFormat.getDecimal()).toEqual(['.'])
      expect(ruFormat.getDecimal()).toEqual([',', '.'])
      expect(usFormat.mask.join('')).toContain('$')
      expect(ruFormat.mask.join('')).toContain('€')
    })
  })
})
