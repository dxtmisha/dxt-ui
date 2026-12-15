import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliGenerateResult, AiCliStreamAction, AiCliUsage } from '../../../../types/aiCliTypes'
import type {
  AiCursorCliAssistantMessage,
  AiCursorCliStreamEvent,
  AiCursorCliUsage
} from '../../../../types/aiCursorCliTypes'
import { AiCliParser } from '../../AiCli/AiCliParser'
import { AiStreamJsonCliParser } from '../../AiCli/AiStreamJsonCliParser'
import { AiCursorCliParser } from '../AiCursorCliParser'

class TestableAiCursorCliParser extends AiCursorCliParser {
  exposeToAssistantText(message?: Readonly<AiCursorCliAssistantMessage> | null): string {
    return this.toAssistantText(message)
  }
}

describe('AiCursorCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Inheritance, envelope parsing, assistant/stream events, and usage)', () => {
    it('extends AiStreamJsonCliParser and AiCliParser with isolated stateless instances', () => {
      const firstParser = new AiCursorCliParser()
      const secondParser = new AiCursorCliParser()

      expect(firstParser).toBeInstanceOf(AiStreamJsonCliParser)
      expect(firstParser).toBeInstanceOf(AiCliParser)

      const firstAction = firstParser.parseStreamLine('{"type":"system","subtype":"init","session_id":"cursor-a"}')
      const secondAction = secondParser.parseStreamLine('{"type":"system","subtype":"init","session_id":"cursor-b"}')

      expect(firstAction).toEqual({ type: 'metadata', id: 'cursor-a' })
      expect(secondAction).toEqual({ type: 'metadata', id: 'cursor-b' })
      expect(firstParser.toEmptyUsage()).not.toBe(secondParser.toEmptyUsage())
    })

    it('parses Cursor Agent CLI JSON result envelope with usage and session_id', () => {
      const parser = new AiCursorCliParser()
      const stdout = JSON.stringify({
        type: 'result',
        subtype: 'success',
        is_error: false,
        result: 'Cursor response',
        session_id: 'cursor-sess-1',
        usage: {
          input_tokens: 100,
          output_tokens: 45,
          cache_read_input_tokens: 30,
          cache_creation_input_tokens: 10
        }
      })

      const result = parser.toGenerateResult(`  ${stdout}\n`, 'gpt-5')

      expectTypeOf(result).toEqualTypeOf<AiCliGenerateResult>()
      expect(result.content).toEqual([{ type: 'text', text: 'Cursor response' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'success' })
      expect(result.response).toMatchObject({
        id: 'cursor-sess-1',
        modelId: 'gpt-5'
      })
      expect(result.response?.timestamp).toBeInstanceOf(Date)
      expect(result.warnings).toEqual([])
      expect(result.usage).toEqual({
        inputTokens: {
          total: 140,
          noCache: 100,
          cacheRead: 30,
          cacheWrite: 10
        },
        outputTokens: {
          total: 45,
          text: 45,
          reasoning: undefined
        }
      })
    })

    it('builds normalized generate results directly via inherited createGenerateResult', () => {
      const parser = new AiCursorCliParser()
      const usage = parser.toUsage({ input_tokens: 20, output_tokens: 12 })

      const fullResult = parser.createGenerateResult('Ready', 'gpt-5', {
        id: 'cursor-direct',
        rawFinishReason: 'success',
        usage
      })

      expect(fullResult.content).toEqual([{ type: 'text', text: 'Ready' }])
      expect(fullResult.finishReason).toEqual({ unified: 'stop', raw: 'success' })
      expect(fullResult.response?.id).toBe('cursor-direct')
      expect(fullResult.response?.modelId).toBe('gpt-5')
      expect(fullResult.usage).toEqual(usage)

      const emptyResult = parser.createGenerateResult('', 'default')
      expect(emptyResult.content).toEqual([])
      expect(emptyResult.response?.id).toBeUndefined()
      expect(emptyResult.usage).toEqual(parser.toEmptyUsage())
    })

    it('parses NDJSON stream lines for init, assistant (string and content blocks), stream_event, ignored events, and result', () => {
      const parser = new AiCursorCliParser()

      expect(parser.parseStreamEvent('plain text')).toBeUndefined()
      expect(parser.parseStreamLine('plain text')).toBeUndefined()

      const initEvent = parser.parseStreamEvent(JSON.stringify({
        type: 'system',
        subtype: 'init',
        session_id: 'cursor-stream-1'
      }))
      expectTypeOf(initEvent).toEqualTypeOf<AiCursorCliStreamEvent | undefined>()
      expect(initEvent).toEqual({
        type: 'system',
        subtype: 'init',
        session_id: 'cursor-stream-1'
      })

      const initAction = parser.parseStreamLine(JSON.stringify({
        type: 'system',
        subtype: 'init',
        session_id: 'cursor-stream-1'
      }))
      expectTypeOf(initAction).toEqualTypeOf<AiCliStreamAction | undefined>()
      expect(initAction).toEqual({
        type: 'metadata',
        id: 'cursor-stream-1'
      })

      // Empty or non-string session_id must be ignored instead of emitting empty metadata
      expect(parser.parseStreamLine('{"type":"system","subtype":"init","session_id":""}')).toEqual({
        type: 'ignore'
      })
      expect(parser.parseStreamLine('{"type":"system","subtype":"init","session_id":42}')).toEqual({
        type: 'ignore'
      })

      // Non-emitting Cursor event types are ignored
      expect(parser.parseStreamLine(JSON.stringify({ type: 'thinking', subtype: 'delta' }))).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine(JSON.stringify({ type: 'user', message: { role: 'user', content: 'Hi' } }))).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine(JSON.stringify({ type: 'tool_call', subtype: 'started' }))).toEqual({ type: 'ignore' })

      // Cursor assistant event with content block array (multiple text blocks + non-text blocks)
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant',
        message: {
          role: 'assistant',
          content: [
            { type: 'text', text: 'Hello ' },
            { type: 'tool_use', text: 'ignored-tool-text' },
            { type: 'text', text: '' },
            { type: 'text', text: 'from ' },
            { type: 'text', text: 'blocks!' }
          ]
        }
      }))).toEqual({
        type: 'text-delta',
        delta: 'Hello from blocks!'
      })

      // Cursor assistant event with plain string content
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant',
        message: {
          role: 'assistant',
          content: 'Direct string chunk'
        }
      }))).toEqual({
        type: 'text-delta',
        delta: 'Direct string chunk'
      })

      // Anthropic-compatible nested stream_event delta
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'stream_event',
        event: {
          type: 'content_block_delta',
          delta: { type: 'text_delta', text: 'Cursor!' }
        }
      }))).toEqual({
        type: 'text-delta',
        delta: 'Cursor!'
      })

      // Non-text stream_event deltas must be ignored
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'stream_event',
        event: {
          type: 'content_block_delta',
          delta: { type: 'input_json_delta', text: '{"k":1}' }
        }
      }))).toEqual({
        type: 'ignore'
      })

      // Terminal success result event
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        subtype: 'success',
        is_error: false,
        result: 'Hello Cursor!',
        usage: { input_tokens: 15, output_tokens: 8 }
      }))).toEqual({
        type: 'result',
        response: 'Hello Cursor!',
        finishStatus: 'success',
        usage: {
          inputTokens: {
            total: 15,
            noCache: 15,
            cacheRead: undefined,
            cacheWrite: undefined
          },
          outputTokens: {
            total: 8,
            text: 8,
            reasoning: undefined
          }
        }
      })

      // Terminal error result events
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        subtype: 'error',
        is_error: true,
        result: '  Unauthorized  '
      }))).toEqual({
        type: 'result',
        response: undefined,
        finishStatus: 'error',
        usage: undefined,
        errorMessage: 'Cursor Agent CLI returned error "error": Unauthorized',
        errorDetails: {
          type: 'result',
          subtype: 'error',
          is_error: true,
          result: '  Unauthorized  '
        }
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        subtype: 'error_max_turns',
        is_error: false,
        result: ''
      }))).toEqual({
        type: 'result',
        response: undefined,
        finishStatus: 'error_max_turns',
        usage: undefined,
        errorMessage: 'Cursor Agent CLI returned status "error_max_turns"',
        errorDetails: {
          type: 'result',
          subtype: 'error_max_turns',
          is_error: false,
          result: ''
        }
      })
    })
  })

  describe('Boundary values, malformed assistant payloads, zero token counts, and non-envelope JSON preservation', () => {
    it('ignores assistant events with missing, malformed, empty, or non-text message payloads', () => {
      const parser = new AiCursorCliParser()

      const ignoredAssistantEvents = [
        { type: 'assistant' },
        { type: 'assistant', message: null },
        { type: 'assistant', message: [] },
        { type: 'assistant', message: 'not-an-object' },
        { type: 'assistant', message: {} },
        { type: 'assistant', message: { role: 'assistant', content: '' } },
        { type: 'assistant', message: { role: 'assistant', content: [] } },
        { type: 'assistant', message: { role: 'assistant', content: null } },
        { type: 'assistant', message: { role: 'assistant', content: 123 } },
        { type: 'assistant', message: { role: 'assistant', content: [{ type: 'tool_use', id: 'call-1' }] } },
        { type: 'assistant', message: { role: 'assistant', content: [{ type: 'text', text: '' }] } },
        { type: 'assistant', message: { role: 'assistant', content: [null, 'raw', 42, ['nested'], { type: 'text', text: 99 }] } }
      ]

      for (const event of ignoredAssistantEvents) {
        expect(parser.parseStreamLine(JSON.stringify(event))).toEqual({ type: 'ignore' })
      }
    })

    it('extracts valid text blocks while safely skipping malformed entries in assistant content arrays', () => {
      const parser = new AiCursorCliParser()

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant',
        message: {
          role: 'assistant',
          content: [
            null,
            42,
            'str',
            ['nested'],
            { type: 'text', text: 123 },
            { type: 'image', text: 'skip' },
            { type: 'text', text: 'Valid ' },
            { type: 'text', text: 'text' }
          ]
        }
      }))).toEqual({
        type: 'text-delta',
        delta: 'Valid text'
      })
    })

    it('safely handles undefined, null, and readonly inputs in protected toAssistantText()', () => {
      const parser = new TestableAiCursorCliParser()

      expect(parser.exposeToAssistantText()).toBe('')
      expect(parser.exposeToAssistantText(null)).toBe('')

      const frozenMessage: Readonly<AiCursorCliAssistantMessage> = Object.freeze({
        role: 'assistant',
        content: [
          Object.freeze({ type: 'text', text: 'Frozen ' }),
          Object.freeze({ type: 'text', text: 'message' })
        ]
      })

      expect(parser.exposeToAssistantText(frozenMessage)).toBe('Frozen message')
      expect(frozenMessage.content).toEqual([
        { type: 'text', text: 'Frozen ' },
        { type: 'text', text: 'message' }
      ])
    })

    it('falls back to plain text for non-envelope stdout, user JSON, arrays, and empty inputs', () => {
      const parser = new AiCursorCliParser()

      const plainResult = parser.toGenerateResult('  Plain text reply  ', 'default')
      expect(plainResult.content).toEqual([{ type: 'text', text: 'Plain text reply' }])
      expect(plainResult.finishReason).toEqual({ unified: 'stop', raw: undefined })

      const arrayResult = parser.toGenerateResult('["alpha","beta"]', 'default')
      expect(arrayResult.content).toEqual([{ type: 'text', text: '["alpha","beta"]' }])

      const userJsonResult = parser.toGenerateResult('{"name":"Cursor","ok":true}', 'default')
      expect(userJsonResult.content).toEqual([{ type: 'text', text: '{"name":"Cursor","ok":true}' }])

      const bareResultType = parser.toGenerateResult('{"type":"result"}', 'default')
      expect(bareResultType.content).toEqual([{ type: 'text', text: '{"type":"result"}' }])

      const unrelatedResultType = parser.toGenerateResult('{"type":"result","custom":true}', 'default')
      expect(unrelatedResultType.content).toEqual([{ type: 'text', text: '{"type":"result","custom":true}' }])

      const emptyResult = parser.toGenerateResult('   \t\n  ', 'default')
      expect(emptyResult.content).toEqual([])
      expect(emptyResult.usage).toEqual(parser.toEmptyUsage())
    })

    it('normalizes empty subtype and non-string session_id in result envelopes safely', () => {
      const parser = new AiCursorCliParser()

      const generateResult = parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          subtype: '',
          is_error: false,
          session_id: 999,
          result: 'Normalized'
        }),
        'gpt-5'
      )

      expect(generateResult.content).toEqual([{ type: 'text', text: 'Normalized' }])
      expect(generateResult.finishReason).toEqual({ unified: 'stop', raw: undefined })
      expect(generateResult.response?.id).toBeUndefined()

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        subtype: '',
        is_error: true,
        result: '   '
      }))).toEqual({
        type: 'result',
        response: undefined,
        finishStatus: 'error',
        usage: undefined,
        errorMessage: 'Cursor Agent CLI returned error',
        errorDetails: { type: 'result', subtype: '', is_error: true, result: '   ' }
      })
    })

    it('preserves zero token counts, handles undefined/null/partial usage, and ignores non-finite numbers', () => {
      const parser = new AiCursorCliParser()

      expect(parser.toUsage()).toEqual(parser.toEmptyUsage())
      expect(parser.toUsage(null)).toEqual(parser.toEmptyUsage())
      expectTypeOf(parser.toUsage(null)).toEqualTypeOf<AiCliUsage>()

      expect(parser.toUsage({
        input_tokens: 0,
        cache_read_input_tokens: 0,
        cache_creation_input_tokens: 0,
        output_tokens: 0
      })).toEqual({
        inputTokens: {
          total: 0,
          noCache: 0,
          cacheRead: 0,
          cacheWrite: 0
        },
        outputTokens: {
          total: 0,
          text: 0,
          reasoning: undefined
        }
      })

      expect(parser.toUsage({ cache_read_input_tokens: 24 })).toEqual({
        inputTokens: {
          total: 24,
          noCache: undefined,
          cacheRead: 24,
          cacheWrite: undefined
        },
        outputTokens: {
          total: undefined,
          text: undefined,
          reasoning: undefined
        }
      })

      expect(parser.toUsage({
        input_tokens: Number.NaN,
        cache_read_input_tokens: Number.POSITIVE_INFINITY,
        output_tokens: Number.NEGATIVE_INFINITY
      })).toEqual(parser.toEmptyUsage())
    })

    it('handles empty, whitespace, and malformed NDJSON stream lines safely', () => {
      const parser = new AiCursorCliParser()

      expect(parser.parseStreamEvent('')).toBeUndefined()
      expect(parser.parseStreamEvent('   \t\n ')).toBeUndefined()
      expect(parser.parseStreamEvent('{broken json')).toBeUndefined()
      expect(parser.parseStreamEvent('{"userJson":"keptAsText"}')).toBeUndefined()
      expect(parser.parseStreamLine('')).toBeUndefined()
      expect(parser.parseStreamLine('{broken json')).toBeUndefined()
      expect(parser.parseStreamLine('["not-an-event"]')).toBeUndefined()
    })
  })

  describe('Immutability, prototype integrity, multilingual content, and ErrorCenter routing', () => {
    it('accepts readonly/frozen usage objects without mutating caller input', () => {
      const parser = new AiCursorCliParser()
      const input: Readonly<AiCursorCliUsage> = Object.freeze({
        input_tokens: 40,
        cache_read_input_tokens: 10,
        cache_creation_input_tokens: 5,
        output_tokens: 20
      })

      const usage = parser.toUsage(input)

      expect(usage.inputTokens.total).toBe(55)
      expect(usage.outputTokens.total).toBe(20)
      expect(input).toEqual({
        input_tokens: 40,
        cache_read_input_tokens: 10,
        cache_creation_input_tokens: 5,
        output_tokens: 20
      })
    })

    it('rejects prototype-pollution JSON payloads safely without polluting Object.prototype', () => {
      const parser = new AiCursorCliParser()
      const rootPayload = '{"__proto__":{"type":"result","result":"polluted"}}'
      const assistantPayload = '{"type":"assistant","message":{"__proto__":{"content":"polluted"}}}'

      expect(parser.parseStreamEvent(rootPayload)).toBeUndefined()
      expect(parser.parseStreamLine(rootPayload)).toBeUndefined()
      expect(parser.parseStreamLine(assistantPayload)).toEqual({ type: 'ignore' })

      const result = parser.toGenerateResult(rootPayload, 'gpt-5')
      expect(result.content).toEqual([{ type: 'text', text: rootPayload }])
      expect(({} as Record<string, unknown>).type).toBeUndefined()
      expect(({} as Record<string, unknown>).content).toBeUndefined()
    })

    it('preserves multilingual Unicode text (Cyrillic, Vietnamese, CJK, multi-byte Emoji) across assistant and stream_event deltas', () => {
      const parser = new AiCursorCliParser()
      const multilingualText = 'Привет Мир · Học tiếng Việt (Nguyễn) · 你好世界 · 👨‍👩‍👧‍👦🔥'

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant',
        message: {
          role: 'assistant',
          content: [{ type: 'text', text: multilingualText }]
        }
      }))).toEqual({
        type: 'text-delta',
        delta: multilingualText
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'stream_event',
        event: {
          type: 'content_block_delta',
          delta: { type: 'text_delta', text: multilingualText }
        }
      }))).toEqual({
        type: 'text-delta',
        delta: multilingualText
      })
    })

    it('throws and reports error via ErrorCenter when JSON result has is_error=true or empty non-success subtype', () => {
      const parser = new AiCursorCliParser()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

      expect(() => parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          subtype: 'error',
          is_error: true,
          result: 'Unauthorized'
        }),
        'default'
      )).toThrow('Cursor Agent CLI returned error "error": Unauthorized')

      expect(errorSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          group: 'cursor-cli',
          code: 'status',
          message: 'Cursor Agent CLI returned error "error": Unauthorized'
        })
      )

      expect(() => parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          is_error: true
        }),
        'default'
      )).toThrow('Cursor Agent CLI returned error')

      expect(() => parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          subtype: 'error_max_turns',
          is_error: false,
          result: ''
        }),
        'default'
      )).toThrow('Cursor Agent CLI returned status "error_max_turns"')

      // Partial text with non-success subtype and is_error: false must succeed
      const partialResult = parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          subtype: 'error_max_turns',
          is_error: false,
          result: 'Partial answer'
        }),
        'gpt-5'
      )
      expect(partialResult.content).toEqual([{ type: 'text', text: 'Partial answer' }])
      expect(partialResult.finishReason).toEqual({ unified: 'stop', raw: 'error_max_turns' })
    })
  })
})
