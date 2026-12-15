import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiAntigravityCliParser } from '../AiAntigravityCliParser'
import type { AiAntigravityCliStreamEvent, AiAntigravityCliUsage } from '../../../../types/aiAntigravityCliTypes'
import type { AiCliGenerateResult, AiCliStreamAction, AiCliUsage } from '../../../../types/aiCliTypes'

describe('AiAntigravityCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Envelope parsing, stream events, parseStreamLine, and usage)', () => {
    it('parses CLI JSON result envelope with usage and conversation metadata', () => {
      const parser = new AiAntigravityCliParser()
      const stdout = JSON.stringify({
        conversation_id: 'conv-42',
        status: 'SUCCESS',
        response: 'Completed response',
        usage: {
          input_tokens: 100,
          output_tokens: 30,
          thinking_tokens: 10,
          cache_read_tokens: 25,
          total_tokens: 130
        }
      })

      const result = parser.toGenerateResult(`  ${stdout}\n`, 'gemini-4-hydrogen')

      expectTypeOf(result).toEqualTypeOf<AiCliGenerateResult>()
      expect(result.content).toEqual([{ type: 'text', text: 'Completed response' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'SUCCESS' })
      expect(result.response?.id).toBe('conv-42')
      expect(result.response?.modelId).toBe('gemini-4-hydrogen')
      expect(result.response?.timestamp).toBeInstanceOf(Date)
      expect(result.warnings).toEqual([])
      expect(result.usage).toEqual({
        inputTokens: {
          total: 100,
          noCache: undefined,
          cacheRead: 25,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 30,
          text: 20,
          reasoning: 10
        }
      })
    })

    it('parses partial CLI JSON envelopes and omits blank conversation_id from response metadata', () => {
      const parser = new AiAntigravityCliParser()

      const responseOnly = parser.toGenerateResult(
        JSON.stringify({ response: 'Only text' }),
        'm-response'
      )
      expect(responseOnly.content).toEqual([{ type: 'text', text: 'Only text' }])
      expect(responseOnly.finishReason).toEqual({ unified: 'stop', raw: undefined })
      expect(responseOnly.usage).toEqual(parser.toEmptyUsage())
      expect(responseOnly.response?.id).toBeUndefined()

      const emptySuccess = parser.toGenerateResult(
        JSON.stringify({ conversation_id: '', status: 'SUCCESS', response: '' }),
        'm-empty'
      )
      expect(emptySuccess.content).toEqual([])
      expect(emptySuccess.finishReason).toEqual({ unified: 'stop', raw: 'SUCCESS' })
      expect(emptySuccess.response?.id).toBeUndefined()

      const usageOnly = parser.toGenerateResult(
        JSON.stringify({ usage: { input_tokens: 12, output_tokens: 4 } }),
        'm-usage'
      )
      expect(usageOnly.content).toEqual([])
      expect(usageOnly.usage.inputTokens.total).toBe(12)
      expect(usageOnly.usage.outputTokens.total).toBe(4)
    })

    it('parses valid NDJSON stream events and maps them to normalized AiCliStreamAction', () => {
      const parser = new AiAntigravityCliParser()

      const initEvent = parser.parseStreamEvent('{"event":"init","conversation_id":"c-1"}')
      expectTypeOf(initEvent).toEqualTypeOf<AiAntigravityCliStreamEvent | undefined>()
      expect(initEvent).toEqual({ event: 'init', conversation_id: 'c-1' })

      const initAction = parser.parseStreamLine('{"event":"init","conversation_id":"c-1"}')
      expectTypeOf(initAction).toEqualTypeOf<AiCliStreamAction | undefined>()
      expect(initAction).toEqual({ type: 'metadata', id: 'c-1' })

      expect(parser.parseStreamLine(JSON.stringify({
        event: 'step_update',
        step_update: { step_type: 'agent_response', text_delta: 'Chunk 1' }
      }))).toEqual({ type: 'text-delta', delta: 'Chunk 1' })

      expect(parser.parseStreamLine(JSON.stringify({
        event: 'step_update',
        step_update: { step_type: 'tool_call', text_delta: 'ignored' }
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        event: 'result',
        result: {
          status: 'SUCCESS',
          response: 'Done',
          usage: { input_tokens: 10, output_tokens: 4 }
        }
      }))).toEqual({
        type: 'result',
        response: 'Done',
        finishStatus: 'SUCCESS',
        usage: {
          inputTokens: { total: 10, noCache: undefined, cacheRead: undefined, cacheWrite: undefined },
          outputTokens: { total: 4, text: 4, reasoning: undefined }
        }
      })

      expect(parser.parseStreamLine(JSON.stringify({ event: 'heartbeat' }))).toEqual({ type: 'ignore' })
    })

    it('normalizes full, partial, null, and undefined token usage payloads', () => {
      const parser = new AiAntigravityCliParser()

      expect(parser.toUsage()).toEqual(parser.toEmptyUsage())
      expect(parser.toUsage(null)).toEqual(parser.toEmptyUsage())
      expect(parser.toUsage({})).toEqual(parser.toEmptyUsage())

      const outputOnly = parser.toUsage({ output_tokens: 15 })
      expect(outputOnly.outputTokens).toEqual({
        total: 15,
        text: 15,
        reasoning: undefined
      })

      const reasoningOnly = parser.toUsage({ thinking_tokens: 8 })
      expect(reasoningOnly.outputTokens).toEqual({
        total: undefined,
        text: undefined,
        reasoning: 8
      })
    })
  })

  describe('Boundary values, zero/falsy traps, and malformed inputs', () => {
    it('preserves numeric 0 token metrics, clamps textTokens at 0 when thinking_tokens > output_tokens, and ignores non-finite values', () => {
      const parser = new AiAntigravityCliParser()

      const zeroUsage = parser.toUsage({
        input_tokens: 0,
        output_tokens: 0,
        thinking_tokens: 0,
        cache_read_tokens: 0
      })
      expect(zeroUsage).toEqual({
        inputTokens: {
          total: 0,
          noCache: undefined,
          cacheRead: 0,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 0,
          text: 0,
          reasoning: 0
        }
      })

      const clamped: AiCliUsage = parser.toUsage({
        input_tokens: 0,
        output_tokens: 5,
        thinking_tokens: 12,
        cache_read_tokens: Number.NaN
      })
      expect(clamped).toEqual({
        inputTokens: {
          total: 0,
          noCache: undefined,
          cacheRead: undefined,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 5,
          text: 0,
          reasoning: 12
        }
      })

      expect(parser.toUsage({
        input_tokens: Number.POSITIVE_INFINITY,
        output_tokens: Number.NEGATIVE_INFINITY
      })).toEqual(parser.toEmptyUsage())
    })

    it('handles empty, whitespace-only, plain-text, and malformed JSON stdout safely', () => {
      vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new AiAntigravityCliParser()

      expect(parser.toGenerateResult('', 'default').content).toEqual([])
      expect(parser.toGenerateResult('   \n\t  ', 'default').content).toEqual([])
      expect(parser.toGenerateResult('  Plain output  \n', 'default').content).toEqual([
        { type: 'text', text: 'Plain output' }
      ])
      expect(parser.toGenerateResult('{broken json}', 'default').content).toEqual([
        { type: 'text', text: '{broken json}' }
      ])
    })

    it('handles invalid stream event shapes, whitespace deltas, and non-object payloads defensively', () => {
      vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new AiAntigravityCliParser()

      // Plain text, arrays, malformed JSON, and objects without a string event discriminator return undefined
      expect(parser.parseStreamEvent('')).toBeUndefined()
      expect(parser.parseStreamEvent('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamLine('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamEvent('["a","b"]')).toBeUndefined()
      expect(parser.parseStreamEvent('{"userJson":"keptAsText"}')).toBeUndefined()
      expect(parser.parseStreamEvent('{"event":123}')).toBeUndefined()
      expect(parser.parseStreamEvent('{"event":null}')).toBeUndefined()
      expect(parser.parseStreamEvent('{broken')).toBeUndefined()

      // Empty or non-string conversation_id on init must be ignored
      expect(parser.parseStreamLine('{"event":"init","conversation_id":""}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"event":"init","conversation_id":42}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"event":"init"}')).toEqual({ type: 'ignore' })

      // Whitespace and empty text_delta strings must be preserved as text-delta
      expect(parser.parseStreamLine(JSON.stringify({
        event: 'step_update',
        step_update: { step_type: 'agent_response', text_delta: ' ' }
      }))).toEqual({ type: 'text-delta', delta: ' ' })
      expect(parser.parseStreamLine(JSON.stringify({
        event: 'step_update',
        step_update: { step_type: 'agent_response', text_delta: '' }
      }))).toEqual({ type: 'text-delta', delta: '' })

      // Non-object step_update or non-string text_delta must be ignored
      expect(parser.parseStreamLine('{"event":"step_update","step_update":null}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"event":"step_update","step_update":[]}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"event":"step_update","step_update":"raw"}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine(JSON.stringify({
        event: 'step_update',
        step_update: { step_type: 'agent_response', text_delta: 99 }
      }))).toEqual({ type: 'ignore' })

      // Non-object result payload must be ignored
      expect(parser.parseStreamLine('{"event":"result","result":null}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"event":"result","result":[]}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"event":"result"}')).toEqual({ type: 'ignore' })
    })
  })

  describe('Non-envelope JSON preservation and ErrorCenter status routing', () => {
    it('preserves user-generated JSON arrays, plain objects, and non-envelope JSON with colliding key names', () => {
      const parser = new AiAntigravityCliParser()

      const arrayResult = parser.toGenerateResult('["alpha","beta"]', 'default')
      expect(arrayResult.content).toEqual([{ type: 'text', text: '["alpha","beta"]' }])

      const customJsonResult = parser.toGenerateResult('{"title":"Button","disabled":false}', 'default')
      expect(customJsonResult.content).toEqual([{ type: 'text', text: '{"title":"Button","disabled":false}' }])

      const numericStatusJson = '{"status":200,"data":"ok"}'
      expect(parser.toGenerateResult(numericStatusJson, 'default').content).toEqual([
        { type: 'text', text: numericStatusJson }
      ])

      const nestedResponseJson = '{"response":{"items":[1,2]}}'
      expect(parser.toGenerateResult(nestedResponseJson, 'default').content).toEqual([
        { type: 'text', text: nestedResponseJson }
      ])

      const stringUsageJson = '{"usage":"daily","conversation_id":99}'
      expect(parser.toGenerateResult(stringUsageJson, 'default').content).toEqual([
        { type: 'text', text: stringUsageJson }
      ])
    })

    it('throws and notifies ErrorCenter when status is non-SUCCESS and response is empty, but succeeds if partial response exists', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new AiAntigravityCliParser()

      expect(() =>
        parser.toGenerateResult(JSON.stringify({ status: 'ERROR', response: '' }), 'm1')).toThrow('Antigravity CLI returned status "ERROR"')

      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'status',
        message: 'Antigravity CLI returned status "ERROR"',
        details: { status: 'ERROR', response: '' }
      }))

      expect(() =>
        parser.toGenerateResult(JSON.stringify({ status: 'CANCELLED' }), 'm1')).toThrow('Antigravity CLI returned status "CANCELLED"')
      expect(errorSpy).toHaveBeenCalledTimes(2)

      const withPartialText = parser.toGenerateResult(
        JSON.stringify({ status: 'PARTIAL', response: 'Partial output' }),
        'm1'
      )
      expect(withPartialText.content).toEqual([{ type: 'text', text: 'Partial output' }])
      expect(withPartialText.finishReason).toEqual({ unified: 'stop', raw: 'PARTIAL' })
      expect(errorSpy).toHaveBeenCalledTimes(2)
    })

    it('attaches errorMessage and errorDetails on failed empty stream result without throwing or calling ErrorCenter directly', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new AiAntigravityCliParser()

      expect(parser.parseStreamLine(JSON.stringify({
        event: 'result',
        result: { status: 'ERROR', response: '' }
      }))).toEqual({
        type: 'result',
        response: '',
        finishStatus: 'ERROR',
        usage: undefined,
        errorMessage: 'Antigravity CLI returned status "ERROR"',
        errorDetails: { status: 'ERROR', response: '' }
      })

      expect(parser.parseStreamLine(JSON.stringify({
        event: 'result',
        result: { status: 'FAILED' }
      }))).toEqual({
        type: 'result',
        response: undefined,
        finishStatus: 'FAILED',
        usage: undefined,
        errorMessage: 'Antigravity CLI returned status "FAILED"',
        errorDetails: { status: 'FAILED' }
      })

      expect(parser.parseStreamLine(JSON.stringify({
        event: 'result',
        result: { status: 'PARTIAL', response: 'Partial streamed text' }
      }))).toEqual({
        type: 'result',
        response: 'Partial streamed text',
        finishStatus: 'PARTIAL',
        usage: undefined
      })

      expect(errorSpy).not.toHaveBeenCalled()
    })
  })

  describe('Immutability, prototype safety, multilingual Unicode, and instance isolation', () => {
    it('does not mutate readonly or frozen usage inputs', () => {
      const parser = new AiAntigravityCliParser()
      const frozenUsage: Readonly<AiAntigravityCliUsage> = Object.freeze({
        input_tokens: 40,
        output_tokens: 12,
        thinking_tokens: 5,
        cache_read_tokens: 10
      })

      const normalized = parser.toUsage(frozenUsage)
      expect(normalized.inputTokens.total).toBe(40)
      expect(normalized.outputTokens.text).toBe(7)
      expect(frozenUsage).toEqual({
        input_tokens: 40,
        output_tokens: 12,
        thinking_tokens: 5,
        cache_read_tokens: 10
      })
    })

    it('safely rejects __proto__ payloads without prototype pollution', () => {
      const parser = new AiAntigravityCliParser()
      const payload = '{"__proto__":{"event":"init","status":"ERROR","response":"polluted"}}'

      expect(parser.parseStreamEvent(payload)).toBeUndefined()
      expect(parser.parseStreamLine(payload)).toBeUndefined()
      expect(parser.toGenerateResult(payload, 'default').content).toEqual([
        { type: 'text', text: payload }
      ])
      expect(({} as Record<string, unknown>).event).toBeUndefined()
      expect(({} as Record<string, unknown>).status).toBeUndefined()
    })

    it('preserves Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji across generate and stream parsing', () => {
      const parser = new AiAntigravityCliParser()
      const unicodeText = 'Привет Мир — Học tiếng Việt (Nguyễn) — 你好 世界 🚀🔥👨‍👩‍👧‍👦'

      const generated = parser.toGenerateResult(
        JSON.stringify({ status: 'SUCCESS', response: unicodeText }),
        'gemini-4'
      )
      expect(generated.content).toEqual([{ type: 'text', text: unicodeText }])

      const streamed = parser.parseStreamLine(JSON.stringify({
        event: 'step_update',
        step_update: { step_type: 'agent_response', text_delta: unicodeText }
      }))
      expect(streamed).toEqual({ type: 'text-delta', delta: unicodeText })
    })

    it('maintains stateless isolation across multiple parser instances', () => {
      const firstParser = new AiAntigravityCliParser()
      const secondParser = new AiAntigravityCliParser()

      const firstResult = firstParser.toGenerateResult(
        JSON.stringify({ conversation_id: 'c-a', status: 'SUCCESS', response: 'First' }),
        'model-a'
      )
      const secondResult = secondParser.toGenerateResult(
        JSON.stringify({ conversation_id: 'c-b', status: 'SUCCESS', response: 'Second' }),
        'model-b'
      )

      expect(firstResult.response?.id).toBe('c-a')
      expect(firstResult.response?.modelId).toBe('model-a')
      expect(secondResult.response?.id).toBe('c-b')
      expect(secondResult.response?.modelId).toBe('model-b')
    })
  })
})
