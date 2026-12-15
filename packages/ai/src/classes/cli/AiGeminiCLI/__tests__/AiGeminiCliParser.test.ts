import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import type { AiCliGenerateResult, AiCliStreamAction, AiCliUsage } from '../../../../types/aiCliTypes'
import type { AiGeminiCliStreamEvent } from '../../../../types/aiGeminiCliTypes'
import { AiGeminiCliParser } from '../AiGeminiCliParser'

describe('AiGeminiCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('parses JSON result envelope with stats.models and session_id', () => {
      const parser = new AiGeminiCliParser()
      const stdout = JSON.stringify({
        session_id: 'session-123',
        response: 'Generated answer',
        stats: {
          models: {
            'gemini-2.5-pro': {
              tokens: {
                prompt: 100,
                candidates: 40,
                cached: 20,
                thoughts: 10,
                total: 150
              }
            }
          }
        }
      })

      const result = parser.toGenerateResult(stdout, 'gemini-2.5-pro')

      expect(result.content).toEqual([{ type: 'text', text: 'Generated answer' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'stop' })
      expect(result.response).toMatchObject({
        id: 'session-123',
        modelId: 'gemini-2.5-pro'
      })
      expect(result.usage).toEqual({
        inputTokens: {
          total: 100,
          noCache: 80,
          cacheRead: 20,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 50,
          text: 40,
          reasoning: 10
        }
      })
    })

    it('sums token statistics across multiple entries in stats.models', () => {
      const parser = new AiGeminiCliParser()
      const usage = parser.toUsage({
        models: {
          'gemini-2.5-pro': {
            tokens: { prompt: 100, candidates: 30, cached: 15, thoughts: 5 }
          },
          'gemini-2.5-flash': {
            tokens: { prompt: 50, candidates: 20, cached: 5, thoughts: 10 }
          }
        }
      })

      expect(usage).toEqual({
        inputTokens: {
          total: 150,
          noCache: 130,
          cacheRead: 20,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 65,
          text: 50,
          reasoning: 15
        }
      })
    })

    it('prefers top-level stats.tokens over stats.models when both are present', () => {
      const parser = new AiGeminiCliParser()
      const usage = parser.toUsage({
        tokens: { prompt: 200, candidates: 80, cached: 40, thoughts: 20 },
        models: {
          'gemini-2.5-pro': {
            tokens: { prompt: 10, candidates: 5 }
          }
        }
      })

      expect(usage).toEqual({
        inputTokens: {
          total: 200,
          noCache: 160,
          cacheRead: 40,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 100,
          text: 80,
          reasoning: 20
        }
      })
    })

    it('parses NDJSON stream events via parseStreamEvent and rejects non-event payloads', () => {
      const parser = new AiGeminiCliParser()

      expect(parser.parseStreamEvent('{"type":"init","session_id":"s-1"}')).toEqual({
        type: 'init',
        session_id: 's-1'
      })
      expect(parser.parseStreamEvent('plain text')).toBeUndefined()
      expect(parser.parseStreamEvent('[1, 2, 3]')).toBeUndefined()
      expect(parser.parseStreamEvent('{"type":123}')).toBeUndefined()
      expect(parser.parseStreamEvent('{"event":"init"}')).toBeUndefined()
    })

    it('parses NDJSON stream lines for init, assistant/user message, tool_use, tool_result, warning/error, and result', () => {
      const parser = new AiGeminiCliParser()

      expect(parser.parseStreamLine('plain text')).toBeUndefined()

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'init',
        session_id: 'sess-1',
        model: 'gemini-2.5-pro'
      }))).toEqual({
        type: 'metadata',
        id: 'sess-1'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'init',
        sessionId: 'sess-2'
      }))).toEqual({
        type: 'metadata',
        id: 'sess-2'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'message',
        role: 'user',
        content: 'Prompt echo'
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'message',
        role: 'assistant',
        content: 'Hello ',
        delta: true
      }))).toEqual({
        type: 'text-delta',
        delta: 'Hello '
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'tool_use',
        tool_name: 'read_file'
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'tool_result',
        status: 'ok'
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'error',
        severity: 'warning',
        message: 'Non-fatal warning'
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'error',
        severity: 'error',
        message: 'Fatal failure'
      }))).toMatchObject({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'Gemini CLI returned error: Fatal failure'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        status: 'success',
        response: 'Final text',
        stats: {
          input_tokens: 60,
          output_tokens: 25,
          cached: 10
        }
      }))).toEqual({
        type: 'result',
        response: 'Final text',
        finishStatus: 'success',
        usage: {
          inputTokens: {
            total: 60,
            noCache: 50,
            cacheRead: 10,
            cacheWrite: undefined
          },
          outputTokens: {
            total: 25,
            text: 25,
            reasoning: undefined
          }
        }
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        status: 'error',
        response: 'Fallback error text',
        error: { message: 'Model overloaded' }
      }))).toMatchObject({
        type: 'result',
        response: undefined,
        finishStatus: 'error',
        errorMessage: 'Gemini CLI returned error: Model overloaded'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        status: 'failed',
        error: { message: 'Tool crashed' }
      }))).toMatchObject({
        type: 'result',
        response: undefined,
        finishStatus: 'failed',
        errorMessage: 'Gemini CLI returned status "failed": Tool crashed'
      })
    })

    it('preserves exact TypeScript return types for public methods', () => {
      const parser = new AiGeminiCliParser()

      expectTypeOf(parser.parseStreamEvent('')).toEqualTypeOf<AiGeminiCliStreamEvent | undefined>()
      expectTypeOf(parser.parseStreamLine('')).toEqualTypeOf<AiCliStreamAction | undefined>()
      expectTypeOf(parser.toGenerateResult('', 'default')).toEqualTypeOf<AiCliGenerateResult>()
      expectTypeOf(parser.toUsage()).toEqualTypeOf<AiCliUsage>()
    })
  })

  describe('Boundary values, zero/falsy traps, and limit thresholds', () => {
    it('treats numeric 0 as valid token counts rather than absent', () => {
      const parser = new AiGeminiCliParser()
      const usage = parser.toUsage({
        input_tokens: 0,
        output_tokens: 0,
        cached: 0,
        tokens: {
          thoughts: 0
        }
      })

      expect(usage).toEqual({
        inputTokens: {
          total: 0,
          noCache: 0,
          cacheRead: 0,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 0,
          text: 0,
          reasoning: 0
        }
      })
    })

    it('clamps inputTokens.noCache to 0 when cached exceeds inputTotal', () => {
      const parser = new AiGeminiCliParser()
      const usage = parser.toUsage({
        input_tokens: 10,
        cached: 25
      })

      expect(usage.inputTokens).toEqual({
        total: 10,
        noCache: 0,
        cacheRead: 25,
        cacheWrite: undefined
      })
    })

    it('computes outputTokens.total when only reasoning thoughts are provided', () => {
      const parser = new AiGeminiCliParser()
      const usage = parser.toUsage({
        tokens: {
          thoughts: 18
        }
      })

      expect(usage.outputTokens).toEqual({
        total: 18,
        text: undefined,
        reasoning: 18
      })
    })

    it('ignores NaN and Infinity in flat stats and falls back to finite nested token stats', () => {
      const parser = new AiGeminiCliParser()
      const usage = parser.toUsage({
        input_tokens: Number.NaN,
        output_tokens: Number.POSITIVE_INFINITY,
        cached: Number.NEGATIVE_INFINITY,
        tokens: {
          prompt: 42,
          candidates: 12,
          cached: 2,
          thoughts: Number.NaN
        }
      })

      expect(usage).toEqual({
        inputTokens: {
          total: 42,
          noCache: 40,
          cacheRead: 2,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 12,
          text: 12,
          reasoning: undefined
        }
      })
    })

    it('handles empty session identifiers and empty/non-string message content safely', () => {
      const parser = new AiGeminiCliParser()

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'init',
        session_id: '',
        sessionId: ''
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'message',
        role: 'assistant',
        content: ''
      }))).toEqual({
        type: 'text-delta',
        delta: ''
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'message',
        role: 'assistant',
        content: 123
      }))).toEqual({ type: 'ignore' })
    })
  })

  describe('Empty, whitespace-only, nullish, and plain object inputs', () => {
    it('returns empty content and empty usage for empty or whitespace-only stdout', () => {
      const parser = new AiGeminiCliParser()

      const emptyResult = parser.toGenerateResult('', 'gemini-2.5-pro')
      const whitespaceResult = parser.toGenerateResult('  \n\t  ', 'gemini-2.5-pro')

      expect(emptyResult.content).toEqual([])
      expect(emptyResult.usage).toEqual(parser.toEmptyUsage())
      expect(whitespaceResult.content).toEqual([])
      expect(whitespaceResult.usage).toEqual(parser.toEmptyUsage())
    })

    it('falls back to plain text for plain strings, JSON arrays, primitives, and arbitrary user JSON objects', () => {
      const parser = new AiGeminiCliParser()

      expect(parser.toGenerateResult('  Plain text reply  ', 'default').content).toEqual([
        { type: 'text', text: 'Plain text reply' }
      ])
      expect(parser.toGenerateResult('[1, 2, 3]', 'default').content).toEqual([
        { type: 'text', text: '[1, 2, 3]' }
      ])
      expect(parser.toGenerateResult('{"foo":"bar","count":42}', 'default').content).toEqual([
        { type: 'text', text: '{"foo":"bar","count":42}' }
      ])
    })

    it('handles stats-only JSON envelope without response field', () => {
      const parser = new AiGeminiCliParser()
      const result = parser.toGenerateResult(
        JSON.stringify({
          stats: { input_tokens: 15, output_tokens: 5 }
        }),
        'gemini-2.5-pro'
      )

      expect(result.content).toEqual([])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'stop' })
      expect(result.usage.inputTokens.total).toBe(15)
      expect(result.usage.outputTokens.total).toBe(5)
    })

    it('handles nullish, empty, and malformed stats safely in toUsage', () => {
      const parser = new AiGeminiCliParser()
      const empty = parser.toEmptyUsage()

      expect(parser.toUsage()).toEqual(empty)
      expect(parser.toUsage(null)).toEqual(empty)
      expect(parser.toUsage({})).toEqual(empty)
      expect(parser.toUsage({ models: {} })).toEqual(empty)
      expect(parser.toUsage({
        models: {
          broken: {}
        }
      })).toEqual(empty)
    })

    it('throws and reports via ErrorCenter for JSON error envelopes with message, fallback response, or empty error', () => {
      const parser = new AiGeminiCliParser()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

      expect(() => parser.toGenerateResult(
        JSON.stringify({
          error: {
            type: 'ApiError',
            message: 'Quota exceeded',
            code: 429
          },
          stats: {
            tokens: { prompt: 12, candidates: 0 }
          }
        }),
        'default'
      )).toThrow('Gemini CLI returned error: Quota exceeded')

      expect(errorSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          group: 'gemini-cli',
          code: 'status',
          message: 'Gemini CLI returned error: Quota exceeded'
        })
      )

      expect(() => parser.toGenerateResult(
        JSON.stringify({
          response: '  Fallback detail  ',
          error: { message: '   ' }
        }),
        'default'
      )).toThrow('Gemini CLI returned error: Fallback detail')

      expect(() => parser.toGenerateResult(
        JSON.stringify({
          error: {}
        }),
        'default'
      )).toThrow('Gemini CLI returned error')
    })
  })

  describe('Immutability, escaping, and security boundaries', () => {
    it('accepts readonly stats objects and does not mutate caller inputs', () => {
      const parser = new AiGeminiCliParser()
      const readonlyStats = {
        input_tokens: 30,
        output_tokens: 12,
        cached: 5,
        models: {
          'gemini-2.5-pro': {
            tokens: { prompt: 30, candidates: 12, cached: 5, thoughts: 3 }
          }
        }
      } as const
      const snapshot = structuredClone(readonlyStats)

      const usage = parser.toUsage(readonlyStats)

      expect(usage.inputTokens.total).toBe(30)
      expect(usage.outputTokens.reasoning).toBe(3)
      expect(readonlyStats).toEqual(snapshot)
    })

    it('does not pollute Object.prototype when parsing payloads containing __proto__ or constructor keys', () => {
      const parser = new AiGeminiCliParser()
      const maliciousPayload = '{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}}}'

      const result = parser.toGenerateResult(maliciousPayload, 'default')

      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
      expect(result.content).toEqual([{ type: 'text', text: maliciousPayload }])
    })
  })

  describe('Multilingual, Unicode, and locale/timezone handling', () => {
    it('preserves Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji in JSON and NDJSON outputs', () => {
      const parser = new AiGeminiCliParser()
      const multilingual = 'Привет Мир — Học tiếng Việt — 你好世界 🚀👨‍👩‍👧‍👦'

      const generated = parser.toGenerateResult(
        JSON.stringify({ response: multilingual }),
        'gemini-2.5-pro'
      )
      expect(generated.content).toEqual([{ type: 'text', text: multilingual }])

      const streamed = parser.parseStreamLine(
        JSON.stringify({
          type: 'message',
          role: 'assistant',
          content: multilingual,
          delta: true
        })
      )
      expect(streamed).toEqual({
        type: 'text-delta',
        delta: multilingual
      })
    })
  })

  describe('Instance isolation', () => {
    it('keeps independent parser instances isolated across interleaved calls', () => {
      const parserA = new AiGeminiCliParser()
      const parserB = new AiGeminiCliParser()

      const resultA = parserA.toGenerateResult(JSON.stringify({ session_id: 'a', response: 'Alpha' }), 'model-a')
      const resultB = parserB.toGenerateResult(JSON.stringify({ session_id: 'b', response: 'Beta' }), 'model-b')

      expect(resultA.response?.id).toBe('a')
      expect(resultA.content).toEqual([{ type: 'text', text: 'Alpha' }])
      expect(resultB.response?.id).toBe('b')
      expect(resultB.content).toEqual([{ type: 'text', text: 'Beta' }])
    })
  })
})
