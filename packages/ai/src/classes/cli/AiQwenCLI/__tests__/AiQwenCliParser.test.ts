import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { AiQwenCliParser } from '../AiQwenCliParser'

describe('AiQwenCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('parses single JSON result envelope and JSON array of messages with usage', () => {
    const parser = new AiQwenCliParser()
    const stdoutArray = JSON.stringify([
      { type: 'system', subtype: 'init', session_id: 'qwen-sess-1' },
      {
        type: 'result',
        subtype: 'success',
        is_error: false,
        result: 'Qwen response',
        session_id: 'qwen-sess-1',
        usage: {
          input_tokens: 90,
          output_tokens: 35,
          cache_read_input_tokens: 20,
          cache_creation_input_tokens: 5
        }
      }
    ])

    const result = parser.toGenerateResult(stdoutArray, 'qwen3-coder-plus')

    expect(result.content).toEqual([{ type: 'text', text: 'Qwen response' }])
    expect(result.finishReason).toEqual({ unified: 'stop', raw: 'success' })
    expect(result.response).toMatchObject({
      id: 'qwen-sess-1',
      modelId: 'qwen3-coder-plus'
    })
    expect(result.usage).toEqual({
      inputTokens: {
        total: 115,
        noCache: 90,
        cacheRead: 20,
        cacheWrite: 5
      },
      outputTokens: {
        total: 35,
        text: 35,
        reasoning: undefined
      }
    })
  })

  it('throws and reports error via ErrorCenter when JSON result has is_error=true', () => {
    const parser = new AiQwenCliParser()
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

    expect(() => parser.toGenerateResult(
      JSON.stringify({
        type: 'result',
        subtype: 'error_during_execution',
        is_error: true,
        result: 'Rate limit exceeded'
      }),
      'default'
    )).toThrow('Qwen Code CLI returned error "error_during_execution": Rate limit exceeded')

    expect(errorSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'qwen-cli',
        message: 'Qwen Code CLI returned error "error_during_execution": Rate limit exceeded'
      })
    )
  })

  it('falls back to plain text when stdout is not a Qwen JSON result envelope', () => {
    const parser = new AiQwenCliParser()
    const result = parser.toGenerateResult('  Plain text reply  ', 'default')

    expect(result.content).toEqual([{ type: 'text', text: 'Plain text reply' }])
    expect(result.finishReason).toEqual({ unified: 'stop', raw: undefined })
  })

  it('parses NDJSON stream lines for init, stream_event text_delta, assistant, and result', () => {
    const parser = new AiQwenCliParser()

    expect(parser.parseStreamLine('plain text')).toBeUndefined()

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'system',
      subtype: 'init',
      session_id: 'qwen-stream-1'
    }))).toEqual({
      type: 'metadata',
      id: 'qwen-stream-1'
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'assistant'
    }))).toEqual({ type: 'ignore' })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'stream_event',
      event: {
        type: 'content_block_delta',
        delta: { type: 'text_delta', text: 'Qwen!' }
      }
    }))).toEqual({
      type: 'text-delta',
      delta: 'Qwen!'
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'result',
      subtype: 'success',
      is_error: false,
      result: 'Qwen!',
      usage: { input_tokens: 15, output_tokens: 8 }
    }))).toEqual({
      type: 'result',
      response: 'Qwen!',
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
