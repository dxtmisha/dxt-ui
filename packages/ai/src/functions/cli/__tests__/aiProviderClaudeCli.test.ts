import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { generateText, streamText } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderClaudeCli } from '../aiProviderClaudeCli'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { spawnMock } = vi.hoisted(() => ({
  spawnMock: vi.fn()
}))

vi.mock('node:child_process', () => ({
  spawn: spawnMock
}))

interface FakeChildProcess extends EventEmitter {
  stdout: EventEmitter
  stderr: EventEmitter
  killed: boolean
  kill: ReturnType<typeof vi.fn>
}

function createFakeProcess(): FakeChildProcess {
  const processEmitter = new EventEmitter() as FakeChildProcess
  processEmitter.stdout = new EventEmitter()
  processEmitter.stderr = new EventEmitter()
  processEmitter.killed = false
  processEmitter.kill = vi.fn(() => {
    processEmitter.killed = true
    return true
  })

  return processEmitter
}

function mockSpawn(onSpawn: (fakeProcess: FakeChildProcess) => void): FakeChildProcess {
  const fakeProcess = createFakeProcess()

  spawnMock.mockImplementationOnce(() => {
    queueMicrotask(() => {
      onSpawn(fakeProcess)
    })

    return fakeProcess
  })

  return fakeProcess
}

describe('aiProviderClaudeCli', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it('generates text via claude --output-format json and parses envelope metadata and usage', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit('data', Buffer.from(JSON.stringify({
        type: 'result',
        subtype: 'success',
        is_error: false,
        session_id: 'sess-123',
        result: 'Rebase replays commits onto a new base.',
        usage: {
          input_tokens: 42,
          cache_read_input_tokens: 15,
          cache_creation_input_tokens: 5,
          output_tokens: 9
        }
      })))
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderClaudeCli({
      options: {
        providerOptions: {
          claudeCli: {
            command: '/usr/local/bin/claude',
            cwd: '/workspace/project',
            args: ['--permission-mode', 'plan'],
            env: { CUSTOM_FLAG: '1' }
          }
        }
      }
    })

    const model = factory('claude-sonnet-4-5')
    const result = await generateText({
      model,
      system: 'Be concise.',
      prompt: 'Explain rebase.'
    })

    expect(spawnMock).toHaveBeenCalledWith(
      '/usr/local/bin/claude',
      [
        '--output-format',
        'json',
        '--model',
        'claude-sonnet-4-5',
        '--permission-mode',
        'plan',
        '-p',
        'System:\nBe concise.\n\nUser:\nExplain rebase.'
      ],
      expect.objectContaining({
        cwd: '/workspace/project',
        stdio: ['ignore', 'pipe', 'pipe'],
        env: expect.objectContaining({ CUSTOM_FLAG: '1' })
      })
    )
    expect(result.text).toBe('Rebase replays commits onto a new base.')
    expect(result.usage.inputTokens).toBe(62)
    expect(result.usage.inputTokenDetails.noCacheTokens).toBe(42)
    expect(result.usage.inputTokenDetails.cacheReadTokens).toBe(15)
    expect(result.usage.inputTokenDetails.cacheWriteTokens).toBe(5)
    expect(result.usage.outputTokens).toBe(9)
    expect(result.response.id).toBe('sess-123')
  })

  it('omits --model when no model id is provided and falls back to plain text stdout', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit('data', 'Plain text answer\n')
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderClaudeCli()
    expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
    const model = factory('')
    const result = await generateText({
      model,
      prompt: 'Hello'
    })

    expect(spawnMock).toHaveBeenCalledWith(
      'claude',
      ['--output-format', 'json', '-p', 'Hello'],
      expect.objectContaining({
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(result.text).toBe('Plain text answer')
  })

  it('rejects with stderr details when claude exits with non-zero status', async () => {
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
    mockSpawn((fakeProcess) => {
      fakeProcess.stderr.emit('data', Buffer.from('Authentication required'))
      fakeProcess.emit('close', 1)
    })

    const factory = await aiProviderClaudeCli()
    const model = factory('claude-sonnet-4-5')

    await expect(
      generateText({
        model,
        prompt: 'Fail please'
      })
    ).rejects.toThrow('Claude Code CLI exited with code 1: Authentication required')
    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'claude-cli',
      code: 'exit'
    }))
  })

  it('kills the spawned process when abortSignal is triggered', async () => {
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
    const abortController = new AbortController()
    const fakeProcess = mockSpawn(() => {
      abortController.abort(new Error('Cancelled by caller'))
    })

    const factory = await aiProviderClaudeCli()
    const model = factory('claude-sonnet-4-5')

    await expect(
      generateText({
        model,
        prompt: 'Long running task',
        abortSignal: abortController.signal
      })
    ).rejects.toThrow('Cancelled by caller')

    expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'claude-cli',
      code: 'aborted'
    }))
  })

  it('streams text deltas from claude --output-format stream-json --verbose --include-partial-messages NDJSON output', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({ type: 'system', subtype: 'init', session_id: 'sess-stream-1' })}\n`
      )
      const deltaLine = `${JSON.stringify({
        type: 'stream_event',
        event: {
          type: 'content_block_delta',
          delta: { type: 'text_delta', text: 'Hello ' }
        }
      })}\n`
      fakeProcess.stdout.emit('data', deltaLine.slice(0, 20))
      fakeProcess.stdout.emit('data', deltaLine.slice(20))
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          type: 'stream_event',
          event: {
            type: 'content_block_delta',
            delta: { type: 'text_delta', text: 'world!' }
          }
        })}\n`
      )
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          session_id: 'sess-stream-1',
          result: 'Hello world!',
          usage: { input_tokens: 10, output_tokens: 2 }
        })}\n`
      )
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderClaudeCli()
    const model = factory('claude-sonnet-4-5')
    const streamResult = streamText({
      model,
      prompt: 'Say ready'
    })

    const chunks: string[] = []
    for await (const chunk of streamResult.textStream) {
      chunks.push(chunk)
    }

    expect(spawnMock).toHaveBeenCalledWith(
      'claude',
      [
        '--output-format',
        'stream-json',
        '--verbose',
        '--include-partial-messages',
        '--model',
        'claude-sonnet-4-5',
        '-p',
        'Say ready'
      ],
      expect.objectContaining({
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(chunks).toEqual(['Hello ', 'world!'])
    expect(await streamResult.text).toBe('Hello world!')
  })

  it('emits result text in stream mode when no prior text_delta events were received', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'Pong'
        })}\n`
      )
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderClaudeCli()
    expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
    const model = factory('')
    const streamResult = streamText({
      model,
      prompt: 'Ping'
    })

    expect(await streamResult.text).toBe('Pong')
  })

  it('fails the stream when result event returns is_error true', async () => {
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          type: 'result',
          subtype: 'error_during_execution',
          is_error: true,
          result: 'Rate limit exceeded'
        })}`
      )
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderClaudeCli()
    const model = factory('claude-sonnet-4-5')
    const streamResult = streamText({
      model,
      prompt: 'Fail in stream'
    })

    await expect(streamResult.text).rejects.toThrow('Claude Code CLI returned error "error_during_execution": Rate limit exceeded')
    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'claude-cli',
      code: 'status'
    }))
  })
})
