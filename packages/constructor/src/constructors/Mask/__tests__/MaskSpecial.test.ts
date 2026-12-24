import './testWarnings'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive } from 'vue'
import { MaskSpecial } from '../MaskSpecial'
import type { MaskType } from '../MaskType'
import type { MaskDate } from '../MaskDate'
import type { MaskFormat } from '../MaskFormat'
import type { FieldPatternItemOrFunction } from '../../../types/fieldTypes'
import type { MaskMatchItem, MaskSpecialList } from '../basicTypes'
import type { MaskProps } from '../props'

describe('MaskSpecial', () => {
  let mockProps: MaskProps
  let mockType: MaskType
  let mockDate: MaskDate
  let mockFormat: MaskFormat
  let maskSpecial: MaskSpecial

  beforeEach(() => {
    mockProps = reactive<MaskProps>({
      special: {
        d: { match: /[0-9]/, defaultValue: '0', pattern: '[0-9]{2}', rubber: true },
        w: { match: /[a-zA-Z]/, view: 'A' }
      }
    })

    mockType = {
      isCurrencyOrNumber: vi.fn().mockReturnValue(false),
      isTime: vi.fn().mockReturnValue(false),
      isDate: vi.fn().mockReturnValue(false)
    } as unknown as MaskType

    mockDate = {
      getSpecialFull: vi.fn().mockReturnValue(['Y', 'M', 'D', 'h', 'm', 's']),
      getSpecialDate: vi.fn().mockReturnValue(['Y', 'M', 'D'])
    } as unknown as MaskDate

    mockFormat = {
      special: {
        n: {},
        f: { defaultValue: '0' }
      },
      getSpecial: vi.fn().mockReturnValue(['n', 'f'])
    } as unknown as MaskFormat

    maskSpecial = new MaskSpecial(
      mockProps,
      () => mockDate,
      () => mockFormat,
      () => mockType
    )
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should preserve exact return types across public API', () => {
      expectTypeOf(maskSpecial.item.value).toEqualTypeOf<string[]>()
      expectTypeOf(maskSpecial.rubberList).toEqualTypeOf<MaskSpecialList>()
      expectTypeOf(maskSpecial.isDefault('d')).toEqualTypeOf<boolean>()
      expectTypeOf(maskSpecial.isSpecial('d')).toEqualTypeOf<boolean>()
      expectTypeOf(maskSpecial.getDefault('d')).toEqualTypeOf<string | undefined>()
      expectTypeOf(maskSpecial.getMatch('d')).toEqualTypeOf<MaskMatchItem | undefined>()
      expectTypeOf(maskSpecial.getPattern('d')).toEqualTypeOf<FieldPatternItemOrFunction | undefined>()
      expectTypeOf(maskSpecial.getView('w')).toEqualTypeOf<string | undefined>()
    })

    it('should list special character groups from object, array, string, and default "*" props', () => {
      expect(maskSpecial.item.value).toEqual(['d', 'w'])

      mockProps.special = ['*', '#']
      expect(maskSpecial.item.value).toEqual(['*', '#'])
      expect(maskSpecial.isSpecial('#')).toBe(true)
      expect(maskSpecial.isSpecial('d')).toBe(false)

      mockProps.special = '#'
      expect(maskSpecial.item.value).toEqual(['#'])
      expect(maskSpecial.isSpecial('#')).toBe(true)

      mockProps.special = undefined
      expect(maskSpecial.item.value).toEqual(['*'])
      expect(maskSpecial.isSpecial('*')).toBe(true)

      mockProps.special = ''
      expect(maskSpecial.item.value).toEqual([])
      expect(maskSpecial.isSpecial('*')).toBe(false)
    })

    it('should delegate special groups to MaskFormat and MaskDate for numeric, time, and date types', () => {
      vi.mocked(mockType.isCurrencyOrNumber).mockReturnValue(true)
      const numericSpecial = new MaskSpecial(mockProps, () => mockDate, () => mockFormat, () => mockType)
      expect(numericSpecial.item.value).toEqual(['n', 'f'])
      expect(numericSpecial.isDefault('f')).toBe(true)
      expect(numericSpecial.getDefault('f')).toBe('0')

      vi.mocked(mockType.isCurrencyOrNumber).mockReturnValue(false)
      vi.mocked(mockType.isTime).mockReturnValue(true)
      const timeSpecial = new MaskSpecial(mockProps, () => mockDate, () => mockFormat, () => mockType)
      expect(timeSpecial.item.value).toEqual(['Y', 'M', 'D', 'h', 'm', 's'])

      vi.mocked(mockType.isTime).mockReturnValue(false)
      vi.mocked(mockType.isDate).mockReturnValue(true)
      const dateSpecial = new MaskSpecial(mockProps, () => mockDate, () => mockFormat, () => mockType)
      expect(dateSpecial.item.value).toEqual(['Y', 'M', 'D'])
    })

    it('should identify special characters via isSpecial()', () => {
      expect(maskSpecial.isSpecial('d')).toBe(true)
      expect(maskSpecial.isSpecial('w')).toBe(true)
      expect(maskSpecial.isSpecial('x')).toBe(false)
      expect(maskSpecial.isSpecial('')).toBe(false)
    })

    it('should return rubber list containing only rubber-configured items', () => {
      const rubberList = maskSpecial.rubberList

      expect(rubberList.d).toBeDefined()
      expect(rubberList.w).toBeUndefined()

      mockProps.special = ['d', 'w']
      expect(maskSpecial.rubberList).toEqual({})
    })

    it('should resolve default, match, pattern, and view metadata per group', () => {
      expect(maskSpecial.isDefault('d')).toBe(true)
      expect(maskSpecial.getDefault('d')).toBe('0')
      expect(maskSpecial.getMatch('d')).toEqual(/[0-9]/)
      expect(maskSpecial.getPattern('d')).toBe('[0-9]{2}')
      expect(maskSpecial.getView('d')).toBeUndefined()

      expect(maskSpecial.isDefault('w')).toBe(false)
      expect(maskSpecial.getDefault('w')).toBeUndefined()
      expect(maskSpecial.getMatch('w')).toEqual(/[a-zA-Z]/)
      expect(maskSpecial.getPattern('w')).toBeUndefined()
      expect(maskSpecial.getView('w')).toBe('A')
    })
  })

  describe('Boundary values, prototype safety, and instance isolation', () => {
    it('should not leak Object.prototype properties for prototype key names', () => {
      expect(maskSpecial.isDefault('toString')).toBe(false)
      expect(maskSpecial.getDefault('toString')).toBeUndefined()
      expect(maskSpecial.getMatch('constructor')).toBeUndefined()
      expect(maskSpecial.getPattern('__proto__')).toBeUndefined()
      expect(maskSpecial.getView('valueOf')).toBeUndefined()
    })

    it('should return undefined metadata when props.special is string or array', () => {
      mockProps.special = '*'

      expect(maskSpecial.isDefault('*')).toBe(false)
      expect(maskSpecial.getDefault('*')).toBeUndefined()
      expect(maskSpecial.getMatch('*')).toBeUndefined()
      expect(maskSpecial.getPattern('*')).toBeUndefined()
      expect(maskSpecial.getView('*')).toBeUndefined()
    })

    it('should keep state completely isolated across separate MaskSpecial instances', () => {
      const customSpecial = new MaskSpecial(
        { special: { x: { view: 'X', rubber: true } } },
        () => mockDate,
        () => mockFormat,
        () => mockType
      )

      expect(customSpecial.item.value).toEqual(['x'])
      expect(customSpecial.getView('x')).toBe('X')
      expect(maskSpecial.item.value).toEqual(['d', 'w'])
      expect(maskSpecial.getView('x')).toBeUndefined()
    })
  })
})
