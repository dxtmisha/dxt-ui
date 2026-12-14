import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderGeminiCli } from '../aiProviderGeminiCli'
import type { AiCliLanguageModel } from '../../../types/aiCliTypes'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { spawnMock } = vi.hoisted(() => ({
  spawnMock: vi.fn()
}))

vi.mock('node:child_process', () => ({
  spawn: spawnMock
}))

function createMockChildProcess() {
  const childProcess = new EventEmitter() as EventEmitter & {
    stdout: EventEmitter
    stderr: EventEmitter
    killed: boolean
    kill: ReturnType<typeof vi.fn>
  }
  childProcess.stdout = new EventEmitter()
  childProcess.stderr = new EventEmitter()
  childProcess.killed = false
  childProcess.kill = vi.fn(() => {
    childProcess.killed = true
    return true
  })
  return childProcess
}

describe('aiProviderGeminiCli', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it('creates a LanguageModel v4 factory using gemini command and providerOptions.geminiCli', async () => {
    const mockProcess = createMockChildProcess()
    spawnMock.mockImplementationOnce(() => {
      queueMicrotask(() => {
        mockProcess.stdout.emit('data', JSON.stringify({
          session_id: 'session-1',
          response: 'Hello from Gemini CLI',
          stats: {
            tokens: {
              prompt: 10,
              candidates: 5
            }
          }
        }))
        mockProcess.emit('close', 0)
      })
      return mockProcess
    })

    const factory = await aiProviderGeminiCli({
      options: {
        providerOptions: {
          geminiCli: {
            command: '/custom/gemini',
            cwd: '/tmp/workspace'
          }
        }
      }
    })

    expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
    const model = factory('gemini-2.5-pro') as AiCliLanguageModel

    const result = await model.doGenerate({
      prompt: [{ role: 'user', content: [{ type: 'text', text: 'Hi' }] }]
    })

    expect(spawnMock).toHaveBeenCalledWith(
      '/custom/gemini',
      ['--output-format', 'json', '--model', 'gemini-2.5-pro', '-p', 'Hi'],
      expect.objectContaining({
        cwd: '/tmp/workspace',
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(result.content).toEqual([{ type: 'text', text: 'Hello from Gemini CLI' }])
  })

  it('streams NDJSON text deltas and usage from gemini --output-format stream-json', async () => {
    const mockProcess = createMockChildProcess()
    spawnMock.mockImplementationOnce(() => {
      queueMicrotask(() => {
        mockProcess.stdout.emit('data', [
          JSON.stringify({ type: 'init', session_id: 'stream-1', model: 'gemini-2.5-flash' }),
          JSON.stringify({ type: 'message', role: 'assistant', content: 'Hello ', delta: true }),
          JSON.stringify({ type: 'message', role: 'assistant', content: 'Gemini!', delta: true }),
          JSON.stringify({
            type: 'result',
            status: 'success',
            stats: { input_tokens: 15, output_tokens: 8, cached: 5 }
          })
        ].join('\n'))
        mockProcess.emit('close', 0)
      })
      return mockProcess
    })

    const factory = await aiProviderGeminiCli()
    const model = factory('gemini-2.5-flash') as AiCliLanguageModel

    const { stream } = await model.doStream({
      prompt: [{ role: 'user', content: [{ type: 'text', text: 'Greet' }] }]
    })

    const reader = stream.getReader()
    const parts: unknown[] = []
    while (true) {
      const { done, value } = await reader.read()
      if (done) {
        break
      }
      parts.push(value)
    }

    expect(parts).toEqual([
      { type: 'stream-start', warnings: [] },
      { type: 'response-metadata', id: 'stream-1', modelId: 'gemini-2.5-flash', timestamp: expect.any(Date) },
      { type: 'text-start', id: expect.any(String) },
      { type: 'text-delta', id: expect.any(String), delta: 'Hello ' },
      { type: 'text-delta', id: expect.any(String), delta: 'Gemini!' },
      { type: 'text-end', id: expect.any(String) },
      {
        type: 'finish',
        finishReason: { unified: 'stop', raw: 'success' },
        usage: {
          inputTokens: { total: 15, noCache: 10, cacheRead: 5, cacheWrite: undefined },
          outputTokens: { total: 8, text: 8, reasoning: undefined }
        }
      }
    ])
  })
})
