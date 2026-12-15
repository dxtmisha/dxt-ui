import type { ModelMessage } from 'ai'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { AiMessages } from '../AiMessages'

describe('AiMessages', () => {
  describe('Standard functional requirements (add, addUser, addAssistant, addList, set, removeLast, reset)', () => {
    it('manages conversation messages with fluent chaining and exact return types', () => {
      const history = new AiMessages()

      expect(history.isEmpty()).toBe(true)
      expect(history.getLength()).toBe(0)
      expect(history.get()).toEqual([])
      expect(history.getLast()).toBeUndefined()
      expect(history.getLastUserIndex()).toBe(-1)
      expect(history.getMaxMessages()).toBeUndefined()

      history
        .addUser('Привет — Nguyễn 🚀')
        .addAssistant('Hello!')
        .addList([
          { role: 'user', content: [{ type: 'text', text: 'Next' }] },
          { role: 'assistant', content: 'Done' }
        ])

      expect(history.isEmpty()).toBe(false)
      expect(history.getLength()).toBe(4)
      expect(history.getLastUserIndex()).toBe(2)
      expect(history.getLast()).toEqual({ role: 'assistant', content: 'Done' })

      expectTypeOf(history.get()).toEqualTypeOf<ModelMessage[]>()
      expectTypeOf(history.getLast()).toEqualTypeOf<ModelMessage | undefined>()
      const removed = history.removeLast()
      expectTypeOf(removed).toEqualTypeOf<ModelMessage | undefined>()
      expect(removed).toEqual({ role: 'assistant', content: 'Done' })
      expect(history.getLength()).toBe(3)

      expect(history.set([{ role: 'user', content: 'Fresh start' }])).toBe(history)
      expect(history.get()).toEqual([{ role: 'user', content: 'Fresh start' }])

      expect(history.reset()).toBe(history)
      expect(history.isEmpty()).toBe(true)
      expect(history.getLastUserIndex()).toBe(-1)
      expect(history.removeLast()).toBeUndefined()
    })
  })

  describe('Sliding window truncation (maxMessages) and boundary validation', () => {
    it('trims history to the most recent maxMessages entries on constructor, add, and setMaxMessages', () => {
      const history = new AiMessages(
        [
          { role: 'user', content: 'm1' },
          { role: 'assistant', content: 'm2' },
          { role: 'user', content: 'm3' }
        ],
        2
      )

      expect(history.getMaxMessages()).toBe(2)
      expect(history.get()).toEqual([
        { role: 'assistant', content: 'm2' },
        { role: 'user', content: 'm3' }
      ])

      history.addAssistant('m4')
      expect(history.get()).toEqual([
        { role: 'user', content: 'm3' },
        { role: 'assistant', content: 'm4' }
      ])

      // Invalid limits disable truncation safely
      for (const invalid of [0, -2, Number.NaN, Number.POSITIVE_INFINITY, undefined]) {
        history.setMaxMessages(invalid)
        expect(history.getMaxMessages()).toBeUndefined()
      }

      // Fractional positive values floor to integer
      history.addUser('m5')
      history.setMaxMessages(2.9)
      expect(history.getMaxMessages()).toBe(2)
      expect(history.get()).toEqual([
        { role: 'assistant', content: 'm4' },
        { role: 'user', content: 'm5' }
      ])
    })

    it('drops leading orphan tool messages when sliding-window truncation cuts mid-tool-turn', () => {
      const toolMessage: ModelMessage = {
        role: 'tool',
        content: [
          {
            type: 'tool-result',
            toolCallId: 'call-1',
            toolName: 'checkOrder',
            output: { type: 'json', value: { status: 'shipped' } }
          }
        ]
      }

      const history = new AiMessages(
        [
          { role: 'user', content: 'Check order' },
          {
            role: 'assistant',
            content: [
              { type: 'tool-call', toolCallId: 'call-1', toolName: 'checkOrder', input: { id: '1' } }
            ]
          },
          toolMessage,
          { role: 'assistant', content: 'Order shipped!' },
          { role: 'user', content: 'Thanks' }
        ],
        3
      )

      expect(history.get()).toEqual([
        { role: 'assistant', content: 'Order shipped!' },
        { role: 'user', content: 'Thanks' }
      ])
    })
  })

  describe('Defensive cloning and immutability', () => {
    it('isolates internal state from external mutations on input and output messages', () => {
      const part = { type: 'text' as const, text: 'original' }
      const inputMessage: ModelMessage = { role: 'user', content: [part] }
      const history = new AiMessages([inputMessage])

      part.text = 'mutated-input'
      expect(history.get()).toEqual([{ role: 'user', content: [{ type: 'text', text: 'original' }] }])

      const snapshot = history.get()
      const firstContent = snapshot[0]?.content
      if (Array.isArray(firstContent) && firstContent[0] && 'text' in firstContent[0]) {
        firstContent[0].text = 'mutated-output'
      }
      snapshot.push({ role: 'assistant', content: 'injected' })

      expect(history.getLength()).toBe(1)
      expect(history.get()).toEqual([{ role: 'user', content: [{ type: 'text', text: 'original' }] }])
    })
  })

  describe('Metadata entries, trimToUserStart, truncateFrom, updateAt, and JSON serialization', () => {
    it('tracks entry metadata, supports updateAt/truncateFrom, trims leading non-user turns, and round-trips toJSON/fromJSON', () => {
      const history = new AiMessages([], 3, true)
      expect(history.isTrimToUserStart()).toBe(true)

      history
        .addUser('Q1', { id: 'u-1', createdAt: 1000 })
        .addAssistant('A1', { id: 'a-1', createdAt: 1001, model: 'gpt-4o' })
        .addUser('Q2', { id: 'u-2', createdAt: 1002 })
        .addAssistant('A2', { id: 'a-2', createdAt: 1003, model: 'gpt-4o' })

      // Slicing to last 3 leaves [A1, Q2, A2], and trimToUserStart drops leading A1 -> [Q2, A2]
      expect(history.get()).toEqual([
        { role: 'user', content: 'Q2' },
        { role: 'assistant', content: 'A2' }
      ])
      expect(history.getEntry(0)).toMatchObject({ id: 'u-2', createdAt: 1002 })
      expect(history.getEntry(1)).toMatchObject({ id: 'a-2', model: 'gpt-4o' })

      // updateAt preserves id and updates message content
      expect(history.updateAt(0, { role: 'user', content: 'Q2 edited' })).toBe(true)
      expect(history.getEntry(0)).toMatchObject({
        id: 'u-2',
        message: { role: 'user', content: 'Q2 edited' }
      })

      // toJSON / fromJSON round-trip
      const snapshot = history.toJSON()
      const restored = new AiMessages().fromJSON(snapshot)
      expect(restored.getEntries()).toEqual(history.getEntries())
      expect(restored.getMaxMessages()).toBe(3)
      expect(restored.isTrimToUserStart()).toBe(true)

      // truncateFrom cuts from target index onwards
      restored.truncateFrom(1)
      expect(restored.get()).toEqual([{ role: 'user', content: 'Q2 edited' }])

      // truncateFrom(<= 0) clears all entries
      restored.truncateFrom(0)
      expect(restored.isEmpty()).toBe(true)

      // Out-of-bounds getEntry and updateAt return undefined / false safely
      expect(restored.getEntry(0)).toBeUndefined()
      expect(restored.updateAt(0, { role: 'user', content: 'Missing' })).toBe(false)
    })

    it('resets maxMessages and trimToUserStart when omitted in fromJSON snapshot', () => {
      const target = new AiMessages([], 5, true)
      const sourceSnapshot = new AiMessages()
        .addUser('Hello')
        .addAssistant('Hi there')
        .toJSON()

      target.fromJSON(sourceSnapshot)

      expect(target.getMaxMessages()).toBeUndefined()
      expect(target.isTrimToUserStart()).toBe(false)
      expect(target.get()).toEqual([
        { role: 'user', content: 'Hello' },
        { role: 'assistant', content: 'Hi there' }
      ])
    })

    it('applies meta only to the last message in addList and clones entries in setEntries', () => {
      const history = new AiMessages()

      const sampleUsage = {
        inputTokens: 10,
        outputTokens: 5,
        totalTokens: 15,
        inputTokenDetails: { noCacheTokens: 10, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 5, reasoningTokens: 0 }
      }

      history.addList(
        [
          { role: 'user', content: 'First' },
          { role: 'assistant', content: 'Second' }
        ],
        { id: 'last-id', model: 'gpt-4.1', usage: sampleUsage }
      )

      const entries = history.getEntries()
      expect(entries).toHaveLength(2)
      expect(entries[0]?.model).toBeUndefined()
      expect(entries[1]).toMatchObject({
        id: 'last-id',
        model: 'gpt-4.1',
        usage: { inputTokens: 10, outputTokens: 5, totalTokens: 15 }
      })

      const restored = new AiMessages().setEntries(entries)
      expect(restored.getEntries()).toEqual(entries)
    })
  })
})
