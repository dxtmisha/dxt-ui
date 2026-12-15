import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderOpenCodeCli } from '../aiProviderOpenCodeCli'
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

describe('aiProviderOpenCodeCli', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it('creates a LanguageModel v4 factory using opencode command and providerOptions.openCodeCli', async () => {
    const mockProcess = createMockChildProcess()
    spawnMock.mockImplementationOnce(() => {
      queueMicrotask(() => {
        mockProcess.stdout.emit('data', [
          JSON.stringify({ type: 'step_start', sessionID: 'ses_1' }),
          JSON.stringify({ type: 'text', sessionID: 'ses_1', part: { type: 'text', text: 'Hello from OpenCode CLI' } }),
          JSON.stringify({ type: 'step_finish', sessionID: 'ses_1', part: { reason: 'stop' } })
        ].join('\n'))
        mockProcess.emit('close', 0)
      })
      return mockProcess
    })

    const factory = await aiProviderOpenCodeCli({
      options: {
        providerOptions: {
          openCodeCli: {
            command: '/custom/opencode',
            cwd: '/tmp/workspace'
          }
        }
      }
    })

    expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
    const model = factory('openai/gpt-4o-mini') as AiCliLanguageModel

    const result = await model.doGenerate({
      prompt: [{ role: 'user', content: [{ type: 'text', text: 'Hi' }] }]
    })

    expect(spawnMock).toHaveBeenCalledWith(
      '/custom/opencode',
      ['run', '--format', 'json', '--model', 'openai/gpt-4o-mini', '--', 'Hi'],
      expect.objectContaining({
        cwd: '/tmp/workspace',
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(result.content).toEqual([{ type: 'text', text: 'Hello from OpenCode CLI' }])
  })

  it('streams NDJSON text deltas and usage from opencode run --format json', async () => {
    const mockProcess = createMockChildProcess()
    spawnMock.mockImplementationOnce(() => {
      queueMicrotask(() => {
        mockProcess.stdout.emit('data', [
          JSON.stringify({ type: 'step_start', sessionID: 'ses_stream' }),
          JSON.stringify({ type: 'text', part: { type: 'text', text: 'Hello ' } }),
          JSON.stringify({ type: 'text', part: { type: 'text', text: 'OpenCode!' } }),
          JSON.stringify({
            type: 'step_finish',
            part: {
              reason: 'stop',
              tokens: { input: 20, output: 10, cache: { read: 5 } }
            }
          })
        ].join('\n'))
        mockProcess.emit('close', 0)
      })
      return mockProcess
    })

    const factory = await aiProviderOpenCodeCli()
    const model = factory('anthropic/claude-sonnet-4-5') as AiCliLanguageModel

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
      { type: 'response-metadata', id: 'ses_stream', modelId: 'anthropic/claude-sonnet-4-5', timestamp: expect.any(Date) },
      { type: 'text-start', id: expect.any(String) },
      { type: 'text-delta', id: expect.any(String), delta: 'Hello ' },
      { type: 'text-delta', id: expect.any(String), delta: 'OpenCode!' },
      { type: 'text-end', id: expect.any(String) },
      {
        type: 'finish',
        finishReason: { unified: 'stop', raw: 'stop' },
        usage: {
          inputTokens: { total: 25, noCache: 20, cacheRead: 5, cacheWrite: undefined },
          outputTokens: { total: 10, text: 10, reasoning: undefined }
        }
      }
    ])
  })
})
