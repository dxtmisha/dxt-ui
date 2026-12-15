import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type {
  AiCliDescriptor,
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliUsage
} from '../../../../types/aiCliTypes'
import {
  AiStreamJsonCliParser,
  type AiStreamJsonCliResultPayload,
  type AiStreamJsonCliStreamEvent,
  type AiStreamJsonCliUsage
} from '../AiStreamJsonCliParser'

const TEST_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'stream-json-cli',
  displayName: 'Stream JSON CLI',
  optionsKey: 'streamJsonCli',
  defaultCommand: 'stream-json'
}

const SECOND_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'other-stream-cli',
  displayName: 'Other Stream CLI',
  optionsKey: 'otherStreamCli',
  defaultCommand: 'other-stream'
}

class DefaultStreamJsonParser extends AiStreamJsonCliParser {
  constructor(descriptor: AiCliDescriptor = TEST_DESCRIPTOR) {
    super(descriptor)
  }

  exposeIsResultEnvelope(value: unknown): value is AiStreamJsonCliResultPayload {
    return this.isResultEnvelope(value)
  }

  exposeParseExtraStreamEvent(event: AiStreamJsonCliStreamEvent): AiCliStreamAction | undefined {
    return this.parseExtraStreamEvent(event)
  }

  exposeResolveResultEnvelope(value: unknown): AiStreamJsonCliResultPayload | undefined {
    return this.resolveResultEnvelope(value)
  }

  exposeToJsonGenerateResult(
    payload: AiStreamJsonCliResultPayload,
    displayModelId: string
  ): AiCliGenerateResult {
    return this.toJsonGenerateResult(payload, displayModelId)
  }

  exposeToResultErrorMessage(
    isError: boolean,
    subtype?: string,
    responseText?: string
  ): string | undefined {
    return this.toResultErrorMessage(isError, subtype, responseText)
  }
}

type CustomOptionalEvent = {
  type?: string
  subtype?: string
  is_error?: boolean
  result?: string
  session_id?: string
  usage?: AiStreamJsonCliUsage
  assistant_text?: string
  event?: {
    type?: string
    delta?: {
      type?: string
      text?: string
    }
  }
}

class CustomExtendedParser extends AiStreamJsonCliParser<
  CustomOptionalEvent,
  AiStreamJsonCliResultPayload,
  AiStreamJsonCliUsage
> {
  constructor() {
    super(TEST_DESCRIPTOR)
  }

  protected override parseExtraStreamEvent(event: CustomOptionalEvent): AiCliStreamAction | undefined {
    if (event.type === 'assistant' && typeof event.assistant_text === 'string' && event.assistant_text.length > 0) {
      return {
        type: 'text-delta',
        delta: event.assistant_text
      }
    }

    return undefined
  }

  protected override resolveResultEnvelope(value: unknown): AiStreamJsonCliResultPayload | undefined {
    if (this.isResultEnvelope(value)) {
      return value
    }

    if (Array.isArray(value)) {
      for (let index = value.length - 1; index >= 0; index--) {
        const item = value[index]

        if (this.isResultEnvelope(item)) {
          return item
        }
      }
    }

    return undefined
  }
}

