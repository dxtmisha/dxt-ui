import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliGenerateResult, AiCliStreamAction, AiCliUsage } from '../../../../types/aiCliTypes'
import type { AiOpenCodeCliStreamEvent, AiOpenCodeCliTokens } from '../../../../types/aiOpenCodeCliTypes'
import { AiOpenCodeCliParser } from '../AiOpenCodeCliParser'

describe('AiOpenCodeCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (NDJSON generation, stream events, parseStreamLine, and usage)', () => {
    it('parses OpenCode NDJSON stream output into LanguageModelV4GenerateResult with session metadata and full token usage', () => {
      const parser = new AiOpenCodeCliParser()
      const stdout = [
        JSON.stringify({ type: 'step_start', sessionID: 'ses_123' }),
        JSON.stringify({ type: 'tool_use', sessionID: 'ses_123', part: { type: 'tool' } }),
        JSON.stringify({ type: 'step_finish', sessionID: 'ses_123', part: { reason: 'tool-calls' } }),
        JSON.stringify({ type: 'text', sessionID: 'ses_123', part: { type: 'text', text: 'First part' } }),
        JSON.stringify({ type: 'text', sessionID: 'ses_123', part: { type: 'text', text: 'Second part' } }),
        JSON.stringify({
          type: 'step_finish',
          sessionID: 'ses_123',
          part: {
            reason: 'stop',
            tokens: {
              total: 380,
              input: 200,
              output: 50,
              reasoning: 10,
              cache: {
                read: 100,
                write: 20
              }
            }
          }
        })
      ].join('\n')

      const result = parser.toGenerateResult(`  ${stdout}\n`, 'openai/gpt-4o-mini')

      expectTypeOf(result).toEqualTypeOf<AiCliGenerateResult>()
      expect(result.content).toEqual([{ type: 'text', text: 'First part\n\nSecond part' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'stop' })
      expect(result.response?.id).toBe('ses_123')
      expect(result.response?.modelId).toBe('openai/gpt-4o-mini')
      expect(result.response?.timestamp).toBeInstanceOf(Date)
      expect(result.warnings).toEqual([])
      expect(result.usage).toEqual({
        inputTokens: {
          total: 320,
          noCache: 200,
          cacheRead: 100,
          cacheWrite: 20
        },
        outputTokens: {
          total: 60,
          text: 50,
          reasoning: 10
        }
      })
    })

    it('aggregates multiple text events across CRLF lines and ignores unknown or intermediate events', () => {
      const parser = new AiOpenCodeCliParser()
      const stdout = [
        JSON.stringify({ type: 'step_start', sessionID: 'ses_crlf' }),
        '',
        JSON.stringify({ type: 'text', part: { type: 'text', text: 'Paragraph one.' } }),
        JSON.stringify({ type: 'tool_use', part: { type: 'tool' } }),
        JSON.stringify({ type: 'step_finish', part: { reason: 'tool-calls' } }),
        JSON.stringify({ type: 'text', part: { type: 'text', text: 'Paragraph two.' } }),
        JSON.stringify({ type: 'step_finish', part: { reason: 'end_turn' } })
      ].join('\r\n')

      const result = parser.toGenerateResult(stdout, 'anthropic/claude-sonnet')

      expect(result.content).toEqual([{ type: 'text', text: 'Paragraph one.\n\nParagraph two.' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'end_turn' })
      expect(result.usage).toEqual(parser.toEmptyUsage())
      expect(result.response?.id).toBe('ses_crlf')
    })

    it('parses valid NDJSON stream events and maps them to normalized AiCliStreamAction', () => {
      const parser = new AiOpenCodeCliParser()

      const startEvent = parser.parseStreamEvent('{"type":"step_start","sessionID":"ses_stream"}')
      expectTypeOf(startEvent).toEqualTypeOf<AiOpenCodeCliStreamEvent | undefined>()
      expect(startEvent).toEqual({ type: 'step_start', sessionID: 'ses_stream' })

      const startAction = parser.parseStreamLine('{"type":"step_start","sessionID":"ses_stream"}')
      expectTypeOf(startAction).toEqualTypeOf<AiCliStreamAction | undefined>()
      expect(startAction).toEqual({
        type: 'metadata',
        id: 'ses_stream'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'text',
        part: { type: 'text', text: 'Hello ' }
      }))).toEqual({
        type: 'text-delta',
        delta: 'Hello '
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'step_finish',
        part: { reason: 'tool-calls' }
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'step_finish',
        part: {
          reason: 'stop',
          tokens: { input: 30, output: 12, cache: { read: 5 } }
        }
      }))).toEqual({
        type: 'result',
        finishStatus: 'stop',
        usage: {
          inputTokens: {
            total: 35,
            noCache: 30,
            cacheRead: 5,
            cacheWrite: undefined
          },
          outputTokens: {
            total: 12,
            text: 12,
            reasoning: undefined
          }
        }
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'tool_use',
        part: { type: 'tool' }
      }))).toEqual({ type: 'ignore' })
    })

    it('normalizes full, partial, null, and undefined token usage payloads', () => {
      const parser = new AiOpenCodeCliParser()

      expect(parser.toUsage()).toEqual(parser.toEmptyUsage())
      expect(parser.toUsage(null)).toEqual(parser.toEmptyUsage())
      expect(parser.toUsage({})).toEqual(parser.toEmptyUsage())

      expect(parser.toUsage({ input: 80 })).toEqual({
        inputTokens: { total: 80, noCache: 80, cacheRead: undefined, cacheWrite: undefined },
        outputTokens: { total: undefined, text: undefined, reasoning: undefined }
      })

      expect(parser.toUsage({ cache: { read: 25 } })).toEqual({
        inputTokens: { total: 25, noCache: undefined, cacheRead: 25, cacheWrite: undefined },
        outputTokens: { total: undefined, text: undefined, reasoning: undefined }
      })

      expect(parser.toUsage({ cache: { write: 15 } })).toEqual({
        inputTokens: { total: 15, noCache: undefined, cacheRead: undefined, cacheWrite: 15 },
        outputTokens: { total: undefined, text: undefined, reasoning: undefined }
      })

      expect(parser.toUsage({ output: 18 })).toEqual({
        inputTokens: { total: undefined, noCache: undefined, cacheRead: undefined, cacheWrite: undefined },
        outputTokens: { total: 18, text: 18, reasoning: undefined }
      })

      expect(parser.toUsage({ reasoning: 9 })).toEqual({
        inputTokens: { total: undefined, noCache: undefined, cacheRead: undefined, cacheWrite: undefined },
        outputTokens: { total: 9, text: undefined, reasoning: 9 }
      })
    })
  })

  describe('Boundary values, zero/falsy traps, and malformed inputs', () => {
    it('preserves numeric 0 token metrics and ignores non-finite values', () => {
      const parser = new AiOpenCodeCliParser()

      const zeroUsage: AiCliUsage = parser.toUsage({
        input: 0,
        output: 0,
        reasoning: 0,
        cache: {
          read: 0,
          write: 0
        }
      })
      expect(zeroUsage).toEqual({
        inputTokens: {
          total: 0,
          noCache: 0,
          cacheRead: 0,
          cacheWrite: 0
        },
        outputTokens: {
          total: 0,
          text: 0,
          reasoning: 0
        }
      })

      const mixedNonFinite = parser.toUsage({
        input: Number.NaN,
        output: 14,
        reasoning: Number.POSITIVE_INFINITY,
        cache: {
          read: 10,
          write: Number.NEGATIVE_INFINITY
        }
      })
      expect(mixedNonFinite).toEqual({
        inputTokens: {
          total: 10,
          noCache: undefined,
          cacheRead: 10,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 14,
          text: 14,
          reasoning: undefined
        }
      })

      expect(parser.toUsage({
        input: Number.POSITIVE_INFINITY,
        output: Number.NaN,
        reasoning: Number.NEGATIVE_INFINITY,
        cache: { read: Number.NaN, write: Number.POSITIVE_INFINITY }
      })).toEqual(parser.toEmptyUsage())
    })

    it('handles empty, whitespace-only, plain-text, and malformed JSON stdout safely', () => {
      vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const parser = new AiOpenCodeCliParser()

      expect(parser.toGenerateResult('', 'default').content).toEqual([])
      expect(parser.toGenerateResult('   \n\t  ', 'default').content).toEqual([])
      expect(parser.toGenerateResult('  Plain text reply  \n', 'default').content).toEqual([
        { type: 'text', text: 'Plain text reply' }
      ])
      expect(parser.toGenerateResult('  Plain text reply  ', 'default').finishReason).toEqual({
        unified: 'stop',
        raw: undefined
      })
      expect(parser.toGenerateResult('{broken json}', 'default').content).toEqual([
        { type: 'text', text: '{broken json}' }
      ])
    })

    it('handles invalid stream event shapes, whitespace deltas, and non-object payloads defensively', () => {
      vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const parser = new AiOpenCodeCliParser()

      // Plain text, arrays, malformed JSON, and objects without a string type discriminator return undefined
      expect(parser.parseStreamEvent('')).toBeUndefined()
      expect(parser.parseStreamEvent('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamLine('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamEvent('["a","b"]')).toBeUndefined()
      expect(parser.parseStreamEvent('{"userJson":"keptAsText"}')).toBeUndefined()
      expect(parser.parseStreamEvent('{"type":123}')).toBeUndefined()
      expect(parser.parseStreamEvent('{"type":null}')).toBeUndefined()
      expect(parser.parseStreamEvent('{broken')).toBeUndefined()

      // Empty or non-string sessionID on step_start must be ignored
      expect(parser.parseStreamLine('{"type":"step_start","sessionID":""}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"step_start","sessionID":42}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"step_start"}')).toEqual({ type: 'ignore' })

      // Whitespace and empty text strings must be preserved as text-delta
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'text',
        part: { type: 'text', text: ' ' }
      }))).toEqual({ type: 'text-delta', delta: ' ' })
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'text',
        part: { type: 'text', text: '' }
      }))).toEqual({ type: 'text-delta', delta: '' })

      // Non-object part or non-string text must be ignored
      expect(parser.parseStreamLine('{"type":"text","part":null}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"text","part":[]}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"text","part":"raw"}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"text","part":{"text":99}}')).toEqual({ type: 'ignore' })

      // Non-object part or non-object tokens on step_finish must resolve safely
      expect(parser.parseStreamLine('{"type":"step_finish"}')).toEqual({
        type: 'result',
        finishStatus: undefined,
        usage: undefined
      })
      expect(parser.parseStreamLine('{"type":"step_finish","part":null}')).toEqual({
        type: 'result',
        finishStatus: undefined,
        usage: undefined
      })
      expect(parser.parseStreamLine('{"type":"step_finish","part":[]}')).toEqual({
        type: 'result',
        finishStatus: undefined,
        usage: undefined
      })
      expect(parser.parseStreamLine('{"type":"step_finish","part":{"reason":123,"tokens":null}}')).toEqual({
        type: 'result',
        finishStatus: undefined,
        usage: undefined
      })
      expect(parser.parseStreamLine('{"type":"step_finish","part":{"reason":"stop","tokens":[]}}')).toEqual({
        type: 'result',
        finishStatus: 'stop',
        usage: undefined
      })
      expect(parser.parseStreamLine('{"type":"step_finish","part":{"reason":"stop","tokens":"invalid"}}')).toEqual({
        type: 'result',
        finishStatus: 'stop',
        usage: undefined
      })
    })
  })

  describe('Error detail resolution, non-OpenCode JSON preservation, and ErrorCenter routing', () => {
    it('resolves error detail across string error, error.data.message, error.message, top-level message, and empty fallback', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const parser = new AiOpenCodeCliParser()

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'error',
        error: '  Unexpected CLI error  '
      }))).toEqual({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenCode CLI returned error: Unexpected CLI error',
        errorDetails: { type: 'error', error: '  Unexpected CLI error  ' }
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'error',
        error: {
          name: 'APIError',
          message: 'Generic wrapper message',
          data: { message: '  Nested detail message  ' }
        }
      }))).toEqual({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenCode CLI returned error: Nested detail message',
        errorDetails: {
          type: 'error',
          error: {
            name: 'APIError',
            message: 'Generic wrapper message',
            data: { message: '  Nested detail message  ' }
          }
        }
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'error',
        error: {
          name: 'APIError',
          data: { message: '   ' },
          message: '  Error object message  '
        }
      }))).toMatchObject({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenCode CLI returned error: Error object message'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'error',
        error: { data: [] },
        message: '  Top-level fallback message  '
      }))).toMatchObject({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenCode CLI returned error: Top-level fallback message'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'error',
        error: '   ',
        message: 'Fallback after blank error string'
      }))).toMatchObject({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenCode CLI returned error: Fallback after blank error string'
      })

      expect(parser.parseStreamLine('{"type":"error"}')).toEqual({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenCode CLI returned error',
        errorDetails: { type: 'error' }
      })

      expect(parser.parseStreamLine('{"type":"error","error":null,"message":"   "}')).toEqual({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'OpenCode CLI returned error',
        errorDetails: { type: 'error', error: null, message: '   ' }
      })

      expect(errorSpy).not.toHaveBeenCalled()
    })

    it('preserves user-generated JSON arrays, non-OpenCode JSON objects, and objects with non-string type as text', () => {
      const parser = new AiOpenCodeCliParser()

      expect(parser.toGenerateResult('["alpha","beta"]', 'default').content).toEqual([
        { type: 'text', text: '["alpha","beta"]' }
      ])

      expect(parser.toGenerateResult('{"title":"Button","disabled":false}', 'default').content).toEqual([
        { type: 'text', text: '{"title":"Button","disabled":false}' }
      ])

      const numericTypeJson = '{"type":200,"data":"ok"}'
      expect(parser.toGenerateResult(numericTypeJson, 'default').content).toEqual([
        { type: 'text', text: numericTypeJson }
      ])
    })

    it('throws and reports error via ErrorCenter when NDJSON contains error without text, but preserves partial text output', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const parser = new AiOpenCodeCliParser()

      expect(() => parser.toGenerateResult(
        JSON.stringify({
          type: 'error',
          error: {
            name: 'APIError',
            data: { message: 'Authentication failed' }
          }
        }),
        'default'
      )).toThrow('OpenCode CLI returned error: Authentication failed')

      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          group: 'opencode-cli',
          code: 'status',
          message: 'OpenCode CLI returned error: Authentication failed',
          details: {
            type: 'error',
            error: {
              name: 'APIError',
              data: { message: 'Authentication failed' }
            }
          }
        })
      )

      const partialOutput = parser.toGenerateResult(
        [
          JSON.stringify({ type: 'text', part: { type: 'text', text: 'Partial answer' } }),
          JSON.stringify({ type: 'error', error: 'Stream interrupted' })
        ].join('\n'),
        'default'
      )

      expect(partialOutput.content).toEqual([{ type: 'text', text: 'Partial answer' }])
      expect(partialOutput.finishReason).toEqual({ unified: 'stop', raw: 'error' })
      expect(errorSpy).toHaveBeenCalledTimes(1)
    })
  })

  describe('Immutability, prototype safety, multilingual Unicode, and instance isolation', () => {
    it('does not mutate readonly or frozen token inputs', () => {
      const parser = new AiOpenCodeCliParser()
      const frozenTokens: Readonly<AiOpenCodeCliTokens> = Object.freeze({
        input: 100,
        output: 20,
        reasoning: 5,
        cache: Object.freeze({ read: 35, write: 10 })
      })

      const normalized = parser.toUsage(frozenTokens)
      expect(normalized.inputTokens).toEqual({
        total: 145,
        noCache: 100,
        cacheRead: 35,
        cacheWrite: 10
      })
      expect(normalized.outputTokens).toEqual({
        total: 25,
        text: 20,
        reasoning: 5
      })
      expect(frozenTokens).toEqual({
        input: 100,
        output: 20,
        reasoning: 5,
        cache: { read: 35, write: 10 }
      })
    })

    it('safely rejects __proto__ payloads without prototype pollution', () => {
      const parser = new AiOpenCodeCliParser()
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
      const parser = new AiOpenCodeCliParser()
      const unicodeText = 'Привет Мир — Học tiếng Việt (Nguyễn) — über café — 你好 世界 🚀🔥👨‍👩‍👧‍👦'

      const generated = parser.toGenerateResult(
        JSON.stringify({
          type: 'text',
          part: { type: 'text', text: unicodeText }
        }),
        'openai/gpt-4o-mini'
      )
      expect(generated.content).toEqual([{ type: 'text', text: unicodeText }])

      const streamed = parser.parseStreamLine(JSON.stringify({
        type: 'text',
        part: { type: 'text', text: unicodeText }
      }))
      expect(streamed).toEqual({ type: 'text-delta', delta: unicodeText })
    })

    it('maintains stateless isolation across multiple parser instances', () => {
      const firstParser = new AiOpenCodeCliParser()
      const secondParser = new AiOpenCodeCliParser()

      const firstResult = firstParser.toGenerateResult(
        [
          JSON.stringify({ type: 'step_start', sessionID: 'ses_a' }),
          JSON.stringify({ type: 'text', part: { type: 'text', text: 'First' } })
        ].join('\n'),
        'model-a'
      )
      const secondResult = secondParser.toGenerateResult(
        [
          JSON.stringify({ type: 'step_start', sessionID: 'ses_b' }),
          JSON.stringify({ type: 'text', part: { type: 'text', text: 'Second' } })
        ].join('\n'),
        'model-b'
      )

      expect(firstResult.response?.id).toBe('ses_a')
      expect(firstResult.response?.modelId).toBe('model-a')
      expect(firstResult.content).toEqual([{ type: 'text', text: 'First' }])
      expect(secondResult.response?.id).toBe('ses_b')
      expect(secondResult.response?.modelId).toBe('model-b')
      expect(secondResult.content).toEqual([{ type: 'text', text: 'Second' }])
    })
  })
})
