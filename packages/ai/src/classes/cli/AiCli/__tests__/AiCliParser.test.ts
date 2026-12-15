import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type {
  AiCliDescriptor,
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../../types/aiCliTypes'
import { AiCliParser } from '../AiCliParser'

const TEST_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'test-cli',
  displayName: 'Test CLI',
  optionsKey: 'testCli',
  defaultCommand: 'test-cli'
}

type TestJsonEvent = {
  type: string
  id?: string
  delta?: string
  response?: string
  finishStatus?: string
  usage?: AiCliUsage
  errorMessage?: string
  errorDetails?: unknown
}

class ConcreteCliParser extends AiCliParser {
  parseStreamLine(rawLine: string): AiCliStreamAction | undefined {
    const parsed = this.parseJsonEvent<TestJsonEvent>(rawLine)

    if (!parsed) {
      return undefined
    }

    if (parsed.type === 'metadata' && typeof parsed.id === 'string') {
      return { type: 'metadata', id: parsed.id }
    }

    if (parsed.type === 'text-delta' && typeof parsed.delta === 'string') {
      return { type: 'text-delta', delta: parsed.delta }
    }

    if (parsed.type === 'result') {
      return {
        type: 'result',
        response: parsed.response,
        finishStatus: parsed.finishStatus,
        usage: parsed.usage,
        errorMessage: parsed.errorMessage,
        errorDetails: parsed.errorDetails
      }
    }

    return { type: 'ignore' }
  }

  toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult {
    return this.toTextGenerateResult(stdoutText, displayModelId)
  }

  exposeParseJsonEvent<TEvent>(
    rawLine: string,
    discriminatorKey?: string
  ): TEvent | undefined {
    return this.parseJsonEvent<TEvent>(rawLine, discriminatorKey)
  }

  exposeReportStatusError(message: string, details?: unknown): never {
    return this.reportStatusError(message, details)
  }

  exposeToFiniteNumber(value?: unknown): number | undefined {
    return this.toFiniteNumber(value)
  }

  exposeToNdjsonGenerateResult(
    stdoutText: string,
    displayModelId: string
  ): AiCliGenerateResult {
    return this.toNdjsonGenerateResult(stdoutText, displayModelId)
  }
}

