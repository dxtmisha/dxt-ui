import { describe, expect, expectTypeOf, it } from 'vitest'
import { AiPrompt } from '../AiPrompt'

describe('AiPrompt', () => {
  describe('Standard functional requirements (Happy path, chaining, and types)', () => {
    it('initializes empty and returns undefined from toSystem()', () => {
      const prompt = new AiPrompt()

      expect(prompt.get()).toBe('')
      expect(prompt.toSystem()).toBeUndefined()
    })

    it('appends lines with fluent chaining, formats toSystem(), and resets cleanly', () => {
      const prompt = new AiPrompt()

      expect(prompt.add('System rule 1')).toBe(prompt)
      expect(prompt.add('System rule 2')).toBe(prompt)

      expect(prompt.get()).toBe('\nSystem rule 1\nSystem rule 2')
      expect(prompt.toSystem()).toBe('System rule 1\nSystem rule 2')

      expect(prompt.reset()).toBe(prompt)
      expect(prompt.get()).toBe('')
      expect(prompt.toSystem()).toBeUndefined()

      prompt.add('Fresh rule')
      expect(prompt.toSystem()).toBe('Fresh rule')
    })

    it('exposes exact return types for public methods', () => {
      const prompt = new AiPrompt()

      expectTypeOf(prompt.get()).toEqualTypeOf<string>()
      expectTypeOf(prompt.add('rule')).toEqualTypeOf<AiPrompt>()
      expectTypeOf(prompt.reset()).toEqualTypeOf<AiPrompt>()
      expectTypeOf(prompt.toSystem()).toEqualTypeOf<string | undefined>()
    })
  })

  describe('Boundary values, Unicode inputs, and instance isolation', () => {
    it('returns undefined from toSystem() for empty or whitespace-only prompts and preserves falsy-like strings', () => {
      const prompt = new AiPrompt()

      prompt.add('').add('   \t\n  ')
      expect(prompt.toSystem()).toBeUndefined()

      prompt.reset().add('0')
      expect(prompt.toSystem()).toBe('0')

      prompt.reset().add('false')
      expect(prompt.toSystem()).toBe('false')
    })

    it('preserves multiline blocks and multilingual Unicode text accurately', () => {
      const prompt = new AiPrompt()

      prompt
        .add('Привет Мир')
        .add('Học tiếng Việt — Nguyễn')
        .add('你好 / こんにちは 🚀')

      expect(prompt.toSystem()).toBe('Привет Мир\nHọc tiếng Việt — Nguyễn\n你好 / こんにちは 🚀')
    })

    it('keeps separate AiPrompt instances completely isolated', () => {
      const first = new AiPrompt()
      const second = new AiPrompt()

      first.add('Rule A')
      second.add('Rule B')

      first.reset()
      expect(first.toSystem()).toBeUndefined()
      expect(second.toSystem()).toBe('Rule B')
    })
  })
})
