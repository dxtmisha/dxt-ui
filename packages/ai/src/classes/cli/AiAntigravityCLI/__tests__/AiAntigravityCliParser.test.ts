import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiAntigravityCliParser } from '../AiAntigravityCliParser'
import type { AiAntigravityCliStreamEvent } from '../../../../types/aiAntigravityCliTypes'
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
        response: 'Привет — Học tiếng Việt 🚀',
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
      expect(result.content).toEqual([{ type: 'text', text: 'Привет — Học tiếng Việt 🚀' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'SUCCESS' })
      expect(result.response?.id).toBe('conv-42')
      expect(result.response?.modelId).toBe('gemini-4-hydrogen')
      expect(result.response?.timestamp).toBeInstanceOf(Date)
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

    it('parses valid NDJSON stream events and maps them to normalized AiCliStreamAction', () => {
      const parser = new AiAntigravityCliParser()

      const initEvent = parser.parseStreamEvent('{"event":"init","conversation_id":"c-1"}')
      expectTypeOf(initEvent).toEqualTypeOf<AiAntigravityCliStreamEvent | undefined>()
      expect(initEvent).toEqual({ event: 'init', conversation_id: 'c-1' })

      const initAction = parser.parseStreamLine('{"event":"init","conversation_id":"c-1"}')
      expectTypeOf(initAction).toEqualTypeOf<AiCliStreamAction | undefined>()
      expect(initAction).toEqual({ type: 'metadata', id: 'c-1' })

      // Empty conversation_id must be ignored instead of emitting blank metadata
      expect(parser.parseStreamLine('{"event":"init","conversation_id":""}')).toEqual({ type: 'ignore' })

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

      expect(parser.parseStreamEvent('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamLine('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamEvent('["a","b"]')).toBeUndefined()
      expect(parser.parseStreamEvent('{"userJson":"keptAsText"}')).toBeUndefined()
    })
  })

  describe('Boundary values, non-envelope JSON preservation, and ErrorCenter status routing', () => {
    it('preserves user-generated JSON arrays and non-envelope JSON objects as text instead of wiping output', () => {
      const parser = new AiAntigravityCliParser()

      const arrayResult = parser.toGenerateResult('["alpha","beta"]', 'default')
      expect(arrayResult.content).toEqual([{ type: 'text', text: '["alpha","beta"]' }])

      const customJsonResult = parser.toGenerateResult('{"title":"Button","disabled":false}', 'default')
      expect(customJsonResult.content).toEqual([{ type: 'text', text: '{"title":"Button","disabled":false}' }])

      const emptyResult = parser.toGenerateResult('   ', 'default')
      expect(emptyResult.content).toEqual([])
    })

    it('clamps textTokens at 0 when thinking_tokens exceeds output_tokens and ignores NaN/Infinity', () => {
      const parser = new AiAntigravityCliParser()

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

      expect(parser.toUsage({ input_tokens: Number.POSITIVE_INFINITY })).toEqual(parser.toEmptyUsage())
    })

    it('throws and notifies ErrorCenter when status is non-SUCCESS and response is empty, but succeeds if partial response exists', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new AiAntigravityCliParser()

      expect(() =>
        parser.toGenerateResult(JSON.stringify({ status: 'ERROR', response: '' }), 'm1')).toThrow('Antigravity CLI returned status "ERROR"')

      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'status'
      }))

      const withPartialText = parser.toGenerateResult(
        JSON.stringify({ status: 'PARTIAL', response: 'Partial output' }),
        'm1'
      )
      expect(withPartialText.content).toEqual([{ type: 'text', text: 'Partial output' }])
      expect(withPartialText.finishReason).toEqual({ unified: 'stop', raw: 'PARTIAL' })
    })
  })
})
