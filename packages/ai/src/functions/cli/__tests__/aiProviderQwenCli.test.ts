import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderQwenCli } from '../aiProviderQwenCli'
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

describe('aiProviderQwenCli', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it('creates a LanguageModel v4 factory using qwen command and providerOptions.qwenCli', async () => {
    const mockProcess = createMockChildProcess()
    spawnMock.mockImplementationOnce(() => {
      queueMicrotask(() => {
        mockProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'Hello from Qwen Code CLI',
          session_id: 'qwen-1'
        }))
        mockProcess.emit('close', 0)
      })
      return mockProcess
    })

    const factory = await aiProviderQwenCli({
      options: {
        providerOptions: {
          qwenCli: {
            command: '/custom/qwen',
            cwd: '/tmp/workspace'
          }
        }
      }
    })

    expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
    const model = factory('qwen3-coder-plus') as AiCliLanguageModel

    const result = await model.doGenerate({
      prompt: [{ role: 'user', content: [{ type: 'text', text: 'Hi' }] }]
    })

    expect(spawnMock).toHaveBeenCalledWith(
      '/custom/qwen',
      ['--output-format', 'json', '--model', 'qwen3-coder-plus', '-p', 'Hi'],
      expect.objectContaining({
        cwd: '/tmp/workspace',
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(result.content).toEqual([{ type: 'text', text: 'Hello from Qwen Code CLI' }])
  })

  it('streams NDJSON text deltas and usage from qwen --output-format stream-json --include-partial-messages', async () => {
    const mockProcess = createMockChildProcess()
    spawnMock.mockImplementationOnce(() => {
      queueMicrotask(() => {
        mockProcess.stdout.emit('data', [
          JSON.stringify({ type: 'system', subtype: 'init', session_id: 'qwen-stream-1' }),
          JSON.stringify({ type: 'stream_event', event: { type: 'content_block_delta', delta: { type: 'text_delta', text: 'Hello ' } } }),
          JSON.stringify({ type: 'stream_event', event: { type: 'content_block_delta', delta: { type: 'text_delta', text: 'Qwen!' } } }),
          JSON.stringify({
            type: 'result',
            subtype: 'success',
            is_error: false,
            result: 'Hello Qwen!',
            usage: { input_tokens: 18, output_tokens: 9, cache_read_input_tokens: 6 }
          })
        ].join('\n'))
        mockProcess.emit('close', 0)
      })
      return mockProcess
    })

    const factory = await aiProviderQwenCli()
    const model = factory('qwen3-coder-flash') as AiCliLanguageModel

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
      { type: 'response-metadata', id: 'qwen-stream-1', modelId: 'qwen3-coder-flash', timestamp: expect.any(Date) },
      { type: 'text-start', id: expect.any(String) },
      { type: 'text-delta', id: expect.any(String), delta: 'Hello ' },
      { type: 'text-delta', id: expect.any(String), delta: 'Qwen!' },
      { type: 'text-end', id: expect.any(String) },
      {
        type: 'finish',
        finishReason: { unified: 'stop', raw: 'success' },
        usage: {
          inputTokens: { total: 24, noCache: 18, cacheRead: 6, cacheWrite: undefined },
          outputTokens: { total: 9, text: 9, reasoning: undefined }
        }
      }
    ])
  })
})
