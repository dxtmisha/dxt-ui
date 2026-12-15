import type { TextPart } from 'ai'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { AiContents } from '../AiContents'

describe('AiContents', () => {
  describe('Standard functional requirements (Happy path, chaining, and types)', () => {
    it('initializes empty and returns empty arrays from get() and toParts()', () => {
      const contents = new AiContents()

      expect(contents.get()).toEqual([])
      expect(contents.toParts()).toEqual([])
    })

    it('adds text items with fluent chaining, preserves insertion order, and converts to TextPart[]', () => {
      const contents = new AiContents()

      expect(contents.add('First context')).toBe(contents)
      expect(contents.add('Second context')).toBe(contents)

      expect(contents.get()).toEqual(['First context', 'Second context'])
      expect(contents.toParts()).toEqual([
        { type: 'text', text: 'First context' },
        { type: 'text', text: 'Second context' }
      ])
    })

    it('resets accumulated items and allows reusing the same instance', () => {
      const contents = new AiContents()

      contents.add('Initial').add('Secondary')
      expect(contents.reset()).toBe(contents)
      expect(contents.get()).toEqual([])
      expect(contents.toParts()).toEqual([])

      contents.add('After reset')
      expect(contents.get()).toEqual(['After reset'])
      expect(contents.toParts()).toEqual([{ type: 'text', text: 'After reset' }])
    })

    it('exposes exact return types for public methods', () => {
      const contents = new AiContents()

      expectTypeOf(contents.get()).toEqualTypeOf<string[]>()
      expectTypeOf(contents.add('text')).toEqualTypeOf<AiContents>()
      expectTypeOf(contents.reset()).toEqualTypeOf<AiContents>()
      expectTypeOf(contents.toParts()).toEqualTypeOf<TextPart[]>()
    })
  })

  describe('Boundary values and multilingual Unicode inputs', () => {
    it('preserves empty strings, whitespace-only strings, and numeric string literals', () => {
      const contents = new AiContents()

      contents
        .add('')
        .add('   \t\n  ')
        .add('0')
        .add('false')

      expect(contents.get()).toEqual(['', '   \t\n  ', '0', 'false'])
      expect(contents.toParts()).toEqual([
        { type: 'text', text: '' },
        { type: 'text', text: '   \t\n  ' },
        { type: 'text', text: '0' },
        { type: 'text', text: 'false' }
      ])
    })

    it('preserves Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji accurately', () => {
      const contents = new AiContents()
      const samples = [
        'Привет Мир',
        'Học tiếng Việt — Nguyễn',
        '你好 世界 / こんにちは',
        '🚀 🔥 👨‍👩‍👧‍👦'
      ]

      for (const sample of samples) {
        contents.add(sample)
      }

      expect(contents.get()).toEqual(samples)
      expect(contents.toParts()).toEqual(
        samples.map(text => ({ type: 'text', text }))
      )
    })
  })

  describe('Immutability and instance isolation', () => {
    it('returns defensive copies from get() and fresh part objects from toParts()', () => {
      const contents = new AiContents()
      contents.add('Immutable entry')

      const snapshot = contents.get()
      snapshot.push('Mutated')
      snapshot[0] = 'Overwritten'

      expect(contents.get()).toEqual(['Immutable entry'])

      const parts = contents.toParts()
      parts[0]!.text = 'Changed part'
      parts.push({ type: 'text', text: 'Extra' })

      expect(contents.toParts()).toEqual([{ type: 'text', text: 'Immutable entry' }])
    })

    it('keeps separate AiContents instances completely isolated', () => {
      const first = new AiContents()
      const second = new AiContents()

      first.add('Only in first')
      second.add('Only in second')

      expect(first.get()).toEqual(['Only in first'])
      expect(second.get()).toEqual(['Only in second'])

      first.reset()
      expect(first.get()).toEqual([])
      expect(second.get()).toEqual(['Only in second'])
    })
  })
})
