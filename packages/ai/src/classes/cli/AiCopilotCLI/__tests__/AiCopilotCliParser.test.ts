import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import type {
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../../types/aiCliTypes'
import type {
  AiCopilotCliStreamEvent,
  AiCopilotCliUsage
} from '../../../../types/aiCopilotCliTypes'
import { AiCopilotCliParser } from '../AiCopilotCliParser'

describe('AiCopilotCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('parses NDJSON output from copilot --output-format json into generate result', () => {
      const parser = new AiCopilotCliParser()
      const stdout = [
        JSON.stringify({ type: 'session.start', data: { sessionId: 'copilot-sess-1', selectedModel: 'gpt-5' } }),
        JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Hello ' } }),
        JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Copilot' } }),
        JSON.stringify({ type: 'assistant.message', data: { content: 'Hello Copilot' } }),
        JSON.stringify({
          type: 'result',
          exitCode: 0,
          usage: {
            inputTokens: 120,
            outputTokens: 35,
            cacheReadTokens: 40,
            cacheWriteTokens: 10
          }
        })
      ].join('\n')

      const result = parser.toGenerateResult(stdout, 'gpt-5')

      expect(result.content).toEqual([{ type: 'text', text: 'Hello Copilot' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'stop' })
      expect(result.response).toMatchObject({
        id: 'copilot-sess-1',
        modelId: 'gpt-5'
      })
      expect(result.usage).toEqual({
        inputTokens: {
          total: 170,
          noCache: 120,
          cacheRead: 40,
          cacheWrite: 10
        },
        outputTokens: {
          total: 35,
          text: 35,
          reasoning: undefined
        }
      })
    })

    it('parses each NDJSON line only once in toGenerateResult()', () => {
      const parser = new AiCopilotCliParser()
      const parseSpy = vi.spyOn(parser, 'parseStreamEvent')
      const stdout = [
        JSON.stringify({ type: 'session.start', data: { sessionId: 'sess-single-pass' } }),
        JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'One pass' } }),
        JSON.stringify({ type: 'result', exitCode: 0 })
      ].join('\n')

      const result = parser.toGenerateResult(stdout, 'gpt-5')

      expect(result.content).toEqual([{ type: 'text', text: 'One pass' }])
      expect(parseSpy).toHaveBeenCalledTimes(3)
    })

    it('parses individual NDJSON stream lines for session.start, deltas, assistant.message, tool events, and completion', () => {
      const parser = new AiCopilotCliParser()

      expect(parser.parseStreamLine('plain text')).toBeUndefined()

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'session.start',
        data: { sessionId: 'sess-1' }
      }))).toEqual({
        type: 'metadata',
        id: 'sess-1'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'tool.execution_start'
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant.message_delta',
        data: { deltaContent: 'Chunk ' }
      }))).toEqual({
        type: 'text-delta',
        delta: 'Chunk '
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant.message',
        data: { content: 'Full text' }
      }))).toEqual({
        type: 'result',
        response: 'Full text'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        exitCode: 1
      }))).toMatchObject({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'GitHub Copilot CLI exited with code 1'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'session.task_complete',
        usage: { input_tokens: 20, output_tokens: 10 }
      }))).toEqual({
        type: 'result',
        finishStatus: 'stop',
        usage: {
          inputTokens: {
            total: 20,
            noCache: 20,
            cacheRead: undefined,
            cacheWrite: undefined
          },
          outputTokens: {
            total: 10,
            text: 10,
            reasoning: undefined
          }
        }
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'session.shutdown',
        usage: { inputTokens: 15, outputTokens: 5 }
      }))).toEqual({
        type: 'result',
        finishStatus: 'stop',
        usage: {
          inputTokens: {
            total: 15,
            noCache: 15,
            cacheRead: undefined,
            cacheWrite: undefined
          },
          outputTokens: {
            total: 5,
            text: 5,
            reasoning: undefined
          }
        }
      })
    })

    it('joins multiple assistant.message fallback events when no deltas are emitted', () => {
      const parser = new AiCopilotCliParser()
      const stdout = [
        JSON.stringify({ type: 'session.start', data: { sessionId: 'sess-multi' } }),
        JSON.stringify({ type: 'assistant.message', data: { content: 'First paragraph' } }),
        JSON.stringify({ type: 'assistant.message', data: { content: 'Second paragraph' } }),
        JSON.stringify({ type: 'session.shutdown' })
      ].join('\n')

      const result = parser.toGenerateResult(stdout, 'gpt-5')

      expect(result.content).toEqual([{ type: 'text', text: 'First paragraph\n\nSecond paragraph' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'stop' })
    })

    it('exposes accurate TypeScript method signatures', () => {
      const parser = new AiCopilotCliParser()

      expectTypeOf(parser.parseStreamEvent).toEqualTypeOf<(rawLine: string) => AiCopilotCliStreamEvent | undefined>()
      expectTypeOf(parser.parseStreamLine).toEqualTypeOf<(rawLine: string) => AiCliStreamAction | undefined>()
      expectTypeOf(parser.toGenerateResult).toEqualTypeOf<(stdoutText: string, displayModelId: string) => AiCliGenerateResult>()
      expectTypeOf(parser.toUsage).toEqualTypeOf<(usage?: Readonly<AiCopilotCliUsage> | null) => AiCliUsage>()
    })
  })

  describe('parseStreamEvent() and malformed/non-event inputs', () => {
    it('parses valid JSON events carrying an own string type field', () => {
      const parser = new AiCopilotCliParser()

      expect(parser.parseStreamEvent('{"type":"session.start","data":{"sessionId":"s-1"}}')).toEqual({
        type: 'session.start',
        data: { sessionId: 's-1' }
      })
    })

    it('returns undefined for plain text, JSON arrays, primitives, and objects without a string type', () => {
      const parser = new AiCopilotCliParser()

      expect(parser.parseStreamEvent('')).toBeUndefined()
      expect(parser.parseStreamEvent('plain text output')).toBeUndefined()
      expect(parser.parseStreamEvent('[1, 2, 3]')).toBeUndefined()
      expect(parser.parseStreamEvent('42')).toBeUndefined()
      expect(parser.parseStreamEvent('{"data":{"content":"missing type"}}')).toBeUndefined()
      expect(parser.parseStreamEvent('{"type":123}')).toBeUndefined()
    })

    it('ignores events with non-object data payloads or empty required strings', () => {
      const parser = new AiCopilotCliParser()

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'session.start',
        data: []
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'session.start',
        data: { sessionId: '' }
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant.message',
        data: { content: '' }
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant.message_delta',
        data: 'not-an-object'
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        exitCode: 0,
        usage: ['invalid']
      }))).toEqual({
        type: 'result',
        finishStatus: 'stop',
        usage: undefined
      })
    })
  })

  describe('Boundary values, empty delta fallback, and error handling', () => {
    it('preserves assistant.message fallback when assistant.message_delta emits empty deltaContent', () => {
      const parser = new AiCopilotCliParser()
      const stdout = [
        JSON.stringify({ type: 'session.start', data: { sessionId: 'sess-empty-delta' } }),
        JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: '' } }),
        JSON.stringify({ type: 'assistant.message', data: { content: 'Final answer' } }),
        JSON.stringify({ type: 'result', exitCode: 0 })
      ].join('\n')

      const result = parser.toGenerateResult(stdout, 'gpt-5')

      expect(result.content).toEqual([{ type: 'text', text: 'Final answer' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'stop' })
      expect(result.response?.id).toBe('sess-empty-delta')
    })

    it('throws and reports error via ErrorCenter on session.error with message', () => {
      const parser = new AiCopilotCliParser()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

      expect(() => parser.toGenerateResult(
        JSON.stringify({
          type: 'session.error',
          data: { message: '  Authentication required  ' }
        }),
        'default'
      )).toThrow('GitHub Copilot CLI returned error: Authentication required')

      expect(errorSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          group: 'copilot-cli',
          code: 'status',
          message: 'GitHub Copilot CLI returned error: Authentication required'
        })
      )
    })

    it('handles session.error without message or with whitespace-only message', () => {
      const parser = new AiCopilotCliParser()

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'session.error',
        data: { message: '   ' }
      }))).toMatchObject({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'GitHub Copilot CLI returned error'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'session.error'
      }))).toMatchObject({
        type: 'result',
        finishStatus: 'error',
        errorMessage: 'GitHub Copilot CLI returned error'
      })
    })

    it('throws and reports error via ErrorCenter on non-zero result exitCode with empty text', () => {
      const parser = new AiCopilotCliParser()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

      expect(() => parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          exitCode: 2
        }),
        'gpt-5'
      )).toThrow('GitHub Copilot CLI exited with code 2')

      expect(errorSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          group: 'copilot-cli',
          code: 'status',
          message: 'GitHub Copilot CLI exited with code 2'
        })
      )
    })

    it('preserves error finishStatus when session.shutdown follows session.error after partial text', () => {
      const parser = new AiCopilotCliParser()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const stdout = [
        JSON.stringify({ type: 'session.start', data: { sessionId: 'sess-partial' } }),
        JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Partial reply' } }),
        JSON.stringify({ type: 'session.error', data: { message: 'Rate limit exceeded' } }),
        JSON.stringify({ type: 'session.shutdown', usage: { inputTokens: 10, outputTokens: 4 } })
      ].join('\n')

      const result = parser.toGenerateResult(stdout, 'gpt-5')

      expect(result.content).toEqual([{ type: 'text', text: 'Partial reply' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'error' })
      expect(result.usage.inputTokens.total).toBe(10)
      expect(result.usage.outputTokens.total).toBe(4)
      expect(errorSpy).not.toHaveBeenCalled()
    })

    it('falls back to plain text or empty content when stdout has no recognized Copilot events', () => {
      const parser = new AiCopilotCliParser()

      const plainResult = parser.toGenerateResult('  Plain text reply  ', 'default')
      expect(plainResult.content).toEqual([{ type: 'text', text: 'Plain text reply' }])
      expect(plainResult.finishReason).toEqual({ unified: 'stop', raw: undefined })

      const emptyResult = parser.toGenerateResult('   \n\t  ', 'default')
      expect(emptyResult.content).toEqual([])
      expect(emptyResult.finishReason).toEqual({ unified: 'stop', raw: undefined })
    })
  })

  describe('toUsage() normalization, zero traps, non-finite values, and readonly inputs', () => {
    it('preserves numeric 0 values across all token counters', () => {
      const parser = new AiCopilotCliParser()

      expect(parser.toUsage({
        inputTokens: 0,
        outputTokens: 0,
        cacheReadTokens: 0,
        cacheWriteTokens: 0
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
    })

    it('falls back to snake_case tokens when camelCase tokens are NaN or Infinity', () => {
      const parser = new AiCopilotCliParser()

      expect(parser.toUsage({
        inputTokens: Number.NaN,
        input_tokens: 50,
        outputTokens: Number.POSITIVE_INFINITY,
        output_tokens: 12
      })).toEqual({
        inputTokens: {
          total: 50,
          noCache: 50,
          cacheRead: undefined,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 12,
          text: 12,
          reasoning: undefined
        }
      })
    })

    it('handles null, undefined, empty object, cache-only metrics, and readonly objects', () => {
      const parser = new AiCopilotCliParser()
      const emptyUsage = parser.toEmptyUsage()

      expect(parser.toUsage(undefined)).toEqual(emptyUsage)
      expect(parser.toUsage(null)).toEqual(emptyUsage)
      expect(parser.toUsage({})).toEqual(emptyUsage)

      const readonlyUsage = {
        cacheReadTokens: 30,
        cacheWriteTokens: 5,
        output_tokens: 8
      } as const

      expect(parser.toUsage(readonlyUsage)).toEqual({
        inputTokens: {
          total: 35,
          noCache: undefined,
          cacheRead: 30,
          cacheWrite: 5
        },
        outputTokens: {
          total: 8,
          text: 8,
          reasoning: undefined
        }
      })
    })
  })

  describe('Multilingual Unicode and CRLF handling', () => {
    it('handles Cyrillic, Vietnamese diacritics, Emoji, and CRLF line endings', () => {
      const parser = new AiCopilotCliParser()
      const stdout = [
        JSON.stringify({ type: 'session.start', data: { sessionId: 'sess-unicode' } }),
        JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Привет, ' } }),
        JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'tiếng Việt 🚀' } }),
        '',
        JSON.stringify({ type: 'result', exitCode: 0 })
      ].join('\r\n')

      const result = parser.toGenerateResult(stdout, 'gpt-5')

      expect(result.content).toEqual([{ type: 'text', text: 'Привет, tiếng Việt 🚀' }])
      expect(result.response?.id).toBe('sess-unicode')
    })
  })
})
