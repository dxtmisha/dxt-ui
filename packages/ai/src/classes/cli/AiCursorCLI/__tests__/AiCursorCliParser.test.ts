import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { AiCursorCliParser } from '../AiCursorCliParser'

describe('AiCursorCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('parses JSON result envelope with usage and session_id', () => {
    const parser = new AiCursorCliParser()
    const stdout = JSON.stringify({
      type: 'result',
      subtype: 'success',
      is_error: false,
      result: 'Cursor response',
      session_id: 'cursor-sess-1',
      usage: {
        input_tokens: 100,
        output_tokens: 45,
        cache_read_input_tokens: 30,
        cache_creation_input_tokens: 10
      }
    })

    const result = parser.toGenerateResult(stdout, 'gpt-5')

    expect(result.content).toEqual([{ type: 'text', text: 'Cursor response' }])
    expect(result.finishReason).toEqual({ unified: 'stop', raw: 'success' })
    expect(result.response).toMatchObject({
      id: 'cursor-sess-1',
      modelId: 'gpt-5'
    })
    expect(result.usage).toEqual({
      inputTokens: {
        total: 140,
        noCache: 100,
        cacheRead: 30,
        cacheWrite: 10
      },
      outputTokens: {
        total: 45,
        text: 45,
        reasoning: undefined
      }
    })
  })

  it('throws and reports error via ErrorCenter when JSON result has is_error=true', () => {
    const parser = new AiCursorCliParser()
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

    expect(() => parser.toGenerateResult(
      JSON.stringify({
        type: 'result',
        subtype: 'error',
        is_error: true,
        result: 'Unauthorized'
      }),
      'default'
    )).toThrow('Cursor Agent CLI returned error "error": Unauthorized')

    expect(errorSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'cursor-cli',
        message: 'Cursor Agent CLI returned error "error": Unauthorized'
      })
    )
  })

  it('falls back to plain text when stdout is not a Cursor JSON result envelope', () => {
    const parser = new AiCursorCliParser()
    const result = parser.toGenerateResult('  Plain text reply  ', 'default')

    expect(result.content).toEqual([{ type: 'text', text: 'Plain text reply' }])
    expect(result.finishReason).toEqual({ unified: 'stop', raw: undefined })
  })

  it('parses NDJSON stream lines for init, assistant, stream_event, thinking, and result', () => {
    const parser = new AiCursorCliParser()

    expect(parser.parseStreamLine('plain text')).toBeUndefined()

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'system',
      subtype: 'init',
      session_id: 'cursor-stream-1'
    }))).toEqual({
      type: 'metadata',
      id: 'cursor-stream-1'
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'thinking',
      subtype: 'delta'
    }))).toEqual({ type: 'ignore' })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'assistant',
      message: {
        role: 'assistant',
        content: [{ type: 'text', text: 'Hello ' }]
      }
    }))).toEqual({
      type: 'text-delta',
      delta: 'Hello '
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'stream_event',
      event: {
        type: 'content_block_delta',
        delta: { type: 'text_delta', text: 'Cursor!' }
      }
    }))).toEqual({
      type: 'text-delta',
      delta: 'Cursor!'
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'result',
      subtype: 'success',
      is_error: false,
      result: 'Hello Cursor!',
      usage: { input_tokens: 15, output_tokens: 8 }
    }))).toEqual({
      type: 'result',
      response: 'Hello Cursor!',
      finishStatus: 'success',
      usage: {
        inputTokens: {
          total: 15,
          noCache: 15,
          cacheRead: undefined,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 8,
          text: 8,
          reasoning: undefined
        }
      }
    })
  })
})
