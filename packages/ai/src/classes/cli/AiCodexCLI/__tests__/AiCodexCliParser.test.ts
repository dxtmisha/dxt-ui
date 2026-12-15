import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliGenerateResult, AiCliStreamAction, AiCliUsage } from '../../../../types/aiCliTypes'
import type { AiCodexCliStreamEvent, AiCodexCliUsage } from '../../../../types/aiCodexCliTypes'
import { AiCodexCliParser } from '../AiCodexCliParser'

describe('AiCodexCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (NDJSON generation, stream events, parseStreamLine, and usage)', () => {
    it('parses Codex NDJSON stream output into LanguageModelV4GenerateResult with thread metadata and cache usage', () => {
      const parser = new AiCodexCliParser()
      const stdout = [
        JSON.stringify({ type: 'thread.started', thread_id: 'thread-42' }),
        JSON.stringify({ type: 'turn.started' }),
        JSON.stringify({
          type: 'item.completed',
          item: { id: 'item_1', type: 'reasoning', text: 'Thinking...' }
        }),
        JSON.stringify({
          type: 'item.completed',
          item: { id: 'item_2', type: 'agent_message', text: 'Completed response' }
        }),
        JSON.stringify({
          type: 'turn.completed',
          usage: {
            input_tokens: 100,
            cached_input_tokens: 40,
            output_tokens: 30
          }
        })
      ].join('\n')

      const result = parser.toGenerateResult(`  ${stdout}\n`, 'gpt-5-codex')

      expectTypeOf(result).toEqualTypeOf<AiCliGenerateResult>()
      expect(result.content).toEqual([{ type: 'text', text: 'Completed response' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'completed' })
      expect(result.response?.id).toBe('thread-42')
      expect(result.response?.modelId).toBe('gpt-5-codex')
      expect(result.response?.timestamp).toBeInstanceOf(Date)
      expect(result.warnings).toEqual([])
      expect(result.usage).toEqual({
        inputTokens: {
          total: 100,
          noCache: 60,
          cacheRead: 40,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 30,
          text: 30,
          reasoning: undefined
        }
      })
    })

    it('aggregates multiple agent_message items across CRLF lines and ignores non-message items', () => {
      const parser = new AiCodexCliParser()
      const stdout = [
        JSON.stringify({ type: 'thread.started', thread_id: 'thread-multi' }),
        '',
        JSON.stringify({
          type: 'item.completed',
          item: { id: 'item_1', type: 'agent_message', text: 'First paragraph.' }
        }),
        JSON.stringify({
          type: 'item.completed',
          item: { id: 'item_2', type: 'command_execution', text: 'ls -la' }
        }),
        JSON.stringify({
          type: 'item.completed',
          item: { id: 'item_3', type: 'agent_message', text: 'Second paragraph.' }
        }),
        JSON.stringify({ type: 'turn.completed' })
      ].join('\r\n')

      const result = parser.toGenerateResult(stdout, 'gpt-5-codex')

      expect(result.content).toEqual([{ type: 'text', text: 'First paragraph.\n\nSecond paragraph.' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'completed' })
      expect(result.usage).toEqual(parser.toEmptyUsage())
      expect(result.response?.id).toBe('thread-multi')
    })

    it('parses valid NDJSON stream events and maps them to normalized AiCliStreamAction', () => {
      const parser = new AiCodexCliParser()

      const threadEvent = parser.parseStreamEvent('{"type":"thread.started","thread_id":"t-1"}')
      expectTypeOf(threadEvent).toEqualTypeOf<AiCodexCliStreamEvent | undefined>()
      expect(threadEvent).toEqual({ type: 'thread.started', thread_id: 't-1' })

      const threadAction = parser.parseStreamLine('{"type":"thread.started","thread_id":"t-1"}')
      expectTypeOf(threadAction).toEqualTypeOf<AiCliStreamAction | undefined>()
      expect(threadAction).toEqual({
        type: 'metadata',
        id: 't-1'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'item.completed',
        item: { id: 'item_1', type: 'agent_message', text: 'Done!' }
      }))).toEqual({
        type: 'text-delta',
        delta: 'Done!'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'turn.completed',
        usage: { input_tokens: 50, cached_input_tokens: 20, output_tokens: 15 }
      }))).toEqual({
        type: 'result',
        finishStatus: 'completed',
        usage: {
          inputTokens: { total: 50, noCache: 30, cacheRead: 20, cacheWrite: undefined },
          outputTokens: { total: 15, text: 15, reasoning: undefined }
        }
      })

      expect(parser.parseStreamLine('{"type":"turn.started"}')).toEqual({
        type: 'ignore'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'item.completed',
        item: { id: 'item_2', type: 'reasoning', text: 'Internal thought' }
      }))).toEqual({
        type: 'ignore'
      })
    })

    it('normalizes full, partial, null, and undefined token usage payloads', () => {
      const parser = new AiCodexCliParser()

      expect(parser.toUsage()).toEqual(parser.toEmptyUsage())
      expect(parser.toUsage(null)).toEqual(parser.toEmptyUsage())
      expect(parser.toUsage({})).toEqual(parser.toEmptyUsage())

      const inputOnly = parser.toUsage({ input_tokens: 80 })
      expect(inputOnly).toEqual({
        inputTokens: { total: 80, noCache: undefined, cacheRead: undefined, cacheWrite: undefined },
        outputTokens: { total: undefined, text: undefined, reasoning: undefined }
      })

      const cacheOnly = parser.toUsage({ cached_input_tokens: 25 })
      expect(cacheOnly).toEqual({
        inputTokens: { total: undefined, noCache: undefined, cacheRead: 25, cacheWrite: undefined },
        outputTokens: { total: undefined, text: undefined, reasoning: undefined }
      })

      const outputOnly = parser.toUsage({ output_tokens: 18 })
      expect(outputOnly).toEqual({
        inputTokens: { total: undefined, noCache: undefined, cacheRead: undefined, cacheWrite: undefined },
        outputTokens: { total: 18, text: 18, reasoning: undefined }
      })
    })
  })

  describe('Boundary values, zero/falsy traps, and malformed inputs', () => {
    it('preserves numeric 0 token metrics, clamps noCache at 0 when cached_input_tokens exceeds input_tokens, and ignores non-finite values', () => {
      const parser = new AiCodexCliParser()

      const zeroUsage = parser.toUsage({
        input_tokens: 0,
        cached_input_tokens: 0,
        output_tokens: 0
      })
      expect(zeroUsage).toEqual({
        inputTokens: {
          total: 0,
          noCache: 0,
          cacheRead: 0,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 0,
          text: 0,
          reasoning: undefined
        }
      })

      const zeroCacheUsage = parser.toUsage({
        input_tokens: 50,
        cached_input_tokens: 0,
        output_tokens: 12
      })
      expect(zeroCacheUsage).toEqual({
        inputTokens: {
          total: 50,
          noCache: 50,
          cacheRead: 0,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 12,
          text: 12,
          reasoning: undefined
        }
      })

      const clamped: AiCliUsage = parser.toUsage({
        input_tokens: 10,
        cached_input_tokens: 25,
        output_tokens: Number.NaN
      })
      expect(clamped).toEqual({
        inputTokens: {
          total: 10,
          noCache: 0,
          cacheRead: 25,
          cacheWrite: undefined
        },
        outputTokens: {
          total: undefined,
          text: undefined,
          reasoning: undefined
        }
      })

      expect(parser.toUsage({
        input_tokens: Number.POSITIVE_INFINITY,
        cached_input_tokens: Number.NEGATIVE_INFINITY,
        output_tokens: Number.POSITIVE_INFINITY
      })).toEqual(parser.toEmptyUsage())
    })

    it('handles empty, whitespace-only, plain-text, and malformed JSON stdout safely', () => {
      vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new AiCodexCliParser()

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
      const parser = new AiCodexCliParser()

      // Plain text, arrays, malformed JSON, and objects without a string type discriminator return undefined
      expect(parser.parseStreamEvent('')).toBeUndefined()
      expect(parser.parseStreamEvent('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamLine('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamEvent('["a","b"]')).toBeUndefined()
      expect(parser.parseStreamEvent('{"userJson":"keptAsText"}')).toBeUndefined()
      expect(parser.parseStreamEvent('{"type":123}')).toBeUndefined()
      expect(parser.parseStreamEvent('{"type":null}')).toBeUndefined()
      expect(parser.parseStreamEvent('{broken')).toBeUndefined()

      // Empty or non-string thread_id on thread.started must be ignored
      expect(parser.parseStreamLine('{"type":"thread.started","thread_id":""}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"thread.started","thread_id":42}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"thread.started"}')).toEqual({ type: 'ignore' })

      // Whitespace and empty agent_message text strings must be preserved as text-delta
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'item.completed',
        item: { id: 'item_ws', type: 'agent_message', text: ' ' }
      }))).toEqual({ type: 'text-delta', delta: ' ' })
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'item.completed',
        item: { id: 'item_empty', type: 'agent_message', text: '' }
      }))).toEqual({ type: 'text-delta', delta: '' })

      // Non-object item or non-string text must be ignored
      expect(parser.parseStreamLine('{"type":"item.completed","item":null}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"item.completed","item":[]}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"item.completed","item":"raw"}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'item.completed',
        item: { type: 'agent_message', text: 99 }
      }))).toEqual({ type: 'ignore' })

      // Non-object usage on turn.completed must resolve to usage: undefined
      expect(parser.parseStreamLine('{"type":"turn.completed","usage":null}')).toEqual({
        type: 'result',
        finishStatus: 'completed',
        usage: undefined
      })
      expect(parser.parseStreamLine('{"type":"turn.completed","usage":[]}')).toEqual({
        type: 'result',
        finishStatus: 'completed',
        usage: undefined
      })
      expect(parser.parseStreamLine('{"type":"turn.completed","usage":"invalid"}')).toEqual({
        type: 'result',
        finishStatus: 'completed',
        usage: undefined
      })

      // Malformed or whitespace-only error details on turn.failed and error must omit trailing colon
      expect(parser.parseStreamLine('{"type":"turn.failed"}')).toEqual({
        type: 'result',
        finishStatus: 'failed',
        errorMessage: 'OpenAI Codex CLI turn failed',
        errorDetails: { type: 'turn.failed' }
      })
      expect(parser.parseStreamLine('{"type":"turn.failed","error":null}')).toEqual({
        type: 'result',
        finishStatus: 'failed',
        errorMessage: 'OpenAI Codex CLI turn failed',
        errorDetails: { type: 'turn.failed', error: null }
      })
      expect(parser.parseStreamLine('{"type":"turn.failed","error":[]}')).toEqual({
        type: 'result',
        finishStatus: 'failed',
        errorMessage: 'OpenAI Codex CLI turn failed',
        errorDetails: { type: 'turn.failed', error: [] }
      })
      expect(parser.parseStreamLine('{"type":"turn.failed","error":{"message":"   "}}')).toEqual({
        type: 'result',
        finishStatus: 'failed',
        errorMessage: 'OpenAI Codex CLI turn failed',
        errorDetails: { type: 'turn.failed', error: { message: '   ' } }
      })
      expect(parser.parseStreamLine('{"type":"error"}')).toEqual({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenAI Codex CLI returned error',
        errorDetails: { type: 'error' }
      })
      expect(parser.parseStreamLine('{"type":"error","message":"  Rate limit  "}')).toEqual({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenAI Codex CLI returned error: Rate limit',
        errorDetails: { type: 'error', message: '  Rate limit  ' }
      })
      expect(parser.parseStreamLine('{"type":"error","message":500}')).toEqual({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenAI Codex CLI returned error',
        errorDetails: { type: 'error', message: 500 }
      })
    })
  })

  describe('Non-Codex JSON preservation and ErrorCenter error routing', () => {
    it('preserves user-generated JSON arrays, non-Codex JSON objects, and objects with non-string type as text', () => {
      const parser = new AiCodexCliParser()

      const arrayResult = parser.toGenerateResult('["alpha","beta"]', 'default')
      expect(arrayResult.content).toEqual([{ type: 'text', text: '["alpha","beta"]' }])

      const customJsonResult = parser.toGenerateResult('{"title":"Button","disabled":false}', 'default')
      expect(customJsonResult.content).toEqual([{ type: 'text', text: '{"title":"Button","disabled":false}' }])

      const numericTypeJson = '{"type":200,"data":"ok"}'
      expect(parser.toGenerateResult(numericTypeJson, 'default').content).toEqual([
        { type: 'text', text: numericTypeJson }
      ])
    })

    it('throws and notifies ErrorCenter when turn.failed or error occurs without agent_message, but preserves partial output', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new AiCodexCliParser()

      expect(() =>
        parser.toGenerateResult(
          JSON.stringify({
            type: 'turn.failed',
            error: { message: 'Model overloaded' }
          }),
          'm1'
        )).toThrow('OpenAI Codex CLI turn failed: Model overloaded')

      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'codex-cli',
        code: 'status',
        message: 'OpenAI Codex CLI turn failed: Model overloaded',
        details: { type: 'turn.failed', error: { message: 'Model overloaded' } }
      }))

      expect(() =>
        parser.toGenerateResult(
          JSON.stringify({
            type: 'error',
            message: 'Connection reset'
          }),
          'm1'
        )).toThrow('OpenAI Codex CLI returned error: Connection reset')
      expect(errorSpy).toHaveBeenCalledTimes(2)

      const partialOutput = parser.toGenerateResult(
        [
          JSON.stringify({
            type: 'item.completed',
            item: { id: 'item_1', type: 'agent_message', text: 'Partial answer' }
          }),
          JSON.stringify({
            type: 'turn.failed',
            error: { message: 'Interrupted' }
          })
        ].join('\n'),
        'm1'
      )
      expect(partialOutput.content).toEqual([{ type: 'text', text: 'Partial answer' }])
      expect(partialOutput.finishReason).toEqual({ unified: 'stop', raw: 'failed' })
      expect(errorSpy).toHaveBeenCalledTimes(2)
    })

    it('attaches errorMessage and errorDetails on stream error events without throwing or calling ErrorCenter directly', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new AiCodexCliParser()

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'turn.failed',
        error: { message: '  Quota exceeded  ' }
      }))).toEqual({
        type: 'result',
        finishStatus: 'failed',
        errorMessage: 'OpenAI Codex CLI turn failed: Quota exceeded',
        errorDetails: { type: 'turn.failed', error: { message: '  Quota exceeded  ' } }
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'error',
        message: 'Socket closed'
      }))).toEqual({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenAI Codex CLI returned error: Socket closed',
        errorDetails: { type: 'error', message: 'Socket closed' }
      })

      expect(errorSpy).not.toHaveBeenCalled()
    })
  })

  describe('Immutability, prototype safety, multilingual Unicode, and instance isolation', () => {
    it('does not mutate readonly or frozen usage inputs', () => {
      const parser = new AiCodexCliParser()
      const frozenUsage: Readonly<AiCodexCliUsage> = Object.freeze({
        input_tokens: 100,
        cached_input_tokens: 35,
        output_tokens: 20
      })

      const normalized = parser.toUsage(frozenUsage)
      expect(normalized.inputTokens.total).toBe(100)
      expect(normalized.inputTokens.noCache).toBe(65)
      expect(normalized.inputTokens.cacheRead).toBe(35)
      expect(normalized.outputTokens.total).toBe(20)
      expect(frozenUsage).toEqual({
        input_tokens: 100,
        cached_input_tokens: 35,
        output_tokens: 20
      })
    })

    it('safely rejects __proto__ payloads without prototype pollution', () => {
      const parser = new AiCodexCliParser()
      const payload = '{"__proto__":{"type":"error","message":"polluted"}}'

      expect(parser.parseStreamEvent(payload)).toBeUndefined()
      expect(parser.parseStreamLine(payload)).toBeUndefined()
      expect(parser.toGenerateResult(payload, 'default').content).toEqual([
        { type: 'text', text: payload }
      ])
      expect(({} as Record<string, unknown>).type).toBeUndefined()
      expect(({} as Record<string, unknown>).message).toBeUndefined()
    })

    it('preserves Cyrillic, Vietnamese diacritics, European accents, CJK, and multi-byte Emoji across generate and stream parsing', () => {
      const parser = new AiCodexCliParser()
      const unicodeText = 'Привет Мир — Học tiếng Việt (Nguyễn) — über café — 你好 世界 🚀🔥👨‍👩‍👧‍👦'

      const generated = parser.toGenerateResult(
        JSON.stringify({
          type: 'item.completed',
          item: { id: 'item_u', type: 'agent_message', text: unicodeText }
        }),
        'gpt-5-codex'
      )
      expect(generated.content).toEqual([{ type: 'text', text: unicodeText }])

      const streamed = parser.parseStreamLine(JSON.stringify({
        type: 'item.completed',
        item: { id: 'item_u', type: 'agent_message', text: unicodeText }
      }))
      expect(streamed).toEqual({ type: 'text-delta', delta: unicodeText })
    })

    it('maintains stateless isolation across multiple parser instances', () => {
      const firstParser = new AiCodexCliParser()
      const secondParser = new AiCodexCliParser()

      const firstResult = firstParser.toGenerateResult(
        [
          JSON.stringify({ type: 'thread.started', thread_id: 'thread-a' }),
          JSON.stringify({ type: 'item.completed', item: { id: '1', type: 'agent_message', text: 'First' } })
        ].join('\n'),
        'model-a'
      )
      const secondResult = secondParser.toGenerateResult(
        [
          JSON.stringify({ type: 'thread.started', thread_id: 'thread-b' }),
          JSON.stringify({ type: 'item.completed', item: { id: '2', type: 'agent_message', text: 'Second' } })
        ].join('\n'),
        'model-b'
      )

      expect(firstResult.response?.id).toBe('thread-a')
      expect(firstResult.response?.modelId).toBe('model-a')
      expect(firstResult.content).toEqual([{ type: 'text', text: 'First' }])
      expect(secondResult.response?.id).toBe('thread-b')
      expect(secondResult.response?.modelId).toBe('model-b')
      expect(secondResult.content).toEqual([{ type: 'text', text: 'Second' }])
    })
  })
})
