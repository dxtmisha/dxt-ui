import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { AiCliGenerateResult, AiCliUsage } from '../../../../types/aiCliTypes'
import type { AiCodexCliStreamEvent } from '../../../../types/aiCodexCliTypes'
import { AiCodexCliParser } from '../AiCodexCliParser'

describe('AiCodexCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (NDJSON generation, stream events, and usage)', () => {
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
          item: { id: 'item_2', type: 'agent_message', text: 'Привет — Học tiếng Việt 🚀' }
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
      expect(result.content).toEqual([{ type: 'text', text: 'Привет — Học tiếng Việt 🚀' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'completed' })
      expect(result.response?.id).toBe('thread-42')
      expect(result.response?.modelId).toBe('gpt-5-codex')
      expect(result.response?.timestamp).toBeInstanceOf(Date)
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

    it('parses valid NDJSON stream events and maps them to normalized AiCliStreamAction', () => {
      const parser = new AiCodexCliParser()

      const threadEvent = parser.parseStreamEvent('{"type":"thread.started","thread_id":"t-1"}')
      expectTypeOf(threadEvent).toEqualTypeOf<AiCodexCliStreamEvent | undefined>()
      expect(threadEvent).toEqual({ type: 'thread.started', thread_id: 't-1' })

      expect(parser.parseStreamLine('{"type":"thread.started","thread_id":"t-1"}')).toEqual({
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

      expect(parser.parseStreamLine('{"type":"turn.started"}')).toEqual({
        type: 'ignore'
      })

      expect(parser.parseStreamEvent('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamLine('plain text chunk')).toBeUndefined()
      expect(parser.parseStreamEvent('{"userJson":"keptAsText"}')).toBeUndefined()
    })
  })

  describe('Boundary values, non-Codex JSON preservation, and ErrorCenter error routing', () => {
    it('preserves user-generated JSON arrays and non-Codex JSON objects as text', () => {
      const parser = new AiCodexCliParser()

      const arrayResult = parser.toGenerateResult('["alpha","beta"]', 'default')
      expect(arrayResult.content).toEqual([{ type: 'text', text: '["alpha","beta"]' }])

      const customJsonResult = parser.toGenerateResult('{"title":"Button","disabled":false}', 'default')
      expect(customJsonResult.content).toEqual([{ type: 'text', text: '{"title":"Button","disabled":false}' }])

      const emptyResult = parser.toGenerateResult('   ', 'default')
      expect(emptyResult.content).toEqual([])
    })

    it('clamps noCache at 0 when cached_input_tokens exceeds input_tokens and ignores non-finite values', () => {
      const parser = new AiCodexCliParser()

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
    })

    it('throws and notifies ErrorCenter when turn.failed or error event occurs without agent_message', () => {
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

      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'codex-cli',
        code: 'status'
      }))

      expect(() =>
        parser.toGenerateResult(
          JSON.stringify({
            type: 'error',
            message: 'Connection reset'
          }),
          'm1'
        )).toThrow('OpenAI Codex CLI returned error: Connection reset')
    })
  })
})
