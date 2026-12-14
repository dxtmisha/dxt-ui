import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiClaudeCliStreamEvent } from '../../../../types/aiClaudeCliTypes'
import type { AiCliGenerateResult, AiCliStreamAction, AiCliUsage } from '../../../../types/aiCliTypes'
import { AiClaudeCliParser } from '../AiClaudeCliParser'

describe('AiClaudeCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Envelope parsing, stream events, and usage)', () => {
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

      // Empty session_id must be ignored instead of emitting empty metadata
      expect(parser.parseStreamLine('{"type":"system","subtype":"init","session_id":""}')).toEqual({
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

      expect(parser.parseStreamLine('{"type":"assistant","message":{"content":[]}}')).toEqual({
        type: 'ignore'
      })

      expect(parser.parseStreamEvent('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamLine('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamEvent('{"userJson":"keptAsText"}')).toBeUndefined()
    })
  })

  describe('Boundary values, zero token counts, non-envelope JSON preservation, and ErrorCenter error routing', () => {
    it('preserves user-generated JSON arrays and non-result JSON objects as text', () => {
      const parser = new AiClaudeCliParser()

      const arrayResult = parser.toGenerateResult('["alpha","beta"]', 'default')
      expect(arrayResult.content).toEqual([{ type: 'text', text: '["alpha","beta"]' }])

      const customJsonResult = parser.toGenerateResult('{"title":"Button","disabled":false}', 'default')
      expect(customJsonResult.content).toEqual([{ type: 'text', text: '{"title":"Button","disabled":false}' }])

      const emptyResult = parser.toGenerateResult('   ', 'default')
      expect(emptyResult.content).toEqual([])
    })

    it('preserves zero token counts and ignores non-finite usage numbers safely', () => {
      const parser = new AiClaudeCliParser()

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

      const usage: AiCliUsage = parser.toUsage({
        input_tokens: Number.NaN,
        cache_read_input_tokens: Number.POSITIVE_INFINITY,
        output_tokens: Number.NEGATIVE_INFINITY
      })

      expect(usage).toEqual(parser.toEmptyUsage())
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
