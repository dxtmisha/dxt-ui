import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { MaskRight } from '../MaskRight'
import type { MaskType } from '../MaskType'
import type { MaskProps } from '../props'

describe('MaskRight', () => {
  let mockProps: MaskProps
  let mockType: MaskType
  let getType: () => MaskType
  let maskRight: MaskRight

  beforeEach(() => {
    mockProps = {}

    mockType = {
      isCurrency: vi.fn().mockReturnValue(false),
      isNumberFormat: vi.fn().mockReturnValue(false)
    } as unknown as MaskType

    getType = vi.fn(() => mockType)
    maskRight = new MaskRight(mockProps, getType)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should return false for default or ltr alignment without numeric/currency rules', () => {
      expect(maskRight.isEnd()).toBe(false)
      expect(maskRight.isRight()).toBe(false)

      mockProps.dir = 'ltr'
      expect(maskRight.isEnd()).toBe(false)
      expect(maskRight.isRight()).toBe(false)
    })

    it('should preserve exact return types across public API', () => {
      expectTypeOf(maskRight.isEnd()).toEqualTypeOf<boolean>()
      expectTypeOf(maskRight.isRight()).toEqualTypeOf<boolean>()
    })

    it('should return true for isRight() and false for isEnd() when align is explicitly "right"', () => {
      mockProps.align = 'right'
      expect(maskRight.isEnd()).toBe(false)
      expect(maskRight.isRight()).toBe(true)
    })

    it('should return true for isEnd() and isRight() when dir is "rtl"', () => {
      mockProps.dir = 'rtl'
      expect(maskRight.isEnd()).toBe(true)
      expect(maskRight.isRight()).toBe(true)
    })

    it('should handle currency type with currencyHide false vs true', () => {
      vi.mocked(mockType.isCurrency).mockReturnValue(true)

      mockProps.currencyHide = false
      expect(maskRight.isEnd()).toBe(true)
      expect(maskRight.isRight()).toBe(true)

      mockProps.currencyHide = true
      expect(maskRight.isEnd()).toBe(false)
      expect(maskRight.isRight()).toBe(false)

      mockProps.dir = 'rtl'
      expect(maskRight.isEnd()).toBe(true)
      expect(maskRight.isRight()).toBe(true)
    })

    it('should return true for isEnd() and isRight() when number-format is active', () => {
      vi.mocked(mockType.isNumberFormat).mockReturnValue(true)

      expect(maskRight.isEnd()).toBe(true)
      expect(maskRight.isRight()).toBe(true)
    })
  })

  describe('Alignment overrides, lazy short-circuiting, and instance isolation', () => {
    it('should respect explicit align="left" over RTL, currency, and number-format without calling type()', () => {
      mockProps.align = 'left'
      mockProps.dir = 'rtl'
      vi.mocked(mockType.isCurrency).mockReturnValue(true)
      vi.mocked(mockType.isNumberFormat).mockReturnValue(true)

      expect(maskRight.isEnd()).toBe(false)
      expect(maskRight.isRight()).toBe(false)
      expect(getType).not.toHaveBeenCalled()
    })

    it('should preserve end alignment for align="center" when rtl or currency applies', () => {
      mockProps.align = 'center'
      expect(maskRight.isEnd()).toBe(false)
      expect(maskRight.isRight()).toBe(false)

      vi.mocked(mockType.isNumberFormat).mockReturnValue(true)
      expect(maskRight.isEnd()).toBe(true)
      expect(maskRight.isRight()).toBe(true)
    })

    it('should isolate alignment evaluation across separate instances', () => {
      const rtlRight = new MaskRight({ dir: 'rtl' }, () => mockType)
      const leftRight = new MaskRight({ align: 'left', dir: 'rtl' }, () => mockType)

      expect(rtlRight.isEnd()).toBe(true)
      expect(rtlRight.isRight()).toBe(true)
      expect(leftRight.isEnd()).toBe(false)
      expect(leftRight.isRight()).toBe(false)
    })
  })
})
