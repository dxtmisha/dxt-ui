import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive } from 'vue'
import { MaskItem } from '../MaskItem'
import type { MaskType } from '../MaskType'
import type { MaskRubberItem } from '../MaskRubberItem'
import type { MaskCharacterLength } from '../MaskCharacterLength'
import type { MaskDate } from '../MaskDate'
import type { MaskFormat } from '../MaskFormat'
import type { MaskSpecial } from '../MaskSpecial'
import type { MaskSpecialInfo } from '../basicTypes'
import type { MaskProps } from '../props'

describe('MaskItem', () => {
  let mockProps: MaskProps
  let mockType: MaskType
  let mockRubberItem: MaskRubberItem
  let mockCharacterLength: MaskCharacterLength
  let mockDate: MaskDate
  let mockFormat: MaskFormat
  let mockSpecial: MaskSpecial
  let maskItem: MaskItem

  beforeEach(() => {
    mockProps = reactive<MaskProps>({
      mask: '+1 (***) ***-****'
    })

    mockType = {
      isCurrencyOrNumber: vi.fn().mockReturnValue(false),
      isDate: vi.fn().mockReturnValue(false)
    } as unknown as MaskType

    mockRubberItem = {
      expandMask: vi.fn((mask: string) => mask)
    } as unknown as MaskRubberItem

    mockCharacterLength = {
      get: vi.fn().mockReturnValue(0)
    } as unknown as MaskCharacterLength

    mockDate = {
      mask: ['Y', 'Y', 'Y', 'Y']
    } as unknown as MaskDate

    mockFormat = {
      mask: ['n', 'n', 'n']
    } as unknown as MaskFormat

    mockSpecial = {
      isSpecial: vi.fn((char: string) => char === '*' || char === 'Y' || char === 'n')
    } as unknown as MaskSpecial

    maskItem = new MaskItem(
      mockProps,
      () => mockCharacterLength,
      () => mockDate,
      () => mockFormat,
      () => mockRubberItem,
      () => mockSpecial,
      () => mockType
    )
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should preserve exact return types across public API', () => {
      expectTypeOf(maskItem.item.value).toEqualTypeOf<string[]>()
      expectTypeOf(maskItem.info.value).toEqualTypeOf<MaskSpecialInfo[]>()
      expectTypeOf(maskItem.maxLength.value).toEqualTypeOf<number>()
      expectTypeOf(maskItem.get(0)).toEqualTypeOf<string>()
      expectTypeOf(maskItem.getByChar('*')).toEqualTypeOf<number>()
      expectTypeOf(maskItem.getLength()).toEqualTypeOf<number>()
      expectTypeOf(maskItem.getLengthBySpecial()).toEqualTypeOf<number>()
      expectTypeOf(maskItem.getQuantity(0, 1)).toEqualTypeOf<number>()
    })

    it('should compute mask item array and special info from string mask', () => {
      expect(maskItem.item.value).toEqual('+1 (***) ***-****'.split(''))
      expect(maskItem.getLength()).toBe(17)
      expect(maskItem.maxLength.value).toBe(17)

      const specialInfo = maskItem.info.value
      expect(specialInfo.length).toBe(10)
      expect(specialInfo[0]).toEqual({ index: 0, key: 4, char: '*' })
      expect(maskItem.getLengthBySpecial()).toBe(10)
    })

    it('should delegate to format.mask and date.mask for numeric and date types', () => {
      vi.mocked(mockType.isCurrencyOrNumber).mockReturnValue(true)
      const numericItem = new MaskItem(
        { mask: ['**-**'] },
        () => mockCharacterLength,
        () => mockDate,
        () => mockFormat,
        () => mockRubberItem,
        () => mockSpecial,
        () => mockType
      )
      expect(numericItem.item.value).toEqual(['n', 'n', 'n'])
      expect(numericItem.maxLength.value).toBe(3)

      vi.mocked(mockType.isCurrencyOrNumber).mockReturnValue(false)
      vi.mocked(mockType.isDate).mockReturnValue(true)
      const dateItem = new MaskItem(
        { mask: ['**-**'] },
        () => mockCharacterLength,
        () => mockDate,
        () => mockFormat,
        () => mockRubberItem,
        () => mockSpecial,
        () => mockType
      )
      expect(dateItem.item.value).toEqual(['Y', 'Y', 'Y', 'Y'])
      expect(dateItem.maxLength.value).toBe(4)
    })

    it('should pick matching mask from array of masks based on input length and fall back to longest mask', () => {
      mockProps.mask = ['**-**', '***-***']

      vi.mocked(mockCharacterLength.get).mockReturnValue(4)
      const shortMaskItem = new MaskItem(
        mockProps,
        () => mockCharacterLength,
        () => mockDate,
        () => mockFormat,
        () => mockRubberItem,
        () => mockSpecial,
        () => mockType
      )
      expect(shortMaskItem.item.value).toEqual('**-**'.split(''))
      expect(shortMaskItem.maxLength.value).toBe(7)

      vi.mocked(mockCharacterLength.get).mockReturnValue(5)
      const longMaskItem = new MaskItem(
        mockProps,
        () => mockCharacterLength,
        () => mockDate,
        () => mockFormat,
        () => mockRubberItem,
        () => mockSpecial,
        () => mockType
      )
      expect(longMaskItem.item.value).toEqual('***-***'.split(''))
      expect(longMaskItem.maxLength.value).toBe(7)

      vi.mocked(mockCharacterLength.get).mockReturnValue(99)
      const overflowMaskItem = new MaskItem(
        mockProps,
        () => mockCharacterLength,
        () => mockDate,
        () => mockFormat,
        () => mockRubberItem,
        () => mockSpecial,
        () => mockType
      )
      expect(overflowMaskItem.item.value).toEqual('***-***'.split(''))
    })

    it('should retrieve characters by index via get()', () => {
      expect(maskItem.get(0)).toBe('+')
      expect(maskItem.get(4)).toBe('*')
      expect(maskItem.get(-1)).toBe('')
      expect(maskItem.get(999)).toBe('')
    })

    it('should find last matching index at or after selection via getByChar()', () => {
      expect(maskItem.getByChar('-', 0)).toBe(12)
      expect(maskItem.getByChar('*', 0)).toBe(16)
      expect(maskItem.getByChar('*', 14)).toBe(16)
      expect(maskItem.getByChar('+', 5)).toBe(5)
      expect(maskItem.getByChar('x')).toBe(-1)
    })

    it('should calculate count of highlighted special characters via getQuantity()', () => {
      expect(maskItem.getQuantity(4, 7)).toBe(3)
      expect(maskItem.getQuantity(0, 4)).toBe(0)
      expect(maskItem.getQuantity(5, 5)).toBe(1)
    })
  })

  describe('Boundary values, rubber expansion, and instance isolation', () => {
    it('should reflect rubber expansion in both item and maxLength for array masks', () => {
      vi.mocked(mockRubberItem.expandMask).mockReturnValue('*****-***')
      mockProps.mask = ['**-**', '***-***']

      expect(maskItem.item.value).toEqual('*****-***'.split(''))
      expect(maskItem.maxLength.value).toBe(9)
    })

    it('should handle empty or undefined mask props and out-of-range getQuantity bounds safely', () => {
      mockProps.mask = undefined
      expect(maskItem.item.value).toEqual([])
      expect(maskItem.getLength()).toBe(0)
      expect(maskItem.getLengthBySpecial()).toBe(0)
      expect(maskItem.maxLength.value).toBe(0)

      mockProps.mask = []
      expect(maskItem.item.value).toEqual([])
      expect(maskItem.maxLength.value).toBe(0)

      mockProps.mask = '*-*'
      expect(maskItem.getQuantity(2, 1)).toBe(0)
      expect(maskItem.getQuantity(-5, 100)).toBe(2)
    })

    it('should preserve 4-byte emoji literals in string and array masks', () => {
      mockProps.mask = ['🚀 **', '🚀 ***']

      expect(maskItem.item.value).toEqual(['🚀', ' ', '*', '*'])
      expect(maskItem.getLength()).toBe(4)
      expect(maskItem.maxLength.value).toBe(5)
    })

    it('should isolate computed state across separate MaskItem instances', () => {
      const otherItem = new MaskItem(
        { mask: '***' },
        () => mockCharacterLength,
        () => mockDate,
        () => mockFormat,
        () => mockRubberItem,
        () => mockSpecial,
        () => mockType
      )

      expect(otherItem.getLength()).toBe(3)
      expect(maskItem.getLength()).toBe(17)
    })
  })
})
