import { afterEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { AiCopilotCliParser } from '../AiCopilotCliParser'

describe('AiCopilotCliParser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('parses NDJSON output from copilot --output-format json into generate result', () => {
    const parser = new AiCopilotCliParser()
    const stdout = [
      JSON.stringify({ type: 'session.start', data: { sessionId: 'copilot-sess-1', selectedModel: 'gpt-5' } }),
      JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Hello ' } }),
      JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Copilot' } }),
      JSON.stringify({ type: 'assistant.message', data: { content: 'Hello Copilot' } }),
      JSON.stringify({
        type: 'result',
        exitCode: 0,
        usage: {
          inputTokens: 120,
          outputTokens: 35,
          cacheReadTokens: 40,
          cacheWriteTokens: 10
        }
      })
    ].join('\n')

    const result = parser.toGenerateResult(stdout, 'gpt-5')

    expect(result.content).toEqual([{ type: 'text', text: 'Hello Copilot' }])
    expect(result.finishReason).toEqual({ unified: 'stop', raw: 'stop' })
    expect(result.response).toMatchObject({
      id: 'copilot-sess-1',
      modelId: 'gpt-5'
    })
    expect(result.usage).toEqual({
      inputTokens: {
        total: 170,
        noCache: 120,
        cacheRead: 40,
        cacheWrite: 10
      },
      outputTokens: {
        total: 35,
        text: 35,
        reasoning: undefined
      }
    })
  })

  it('throws and reports error via ErrorCenter on session.error or non-zero result exitCode', () => {
    const parser = new AiCopilotCliParser()
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

    expect(() => parser.toGenerateResult(
      JSON.stringify({
        type: 'session.error',
        data: { message: 'Authentication required' }
      }),
      'default'
    )).toThrow('GitHub Copilot CLI returned error: Authentication required')

    expect(errorSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'copilot-cli',
        message: 'GitHub Copilot CLI returned error: Authentication required'
      })
    )
  })

  it('falls back to plain text when stdout contains no recognized Copilot NDJSON events', () => {
    const parser = new AiCopilotCliParser()
    const result = parser.toGenerateResult('  Plain text reply  ', 'default')

    expect(result.content).toEqual([{ type: 'text', text: 'Plain text reply' }])
    expect(result.finishReason).toEqual({ unified: 'stop', raw: undefined })
  })

  it('parses individual NDJSON stream lines for session.start, deltas, assistant.message, tool events, and completion', () => {
    const parser = new AiCopilotCliParser()

    expect(parser.parseStreamLine('plain text')).toBeUndefined()

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'session.start',
      data: { sessionId: 'sess-1' }
    }))).toEqual({
      type: 'metadata',
      id: 'sess-1'
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'tool.execution_start'
    }))).toEqual({ type: 'ignore' })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'assistant.message_delta',
      data: { deltaContent: 'Chunk ' }
    }))).toEqual({
      type: 'text-delta',
      delta: 'Chunk '
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'assistant.message',
      data: { content: 'Full text' }
    }))).toEqual({
      type: 'text-delta',
      delta: 'Full text'
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'result',
      exitCode: 1
    }))).toMatchObject({
      type: 'result',
      finishStatus: 'error',
      errorMessage: 'GitHub Copilot CLI exited with code 1'
    })

    expect(parser.parseStreamLine(JSON.stringify({
      type: 'session.task_complete',
      usage: { input_tokens: 20, output_tokens: 10 }
    }))).toEqual({
      type: 'result',
      finishStatus: 'stop',
      usage: {
        inputTokens: {
          total: 20,
          noCache: 20,
          cacheRead: undefined,
          cacheWrite: undefined
        },
        outputTokens: {
          total: 10,
          text: 10,
          reasoning: undefined
        }
      }
    })
  })
})
