import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiEndpointParser } from '../AiEndpointParser'
import type { AiCliUsage } from '../../../types/aiCliTypes'
import type {
  AiEndpointOptions,
  AiEndpointResponsePayload,
  AiEndpointStreamChunk
} from '../../../types/aiTypes'

describe('AiEndpointParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('parseGeneratePayload() (non-streaming JSON and plain text responses)', () => {
    it('parses standard JSON payloads with text/content/message fallbacks, reasoning, finishReason, and usage', () => {
      const parser = new AiEndpointParser()

      const full = parser.parseGeneratePayload({
        text: 'Order #42 confirmed',
        reasoning: 'Verified stock',
        finishReason: 'stop',
        usage: { inputTokens: 20, outputTokens: 10, totalTokens: 30 }
      })
      expectTypeOf(full).toEqualTypeOf<AiEndpointResponsePayload>()
      expect(full).toEqual({
        text: 'Order #42 confirmed',
        reasoning: 'Verified stock',
        finishReason: 'stop',
        usage: { inputTokens: 20, outputTokens: 10, totalTokens: 30 }
      })

      expect(parser.parseGeneratePayload({ content: 'From content field' })).toEqual({
        text: 'From content field'
      })
      expect(parser.parseGeneratePayload({ message: 'From message field' })).toEqual({
        text: 'From message field'
      })
      expect(parser.parseGeneratePayload('Plain text reply')).toEqual({
        text: 'Plain text reply'
      })
    })

    it.each([
      'stop',
      'length',
      'content-filter',
      'tool-calls',
      'error',
      'other'
    ] as const)('accepts all valid finishReason union variants (%s)', (reason) => {
      const parser = new AiEndpointParser()
      expect(parser.parseGeneratePayload({ text: 'ok', finishReason: reason }).finishReason).toBe(reason)
    })

    it('ignores invalid finishReason strings, non-object usage, arrays, null, and primitives safely', () => {
      const parser = new AiEndpointParser()

      expect(parser.parseGeneratePayload({ text: 'ok', finishReason: 'unknown-status', usage: 'bad' })).toEqual({
        text: 'ok'
      })
      expect(parser.parseGeneratePayload({ text: 'ok', finishReason: '' })).toEqual({
        text: 'ok'
      })
      expect(parser.parseGeneratePayload(null)).toEqual({ text: '' })
      expect(parser.parseGeneratePayload(undefined)).toEqual({ text: '' })
      expect(parser.parseGeneratePayload(42)).toEqual({ text: '' })
      expect(parser.parseGeneratePayload(['array'])).toEqual({ text: '' })
      expect(parser.parseGeneratePayload({})).toEqual({ text: '' })
    })

    it('delegates to custom parseResponse hook and isolates constructor options against external mutation', () => {
      const customParseResponse = vi.fn((data: unknown): AiEndpointResponsePayload => ({
        text: `custom:${String(data)}`
      }))
      const options: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'> = {
        parseResponse: customParseResponse
      }
      const parser = new AiEndpointParser(options)

      options.parseResponse = undefined

      expect(parser.parseGeneratePayload('payload')).toEqual({ text: 'custom:payload' })
      expect(customParseResponse).toHaveBeenCalledWith('payload')
    })
  })

  describe('parseSseChunk() (SSE data payloads)', () => {
    it('parses [DONE], finish/done, reasoning/reasoning-delta, error, text/delta/content, and JSON string chunks', () => {
      const parser = new AiEndpointParser()

      expect(parser.parseSseChunk('[DONE]')).toEqual({ type: 'finish' })
      expect(parser.parseSseChunk('  [DONE]  ')).toEqual({ type: 'finish' })

      const finishChunk = parser.parseSseChunk(
        JSON.stringify({
          type: 'finish',
          finishReason: 'length',
          usage: { inputTokens: 12, outputTokens: 8 }
        })
      )
      expectTypeOf(finishChunk).toEqualTypeOf<AiEndpointStreamChunk | undefined>()
      expect(finishChunk).toEqual({
        type: 'finish',
        finishReason: 'length',
        usage: { inputTokens: 12, outputTokens: 8 }
      })

      expect(parser.parseSseChunk(JSON.stringify({ type: 'done', finishReason: 'invalid' }))).toEqual({
        type: 'finish'
      })
      expect(parser.parseSseChunk(JSON.stringify({ type: 'reasoning', text: 'Step 1' }))).toEqual({
        type: 'reasoning',
        text: 'Step 1'
      })
      expect(parser.parseSseChunk(JSON.stringify({ type: 'reasoning-delta', delta: 'Step 2' }))).toEqual({
        type: 'reasoning',
        text: 'Step 2'
      })
      expect(parser.parseSseChunk(JSON.stringify({ type: 'error', error: 'Rate limited' }))).toEqual({
        type: 'error',
        error: 'Rate limited'
      })
      expect(parser.parseSseChunk(JSON.stringify({ type: 'error', message: 'Fallback message' }))).toEqual({
        type: 'error',
        error: 'Fallback message'
      })
      expect(parser.parseSseChunk(JSON.stringify({ type: 'error' }))).toEqual({
        type: 'error',
        error: 'Endpoint stream error'
      })

      expect(parser.parseSseChunk(JSON.stringify({ delta: 'Hello ' }))).toEqual({ type: 'text', text: 'Hello ' })
      expect(parser.parseSseChunk(JSON.stringify({ text: 'World' }))).toEqual({ type: 'text', text: 'World' })
      expect(parser.parseSseChunk(JSON.stringify({ content: '!' }))).toEqual({ type: 'text', text: '!' })
      expect(parser.parseSseChunk(JSON.stringify('JSON string chunk'))).toEqual({
        type: 'text',
        text: 'JSON string chunk'
      })
    })

    it('uses event name as fallback discriminator and falls back to raw text on non-JSON payloads', () => {
      const parser = new AiEndpointParser()

      expect(parser.parseSseChunk(JSON.stringify({ delta: 'Thought' }), 'reasoning')).toEqual({
        type: 'reasoning',
        text: 'Thought'
      })
      expect(parser.parseSseChunk(JSON.stringify({ message: 'Server boom' }), 'error')).toEqual({
        type: 'error',
        error: 'Server boom'
      })
      expect(parser.parseSseChunk('plain text token')).toEqual({
        type: 'text',
        text: 'plain text token'
      })
    })

    it('returns undefined for empty, whitespace-only, empty-text JSON, JSON null/array, and custom hook overrides', () => {
      const parser = new AiEndpointParser()

      expect(parser.parseSseChunk('')).toBeUndefined()
      expect(parser.parseSseChunk('   \t\n  ')).toBeUndefined()
      expect(parser.parseSseChunk(JSON.stringify(''))).toBeUndefined()
      expect(parser.parseSseChunk(JSON.stringify({ delta: '' }))).toBeUndefined()
      expect(parser.parseSseChunk(JSON.stringify({ type: 'reasoning', text: '' }))).toBeUndefined()
      expect(parser.parseSseChunk('null')).toBeUndefined()
      expect(parser.parseSseChunk('[1, 2, 3]')).toBeUndefined()

      const customParseSseEvent = vi.fn((): AiEndpointStreamChunk => ({
        type: 'text',
        text: 'override'
      }))
      const customParser = new AiEndpointParser({ parseSseEvent: customParseSseEvent })
      expect(customParser.parseSseChunk('raw', 'custom')).toEqual({ type: 'text', text: 'override' })
      expect(customParseSseEvent).toHaveBeenCalledWith('raw', 'custom')
    })
  })

  describe('parseSseFrame() (SSE framing, CRLF, multi-line data, WHATWG space stripping)', () => {
    it('parses event/data frames with LF and CRLF, multi-line data, and preserves leading spaces beyond one', () => {
      const parser = new AiEndpointParser()

      expect(parser.parseSseFrame('event: reasoning\ndata: {"delta":"Plan"}\n')).toEqual({
        type: 'reasoning',
        text: 'Plan'
      })
      expect(parser.parseSseFrame('event: finish\r\ndata: {"finishReason":"stop"}\r\n')).toEqual({
        type: 'finish',
        finishReason: 'stop'
      })

      // Multi-line plain-text SSE frame joins data lines with '\n'
      expect(parser.parseSseFrame('data: Line 1\ndata: Line 2')).toEqual({
        type: 'text',
        text: 'Line 1\nLine 2'
      })

      // WHATWG SSE spec: strip at most one optional leading space after 'data:'
      expect(parser.parseSseFrame('data:  world')).toEqual({
        type: 'text',
        text: ' world'
      })
      expect(parser.parseSseFrame('data:no-space')).toEqual({
        type: 'text',
        text: 'no-space'
      })
    })

    it('returns undefined for empty frames and comment/event-only frames without data lines', () => {
      const parser = new AiEndpointParser()

      expect(parser.parseSseFrame('')).toBeUndefined()
      expect(parser.parseSseFrame(': heartbeat comment')).toBeUndefined()
      expect(parser.parseSseFrame('event: ping\nid: 123')).toBeUndefined()
    })

    it('preserves multilingual Cyrillic, Vietnamese, CJK, and Emoji text across JSON and plain SSE frames', () => {
      const parser = new AiEndpointParser()
      const multilingual = 'Привет, tiếng Việt (Nguyễn), 你好 🚀'

      expect(parser.parseGeneratePayload({ text: multilingual })).toEqual({ text: multilingual })
      expect(parser.parseSseFrame(`data: ${JSON.stringify({ delta: multilingual })}`)).toEqual({
        type: 'text',
        text: multilingual
      })
    })
  })

  describe('toSdkUsage() (Vercel AI SDK v4 usage normalization & zero/non-finite boundaries)', () => {
    it('normalizes valid numbers including 0 and maps non-finite or omitted counts to undefined', () => {
      const parser = new AiEndpointParser()

      const zeroUsage = parser.toSdkUsage({ inputTokens: 0, outputTokens: 0 })
      expectTypeOf(zeroUsage).toEqualTypeOf<AiCliUsage>()
      expect(zeroUsage).toEqual({
        inputTokens: {
          total: 0,
          noCache: 0,
          cacheRead: undefined,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 0,
          text: 0,
          reasoning: undefined
        }
      })

      expect(parser.toSdkUsage({ inputTokens: Number.NaN, outputTokens: Number.POSITIVE_INFINITY })).toEqual({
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

      expect(parser.toSdkUsage()).toEqual({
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
    })
  })
})
