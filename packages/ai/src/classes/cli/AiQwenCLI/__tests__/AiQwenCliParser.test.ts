import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliGenerateResult, AiCliStreamAction, AiCliUsage } from '../../../../types/aiCliTypes'
import type { AiQwenCliStreamEvent, AiQwenCliUsage } from '../../../../types/aiQwenCliTypes'
import { AiCliParser } from '../../AiCli/AiCliParser'
import { AiStreamJsonCliParser } from '../../AiCli/AiStreamJsonCliParser'
import { AiQwenCliParser } from '../AiQwenCliParser'

describe('AiQwenCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Inheritance, single/array envelope parsing, stream events, and usage)', () => {
    it('extends AiStreamJsonCliParser and AiCliParser with isolated stateless instances', () => {
      const firstParser = new AiQwenCliParser()
      const secondParser = new AiQwenCliParser()

      expect(firstParser).toBeInstanceOf(AiStreamJsonCliParser)
      expect(firstParser).toBeInstanceOf(AiCliParser)

      const firstAction = firstParser.parseStreamLine('{"type":"system","subtype":"init","session_id":"qwen-a"}')
      const secondAction = secondParser.parseStreamLine('{"type":"system","subtype":"init","session_id":"qwen-b"}')

      expect(firstAction).toEqual({ type: 'metadata', id: 'qwen-a' })
      expect(secondAction).toEqual({ type: 'metadata', id: 'qwen-b' })
      expect(firstParser.toEmptyUsage()).not.toBe(secondParser.toEmptyUsage())
    })

    it('parses a single Qwen CLI JSON result envelope with session metadata and cache token usage', () => {
      const parser = new AiQwenCliParser()
      const stdout = JSON.stringify({
        type: 'result',
        subtype: 'success',
        is_error: false,
        session_id: 'qwen-single-1',
        result: 'Single envelope response',
        usage: {
          input_tokens: 80,
          cache_read_input_tokens: 15,
          cache_creation_input_tokens: 5,
          output_tokens: 25
        }
      })

      const result = parser.toGenerateResult(`  ${stdout}\n`, 'qwen3-coder-plus')

      expectTypeOf(result).toEqualTypeOf<AiCliGenerateResult>()
      expect(result.content).toEqual([{ type: 'text', text: 'Single envelope response' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'success' })
      expect(result.response?.id).toBe('qwen-single-1')
      expect(result.response?.modelId).toBe('qwen3-coder-plus')
      expect(result.response?.timestamp).toBeInstanceOf(Date)
      expect(result.warnings).toEqual([])
      expect(result.usage).toEqual({
        inputTokens: {
          total: 100,
          noCache: 80,
          cacheRead: 15,
          cacheWrite: 5
        },
        outputTokens: {
          total: 25,
          text: 25,
          reasoning: undefined
        }
      })
    })

    it('parses a JSON array of event objects and selects the latest result envelope', () => {
      const parser = new AiQwenCliParser()
      const stdoutArray = JSON.stringify([
        { type: 'system', subtype: 'init', session_id: 'qwen-sess-1' },
        {
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'Earlier result',
          session_id: 'qwen-sess-1',
          usage: { input_tokens: 10, output_tokens: 5 }
        },
        { type: 'assistant', message: { content: [] } },
        {
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'Qwen final response',
          session_id: 'qwen-sess-2',
          usage: {
            input_tokens: 90,
            output_tokens: 35,
            cache_read_input_tokens: 20,
            cache_creation_input_tokens: 5
          }
        }
      ])

      const result = parser.toGenerateResult(stdoutArray, 'qwen3-coder-plus')

      expect(result.content).toEqual([{ type: 'text', text: 'Qwen final response' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'success' })
      expect(result.response).toMatchObject({
        id: 'qwen-sess-2',
        modelId: 'qwen3-coder-plus'
      })
      expect(result.usage).toEqual({
        inputTokens: {
          total: 115,
          noCache: 90,
          cacheRead: 20,
          cacheWrite: 5
        },
        outputTokens: {
          total: 35,
          text: 35,
          reasoning: undefined
        }
      })
    })

    it('builds normalized generate results directly via inherited createGenerateResult', () => {
      const parser = new AiQwenCliParser()
      const usage = parser.toUsage({ input_tokens: 12, output_tokens: 8 })

      const fullResult = parser.createGenerateResult('Ready', 'qwen3-coder-flash', {
        id: 'qwen-direct',
        rawFinishReason: 'success',
        usage
      })

      expect(fullResult.content).toEqual([{ type: 'text', text: 'Ready' }])
      expect(fullResult.finishReason).toEqual({ unified: 'stop', raw: 'success' })
      expect(fullResult.response?.id).toBe('qwen-direct')
      expect(fullResult.response?.modelId).toBe('qwen3-coder-flash')
      expect(fullResult.usage).toEqual(usage)

      const emptyResult = parser.createGenerateResult('', 'default')
      expect(emptyResult.content).toEqual([])
      expect(emptyResult.response?.id).toBeUndefined()
      expect(emptyResult.usage).toEqual(parser.toEmptyUsage())
    })

    it('parses NDJSON stream events and maps init, stream_event text_delta, assistant, and result to AiCliStreamAction', () => {
      const parser = new AiQwenCliParser()

      const initEvent = parser.parseStreamEvent('{"type":"system","subtype":"init","session_id":"qwen-stream-1"}')
      expectTypeOf(initEvent).toEqualTypeOf<AiQwenCliStreamEvent | undefined>()
      expect(initEvent).toEqual({ type: 'system', subtype: 'init', session_id: 'qwen-stream-1' })

      const initAction = parser.parseStreamLine('{"type":"system","subtype":"init","session_id":"qwen-stream-1"}')
      expectTypeOf(initAction).toEqualTypeOf<AiCliStreamAction | undefined>()
      expect(initAction).toEqual({
        type: 'metadata',
        id: 'qwen-stream-1'
      })

      expect(parser.parseStreamLine('{"type":"system","subtype":"init","session_id":""}')).toEqual({
        type: 'ignore'
      })
      expect(parser.parseStreamLine('{"type":"system","subtype":"init","session_id":123}')).toEqual({
        type: 'ignore'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant'
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'user'
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'stream_event',
        event: {
          type: 'content_block_delta',
          delta: { type: 'text_delta', text: 'Qwen!' }
        }
      }))).toEqual({
        type: 'text-delta',
        delta: 'Qwen!'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'stream_event',
        event: {
          type: 'content_block_delta',
          delta: { type: 'input_json_delta', text: '{"k":1}' }
        }
      }))).toEqual({
        type: 'ignore'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        subtype: 'success',
        is_error: false,
        result: 'Qwen!',
        usage: { input_tokens: 15, output_tokens: 8 }
      }))).toEqual({
        type: 'result',
        response: 'Qwen!',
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

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        subtype: 'error_during_execution',
        is_error: true,
        result: '  Tool failed  '
      }))).toEqual({
        type: 'result',
        response: undefined,
        finishStatus: 'error_during_execution',
        usage: undefined,
        errorMessage: 'Qwen Code CLI returned error "error_during_execution": Tool failed',
        errorDetails: {
          type: 'result',
          subtype: 'error_during_execution',
          is_error: true,
          result: '  Tool failed  '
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
        errorMessage: 'Qwen Code CLI returned status "error_max_turns"',
        errorDetails: {
          type: 'result',
          subtype: 'error_max_turns',
          is_error: false,
          result: ''
        }
      })

      expect(parser.parseStreamEvent('plain text')).toBeUndefined()
      expect(parser.parseStreamLine('plain text')).toBeUndefined()
      expect(parser.parseStreamEvent('{"userJson":"keptAsText"}')).toBeUndefined()
    })
  })

  describe('Boundary values, zero token counts, empty/nullish inputs, and non-envelope JSON preservation', () => {
    it('falls back to plain text for non-envelope JSON objects, empty arrays, and user JSON arrays', () => {
      const parser = new AiQwenCliParser()

      const plainResult = parser.toGenerateResult('  Plain text reply  ', 'default')
      expect(plainResult.content).toEqual([{ type: 'text', text: 'Plain text reply' }])
      expect(plainResult.finishReason).toEqual({ unified: 'stop', raw: undefined })

      const emptyArrayResult = parser.toGenerateResult('[]', 'default')
      expect(emptyArrayResult.content).toEqual([{ type: 'text', text: '[]' }])

      const userArrayResult = parser.toGenerateResult('["alpha","beta"]', 'default')
      expect(userArrayResult.content).toEqual([{ type: 'text', text: '["alpha","beta"]' }])

      const arrayWithoutResultEnvelope = parser.toGenerateResult(
        JSON.stringify([null, 42, 'text', { type: 'system', subtype: 'init' }, { type: 'result' }]),
        'default'
      )
      expect(arrayWithoutResultEnvelope.content).toEqual([{
        type: 'text',
        text: JSON.stringify([null, 42, 'text', { type: 'system', subtype: 'init' }, { type: 'result' }])
      }])

      const bareTypeResult = parser.toGenerateResult('{"type":"result"}', 'default')
      expect(bareTypeResult.content).toEqual([{ type: 'text', text: '{"type":"result"}' }])

      const unrelatedResultType = parser.toGenerateResult('{"type":"result","custom":true}', 'default')
      expect(unrelatedResultType.content).toEqual([{ type: 'text', text: '{"type":"result","custom":true}' }])

      const emptyWhitespace = parser.toGenerateResult('   \t\n  ', 'default')
      expect(emptyWhitespace.content).toEqual([])
      expect(emptyWhitespace.usage).toEqual(parser.toEmptyUsage())
    })

    it('normalizes empty subtype and non-string session_id in result envelopes safely', () => {
      const parser = new AiQwenCliParser()

      const generateResult = parser.toGenerateResult(
        JSON.stringify([
          { type: 'system', subtype: 'init' },
          {
            type: 'result',
            subtype: '',
            is_error: false,
            session_id: 999,
            result: 'Normalized'
          }
        ]),
        'qwen3-coder-plus'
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
        errorMessage: 'Qwen Code CLI returned error',
        errorDetails: { type: 'result', subtype: '', is_error: true, result: '   ' }
      })
    })

    it('preserves zero token counts, handles undefined/null/partial usage, and ignores non-finite numbers', () => {
      const parser = new AiQwenCliParser()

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

      expect(parser.toUsage({ cache_read_input_tokens: 18 })).toEqual({
        inputTokens: {
          total: 18,
          noCache: undefined,
          cacheRead: 18,
          cacheWrite: undefined
        },
        outputTokens: {
          total: undefined,
          text: undefined,
          reasoning: undefined
        }
      })

      const usage: AiCliUsage = parser.toUsage({
        input_tokens: Number.NaN,
        cache_read_input_tokens: Number.POSITIVE_INFINITY,
        output_tokens: Number.NEGATIVE_INFINITY
      })

      expect(usage).toEqual(parser.toEmptyUsage())
    })

    it('handles empty, whitespace, malformed, and array NDJSON stream lines safely', () => {
      const parser = new AiQwenCliParser()

      expect(parser.parseStreamEvent('')).toBeUndefined()
      expect(parser.parseStreamEvent('   \t\n ')).toBeUndefined()
      expect(parser.parseStreamEvent('{broken json')).toBeUndefined()
      expect(parser.parseStreamLine('')).toBeUndefined()
      expect(parser.parseStreamLine('{broken json')).toBeUndefined()
      expect(parser.parseStreamLine('["not-an-event"]')).toBeUndefined()
    })
  })

  describe('Immutability, prototype integrity, multilingual content, and ErrorCenter routing', () => {
    it('accepts readonly/frozen usage objects without mutating caller input', () => {
      const parser = new AiQwenCliParser()
      const input: Readonly<AiQwenCliUsage> = Object.freeze({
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

    it('rejects prototype-pollution JSON payloads in both objects and arrays without polluting Object.prototype', () => {
      const parser = new AiQwenCliParser()
      const objectPayload = '{"__proto__":{"type":"result","result":"polluted"}}'
      const arrayPayload = '[{"__proto__":{"type":"result","result":"polluted"}}]'

      expect(parser.parseStreamEvent(objectPayload)).toBeUndefined()
      expect(parser.parseStreamLine(objectPayload)).toBeUndefined()

      const objectResult = parser.toGenerateResult(objectPayload, 'qwen3-coder-plus')
      expect(objectResult.content).toEqual([{ type: 'text', text: objectPayload }])

      const arrayResult = parser.toGenerateResult(arrayPayload, 'qwen3-coder-plus')
      expect(arrayResult.content).toEqual([{ type: 'text', text: arrayPayload }])
      expect(({} as Record<string, unknown>).type).toBeUndefined()
    })

    it('preserves multilingual Unicode text (Cyrillic, Vietnamese, CJK, multi-byte Emoji) across array envelopes and stream deltas', () => {
      const parser = new AiQwenCliParser()
      const multilingualText = 'Привет Мир · Học tiếng Việt (Nguyễn) · 你好世界 · 👨‍👩‍👧‍👦🔥'

      const arrayResult = parser.toGenerateResult(
        JSON.stringify([
          { type: 'system', subtype: 'init', session_id: 'qwen-unicode' },
          { type: 'result', subtype: 'success', is_error: false, result: multilingualText }
        ]),
        'qwen3-coder-plus'
      )
      expect(arrayResult.content).toEqual([{ type: 'text', text: multilingualText }])

      const action = parser.parseStreamLine(JSON.stringify({
        type: 'stream_event',
        event: {
          type: 'content_block_delta',
          delta: { type: 'text_delta', text: multilingualText }
        }
      }))
      expect(action).toEqual({
        type: 'text-delta',
        delta: multilingualText
      })
    })

    it('throws and reports error via ErrorCenter for single and array envelopes with is_error=true or empty non-success status', () => {
      const parser = new AiQwenCliParser()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

      expect(() => parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          subtype: 'error_during_execution',
          is_error: true,
          result: 'Rate limit exceeded'
        }),
        'default'
      )).toThrow('Qwen Code CLI returned error "error_during_execution": Rate limit exceeded')

      expect(errorSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          group: 'qwen-cli',
          code: 'status',
          message: 'Qwen Code CLI returned error "error_during_execution": Rate limit exceeded'
        })
      )

      expect(() => parser.toGenerateResult(
        JSON.stringify([
          { type: 'system', subtype: 'init', session_id: 'qwen-err-1' },
          {
            type: 'result',
            is_error: true
          }
        ]),
        'default'
      )).toThrow('Qwen Code CLI returned error')

      expect(() => parser.toGenerateResult(
        JSON.stringify([
          {
            type: 'result',
            subtype: 'error_max_turns',
            is_error: false,
            result: ''
          }
        ]),
        'default'
      )).toThrow('Qwen Code CLI returned status "error_max_turns"')

      // Partial text with non-success subtype and is_error: false must succeed
      const partialResult = parser.toGenerateResult(
        JSON.stringify([
          {
            type: 'result',
            subtype: 'error_max_turns',
            is_error: false,
            result: 'Partial answer'
          }
        ]),
        'qwen3-coder-plus'
      )
      expect(partialResult.content).toEqual([{ type: 'text', text: 'Partial answer' }])
      expect(partialResult.finishReason).toEqual({ unified: 'stop', raw: 'error_max_turns' })
    })
  })
})
