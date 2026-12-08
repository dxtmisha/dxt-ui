import { describe, it, expect, expectTypeOf, beforeEach } from 'vitest'
import { MaskBuffer } from '../MaskBuffer'

describe('MaskBuffer', () => {
  let maskBuffer: MaskBuffer

  beforeEach(() => {
    maskBuffer = new MaskBuffer()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should initialize with empty characters and inactive buffering state', () => {
      expect(maskBuffer.is()).toBe(false)
      expect(maskBuffer.get()).toEqual([])
    })

    it('should add characters sequentially and return the current instance for chaining', () => {
      const firstChain = maskBuffer.add('1')
      expect(firstChain).toBe(maskBuffer)
      expect(maskBuffer.is()).toBe(true)
      expect(maskBuffer.get()).toEqual(['1'])

      const secondChain = maskBuffer.add('a').add('b')
      expect(secondChain).toBe(maskBuffer)
      expect(maskBuffer.get()).toEqual(['1', 'a', 'b'])
    })

    it('should process the first keystroke immediately and buffer subsequent fast keystrokes via go()', () => {
      const firstResult = maskBuffer.go('x')
      expect(firstResult).toBe(true)
      expect(maskBuffer.is()).toBe(false)
      expect(maskBuffer.get()).toEqual([])

      const secondResult = maskBuffer.go('y')
      expect(secondResult).toBe(false)
      expect(maskBuffer.is()).toBe(true)
      expect(maskBuffer.get()).toEqual(['y'])

      const thirdResult = maskBuffer.go('z')
      expect(thirdResult).toBe(false)
      expect(maskBuffer.get()).toEqual(['y', 'z'])
    })

    it('should manually activate buffering via goStart() and return the current instance', () => {
      const chainResult = maskBuffer.goStart()
      expect(chainResult).toBe(maskBuffer)
      expect(maskBuffer.is()).toBe(false)

      const goResult = maskBuffer.go('a')
      expect(goResult).toBe(false)
      expect(maskBuffer.get()).toEqual(['a'])
    })

    it('should clear only stored characters via resetChars() while keeping buffering active', () => {
      maskBuffer.goStart().add('a').add('b')
      expect(maskBuffer.get()).toEqual(['a', 'b'])

      const chainResult = maskBuffer.resetChars()
      expect(chainResult).toBe(maskBuffer)
      expect(maskBuffer.is()).toBe(false)
      expect(maskBuffer.get()).toEqual([])

      const nextResult = maskBuffer.go('c')
      expect(nextResult).toBe(false)
      expect(maskBuffer.get()).toEqual(['c'])
    })

    it('should reset both stored characters and buffering state via reset()', () => {
      maskBuffer.goStart().add('1').add('2')

      const chainResult = maskBuffer.reset()
      expect(chainResult).toBe(maskBuffer)
      expect(maskBuffer.is()).toBe(false)
      expect(maskBuffer.get()).toEqual([])

      const nextResult = maskBuffer.go('3')
      expect(nextResult).toBe(true)
      expect(maskBuffer.is()).toBe(false)
      expect(maskBuffer.get()).toEqual([])
    })

    it('should support a complete multi-frame fast-typing cycle matching MaskEvent and MaskData', () => {
      // Frame 1: first keypress processed immediately, rapid follow-ups buffered
      expect(maskBuffer.go('1')).toBe(true)
      expect(maskBuffer.go('2')).toBe(false)
      expect(maskBuffer.go('3')).toBe(false)
      expect(maskBuffer.is()).toBe(true)

      // Animation frame consumes buffered characters and clears only chars
      const firstBatch = maskBuffer.get()
      expect(firstBatch).toEqual(['2', '3'])
      maskBuffer.resetChars()
      expect(maskBuffer.is()).toBe(false)

      // Keypress arriving before the next frame is still buffered
      expect(maskBuffer.go('4')).toBe(false)
      expect(maskBuffer.get()).toEqual(['4'])
      maskBuffer.resetChars()

      // Final frame sees empty buffer and resets buffering state completely
      expect(maskBuffer.is()).toBe(false)
      maskBuffer.reset()

      // Next typing burst starts fresh
      expect(maskBuffer.go('5')).toBe(true)
      expect(maskBuffer.get()).toEqual([])
    })

    it('should preserve exact method return types', () => {
      expectTypeOf(maskBuffer.is()).toEqualTypeOf<boolean>()
      expectTypeOf(maskBuffer.get()).toEqualTypeOf<string[]>()
      expectTypeOf(maskBuffer.add('1')).toEqualTypeOf<MaskBuffer>()
      expectTypeOf(maskBuffer.reset()).toEqualTypeOf<MaskBuffer>()
      expectTypeOf(maskBuffer.resetChars()).toEqualTypeOf<MaskBuffer>()
      expectTypeOf(maskBuffer.go('1')).toEqualTypeOf<boolean>()
      expectTypeOf(maskBuffer.goStart()).toEqualTypeOf<MaskBuffer>()
    })
  })

  describe('Boundary values, falsy inputs, and idempotent transitions', () => {
    it('should treat empty string, numeric zero character, and whitespace as valid buffered characters', () => {
      maskBuffer.goStart()

      expect(maskBuffer.go('0')).toBe(false)
      expect(maskBuffer.go('')).toBe(false)
      expect(maskBuffer.go(' ')).toBe(false)
      expect(maskBuffer.go('\t')).toBe(false)
      expect(maskBuffer.go('\n')).toBe(false)

      expect(maskBuffer.is()).toBe(true)
      expect(maskBuffer.get()).toEqual(['0', '', ' ', '\t', '\n'])
    })

    it('should count a single empty string as a buffered record', () => {
      maskBuffer.add('')
      expect(maskBuffer.is()).toBe(true)
      expect(maskBuffer.get()).toEqual([''])
    })

    it('should preserve duplicate characters and multi-character input payloads', () => {
      maskBuffer.goStart()
      maskBuffer.go('7')
      maskBuffer.go('7')
      maskBuffer.go('89')

      expect(maskBuffer.get()).toEqual(['7', '7', '89'])
    })

    it('should handle repeated idempotent calls to goStart(), resetChars(), and reset()', () => {
      expect(maskBuffer.reset().resetChars().reset()).toBe(maskBuffer)
      expect(maskBuffer.is()).toBe(false)
      expect(maskBuffer.get()).toEqual([])

      expect(maskBuffer.goStart().goStart()).toBe(maskBuffer)
      expect(maskBuffer.go('a')).toBe(false)
      expect(maskBuffer.get()).toEqual(['a'])

      maskBuffer.resetChars().resetChars()
      expect(maskBuffer.is()).toBe(false)
      expect(maskBuffer.go('b')).toBe(false)
      expect(maskBuffer.get()).toEqual(['b'])
    })
  })

  describe('Reference isolation and instance independence', () => {
    it('should keep previously retrieved character snapshots intact after resetChars() and reset()', () => {
      maskBuffer.goStart().add('a').add('b')
      const snapshotBeforeResetChars = maskBuffer.get()

      maskBuffer.resetChars()
      expect(snapshotBeforeResetChars).toEqual(['a', 'b'])
      expect(maskBuffer.get()).toEqual([])
      expect(maskBuffer.get()).not.toBe(snapshotBeforeResetChars)

      maskBuffer.add('c')
      const snapshotBeforeReset = maskBuffer.get()

      maskBuffer.reset()
      expect(snapshotBeforeReset).toEqual(['c'])
      expect(maskBuffer.get()).toEqual([])
      expect(maskBuffer.get()).not.toBe(snapshotBeforeReset)
    })

    it('should maintain completely isolated state across separate MaskBuffer instances', () => {
      const firstBuffer = new MaskBuffer()
      const secondBuffer = new MaskBuffer()

      firstBuffer.go('1')
      firstBuffer.go('2')

      expect(firstBuffer.is()).toBe(true)
      expect(firstBuffer.get()).toEqual(['2'])

      expect(secondBuffer.is()).toBe(false)
      expect(secondBuffer.get()).toEqual([])
      expect(secondBuffer.go('9')).toBe(true)
    })
  })

  describe('Multilingual and Unicode character handling', () => {
    it('should buffer Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji accurately', () => {
      const unicodeKeys = ['Й', 'я', 'ệ', 'ữ', '中', 'あ', '🚀', '👨‍👩‍👧‍👦']

      maskBuffer.goStart()
      for (const unicodeKey of unicodeKeys) {
        expect(maskBuffer.go(unicodeKey)).toBe(false)
      }

      expect(maskBuffer.is()).toBe(true)
      expect(maskBuffer.get()).toEqual(unicodeKeys)
    })
  })
})
