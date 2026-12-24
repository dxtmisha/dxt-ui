import './testWarnings'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ref, type Ref } from 'vue'
import { MaskMatch } from '../MaskMatch'
import type { MaskSpecial } from '../MaskSpecial'
import type { MaskMatchItem } from '../basicTypes'
import type { MaskProps } from '../props'

describe('MaskMatch', () => {
  let mockProps: MaskProps
  let specialItems: Ref<string[]>
  let mockSpecial: MaskSpecial
  let maskMatch: MaskMatch

  beforeEach(() => {
    mockProps = {}
    specialItems = ref(['d', 'w'])

    mockSpecial = {
      item: specialItems,
      getMatch: vi.fn((groupName: string) => {
        if (groupName === 'd') return /[0-9]/
        if (groupName === 'w') return '[a-zA-Z]'
        return undefined
      })
    } as unknown as MaskSpecial

    maskMatch = new MaskMatch(mockProps, () => mockSpecial)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should preserve exact return types across public API', () => {
      expectTypeOf(maskMatch.is('5')).toEqualTypeOf<boolean>()
      expectTypeOf(maskMatch.get('d')).toEqualTypeOf<MaskMatchItem>()
      expectTypeOf(maskMatch.filter('a1')).toEqualTypeOf<string[]>()
    })

    it('should match characters using default pattern (digits)', () => {
      expect(maskMatch.is('0')).toBe(true)
      expect(maskMatch.is('5')).toBe(true)
      expect(maskMatch.is('a')).toBe(false)
    })

    it('should match characters using group-specific RegExp and string patterns', () => {
      expect(maskMatch.is('9', 'd')).toBe(true)
      expect(maskMatch.is('x', 'd')).toBe(false)

      expect(maskMatch.is('z', 'w')).toBe(true)
      expect(maskMatch.is('1', 'w')).toBe(false)
    })

    it('should follow priority chain: special group match > props.match > default /[0-9]/', () => {
      mockProps.match = /[A-Z]/

      // Group rule overrides props.match
      expect(maskMatch.get('d')).toEqual(/[0-9]/)
      expect(maskMatch.is('5', 'd')).toBe(true)
      expect(maskMatch.is('K', 'd')).toBe(false)

      // Unknown or omitted group falls back to props.match
      expect(maskMatch.get('unknown')).toEqual(/[A-Z]/)
      expect(maskMatch.is('K')).toBe(true)
      expect(maskMatch.is('k')).toBe(false)

      // Empty string props.match falls back to default /[0-9]/
      mockProps.match = ''
      expect(maskMatch.get()).toEqual(/[0-9]/)
      expect(maskMatch.is('7')).toBe(true)
      expect(maskMatch.is('K')).toBe(false)
    })

    it('should filter string returning only allowed characters across all special groups', () => {
      expect(maskMatch.filter('a1-b2#c3')).toEqual(['a', '1', 'b', '2', 'c', '3'])
      expect(maskMatch.filter('')).toEqual([])
      expect(maskMatch.filter('---')).toEqual([])
    })
  })

  describe('Boundary values, stateful RegExp, Unicode, and instance isolation', () => {
    it('should handle stateful global (/g) and sticky (/y) RegExp consistently across repeated is() calls', () => {
      mockProps.match = /[0-9]/g

      expect(maskMatch.is('1')).toBe(true)
      expect(maskMatch.is('2')).toBe(true)
      expect(maskMatch.is('3')).toBe(true)
      expect(maskMatch.is('a')).toBe(false)

      mockProps.match = /[0-9]/y
      expect(maskMatch.is('1')).toBe(true)
      expect(maskMatch.is('2')).toBe(true)
      expect(maskMatch.is('a')).toBe(false)
    })

    it('should evict string pattern cache cleanly beyond limit without errors', () => {
      for (let index = 0; index < 70; index++) {
        mockProps.match = `[0-${index % 10}]`
        expect(maskMatch.is('0')).toBe(true)
      }
      mockProps.match = '[0-9]'
      expect(maskMatch.is('5')).toBe(true)
    })

    it('should handle empty groupName and empty special items list safely', () => {
      expect(maskMatch.get('')).toEqual(/[0-9]/)
      expect(maskMatch.is('-', '')).toBe(false)
      expect(mockSpecial.getMatch).not.toHaveBeenCalledWith('')

      specialItems.value = []
      expect(maskMatch.filter('abc123')).toEqual([])
    })

    it('should preserve Unicode graphemes and multi-byte Emoji in filter()', () => {
      expect(maskMatch.filter('Привет1🚀2🔥')).toEqual(['1', '2'])

      mockProps.match = /\p{Extended_Pictographic}/u
      specialItems.value = ['e']
      vi.mocked(mockSpecial.getMatch).mockReturnValue(undefined)

      expect(maskMatch.filter('a🚀b🔥c')).toEqual(['🚀', '🔥'])
    })

    it('should return false and skip invalid string regex patterns without throwing', () => {
      mockProps.match = '['
      specialItems.value = ['x']
      vi.mocked(mockSpecial.getMatch).mockReturnValue(undefined)

      expect(() => maskMatch.is('1', 'x')).not.toThrow()
      expect(maskMatch.is('1', 'x')).toBe(false)
      expect(() => maskMatch.filter('123')).not.toThrow()
      expect(maskMatch.filter('123')).toEqual([])
    })

    it('should isolate match configuration across separate instances', () => {
      const digitMatch = new MaskMatch({ match: /[0-9]/ }, () => mockSpecial)
      const upperMatch = new MaskMatch({ match: /[A-Z]/ }, () => mockSpecial)

      expect(digitMatch.is('5')).toBe(true)
      expect(digitMatch.is('A')).toBe(false)

      expect(upperMatch.is('5')).toBe(false)
      expect(upperMatch.is('A')).toBe(true)
    })
  })
})
