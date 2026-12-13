import { describe, expect, it } from 'vitest'
import { AiPrompt } from '../AiPrompt'

describe('AiPrompt', () => {
  it('adds, returns prompt string, formats toSystem(), and resets prompt', () => {
    const prompt = new AiPrompt()

    expect(prompt.get()).toBe('')
    expect(prompt.toSystem()).toBeUndefined()

    prompt
      .add('System rule 1')
      .add('System rule 2')

    expect(prompt.get()).toBe('\nSystem rule 1\nSystem rule 2')
    expect(prompt.toSystem()).toBe('System rule 1\nSystem rule 2')

    prompt.reset()
    expect(prompt.get()).toBe('')
    expect(prompt.toSystem()).toBeUndefined()
  })
})
