import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref, type Ref } from 'vue'
import { MaskSelection } from '../MaskSelection'
import type { MaskItem } from '../MaskItem'
import type { MaskSpecialInfo } from '../basicTypes'

describe('MaskSelection', () => {
  let maskInfo: Ref<MaskSpecialInfo[]>
  let mockMask: MaskItem
  let maskSelection: MaskSelection

  beforeEach(() => {
    maskInfo = ref<MaskSpecialInfo[]>([
      { index: 0, key: 1, char: '9' },
      { index: 1, key: 2, char: '9' },
      { index: 2, key: 4, char: '9' }
    ])

    mockMask = {
      getLength: vi.fn(() => 10),
      getLengthBySpecial: vi.fn(() => maskInfo.value.length),
      info: maskInfo
    } as unknown as MaskItem

    maskSelection = new MaskSelection(() => mockMask)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should initialize at 0 and return first special character key via getFirst()', () => {
      expect(maskSelection.get()).toBe(0)
      expect(maskSelection.getFirst()).toBe(1)
      expect(maskSelection.getFocus()).toBe(1)
      expect(maskSelection.getImmediate()).toBe(1)
    })

    it('should preserve exact return types across public API', () => {
      expectTypeOf(maskSelection.get()).toEqualTypeOf<number>()
      expectTypeOf(maskSelection.getFirst()).toEqualTypeOf<number>()
      expectTypeOf(maskSelection.getFocus()).toEqualTypeOf<number>()
      expectTypeOf(maskSelection.getImmediate()).toEqualTypeOf<number>()
      expectTypeOf(maskSelection.getNext()).toEqualTypeOf<number>()
      expectTypeOf(maskSelection.getNextKey(0)).toEqualTypeOf<number | undefined>()
      expectTypeOf(maskSelection.getPrevious()).toEqualTypeOf<number>()
      expectTypeOf(maskSelection.getShift()).toEqualTypeOf<number>()
      expectTypeOf(maskSelection.set(0)).toEqualTypeOf<MaskSelection>()
      expectTypeOf(maskSelection.setByMask(0)).toEqualTypeOf<MaskSelection>()
      expectTypeOf(maskSelection.setImmediate(0)).toEqualTypeOf<MaskSelection>()
      expectTypeOf(maskSelection.setShift(false)).toEqualTypeOf<MaskSelection>()
      expectTypeOf(maskSelection.resetImmediate()).toEqualTypeOf<MaskSelection>()
      expectTypeOf(maskSelection.goBack()).toEqualTypeOf<MaskSelection>()
      expectTypeOf(maskSelection.goNext()).toEqualTypeOf<MaskSelection>()
    })

    it('should calculate focus, next, previous, and immediate positions accurately', () => {
      expect(maskSelection.set(1)).toBe(maskSelection)

      expect(maskSelection.getFocus()).toBe(2)
      expect(maskSelection.getNext()).toBe(4)
      expect(maskSelection.getNextKey(0)).toBe(1)
      expect(maskSelection.getNextKey(3)).toBe(4)
      expect(maskSelection.getNextKey(5)).toBeUndefined()
      expect(maskSelection.getPrevious()).toBe(1)

      expect(maskSelection.setImmediate(2)).toBe(maskSelection)
      expect(maskSelection.getImmediate()).toBe(4)

      // Beyond last special character returns full mask length
      maskSelection.set(3)
      expect(maskSelection.getFocus()).toBe(10)
    })

    it('should handle shift state in getShift() for zero and positive positions', () => {
      maskSelection.set(2)

      expect(maskSelection.setShift(false)).toBe(maskSelection)
      expect(maskSelection.getShift()).toBe(4)

      expect(maskSelection.setShift(true)).toBe(maskSelection)
      expect(maskSelection.getShift()).toBe(3) // getCharacter(1) + 1 = 2 + 1 = 3

      maskSelection.set(0)
      expect(maskSelection.getShift()).toBe(0)
    })

    it('should step backwards via goBack(), forwards via goNext(), and reset immediate pointer', () => {
      maskSelection.set(2)

      expect(maskSelection.resetImmediate()).toBe(maskSelection)
      expect(maskSelection.getImmediate()).toBe(2) // index 1 -> key 2

      expect(maskSelection.goBack()).toBe(maskSelection)
      expect(maskSelection.get()).toBe(1)

      maskSelection.goBack().goBack()
      expect(maskSelection.get()).toBe(0) // Never negative

      maskSelection.resetImmediate()
      expect(maskSelection.getImmediate()).toBe(1) // index 0 -> key 1

      expect(maskSelection.goNext()).toBe(maskSelection)
      expect(maskSelection.get()).toBe(1)
    })
  })

  describe('setByMask() mapping across all mask regions', () => {
    it('should clamp immediate to index 0 when selection is before the first special symbol (P1 regression)', () => {
      // info[0].key is 1; selection 0 is before the prefix
      expect(maskSelection.setByMask(0, true)).toBe(maskSelection)

      expect(maskSelection.get()).toBe(0)
      expect(maskSelection.getFocus()).toBe(1)
      expect(maskSelection.getImmediate()).toBe(1) // Must resolve to first special key (1), NOT mask length (10)
    })

    it('should map exact special keys and literal gap positions accurately', () => {
      // Exact key 2 -> index 1
      maskSelection.setByMask(2, true)
      expect(maskSelection.get()).toBe(1)
      expect(maskSelection.getImmediate()).toBe(2)

      // Literal gap key 3 (between index 1 key 2 and index 2 key 4)
      maskSelection.setByMask(3, true)
      expect(maskSelection.get()).toBe(2)
      expect(maskSelection.getImmediate()).toBe(2)
    })

    it('should map selection past the last special key to special length and last immediate index', () => {
      maskSelection.setByMask(8, true)

      expect(maskSelection.get()).toBe(3)
      expect(maskSelection.getFocus()).toBe(10)
      expect(maskSelection.getImmediate()).toBe(4) // Last special item (index 2 -> key 4)
    })

    it('should leave selection unchanged when focus is false', () => {
      maskSelection.set(1).setImmediate(1)
      maskSelection.setByMask(8, false)

      expect(maskSelection.get()).toBe(1)
      expect(maskSelection.getImmediate()).toBe(2)
    })
  })

  describe('Boundary values and instance isolation', () => {
    it('should handle empty mask info and goNext() upper bound safely', () => {
      maskInfo.value = []
      vi.mocked(mockMask.getLength).mockReturnValue(0)

      expect(maskSelection.getFirst()).toBe(0)
      expect(maskSelection.getFocus()).toBe(0)
      expect(maskSelection.setByMask(0, true).get()).toBe(0)
      expect(maskSelection.getImmediate()).toBe(0)

      maskSelection.set(1).goNext()
      expect(maskSelection.get()).toBe(1)
    })

    it('should maintain completely isolated state across separate MaskSelection instances', () => {
      const firstSelection = new MaskSelection(() => mockMask)
      const secondSelection = new MaskSelection(() => mockMask)

      firstSelection.set(2).setShift(true)

      expect(firstSelection.get()).toBe(2)
      expect(firstSelection.getShift()).toBe(3)

      expect(secondSelection.get()).toBe(0)
      expect(secondSelection.getShift()).toBe(1)
    })
  })
})
