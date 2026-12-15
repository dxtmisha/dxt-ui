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

class ConcreteCliParser extends AiCliParser {
  parseStreamLine(rawLine: string): AiCliStreamAction | undefined {
    return rawLine === 'ignore' ? { type: 'ignore' } : undefined
  }

  toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult {
    return this.toTextGenerateResult(stdoutText, displayModelId)
  }

  exposeCreateGenerateResult(
    text: string,
    displayModelId: string,
    metadata?: {
      id?: string
      rawFinishReason?: string
      usage?: AiCliUsage
    }
  ): AiCliGenerateResult {
    return this.createGenerateResult(text, displayModelId, metadata)
  }

  exposeReportStatusError(message: string, details: unknown): never {
    return this.reportStatusError(message, details)
  }

  exposeToFiniteNumber(value: unknown): number | undefined {
    return this.toFiniteNumber(value)
  }
}

describe('AiCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (toEmptyUsage, createGenerateResult, toTextGenerateResult)', () => {
    it('creates fresh empty Vercel AI SDK v4 token usage objects', () => {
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

    it('builds normalized LanguageModelV4GenerateResult with metadata, unicode text, and empty content handling', () => {
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)
      const customUsage: AiCliUsage = {
        inputTokens: { total: 10, noCache: 10, cacheRead: 0, cacheWrite: 0 },
        outputTokens: { total: 5, text: 5, reasoning: 0 }
      }

      const fullResult = parser.exposeCreateGenerateResult('Привет — Học tiếng Việt 🚀', 'model-1', {
        id: 'session-1',
        rawFinishReason: 'completed',
        usage: customUsage
      })

      expectTypeOf(fullResult).toEqualTypeOf<AiCliGenerateResult>()
      expect(fullResult.content).toEqual([{ type: 'text', text: 'Привет — Học tiếng Việt 🚀' }])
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

  describe('Boundary values and ErrorCenter status routing', () => {
    it('validates finite numbers preserving 0 and rejecting NaN, Infinity, strings, and nullish values', () => {
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)

      expect(parser.exposeToFiniteNumber(0)).toBe(0)
      expect(parser.exposeToFiniteNumber(-5)).toBe(-5)
      expect(parser.exposeToFiniteNumber(42.5)).toBe(42.5)
      expect(parser.exposeToFiniteNumber(Number.NaN)).toBeUndefined()
      expect(parser.exposeToFiniteNumber(Number.POSITIVE_INFINITY)).toBeUndefined()
      expect(parser.exposeToFiniteNumber(Number.NEGATIVE_INFINITY)).toBeUndefined()
      expect(parser.exposeToFiniteNumber('42')).toBeUndefined()
      expect(parser.exposeToFiniteNumber(null)).toBeUndefined()
      expect(parser.exposeToFiniteNumber(undefined)).toBeUndefined()
    })

    it('omits empty response id and routes status errors through ErrorCenter before throwing', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new ConcreteCliParser(TEST_DESCRIPTOR)

      const resultWithoutId = parser.exposeCreateGenerateResult('ok', 'm1', { id: '' })
      expect(resultWithoutId.response?.id).toBeUndefined()

      const details = { status: 'FAILED' }
      expect(() => parser.exposeReportStatusError('Test CLI failed', details)).toThrow('Test CLI failed')
      expect(errorSpy).toHaveBeenCalledWith({
        group: 'test-cli',
        code: 'status',
        message: 'Test CLI failed',
        details
      })
    })
  })
})
