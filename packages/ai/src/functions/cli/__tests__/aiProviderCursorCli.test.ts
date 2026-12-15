import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderCursorCli } from '../aiProviderCursorCli'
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

describe('aiProviderCursorCli', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it('creates a LanguageModel v4 factory using agent command and providerOptions.cursorCli', async () => {
    const mockProcess = createMockChildProcess()
    spawnMock.mockImplementationOnce(() => {
      queueMicrotask(() => {
        mockProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'Hello from Cursor Agent CLI',
          session_id: 'cursor-1'
        }))
        mockProcess.emit('close', 0)
      })
      return mockProcess
    })

    const factory = await aiProviderCursorCli({
      options: {
        providerOptions: {
          cursorCli: {
            command: '/custom/agent',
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
      '/custom/agent',
      ['--output-format', 'json', '--model', 'gpt-5', '-p', 'Hi'],
      expect.objectContaining({
        cwd: '/tmp/workspace',
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(result.content).toEqual([{ type: 'text', text: 'Hello from Cursor Agent CLI' }])
  })

  it('streams NDJSON text deltas and usage from agent --output-format stream-json --stream-partial-output', async () => {
    const mockProcess = createMockChildProcess()
    spawnMock.mockImplementationOnce(() => {
      queueMicrotask(() => {
        mockProcess.stdout.emit('data', [
          JSON.stringify({ type: 'system', subtype: 'init', session_id: 'cursor-stream-1' }),
          JSON.stringify({ type: 'assistant', message: { role: 'assistant', content: [{ type: 'text', text: 'Hello ' }] } }),
          JSON.stringify({ type: 'assistant', message: { role: 'assistant', content: [{ type: 'text', text: 'Cursor!' }] } }),
          JSON.stringify({
            type: 'result',
            subtype: 'success',
            is_error: false,
            result: 'Hello Cursor!',
            usage: { input_tokens: 18, output_tokens: 9, cache_read_input_tokens: 6 }
          })
        ].join('\n'))
        mockProcess.emit('close', 0)
      })
      return mockProcess
    })

    const factory = await aiProviderCursorCli()
    const model = factory('claude-4-sonnet') as AiCliLanguageModel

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
      { type: 'response-metadata', id: 'cursor-stream-1', modelId: 'claude-4-sonnet', timestamp: expect.any(Date) },
      { type: 'text-start', id: expect.any(String) },
      { type: 'text-delta', id: expect.any(String), delta: 'Hello ' },
      { type: 'text-delta', id: expect.any(String), delta: 'Cursor!' },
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
