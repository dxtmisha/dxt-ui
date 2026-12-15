import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiClaudeCliStreamEvent, AiClaudeCliUsage } from '../../../../types/aiClaudeCliTypes'
import type { AiCliGenerateResult, AiCliStreamAction, AiCliUsage } from '../../../../types/aiCliTypes'
import { AiCliParser } from '../../AiCli/AiCliParser'
import { AiStreamJsonCliParser } from '../../AiCli/AiStreamJsonCliParser'
import { AiClaudeCliParser } from '../AiClaudeCliParser'

describe('AiClaudeCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Inheritance, envelope parsing, stream events, and usage)', () => {
    it('extends AiStreamJsonCliParser and AiCliParser with isolated stateless instances', () => {
      const firstParser = new AiClaudeCliParser()
      const secondParser = new AiClaudeCliParser()

      expect(firstParser).toBeInstanceOf(AiStreamJsonCliParser)
      expect(firstParser).toBeInstanceOf(AiCliParser)

      const firstAction = firstParser.parseStreamLine('{"type":"system","subtype":"init","session_id":"sess-a"}')
      const secondAction = secondParser.parseStreamLine('{"type":"system","subtype":"init","session_id":"sess-b"}')

      expect(firstAction).toEqual({ type: 'metadata', id: 'sess-a' })
      expect(secondAction).toEqual({ type: 'metadata', id: 'sess-b' })
      expect(firstParser.toEmptyUsage()).not.toBe(secondParser.toEmptyUsage())
    })

    it('parses Claude CLI JSON result envelope with session metadata and cache token usage', () => {
      const parser = new AiClaudeCliParser()
      const stdout = JSON.stringify({
        type: 'result',
        subtype: 'success',
        is_error: false,
        session_id: 'sess-42',
        result: 'Привет — Học tiếng Việt 🚀',
        usage: {
          input_tokens: 100,
          cache_read_input_tokens: 25,
          cache_creation_input_tokens: 15,
          output_tokens: 30
        }
      })

      const result = parser.toGenerateResult(`  ${stdout}\n`, 'claude-sonnet-4-5')

      expectTypeOf(result).toEqualTypeOf<AiCliGenerateResult>()
      expect(result.content).toEqual([{ type: 'text', text: 'Привет — Học tiếng Việt 🚀' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'success' })
      expect(result.response?.id).toBe('sess-42')
      expect(result.response?.modelId).toBe('claude-sonnet-4-5')
      expect(result.response?.timestamp).toBeInstanceOf(Date)
      expect(result.warnings).toEqual([])
      expect(result.usage).toEqual({
        inputTokens: {
          total: 140,
          noCache: 100,
          cacheRead: 25,
          cacheWrite: 15
        },
        outputTokens: {
          total: 30,
          text: 30,
          reasoning: undefined
        }
      })
    })

    it('builds normalized generate results directly via inherited createGenerateResult', () => {
      const parser = new AiClaudeCliParser()
      const usage = parser.toUsage({ input_tokens: 12, output_tokens: 8 })

      const fullResult = parser.createGenerateResult('Ready', 'claude-opus-4', {
        id: 'sess-direct',
        rawFinishReason: 'success',
        usage
      })

      expect(fullResult.content).toEqual([{ type: 'text', text: 'Ready' }])
      expect(fullResult.finishReason).toEqual({ unified: 'stop', raw: 'success' })
      expect(fullResult.response?.id).toBe('sess-direct')
      expect(fullResult.response?.modelId).toBe('claude-opus-4')
      expect(fullResult.usage).toEqual(usage)

      const emptyResult = parser.createGenerateResult('', 'default')
      expect(emptyResult.content).toEqual([])
      expect(emptyResult.response?.id).toBeUndefined()
      expect(emptyResult.usage).toEqual(parser.toEmptyUsage())
    })

    it('parses valid NDJSON stream events and maps init, delta, result, and ignored events to AiCliStreamAction', () => {
      const parser = new AiClaudeCliParser()

      const initEvent = parser.parseStreamEvent('{"type":"system","subtype":"init","session_id":"s-1"}')
      expectTypeOf(initEvent).toEqualTypeOf<AiClaudeCliStreamEvent | undefined>()
      expect(initEvent).toEqual({ type: 'system', subtype: 'init', session_id: 's-1' })

      const initAction = parser.parseStreamLine('{"type":"system","subtype":"init","session_id":"s-1"}')
      expectTypeOf(initAction).toEqualTypeOf<AiCliStreamAction | undefined>()
      expect(initAction).toEqual({
        type: 'metadata',
        id: 's-1'
      })

      // Empty or non-string session_id must be ignored instead of emitting empty metadata
      expect(parser.parseStreamLine('{"type":"system","subtype":"init","session_id":""}')).toEqual({
        type: 'ignore'
      })
      expect(parser.parseStreamLine('{"type":"system","subtype":"init","session_id":123}')).toEqual({
        type: 'ignore'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'stream_event',
        event: {
          type: 'content_block_delta',
          delta: { type: 'text_delta', text: 'Hello ' }
        }
      }))).toEqual({
        type: 'text-delta',
        delta: 'Hello '
      })

      // Non-text stream deltas must be ignored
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
        result: 'Final text',
        usage: { input_tokens: 10, output_tokens: 5 }
      }))).toEqual({
        type: 'result',
        response: 'Final text',
        finishStatus: 'success',
        usage: {
          inputTokens: { total: 10, noCache: 10, cacheRead: undefined, cacheWrite: undefined },
          outputTokens: { total: 5, text: 5, reasoning: undefined }
        }
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        is_error: true,
        result: 'Quota exceeded'
      }))).toEqual({
        type: 'result',
        response: undefined,
        finishStatus: 'error',
        usage: undefined,
        errorMessage: 'Claude Code CLI returned error: Quota exceeded',
        errorDetails: { type: 'result', is_error: true, result: 'Quota exceeded' }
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
        errorMessage: 'Claude Code CLI returned error "error_during_execution": Tool failed',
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
        errorMessage: 'Claude Code CLI returned status "error_max_turns"',
        errorDetails: {
          type: 'result',
          subtype: 'error_max_turns',
          is_error: false,
          result: ''
        }
      })

      expect(parser.parseStreamLine('{"type":"assistant","message":{"content":[]}}')).toEqual({
        type: 'ignore'
      })

      expect(parser.parseStreamEvent('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamLine('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamEvent('{"userJson":"keptAsText"}')).toBeUndefined()
    })
  })

  describe('Boundary values, zero token counts, empty/nullish inputs, and non-envelope JSON preservation', () => {
    it('preserves user-generated JSON arrays, bare type objects, and non-result JSON objects as text', () => {
      const parser = new AiClaudeCliParser()

      const arrayResult = parser.toGenerateResult('["alpha","beta"]', 'default')
      expect(arrayResult.content).toEqual([{ type: 'text', text: '["alpha","beta"]' }])

      const customJsonResult = parser.toGenerateResult('{"title":"Button","disabled":false}', 'default')
      expect(customJsonResult.content).toEqual([{ type: 'text', text: '{"title":"Button","disabled":false}' }])

      const bareTypeResult = parser.toGenerateResult('{"type":"result"}', 'default')
      expect(bareTypeResult.content).toEqual([{ type: 'text', text: '{"type":"result"}' }])

      const unrelatedResultType = parser.toGenerateResult('{"type":"result","custom":true}', 'default')
      expect(unrelatedResultType.content).toEqual([{ type: 'text', text: '{"type":"result","custom":true}' }])

      const emptyResult = parser.toGenerateResult('   \t\n  ', 'default')
      expect(emptyResult.content).toEqual([])
      expect(emptyResult.usage).toEqual(parser.toEmptyUsage())
    })

    it('normalizes empty subtype and non-string session_id in result envelopes safely', () => {
      const parser = new AiClaudeCliParser()

      const generateResult = parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          subtype: '',
          is_error: false,
          session_id: 999,
          result: 'Normalized'
        }),
        'claude-sonnet-4-5'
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
        errorMessage: 'Claude Code CLI returned error',
        errorDetails: { type: 'result', subtype: '', is_error: true, result: '   ' }
      })
    })

    it('preserves zero token counts, handles undefined/null/partial usage, and ignores non-finite numbers', () => {
      const parser = new AiClaudeCliParser()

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

    it('handles empty, whitespace, and malformed NDJSON stream lines safely', () => {
      const parser = new AiClaudeCliParser()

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
      const parser = new AiClaudeCliParser()
      const input: Readonly<AiClaudeCliUsage> = Object.freeze({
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
      const parser = new AiClaudeCliParser()
      const payload = '{"__proto__":{"type":"result","result":"polluted"}}'

      expect(parser.parseStreamEvent(payload)).toBeUndefined()
      expect(parser.parseStreamLine(payload)).toBeUndefined()

      const result = parser.toGenerateResult(payload, 'claude-sonnet-4-5')
      expect(result.content).toEqual([{ type: 'text', text: payload }])
      expect(({} as Record<string, unknown>).type).toBeUndefined()
    })

    it('preserves multilingual Unicode text (Cyrillic, Vietnamese, CJK, multi-byte Emoji) across stream deltas', () => {
      const parser = new AiClaudeCliParser()
      const multilingualText = 'Привет Мир · Học tiếng Việt (Nguyễn) · 你好世界 · 👨‍👩‍👧‍👦🔥'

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

    it('throws and notifies ErrorCenter when is_error is true or non-success subtype has empty result', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new AiClaudeCliParser()

      expect(() =>
        parser.toGenerateResult(
          JSON.stringify({
            type: 'result',
            subtype: 'error_during_execution',
            is_error: true,
            result: 'Authentication failed'
          }),
          'm1'
        )).toThrow('Claude Code CLI returned error "error_during_execution": Authentication failed')

      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'claude-cli',
        code: 'status'
      }))

      expect(() =>
        parser.toGenerateResult(
          JSON.stringify({
            type: 'result',
            is_error: true
          }),
          'm1'
        )).toThrow('Claude Code CLI returned error')

      expect(() =>
        parser.toGenerateResult(
          JSON.stringify({
            type: 'result',
            subtype: 'error_max_turns',
            is_error: false,
            result: ''
          }),
          'm1'
        )).toThrow('Claude Code CLI returned status "error_max_turns"')

      // Partial text with non-success subtype and is_error: false must succeed
      const partialResult = parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          subtype: 'error_max_turns',
          is_error: false,
          result: 'Partial answer'
        }),
        'm1'
      )
      expect(partialResult.content).toEqual([{ type: 'text', text: 'Partial answer' }])
      expect(partialResult.finishReason).toEqual({ unified: 'stop', raw: 'error_max_turns' })
    })
  })
})
