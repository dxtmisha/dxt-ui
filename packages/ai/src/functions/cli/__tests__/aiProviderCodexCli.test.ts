import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { generateText, streamText } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderCodexCli } from '../aiProviderCodexCli'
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

describe('aiProviderCodexCli', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it('generates text via codex exec --json and parses NDJSON thread metadata and usage', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit('data', Buffer.from([
        JSON.stringify({ type: 'thread.started', thread_id: 'thread-123' }),
        JSON.stringify({ type: 'turn.started' }),
        JSON.stringify({
          type: 'item.completed',
          item: {
            id: 'item_1',
            type: 'agent_message',
            text: 'Rebase replays commits onto a new base.'
          }
        }),
        JSON.stringify({
          type: 'turn.completed',
          usage: {
            input_tokens: 42,
            cached_input_tokens: 15,
            output_tokens: 9
          }
        })
      ].join('\n')))
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderCodexCli({
      options: {
        providerOptions: {
          codexCli: {
            command: '/usr/local/bin/codex',
            cwd: '/workspace/project',
            args: ['--sandbox', 'read-only'],
            env: { CUSTOM_FLAG: '1' }
          }
        }
      }
    })

    const model = factory('gpt-5-codex')
    const result = await generateText({
      model,
      system: 'Be concise.',
      prompt: 'Explain rebase.'
    })

    expect(spawnMock).toHaveBeenCalledWith(
      '/usr/local/bin/codex',
      [
        'exec',
        '--json',
        '--model',
        'gpt-5-codex',
        '--sandbox',
        'read-only',
        'System:\nBe concise.\n\nUser:\nExplain rebase.'
      ],
      expect.objectContaining({
        cwd: '/workspace/project',
        stdio: ['ignore', 'pipe', 'pipe'],
        env: expect.objectContaining({ CUSTOM_FLAG: '1' })
      })
    )
    expect(result.text).toBe('Rebase replays commits onto a new base.')
    expect(result.usage.inputTokens).toBe(42)
    expect(result.usage.inputTokenDetails.noCacheTokens).toBe(27)
    expect(result.usage.inputTokenDetails.cacheReadTokens).toBe(15)
    expect(result.usage.outputTokens).toBe(9)
    expect(result.response.id).toBe('thread-123')
  })

  it('omits --model when no model id is provided and falls back to plain text stdout', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit('data', 'Plain text answer\n')
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderCodexCli()
    expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
    const model = factory('')
    const result = await generateText({
      model,
      prompt: 'Hello'
    })

    expect(spawnMock).toHaveBeenCalledWith(
      'codex',
      ['exec', '--json', 'Hello'],
      expect.objectContaining({
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(result.text).toBe('Plain text answer')
  })

  it('rejects with stderr details when codex exits with non-zero status', async () => {
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
    mockSpawn((fakeProcess) => {
      fakeProcess.stderr.emit('data', Buffer.from('Authentication required'))
      fakeProcess.emit('close', 1)
    })

    const factory = await aiProviderCodexCli()
    const model = factory('gpt-5-codex')

    await expect(
      generateText({
        model,
        prompt: 'Fail please'
      })
    ).rejects.toThrow('OpenAI Codex CLI exited with code 1: Authentication required')
    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'codex-cli',
      code: 'exit'
    }))
  })

  it('kills the spawned process when abortSignal is triggered', async () => {
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
    const abortController = new AbortController()
    const fakeProcess = mockSpawn(() => {
      abortController.abort(new Error('Cancelled by caller'))
    })

    const factory = await aiProviderCodexCli()
    const model = factory('gpt-5-codex')

    await expect(
      generateText({
        model,
        prompt: 'Long running task',
        abortSignal: abortController.signal
      })
    ).rejects.toThrow('Cancelled by caller')

    expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'codex-cli',
      code: 'aborted'
    }))
  })

  it('streams agent_message items from codex exec --json NDJSON output', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({ type: 'thread.started', thread_id: 'thread-stream-1' })}\n`
      )
      const messageLine = `${JSON.stringify({
        type: 'item.completed',
        item: { id: 'item_1', type: 'agent_message', text: 'Hello ' }
      })}\n`
      fakeProcess.stdout.emit('data', messageLine.slice(0, 20))
      fakeProcess.stdout.emit('data', messageLine.slice(20))
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          type: 'item.completed',
          item: { id: 'item_2', type: 'agent_message', text: 'world!' }
        })}\n`
      )
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          type: 'turn.completed',
          usage: { input_tokens: 10, cached_input_tokens: 2, output_tokens: 4 }
        })}\n`
      )
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderCodexCli()
    const model = factory('gpt-5-codex')
    const streamResult = streamText({
      model,
      prompt: 'Say ready'
    })

    const chunks: string[] = []
    for await (const chunk of streamResult.textStream) {
      chunks.push(chunk)
    }

    expect(spawnMock).toHaveBeenCalledWith(
      'codex',
      ['exec', '--json', '--model', 'gpt-5-codex', 'Say ready'],
      expect.objectContaining({
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(chunks).toEqual(['Hello ', 'world!'])
    expect(await streamResult.text).toBe('Hello world!')
  })

  it('fails the stream when turn.failed event occurs without emitted text', async () => {
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          type: 'turn.failed',
          error: { message: 'Rate limit exceeded' }
        })}`
      )
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderCodexCli()
    const model = factory('gpt-5-codex')
    const streamResult = streamText({
      model,
      prompt: 'Fail in stream'
    })

    await expect(streamResult.text).rejects.toThrow('OpenAI Codex CLI turn failed: Rate limit exceeded')
    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'codex-cli',
      code: 'status'
    }))
  })
})
