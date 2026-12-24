import './testWarnings'
import { describe, it, expect, expectTypeOf, vi, beforeEach, afterEach } from 'vitest'
import { ref, type Ref } from 'vue'
import { MaskCharacter } from '../MaskCharacter'
import { MASK_CHAR_DELETE, type MaskSpecialInfo } from '../basicTypes'
import type { MaskRubberItem } from '../MaskRubberItem'
import type { MaskCharacterLength } from '../MaskCharacterLength'
import type { MaskSpecial } from '../MaskSpecial'
import type { MaskItem } from '../MaskItem'
import type { MaskSelection } from '../MaskSelection'
import type { MaskProps } from '../props'

describe('MaskCharacter', () => {
  let mockProps: MaskProps
  let mockRubberItem: MaskRubberItem
  let mockCharacterLength: MaskCharacterLength
  let mockSpecial: MaskSpecial
  let mockMask: MaskItem
  let maskInfo: Ref<MaskSpecialInfo[]>
  let mockSelection: MaskSelection
  let maskCharacter: MaskCharacter

  let selectionValue = 0

  beforeEach(() => {
    selectionValue = 0
    mockProps = {
      groupSave: false
    }

    mockRubberItem = {
      is: vi.fn().mockReturnValue(false)
    } as unknown as MaskRubberItem

    mockCharacterLength = {
      set: vi.fn()
    } as unknown as MaskCharacterLength

    mockSpecial = {
      isSpecial: vi.fn((char: string) => char === '*' || char === '9' || char === 'D' || char === 'M')
    } as unknown as MaskSpecial

    maskInfo = ref<MaskSpecialInfo[]>([
      { index: 0, key: 0, char: '*' },
      { index: 1, key: 1, char: '9' }
    ])

    mockMask = {
      get: vi.fn((index: number) => (index === 0 ? '*' : index === 1 ? '9' : '')),
      info: maskInfo
    } as unknown as MaskItem

    mockSelection = {
      get: vi.fn(() => selectionValue),
      set: vi.fn((index: number) => {
        selectionValue = index
        return mockSelection
      }),
      getFocus: vi.fn().mockReturnValue(0),
      getImmediate: vi.fn().mockReturnValue(0),
      getNext: vi.fn().mockReturnValue(1),
      goNext: vi.fn(() => {
        selectionValue++
        return mockSelection
      }),
      goBack: vi.fn(() => {
        if (selectionValue > 0) {
          selectionValue--
        }
        return mockSelection
      }),
      resetImmediate: vi.fn().mockReturnThis(),
      setShift: vi.fn().mockReturnThis()
    } as unknown as MaskSelection

    maskCharacter = new MaskCharacter(
      mockProps,
      () => mockCharacterLength,
      () => mockMask,
      () => mockRubberItem,
      () => mockSelection,
      () => mockSpecial
    )
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should initialize empty with reactive item ref', () => {
      expect(maskCharacter.is()).toBe(false)
      expect(maskCharacter.item.value).toEqual([])
      expect(maskCharacter.isCharDelete()).toBe(false)
    })

    it('should preserve exact return types across public API', () => {
      expectTypeOf(maskCharacter.item.value).toEqualTypeOf<string[]>()
      expectTypeOf(maskCharacter.is()).toEqualTypeOf<boolean>()
      expectTypeOf(maskCharacter.isCharDelete()).toEqualTypeOf<boolean>()
      expectTypeOf(maskCharacter.getFocus()).toEqualTypeOf<string>()
      expectTypeOf(maskCharacter.getImmediate()).toEqualTypeOf<string>()
      expectTypeOf(maskCharacter.getNext()).toEqualTypeOf<string>()
      expectTypeOf(maskCharacter.add('1')).toEqualTypeOf<MaskCharacter>()
      expectTypeOf(maskCharacter.reset()).toEqualTypeOf<MaskCharacter>()
      expectTypeOf(maskCharacter.pop()).toEqualTypeOf<MaskCharacter>()
      expectTypeOf(maskCharacter.shift()).toEqualTypeOf<MaskCharacter>()
    })

    it('should add characters at selection, advance selection, update length, and support chaining', () => {
      const chained = maskCharacter.add('5').add('8')

      expect(chained).toBe(maskCharacter)
      expect(maskCharacter.item.value).toEqual(['5', '8'])
      expect(maskCharacter.is()).toBe(true)
      expect(mockSelection.goNext).toHaveBeenCalledTimes(2)
      expect(mockSelection.resetImmediate).toHaveBeenCalledTimes(2)
      expect(mockCharacterLength.set).toHaveBeenNthCalledWith(1, 1)
      expect(mockCharacterLength.set).toHaveBeenNthCalledWith(2, 2)
    })

    it('should insert character in the middle when selection is inside existing array', () => {
      maskCharacter.item.value = ['1', '3']
      selectionValue = 1

      maskCharacter.add('2')

      expect(maskCharacter.item.value).toEqual(['1', '2', '3'])
      expect(selectionValue).toBe(2)
      expect(mockCharacterLength.set).toHaveBeenCalledWith(3)
    })

    it('should replace deleted character placeholder in-place on add()', () => {
      maskCharacter.item.value = [MASK_CHAR_DELETE, '9']
      selectionValue = 0

      expect(maskCharacter.isCharDelete()).toBe(true)

      maskCharacter.add('7')

      expect(maskCharacter.item.value).toEqual(['7', '9'])
      expect(maskCharacter.isCharDelete()).toBe(false)
      expect(mockCharacterLength.set).toHaveBeenCalledWith(2)
    })

    it('should retrieve focus, immediate, and next mask characters', () => {
      expect(maskCharacter.getFocus()).toBe('*')
      expect(mockMask.get).toHaveBeenCalledWith(0)

      expect(maskCharacter.getImmediate()).toBe('*')
      expect(mockMask.get).toHaveBeenCalledWith(0)

      expect(maskCharacter.getNext()).toBe('9')
      expect(mockMask.get).toHaveBeenCalledWith(1)
    })

    it('should shift length via shift() with default and explicit offsets', () => {
      maskCharacter.item.value = ['a', 'b']

      expect(maskCharacter.shift()).toBe(maskCharacter)
      expect(mockCharacterLength.set).toHaveBeenLastCalledWith(3)

      maskCharacter.shift(0)
      expect(mockCharacterLength.set).toHaveBeenLastCalledWith(2)

      maskCharacter.shift(-1)
      expect(mockCharacterLength.set).toHaveBeenLastCalledWith(1)
    })

    it('should reset all characters, selection, and length on reset()', () => {
      maskCharacter.item.value = ['1', '2', '3']
      selectionValue = 3

      expect(maskCharacter.reset()).toBe(maskCharacter)
      expect(maskCharacter.is()).toBe(false)
      expect(maskCharacter.item.value).toEqual([])
      expect(mockSelection.set).toHaveBeenCalledWith(0)
      expect(mockSelection.resetImmediate).toHaveBeenCalled()
      expect(mockCharacterLength.set).toHaveBeenCalledWith(0)
    })
  })

  describe('Deletion behavior (pop & groupSave)', () => {
    it('should splice character at selection - 1 when groupSave is false', () => {
      maskCharacter.item.value = ['a', 'b', 'c']
      selectionValue = 2

      expect(maskCharacter.pop()).toBe(maskCharacter)
      expect(maskCharacter.item.value).toEqual(['a', 'c'])
      expect(selectionValue).toBe(1)
      expect(mockSelection.goBack).toHaveBeenCalledTimes(1)
      expect(mockSelection.resetImmediate).toHaveBeenCalledTimes(1)
      expect(mockCharacterLength.set).toHaveBeenCalledWith(2)
    })

    it('should NOT delete the last character when selection is 0 (key = -1 guard)', () => {
      maskCharacter.item.value = ['1', '2', '3']
      selectionValue = 0

      expect(maskCharacter.pop()).toBe(maskCharacter)
      expect(maskCharacter.item.value).toEqual(['1', '2', '3'])
      expect(mockSelection.goBack).not.toHaveBeenCalled()
      expect(mockSelection.resetImmediate).not.toHaveBeenCalled()
      expect(mockCharacterLength.set).not.toHaveBeenCalled()
    })

    it('should mark character as deleted when groupSave is true and another special group exists ahead', () => {
      mockProps.groupSave = true
      maskCharacter.item.value = ['a', 'b']
      selectionValue = 1 // deletes index 0 ('*') while index 1 ('9') is another special group

      maskCharacter.pop()

      expect(maskCharacter.item.value).toEqual([MASK_CHAR_DELETE, 'b'])
      expect(mockSelection.goBack).toHaveBeenCalledTimes(1)
      expect(mockSelection.resetImmediate).toHaveBeenCalledTimes(1)
      expect(mockCharacterLength.set).not.toHaveBeenCalled()
    })

    it('should splice normally with groupSave when all ahead characters belong to the same special group', () => {
      mockProps.groupSave = true
      maskInfo.value = [
        { index: 0, key: 0, char: 'D' },
        { index: 1, key: 1, char: 'D' },
        { index: 2, key: 3, char: 'M' }
      ]
      maskCharacter.item.value = ['1', '2']
      selectionValue = 1 // deletes index 0 ('D'), only index 1 ('D') is filled ahead

      maskCharacter.pop()

      expect(maskCharacter.item.value).toEqual(['2'])
      expect(mockCharacterLength.set).toHaveBeenCalledWith(1)
    })

    it('should splice normally with groupSave when deleting the last entered character', () => {
      mockProps.groupSave = true
      maskCharacter.item.value = ['a', 'b']
      selectionValue = 2 // deletes index 1 ('9'), nothing entered ahead

      maskCharacter.pop()

      expect(maskCharacter.item.value).toEqual(['a'])
      expect(mockCharacterLength.set).toHaveBeenCalledWith(1)
    })

    it('should splice normally with groupSave when deleted group is a rubber item', () => {
      mockProps.groupSave = true
      vi.mocked(mockRubberItem.is).mockReturnValue(true)
      maskCharacter.item.value = ['a', 'b']
      selectionValue = 1

      maskCharacter.pop()

      expect(maskCharacter.item.value).toEqual(['b'])
      expect(mockCharacterLength.set).toHaveBeenCalledWith(1)
    })

    it('should splice normally with groupSave when ahead character is not special or mask info is shorter', () => {
      mockProps.groupSave = true
      maskInfo.value = [
        { index: 0, key: 0, char: '*' },
        { index: 1, key: 1, char: '-' }
      ]
      maskCharacter.item.value = ['a', 'b', 'c']
      selectionValue = 1

      maskCharacter.pop()

      expect(maskCharacter.item.value).toEqual(['b', 'c'])
      expect(mockCharacterLength.set).toHaveBeenCalledWith(2)
    })

    it('should not leave orphaned MASK_CHAR_DELETE placeholders when ahead groups are already deleted or last char is removed', () => {
      mockProps.groupSave = true
      maskInfo.value = [
        { index: 0, key: 0, char: 'D' },
        { index: 1, key: 1, char: 'D' },
        { index: 2, key: 3, char: 'M' },
        { index: 3, key: 4, char: 'M' }
      ]

      // Ahead positions contain only MASK_CHAR_DELETE -> splice and trim trailing placeholders
      maskCharacter.item.value = ['1', MASK_CHAR_DELETE, MASK_CHAR_DELETE, MASK_CHAR_DELETE]
      selectionValue = 1

      maskCharacter.pop()

      expect(maskCharacter.item.value).toEqual([])
      expect(maskCharacter.is()).toBe(false)
      expect(mockCharacterLength.set).toHaveBeenLastCalledWith(0)

      // Deleting the last real character after a MASK_CHAR_DELETE trims the trailing placeholder
      maskCharacter.item.value = [MASK_CHAR_DELETE, '2']
      selectionValue = 2

      maskCharacter.pop()

      expect(maskCharacter.item.value).toEqual([])
      expect(maskCharacter.is()).toBe(false)
      expect(mockCharacterLength.set).toHaveBeenLastCalledWith(0)
    })
  })

  describe('Boundary values, Unicode inputs, and instance isolation', () => {
    it('should treat "0", empty string, whitespace, and Unicode/Emoji as valid stored characters', () => {
      const symbols = ['0', '', ' ', 'ế', 'П', '🚀']

      for (const symbol of symbols) {
        maskCharacter.add(symbol)
      }

      expect(maskCharacter.is()).toBe(true)
      expect(maskCharacter.item.value).toEqual(symbols)
      expect(mockCharacterLength.set).toHaveBeenLastCalledWith(symbols.length)
    })

    it('should handle pop() safely when selection exceeds item length', () => {
      maskCharacter.item.value = ['1', '2']
      selectionValue = 5 // key = 4 >= length

      maskCharacter.pop()

      expect(maskCharacter.item.value).toEqual(['1', '2'])
      expect(selectionValue).toBe(4)
      expect(mockCharacterLength.set).toHaveBeenCalledWith(2)
    })

    it('should isolate item state completely between separate instances', () => {
      const secondCharacter = new MaskCharacter(
        mockProps,
        () => mockCharacterLength,
        () => mockMask,
        () => mockRubberItem,
        () => mockSelection,
        () => mockSpecial
      )

      maskCharacter.add('1')

      expect(maskCharacter.item.value).toEqual(['1'])
      expect(secondCharacter.item.value).toEqual([])
      expect(secondCharacter.is()).toBe(false)
    })
  })
})