describe('AiStreamJsonCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (parseStreamEvent, parseStreamLine, toGenerateResult, toUsage)', () => {
    it('parses valid stream events and rejects plain text, arrays, and missing/non-string discriminators', () => {
      vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const parser = new DefaultStreamJsonParser()

      const event = parser.parseStreamEvent('{"type":"system","subtype":"init","session_id":"sess-1"}')
      expectTypeOf(event).toEqualTypeOf<AiStreamJsonCliStreamEvent | undefined>()
      expect(event).toEqual({
        type: 'system',
        subtype: 'init',
        session_id: 'sess-1'
      })

      expect(parser.parseStreamEvent('plain text')).toBeUndefined()
      expect(parser.parseStreamEvent('')).toBeUndefined()
      expect(parser.parseStreamEvent('[{"type":"system"}]')).toBeUndefined()
      expect(parser.parseStreamEvent('{"subtype":"init"}')).toBeUndefined()
      expect(parser.parseStreamEvent('{"type":42}')).toBeUndefined()
      expect(parser.parseStreamEvent('{broken json}')).toBeUndefined()
    })

    it('maps init metadata, text deltas, terminal results, ignored events, and plain text fallback in parseStreamLine', () => {
      const parser = new DefaultStreamJsonParser()

      const initAction = parser.parseStreamLine(JSON.stringify({
        type: 'system',
        subtype: 'init',
        session_id: 'sess-init-1'
      }))
      expectTypeOf(initAction).toEqualTypeOf<AiCliStreamAction | undefined>()
      expect(initAction).toEqual({
        type: 'metadata',
        id: 'sess-init-1'
      })

      const deltaAction = parser.parseStreamLine(JSON.stringify({
        type: 'stream_event',
        event: {
          type: 'content_block_delta',
          delta: {
            type: 'text_delta',
            text: 'Привет — Học tiếng Việt — 你好 🚀'
          }
        }
      }))
      expect(deltaAction).toEqual({
        type: 'text-delta',
        delta: 'Привет — Học tiếng Việt — 你好 🚀'
      })

      const resultAction = parser.parseStreamLine(JSON.stringify({
        type: 'result',
        subtype: 'success',
        is_error: false,
        result: 'Final response',
        usage: {
          input_tokens: 100,
          cache_read_input_tokens: 25,
          cache_creation_input_tokens: 15,
          output_tokens: 40
        }
      }))
      expect(resultAction).toEqual({
        type: 'result',
        response: 'Final response',
        finishStatus: 'success',
        usage: {
          inputTokens: {
            total: 140,
            noCache: 100,
            cacheRead: 25,
            cacheWrite: 15
          },
          outputTokens: {
            total: 40,
            text: 40,
            reasoning: undefined
          }
        }
      })

      expect(parser.parseStreamLine(JSON.stringify({ type: 'assistant' }))).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'stream_event',
        event: { type: 'message_start' }
      }))).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('plain text fallback')).toBeUndefined()
    })

    it('parses JSON result envelope via toGenerateResult with session metadata, Unicode text, and usage', () => {
      const parser = new DefaultStreamJsonParser()
      const payload: AiStreamJsonCliResultPayload = {
        type: 'result',
        subtype: 'success',
        is_error: false,
        session_id: 'sess-42',
        result: 'Привет — Học tiếng Việt — こんにちは 🚀',
        usage: {
          input_tokens: 80,
          cache_read_input_tokens: 10,
          cache_creation_input_tokens: 5,
          output_tokens: 20
        }
      }

      const result = parser.toGenerateResult(`  ${JSON.stringify(payload)}\n`, 'claude-sonnet-4-5')

      expectTypeOf(result).toEqualTypeOf<AiCliGenerateResult>()
      expect(result.content).toEqual([{ type: 'text', text: 'Привет — Học tiếng Việt — こんにちは 🚀' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'success' })
      expect(result.response?.id).toBe('sess-42')
      expect(result.response?.modelId).toBe('claude-sonnet-4-5')
      expect(result.response?.timestamp).toBeInstanceOf(Date)
      expect(result.warnings).toEqual([])
      expect(result.usage).toEqual({
        inputTokens: {
          total: 95,
          noCache: 80,
          cacheRead: 10,
          cacheWrite: 5
        },
        outputTokens: {
          total: 20,
          text: 20,
          reasoning: undefined
        }
      })
    })

    it('converts partial, readonly, null, and undefined token usage cleanly without mutating caller input', () => {
      const parser = new DefaultStreamJsonParser()
      const frozenUsage = Object.freeze({
        input_tokens: 12,
        cache_read_input_tokens: 8,
        output_tokens: 6
      } as const)

      const converted = parser.toUsage(frozenUsage)
      expectTypeOf(converted).toEqualTypeOf<AiCliUsage>()
      expect(converted).toEqual({
        inputTokens: {
          total: 20,
          noCache: 12,
          cacheRead: 8,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 6,
          text: 6,
          reasoning: undefined
        }
      })

      expect(parser.toUsage({ cache_creation_input_tokens: 15 })).toEqual({
        inputTokens: {
          total: 15,
          noCache: undefined,
          cacheRead: undefined,
          cacheWrite: 15
        },
        outputTokens: {
          total: undefined,
          text: undefined,
          reasoning: undefined
        }
      })

      expect(parser.toUsage({ output_tokens: 9 })).toEqual({
        inputTokens: {
          total: undefined,
          noCache: undefined,
          cacheRead: undefined,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 9,
          text: 9,
          reasoning: undefined
        }
      })

      expect(parser.toUsage(undefined)).toEqual(parser.toEmptyUsage())
      expect(parser.toUsage(null)).toEqual(parser.toEmptyUsage())
      expect(parser.toUsage()).toEqual(parser.toEmptyUsage())
    })
  })

  describe('Subclass extension hooks (parseExtraStreamEvent, resolveResultEnvelope, optional type generics)', () => {
    it('supports subclasses with optional stream event type, extra stream event handling, and array envelope extraction', () => {
      const parser = new CustomExtendedParser()

      const parsedEvent = parser.parseStreamEvent(JSON.stringify({
        type: 'assistant',
        assistant_text: 'From subclass hook'
      }))
      expectTypeOf(parsedEvent).toEqualTypeOf<CustomOptionalEvent | undefined>()

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant',
        assistant_text: 'From subclass hook'
      }))).toEqual({
        type: 'text-delta',
        delta: 'From subclass hook'
      })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'assistant',
        assistant_text: ''
      }))).toEqual({
        type: 'ignore'
      })

      const arrayStdout = JSON.stringify([
        { type: 'system', subtype: 'init', session_id: 'arr-sess-1' },
        { type: 'result', subtype: 'success', is_error: false, result: 'Older result' },
        { type: 'result', subtype: 'success', is_error: false, session_id: 'arr-sess-1', result: 'Latest result' }
      ])
      const arrayResult = parser.toGenerateResult(arrayStdout, 'custom-model')
      expect(arrayResult.content).toEqual([{ type: 'text', text: 'Latest result' }])
      expect(arrayResult.response?.id).toBe('arr-sess-1')

      const nonEnvelopeArray = parser.toGenerateResult('[{"type":"system"},{"foo":"bar"}]', 'custom-model')
      expect(nonEnvelopeArray.content).toEqual([{ type: 'text', text: '[{"type":"system"},{"foo":"bar"}]' }])
    })

    it('returns undefined from default parseExtraStreamEvent hook', () => {
      const parser = new DefaultStreamJsonParser()
      expect(parser.exposeParseExtraStreamEvent({ type: 'assistant' })).toBeUndefined()
    })
  })

  describe('Boundary values, falsy zero traps, and malformed nested payloads', () => {
    it('preserves numeric 0 token metrics and filters NaN, Infinity, and runtime non-numeric counts', () => {
      const parser = new DefaultStreamJsonParser()

      expect(parser.toUsage({
        input_tokens: 0,
        cache_read_input_tokens: 0,
        cache_creation_input_tokens: 0,
        output_tokens: 0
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

      expect(parser.toUsage({
        input_tokens: Number.NaN,
        cache_read_input_tokens: Number.POSITIVE_INFINITY,
        cache_creation_input_tokens: Number.NEGATIVE_INFINITY,
        output_tokens: Number.NaN
      })).toEqual(parser.toEmptyUsage())

      const malformedUsage = JSON.parse('{"input_tokens":"10","output_tokens":true}') as AiStreamJsonCliUsage
      expect(parser.toUsage(malformedUsage)).toEqual(parser.toEmptyUsage())
    })

    it('handles empty/whitespace stdout, empty session_id, empty subtype, and empty text delta safely', () => {
      const parser = new DefaultStreamJsonParser()

      const emptyStdout = parser.toGenerateResult('   \n\t\r  ', 'default')
      expect(emptyStdout.content).toEqual([])
      expect(emptyStdout.usage).toEqual(parser.toEmptyUsage())

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'system',
        subtype: 'init',
        session_id: ''
      }))).toEqual({ type: 'ignore' })

      expect(parser.parseStreamLine(JSON.stringify({
        type: 'stream_event',
        event: {
          type: 'content_block_delta',
          delta: { type: 'text_delta', text: '' }
        }
      }))).toEqual({
        type: 'text-delta',
        delta: ''
      })

      // Empty subtype with is_error: true must normalize finishStatus to 'error' instead of ''
      expect(parser.parseStreamLine(JSON.stringify({
        type: 'result',
        subtype: '',
        is_error: true,
        result: 'Failure detail'
      }))).toEqual({
        type: 'result',
        response: undefined,
        finishStatus: 'error',
        usage: undefined,
        errorMessage: 'Stream JSON CLI returned error: Failure detail',
        errorDetails: {
          type: 'result',
          subtype: '',
          is_error: true,
          result: 'Failure detail'
        }
      })

      // Empty subtype and empty session_id in JSON envelope must normalize to undefined
      const normalizedEnvelope = parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          subtype: '',
          session_id: '',
          is_error: false,
          result: 'Valid text'
        }),
        'm1'
      )
      expect(normalizedEnvelope.content).toEqual([{ type: 'text', text: 'Valid text' }])
      expect(normalizedEnvelope.finishReason).toEqual({ unified: 'stop', raw: undefined })
      expect(normalizedEnvelope.response?.id).toBeUndefined()
    })

    it('does not crash on malformed nested stream_event or result fields', () => {
      const parser = new DefaultStreamJsonParser()

      expect(parser.parseStreamLine('{"type":"stream_event","event":null}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"stream_event","event":"not-an-object"}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"stream_event","event":{"type":"content_block_delta","delta":null}}')).toEqual({ type: 'ignore' })
      expect(parser.parseStreamLine('{"type":"stream_event","event":{"type":"content_block_delta","delta":{"type":"text_delta","text":123}}}')).toEqual({ type: 'ignore' })

      const malformedResultLine = parser.parseStreamLine(JSON.stringify({
        type: 'result',
        subtype: 123,
        is_error: 'true',
        result: 456,
        usage: ['invalid']
      }))
      expect(malformedResultLine).toEqual({
        type: 'result',
        response: undefined,
        finishStatus: undefined,
        usage: undefined
      })

      const malformedEnvelope = parser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          subtype: 123,
          is_error: 'true',
          session_id: 999,
          result: 456,
          usage: ['invalid']
        }),
        'm1'
      )
      expect(malformedEnvelope.content).toEqual([])
      expect(malformedEnvelope.response?.id).toBeUndefined()
      expect(malformedEnvelope.finishReason).toEqual({ unified: 'stop', raw: undefined })
      expect(malformedEnvelope.usage).toEqual(parser.toEmptyUsage())
    })
  })

  describe('Non-envelope JSON preservation, prototype integrity, and security boundaries', () => {
    it('preserves user JSON arrays, non-result objects, minimal {"type":"result"}, malformed JSON, and primitives as plain text', () => {
      vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const parser = new DefaultStreamJsonParser()

      expect(parser.toGenerateResult('["alpha","beta"]', 'm1').content).toEqual([{ type: 'text', text: '["alpha","beta"]' }])
      expect(parser.toGenerateResult('{"title":"Button","disabled":false}', 'm1').content).toEqual([{ type: 'text', text: '{"title":"Button","disabled":false}' }])
      expect(parser.toGenerateResult('{"type":"result"}', 'm1').content).toEqual([{ type: 'text', text: '{"type":"result"}' }])
      expect(parser.toGenerateResult('{broken json}', 'm1').content).toEqual([{ type: 'text', text: '{broken json}' }])
      expect(parser.toGenerateResult('null', 'm1').content).toEqual([{ type: 'text', text: 'null' }])
      expect(parser.toGenerateResult('true', 'm1').content).toEqual([{ type: 'text', text: 'true' }])
      expect(parser.toGenerateResult('42', 'm1').content).toEqual([{ type: 'text', text: '42' }])
      expect(parser.toGenerateResult('undefined', 'm1').content).toEqual([{ type: 'text', text: 'undefined' }])
    })

    it('checks own properties in isResultEnvelope and guards against prototype inheritance and pollution', () => {
      const parser = new DefaultStreamJsonParser()

      expect(parser.exposeIsResultEnvelope({ type: 'result', result: 'ok' })).toBe(true)
      expect(parser.exposeIsResultEnvelope({ type: 'result', subtype: 'success' })).toBe(true)
      expect(parser.exposeIsResultEnvelope({ type: 'result', is_error: false })).toBe(true)
      expect(parser.exposeIsResultEnvelope({ type: 'result', session_id: 's1' })).toBe(true)
      expect(parser.exposeIsResultEnvelope({ type: 'result', usage: {} })).toBe(true)

      expect(parser.exposeIsResultEnvelope({ type: 'result' })).toBe(false)
      expect(parser.exposeIsResultEnvelope(['result'])).toBe(false)
      expect(parser.exposeIsResultEnvelope(null)).toBe(false)
      expect(parser.exposeIsResultEnvelope(undefined)).toBe(false)

      const inheritedType = Object.create({ type: 'result', subtype: 'success' })
      expect(parser.exposeIsResultEnvelope(inheritedType)).toBe(false)

      const inheritedKey = Object.assign(Object.create({ result: 'spoofed' }), { type: 'result' })
      expect(parser.exposeIsResultEnvelope(inheritedKey)).toBe(false)
      expect(parser.exposeResolveResultEnvelope(inheritedKey)).toBeUndefined()

      const protoPayload = '{"__proto__":{"polluted":true},"type":"result","subtype":"success","result":"safe"}'
      const result = parser.toGenerateResult(protoPayload, 'm1')
      expect(result.content).toEqual([{ type: 'text', text: 'safe' }])
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })
  })

  describe('Error formatting, ErrorCenter status routing, and instance isolation', () => {
    it('formats every error and non-error combination in toResultErrorMessage accurately', () => {
      const parser = new DefaultStreamJsonParser()

      expect(parser.exposeToResultErrorMessage(true, 'error_during_execution', '  Auth failed  '))
        .toBe('Stream JSON CLI returned error "error_during_execution": Auth failed')
      expect(parser.exposeToResultErrorMessage(true, undefined, 'Quota exceeded'))
        .toBe('Stream JSON CLI returned error: Quota exceeded')
      expect(parser.exposeToResultErrorMessage(true, 'error_during_execution', '   '))
        .toBe('Stream JSON CLI returned error "error_during_execution"')
      expect(parser.exposeToResultErrorMessage(true, 'error_during_execution', undefined))
        .toBe('Stream JSON CLI returned error "error_during_execution"')
      expect(parser.exposeToResultErrorMessage(true, undefined, undefined))
        .toBe('Stream JSON CLI returned error')
      expect(parser.exposeToResultErrorMessage(true, '', '   '))
        .toBe('Stream JSON CLI returned error')

      expect(parser.exposeToResultErrorMessage(false, 'error_max_turns', ''))
        .toBe('Stream JSON CLI returned status "error_max_turns"')
      expect(parser.exposeToResultErrorMessage(false, 'error_max_turns', undefined))
        .toBe('Stream JSON CLI returned status "error_max_turns"')
      expect(parser.exposeToResultErrorMessage(false, 'error_max_turns', 'Partial answer'))
        .toBeUndefined()
      expect(parser.exposeToResultErrorMessage(false, 'success', ''))
        .toBeUndefined()
      expect(parser.exposeToResultErrorMessage(false, 'success', 'Done'))
        .toBeUndefined()
      expect(parser.exposeToResultErrorMessage(false, undefined, ''))
        .toBeUndefined()
    })

    it('routes JSON result errors through ErrorCenter, preserves partial answers, and isolates parser instances', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)
      const firstParser = new DefaultStreamJsonParser(TEST_DESCRIPTOR)
      const secondParser = new DefaultStreamJsonParser(SECOND_DESCRIPTOR)

      const errorPayload = {
        type: 'result',
        subtype: 'error_during_execution',
        is_error: true,
        result: 'Invalid API key'
      }

      expect(() => firstParser.toGenerateResult(JSON.stringify(errorPayload), 'm1'))
        .toThrow('Stream JSON CLI returned error "error_during_execution": Invalid API key')
      expect(errorSpy).toHaveBeenCalledWith({
        group: 'stream-json-cli',
        code: 'status',
        message: 'Stream JSON CLI returned error "error_during_execution": Invalid API key',
        details: errorPayload
      })

      expect(() => secondParser.exposeToJsonGenerateResult({
        type: 'result',
        subtype: 'error_max_turns',
        is_error: false,
        result: ''
      }, 'm2')).toThrow('Other Stream CLI returned status "error_max_turns"')
      expect(errorSpy).toHaveBeenLastCalledWith({
        group: 'other-stream-cli',
        code: 'status',
        message: 'Other Stream CLI returned status "error_max_turns"',
        details: {
          type: 'result',
          subtype: 'error_max_turns',
          is_error: false,
          result: ''
        }
      })

      // Non-success subtype with non-empty text and is_error: false must succeed without throwing
      const partialResult = firstParser.toGenerateResult(
        JSON.stringify({
          type: 'result',
          subtype: 'error_max_turns',
          is_error: false,
          result: 'Partial answer preserved'
        }),
        'm1'
      )
      expect(partialResult.content).toEqual([{ type: 'text', text: 'Partial answer preserved' }])
      expect(partialResult.finishReason).toEqual({ unified: 'stop', raw: 'error_max_turns' })

      // Stream error result lines return errorMessage & errorDetails without calling ErrorCenter directly
      const callCountBeforeStreamLine = errorSpy.mock.calls.length
      const streamErrorAction = firstParser.parseStreamLine(JSON.stringify({
        type: 'result',
        subtype: 'error_max_turns',
        is_error: false,
        result: ''
      }))
      expect(streamErrorAction).toEqual({
        type: 'result',
        response: undefined,
        finishStatus: 'error_max_turns',
        usage: undefined,
        errorMessage: 'Stream JSON CLI returned status "error_max_turns"',
        errorDetails: {
          type: 'result',
          subtype: 'error_max_turns',
          is_error: false,
          result: ''
        }
      })
      expect(errorSpy).toHaveBeenCalledTimes(callCountBeforeStreamLine)
    })
  })
})
