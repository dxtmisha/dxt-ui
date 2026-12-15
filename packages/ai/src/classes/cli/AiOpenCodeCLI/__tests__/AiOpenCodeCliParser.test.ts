import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { AiOpenCodeCliParser } from '../AiOpenCodeCliParser'

describe('AiOpenCodeCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('parses NDJSON output from opencode run --format json into generate result', () => {
    const parser = new AiOpenCodeCliParser()
    const stdout = [
      JSON.stringify({ type: 'step_start', sessionID: 'ses_123' }),
      JSON.stringify({ type: 'tool_use', sessionID: 'ses_123', part: { type: 'tool' } }),
      JSON.stringify({ type: 'step_finish', sessionID: 'ses_123', part: { reason: 'tool-calls' } }),
      JSON.stringify({ type: 'text', sessionID: 'ses_123', part: { type: 'text', text: 'First part' } }),
      JSON.stringify({ type: 'text', sessionID: 'ses_123', part: { type: 'text', text: 'Second part' } }),
      JSON.stringify({
        type: 'step_finish',
        sessionID: 'ses_123',
        part: {
          reason: 'stop',
          tokens: {
            input: 200,
            output: 50,
            reasoning: 10,
            cache: {
              read: 100,
              write: 20
            }
          }
        }
      })
    ].join('\n')

    const result = parser.toGenerateResult(stdout, 'openai/gpt-4o-mini')

    expect(result.content).toEqual([{ type: 'text', text: 'First part\n\nSecond part' }])
    expect(result.finishReason).toEqual({ unified: 'stop', raw: 'stop' })
    expect(result.response).toMatchObject({
      id: 'ses_123',
      modelId: 'openai/gpt-4o-mini'
    })
    expect(result.usage).toEqual({
      inputTokens: {
        total: 320,
        noCache: 200,
        cacheRead: 100,
        cacheWrite: 20
      },
      outputTokens: {
        total: 60,
        text: 50,
        reasoning: 10
      }
    })
  })

  it('throws and reports error via ErrorCenter when NDJSON contains error without text', () => {
    const parser = new AiOpenCodeCliParser()
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

    expect(() => parser.toGenerateResult(
      JSON.stringify({
        type: 'error',
        error: {
          name: 'APIError',
          data: { message: 'Authentication failed' }
        }
      }),
      'default'
    )).toThrow('OpenCode CLI returned error: Authentication failed')

    expect(errorSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'opencode-cli',
        message: 'OpenCode CLI returned error: Authentication failed'
      })
    )
  })

  it('falls back to plain text when stdout contains no recognized OpenCode NDJSON events', () => {
    const parser = new AiOpenCodeCliParser()
    const result = parser.toGenerateResult('  Plain text reply  ', 'default')

    expect(result.content).toEqual([{ type: 'text', text: 'Plain text reply' }])
    expect(result.finishReason).toEqual({ unified: 'stop', raw: undefined })
  })

  it('parses individual NDJSON stream lines for step_start, text, intermediate/final step_finish, and error', () => {
    const parser = new AiOpenCodeCliParser()

    expect(parser.parseStreamLine('plain text')).toBeUndefined()

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'step_start',
      sessionID: 'ses_stream'
    }))).toEqual({
      type: 'metadata',
      id: 'ses_stream'
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'text',
      part: { type: 'text', text: 'Hello ' }
    }))).toEqual({
      type: 'text-delta',
      delta: 'Hello '
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'step_finish',
      part: { reason: 'tool-calls' }
    }))).toEqual({ type: 'ignore' })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'step_finish',
      part: {
        reason: 'stop',
        tokens: { input: 30, output: 12, cache: { read: 5 } }
      }
    }))).toEqual({
      type: 'result',
      finishStatus: 'stop',
      usage: {
        inputTokens: {
          total: 35,
          noCache: 30,
          cacheRead: 5,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 12,
          text: 12,
          reasoning: undefined
        }
      }
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'error',
      error: 'Unexpected CLI error'
    }))).toMatchObject({
      type: 'result',
      finishStatus: 'error',
      errorMessage: 'OpenCode CLI returned error: Unexpected CLI error'
    })
  })
})