describe('AiCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (toEmptyUsage, createGenerateResult, toTextGenerateResult)', () => {
    it('creates fresh empty Vercel AI SDK v4 token usage objects isolated across calls', () => {
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)
      const firstUsage = parser.toEmptyUsage()
      const secondUsage = parser.toEmptyUsage()

      expectTypeOf(firstUsage).toEqualTypeOf<AiCliUsage>()
      expect(firstUsage).toEqual({
        inputTokens: {
          total: undefined,
          noCache: undefined,
          cacheRead: undefined,
          cacheWrite: undefined
        },
        outputTokens: {
          total: undefined,
          text: undefined,
          reasoning: undefined
        }
      })

      firstUsage.inputTokens.total = 999
      expect(secondUsage.inputTokens.total).toBeUndefined()
    })

    it('builds normalized LanguageModelV4GenerateResult via public createGenerateResult and toTextGenerateResult', () => {
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)
      const customUsage: AiCliUsage = {
        inputTokens: { total: 10, noCache: 10, cacheRead: 0, cacheWrite: 0 },
        outputTokens: { total: 5, text: 5, reasoning: 0 }
      }

      const fullResult = parser.createGenerateResult('Привет — Học tiếng Việt — 你好 🚀', 'model-1', {
        id: 'session-1',
        rawFinishReason: 'completed',
        usage: customUsage
      })

      expectTypeOf(fullResult).toEqualTypeOf<AiCliGenerateResult>()
      expect(fullResult.content).toEqual([{ type: 'text', text: 'Привет — Học tiếng Việt — 你好 🚀' }])
      expect(fullResult.finishReason).toEqual({ unified: 'stop', raw: 'completed' })
      expect(fullResult.usage).toEqual(customUsage)
      expect(fullResult.response?.id).toBe('session-1')
      expect(fullResult.response?.modelId).toBe('model-1')
      expect(fullResult.response?.timestamp).toBeInstanceOf(Date)
      expect(fullResult.warnings).toEqual([])

      const emptyResult = parser.toGenerateResult('', 'default')
      expect(emptyResult.content).toEqual([])
      expect(emptyResult.response?.id).toBeUndefined()
      expect(emptyResult.finishReason).toEqual({ unified: 'stop', raw: undefined })
      expect(emptyResult.usage).toEqual(parser.toEmptyUsage())
    })
  })

  describe('parseJsonEvent (default/custom discriminators, malformed payloads, and security boundaries)', () => {
    it('parses valid JSON event objects with default "type" or custom discriminator key', () => {
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)

      const defaultEvent = parser.exposeParseJsonEvent<{ type: string, text: string }>(
        '  {"type":"message","text":"Học tiếng Việt 🚀"}  '
      )
      expect(defaultEvent).toEqual({ type: 'message', text: 'Học tiếng Việt 🚀' })

      const customEvent = parser.exposeParseJsonEvent<{ event: string, conversation_id: string }>(
        '{"event":"init","conversation_id":"conv-1"}',
        'event'
      )
      expect(customEvent).toEqual({ event: 'init', conversation_id: 'conv-1' })
      expect(parser.exposeParseJsonEvent('{"type":"init"}', 'event')).toBeUndefined()
    })

    it('rejects plain text, primitives, arrays, malformed JSON, non-string discriminators, and prototype keys', () => {
      vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)

      expect(parser.exposeParseJsonEvent('')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('   ')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('plain text output')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('null')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('true')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('42')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('[{"type":"init"}]')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('{broken json}')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('{"missingType":true}')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('{"type":123}')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('{"type":null}')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('{"foo":"bar"}', 'toString')).toBeUndefined()
      expect(parser.exposeParseJsonEvent('{"foo":"bar"}', '__proto__')).toBeUndefined()

      const protoPayload = parser.exposeParseJsonEvent<Record<string, unknown>>(
        '{"__proto__":{"polluted":true},"type":"init"}'
      )
      expect(protoPayload?.type).toBe('init')
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })
  })

  describe('toNdjsonGenerateResult (aggregation, fallbacks, boundary guards, and error routing)', () => {
    it('aggregates metadata, multiple text deltas, finish status, and usage across CRLF and noisy lines', () => {
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)
      const usage: AiCliUsage = {
        inputTokens: { total: 50, noCache: 30, cacheRead: 20, cacheWrite: 0 },
        outputTokens: { total: 15, text: 15, reasoning: 0 }
      }
      const stdout = [
        'CLI startup banner (ignored non-JSON line)',
        JSON.stringify({ type: 'metadata', id: 'sess-42' }),
        '',
        JSON.stringify({ type: 'ignore' }),
        JSON.stringify({ type: 'text-delta', delta: '' }),
        JSON.stringify({ type: 'text-delta', delta: 'First paragraph' }),
        JSON.stringify({ type: 'text-delta', delta: 'Second paragraph' }),
        JSON.stringify({ type: 'metadata', id: '' }),
        JSON.stringify({ type: 'result', finishStatus: 'completed', usage }),
        JSON.stringify({ type: 'result' })
      ].join('\r\n')

      const result = parser.exposeToNdjsonGenerateResult(`  ${stdout}\r\n`, 'model-ndjson')

      expect(result.content).toEqual([{ type: 'text', text: 'First paragraph\n\nSecond paragraph' }])
      expect(result.response?.id).toBe('sess-42')
      expect(result.response?.modelId).toBe('model-ndjson')
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'completed' })
      expect(result.usage).toEqual(usage)
    })

    it('handles empty stdout, plain-text fallback, ignore-only streams, and result.response fallback', () => {
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)

      expect(parser.exposeToNdjsonGenerateResult('  \n\t  ', 'default').content).toEqual([])

      const plainResult = parser.exposeToNdjsonGenerateResult('  Line 1\nLine 2  ', 'default')
      expect(plainResult.content).toEqual([{ type: 'text', text: 'Line 1\nLine 2' }])

      const ignoreOnlyResult = parser.exposeToNdjsonGenerateResult(
        JSON.stringify({ type: 'ignore' }),
        'default'
      )
      expect(ignoreOnlyResult.content).toEqual([])

      const fallbackOnlyResult = parser.exposeToNdjsonGenerateResult(
        [
          JSON.stringify({ type: 'metadata', id: 'sess-fallback' }),
          JSON.stringify({ type: 'result', finishStatus: 'stop', response: 'Final summary fallback' })
        ].join('\n'),
        'model-fallback'
      )
      expect(fallbackOnlyResult.content).toEqual([{ type: 'text', text: 'Final summary fallback' }])
      expect(fallbackOnlyResult.response?.id).toBe('sess-fallback')
      expect(fallbackOnlyResult.finishReason).toEqual({ unified: 'stop', raw: 'stop' })

      const deltaOverridesFallback = parser.exposeToNdjsonGenerateResult(
        [
          JSON.stringify({ type: 'text-delta', delta: 'Streamed text' }),
          JSON.stringify({ type: 'result', response: 'Should not duplicate' })
        ].join('\n'),
        'model-priority'
      )
      expect(deltaOverridesFallback.content).toEqual([{ type: 'text', text: 'Streamed text' }])
    })

    it('reports status errors when no non-empty text was emitted (even after empty delta) and preserves partial text', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)
      const errorDetails = { code: 'RATE_LIMIT' }

      expect(() => parser.exposeToNdjsonGenerateResult(
        [
          JSON.stringify({ type: 'text-delta', delta: '' }),
          JSON.stringify({
            type: 'result',
            finishStatus: 'error',
            errorMessage: 'Test CLI rate limit',
            errorDetails
          })
        ].join('\n'),
        'm1'
      )).toThrow('Test CLI rate limit')

      expect(errorSpy).toHaveBeenCalledWith({
        group: 'test-cli',
        code: 'status',
        message: 'Test CLI rate limit',
        details: errorDetails
      })

      const partialResult = parser.exposeToNdjsonGenerateResult(
        [
          JSON.stringify({ type: 'text-delta', delta: 'Partial answer' }),
          JSON.stringify({
            type: 'result',
            finishStatus: 'error',
            errorMessage: 'Interrupted mid-turn',
            errorDetails
          })
        ].join('\n'),
        'm1'
      )
      expect(partialResult.content).toEqual([{ type: 'text', text: 'Partial answer' }])
      expect(partialResult.finishReason).toEqual({ unified: 'stop', raw: 'error' })
    })
  })

  describe('Boundary values and ErrorCenter status routing', () => {
    it('validates finite numbers preserving 0 and rejecting NaN, Infinity, strings, booleans, and nullish values', () => {
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)

      expect(parser.exposeToFiniteNumber(0)).toBe(0)
      expect(parser.exposeToFiniteNumber(-5)).toBe(-5)
      expect(parser.exposeToFiniteNumber(42.5)).toBe(42.5)
      expect(parser.exposeToFiniteNumber(Number.NaN)).toBeUndefined()
      expect(parser.exposeToFiniteNumber(Number.POSITIVE_INFINITY)).toBeUndefined()
      expect(parser.exposeToFiniteNumber(Number.NEGATIVE_INFINITY)).toBeUndefined()
      expect(parser.exposeToFiniteNumber('42')).toBeUndefined()
      expect(parser.exposeToFiniteNumber(true)).toBeUndefined()
      expect(parser.exposeToFiniteNumber(null)).toBeUndefined()
      expect(parser.exposeToFiniteNumber(undefined)).toBeUndefined()
      expect(parser.exposeToFiniteNumber()).toBeUndefined()
    })

    it('omits empty response id and routes status errors through ErrorCenter with optional details before throwing', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)

      const resultWithoutId = parser.createGenerateResult('ok', 'm1', { id: '' })
      expect(resultWithoutId.response?.id).toBeUndefined()

      const details = { status: 'FAILED' }
      expect(() => parser.exposeReportStatusError('Test CLI failed', details)).toThrow('Test CLI failed')
      expect(errorSpy).toHaveBeenCalledWith({
        group: 'test-cli',
        code: 'status',
        message: 'Test CLI failed',
        details
      })

      expect(() => parser.exposeReportStatusError('Test CLI failed without details')).toThrow('Test CLI failed without details')
      expect(errorSpy).toHaveBeenLastCalledWith({
        group: 'test-cli',
        code: 'status',
        message: 'Test CLI failed without details',
        details: undefined
      })
    })
  })
})
