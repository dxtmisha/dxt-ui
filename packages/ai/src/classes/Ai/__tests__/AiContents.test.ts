import { describe, expect, it } from 'vitest'
import { AiContents } from '../AiContents'

describe('AiContents', () => {
  it('adds, returns defensive copy, converts to TextPart[], and resets contents', () => {
    const contents = new AiContents()

    contents
      .add('First context')
      .add('Second context')

    expect(contents.get()).toEqual(['First context', 'Second context'])

    // Immutability of returned array
    contents.get().push('Mutated')
    expect(contents.get()).toHaveLength(2)

    expect(contents.toParts()).toEqual([
      { type: 'text', text: 'First context' },
      { type: 'text', text: 'Second context' }
    ])

    contents.reset()
    expect(contents.get()).toEqual([])
    expect(contents.toParts()).toEqual([])
  })
})
