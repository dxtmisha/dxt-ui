import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { AiGeminiCliParser } from '../AiGeminiCliParser'

describe('AiGeminiCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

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

  it('throws and reports error via ErrorCenter when JSON result envelope contains error', () => {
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
          tokens: {
            prompt: 12,
            candidates: 0
          }
        }
      }),
      'default'
    )).toThrow('Gemini CLI returned error: Quota exceeded')

    expect(errorSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'gemini-cli',
        message: 'Gemini CLI returned error: Quota exceeded'
      })
    )
  })

  it('falls back to plain text when stdout is not a Gemini JSON envelope', () => {
    const parser = new AiGeminiCliParser()
    const result = parser.toGenerateResult('  Plain text reply  ', 'default')

    expect(result.content).toEqual([{ type: 'text', text: 'Plain text reply' }])
    expect(result.finishReason).toEqual({ unified: 'stop', raw: undefined })
  })

  it('parses NDJSON stream lines for init, assistant message, warning/error, tool_use, and result', () => {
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
      stats: {
        input_tokens: 60,
        output_tokens: 25,
        cached: 10
      }
    }))).toEqual({
      type: 'result',
      response: undefined,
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
      error: { message: 'Model overloaded' }
    }))).toMatchObject({
      type: 'result',
      response: undefined,
      finishStatus: 'error',
      errorMessage: 'Gemini CLI returned error: Model overloaded'
    })
  })
})
