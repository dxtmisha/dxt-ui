import { describe, expect, expectTypeOf, it } from 'vitest'
import { AiCliPrompt } from '../AiCliPrompt'
import type { AiCliPromptMessage, AiCliPromptMessages } from '../../../../types/aiCliTypes'

describe('AiCliPrompt', () => {
  describe('Standard functional requirements (Single-user unwrap, multi-role formatting, and v4 parts)', () => {
    it('returns empty string for empty prompt and unwraps raw text when only a single User message exists', () => {
      const serializer = new AiCliPrompt()

      expect(serializer.toText([])).toBe('')

      const singleUser: readonly AiCliPromptMessage[] = [
        {
          role: 'user',
          content: [{ type: 'text', text: 'Explain TypeScript generics' }]
        }
      ] as const

      const result = serializer.toText(singleUser)
      expectTypeOf(result).toEqualTypeOf<string>()
      expect(result).toBe('Explain TypeScript generics')
    })

    it('formats multi-role prompts including v4 tagged SharedV4FileData, reasoning, reasoning-file, tool-call, and tool-result', () => {
      const serializer = new AiCliPrompt()

      const prompt: AiCliPromptMessages = [
        { role: 'system', content: 'Follow strict rules.' },
        {
          role: 'user',
          content: [
            {
              type: 'file',
              mediaType: 'application/pdf',
              filename: 'spec.pdf',
              data: { type: 'url', url: new URL('https://example.com/spec.pdf') }
            },
            {
              type: 'file',
              mediaType: 'image/png',
              filename: 'mockup.png',
              data: { type: 'data', data: 'iVBORw0KGgo=' }
            },
            {
              type: 'file',
              mediaType: 'text/markdown',
              filename: 'notes.md',
              data: { type: 'text', text: '# Notes' }
            },
            {
              type: 'file',
              mediaType: 'text/plain',
              data: { type: 'text', text: 'Inline text without filename' }
            },
            {
              type: 'file',
              mediaType: 'application/octet-stream',
              data: { type: 'data', data: 'AA==' }
            },
            {
              type: 'file',
              mediaType: 'image/webp',
              data: new URL('https://example.com/raw-url.webp') as never
            },
            { type: 'text', text: 'Implement spec — Привет — Nguyễn 🚀' }
          ]
        },
        {
          role: 'assistant',
          content: [
            { type: 'reasoning', text: 'Checking spec...' },
            {
              type: 'reasoning-file',
              mediaType: 'image/png',
              data: { type: 'url', url: new URL('https://example.com/chart.png') }
            },
            {
              type: 'tool-call',
              toolCallId: 'call-1',
              toolName: 'readSpec',
              input: { page: 1 }
            }
          ]
        },
        {
          role: 'tool',
          content: [
            {
              type: 'tool-result',
              toolCallId: 'call-1',
              toolName: 'readSpec',
              output: { type: 'json', value: { ok: true } }
            }
          ]
        }
      ]

      expect(serializer.toText(prompt)).toBe([
        'System:\nFollow strict rules.',
        [
          'User:',
          '[File (application/pdf): https://example.com/spec.pdf]',
          '[File (image/png): mockup.png]',
          '[File (text/markdown): notes.md]\n# Notes',
          'Inline text without filename',
          '[File (application/octet-stream)]',
          '[File (image/webp): https://example.com/raw-url.webp]',
          'Implement spec — Привет — Nguyễn 🚀'
        ].join('\n'),
        [
          'Assistant:',
          'Checking spec...',
          '[File (image/png): https://example.com/chart.png]',
          '[Tool Call (readSpec): {"page":1}]'
        ].join('\n'),
        'Tool:\n{"type":"json","value":{"ok":true}}'
      ].join('\n\n'))
    })
  })

  describe('Boundary values, falsy system strings, and serialization resilience', () => {
    it('preserves valid falsy-like system strings (0, false, [], null, undefined) while skipping empty/whitespace', () => {
      const serializer = new AiCliPrompt()

      for (const systemText of ['0', 'false', '[]', 'null', 'undefined']) {
        const prompt: AiCliPromptMessages = [
          { role: 'system', content: systemText },
          { role: 'user', content: [{ type: 'text', text: 'Check' }] }
        ]

        expect(serializer.toText(prompt)).toBe(`System:\n${systemText}\n\nUser:\nCheck`)
      }

      const whitespaceOnlySystem: AiCliPromptMessages = [
        { role: 'system', content: '   \t\n  ' },
        { role: 'user', content: [{ type: 'text', text: 'Only user remains' }] }
      ]
      expect(serializer.toText(whitespaceOnlySystem)).toBe('Only user remains')
    })

    it('handles circular structures, undefined, BigInt, and null-prototype circular objects without throwing', () => {
      const serializer = new AiCliPrompt()
      const circular: Record<string, unknown> = {}
      circular.self = circular

      const nullProtoCircular = Object.create(null) as Record<string, unknown>
      nullProtoCircular.self = nullProtoCircular

      const prompt: AiCliPromptMessages = [
        { role: 'system', content: '' },
        { role: 'user', content: [{ type: 'text', text: '' }] },
        {
          role: 'assistant',
          content: [
            { type: 'custom', kind: 'vendor-meta' } as never,
            {
              type: 'tool-call',
              toolCallId: 'c-undef',
              toolName: 'noop',
              input: undefined
            },
            {
              type: 'tool-call',
              toolCallId: 'c-bigint',
              toolName: 'big',
              input: 42n as never
            }
          ]
        },
        {
          role: 'tool',
          content: [
            {
              type: 'tool-result',
              toolCallId: 'c-2',
              toolName: 'broken',
              output: circular as never
            },
            {
              type: 'tool-result',
              toolCallId: 'c-3',
              toolName: 'nullProto',
              output: nullProtoCircular as never
            }
          ]
        }
      ]

      expect(serializer.toText(prompt)).toBe([
        'Assistant:\n[Tool Call (noop): undefined]\n[Tool Call (big): 42]',
        'Tool:\n[object Object]\n[Unserializable]'
      ].join('\n\n'))
    })

    it('does not mutate caller-passed prompt arrays', () => {
      const serializer = new AiCliPrompt()
      const prompt: AiCliPromptMessages = [
        { role: 'user', content: [{ type: 'text', text: 'Immutable check' }] }
      ]
      const snapshot = structuredClone(prompt)

      serializer.toText(prompt)
      expect(prompt).toEqual(snapshot)
    })
  })
})
