import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderCopilotCli } from '../aiProviderCopilotCli'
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

describe('aiProviderCopilotCli', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it('creates a LanguageModel v4 factory using copilot command and providerOptions.copilotCli', async () => {
    const mockProcess = createMockChildProcess()
    spawnMock.mockImplementationOnce(() => {
      queueMicrotask(() => {
        mockProcess.stdout.emit('data', [
          JSON.stringify({ type: 'session.start', data: { sessionId: 'copilot-1' } }),
          JSON.stringify({ type: 'assistant.message', data: { content: 'Hello from GitHub Copilot CLI' } }),
          JSON.stringify({ type: 'result', exitCode: 0 })
        ].join('\n'))
        mockProcess.emit('close', 0)
      })
      return mockProcess
    })

    const factory = await aiProviderCopilotCli({
      options: {
        providerOptions: {
          copilotCli: {
            command: '/custom/copilot',
            cwd: '/tmp/workspace'
          }
        }
      }
    })

    expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
    const model = factory('gpt-5') as AiCliLanguageModel

    const result = await model.doGenerate({
      prompt: [{ role: 'user', content: [{ type: 'text', text: 'Hi' }] }]
    })

    expect(spawnMock).toHaveBeenCalledWith(
      '/custom/copilot',
      ['--output-format', 'json', '--model', 'gpt-5', '-p', 'Hi'],
      expect.objectContaining({
        cwd: '/tmp/workspace',
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(result.content).toEqual([{ type: 'text', text: 'Hello from GitHub Copilot CLI' }])
  })

  it('streams NDJSON text deltas and usage from copilot --output-format json', async () => {
    const mockProcess = createMockChildProcess()
    spawnMock.mockImplementationOnce(() => {
      queueMicrotask(() => {
        mockProcess.stdout.emit('data', [
          JSON.stringify({ type: 'session.start', data: { sessionId: 'copilot-stream-1' } }),
          JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Hello ' } }),
          JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Copilot!' } }),
          JSON.stringify({
            type: 'result',
            exitCode: 0,
            usage: { inputTokens: 22, outputTokens: 11, cacheReadTokens: 4 }
          })
        ].join('\n'))
        mockProcess.emit('close', 0)
      })
      return mockProcess
    })

    const factory = await aiProviderCopilotCli()
    const model = factory('claude-sonnet-4.5') as AiCliLanguageModel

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
      { type: 'response-metadata', id: 'copilot-stream-1', modelId: 'claude-sonnet-4.5', timestamp: expect.any(Date) },
      { type: 'text-start', id: expect.any(String) },
      { type: 'text-delta', id: expect.any(String), delta: 'Hello ' },
      { type: 'text-delta', id: expect.any(String), delta: 'Copilot!' },
      { type: 'text-end', id: expect.any(String) },
      {
        type: 'finish',
        finishReason: { unified: 'stop', raw: 'stop' },
        usage: {
          inputTokens: { total: 26, noCache: 22, cacheRead: 4, cacheWrite: undefined },
          outputTokens: { total: 11, text: 11, reasoning: undefined }
        }
      }
    ])
  })
})
