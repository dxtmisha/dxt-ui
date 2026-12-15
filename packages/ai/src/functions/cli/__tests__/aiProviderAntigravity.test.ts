import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { generateText, streamText } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderAntigravity } from '../aiProviderAntigravity'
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

describe('aiProviderAntigravity', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it('generates text via agy --output-format json and parses envelope metadata and usage', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit('data', Buffer.from(JSON.stringify({
        conversation_id: 'conv-123',
        status: 'SUCCESS',
        response: 'Rebase replays commits onto a new base.',
        usage: {
          input_tokens: 42,
          output_tokens: 9,
          thinking_tokens: 3,
          cache_read_tokens: 15,
          total_tokens: 54
        }
      })))
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderAntigravity({
      options: {
        providerOptions: {
          antigravity: {
            command: '/usr/local/bin/agy',
            cwd: '/workspace/project',
            args: ['--dangerously-skip-permissions'],
            env: { CUSTOM_FLAG: '1' }
          }
        }
      }
    })

    const model = factory('gemini-4-hydrogen')
    const result = await generateText({
      model,
      system: 'Be concise.',
      prompt: 'Explain rebase.'
    })

    expect(spawnMock).toHaveBeenCalledWith(
      '/usr/local/bin/agy',
      [
        '--output-format',
        'json',
        '--model',
        'gemini-4-hydrogen',
        '--dangerously-skip-permissions',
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
    expect(result.usage.inputTokens).toBe(42)
    expect(result.usage.inputTokenDetails.cacheReadTokens).toBe(15)
    expect(result.usage.outputTokens).toBe(9)
    expect(result.usage.outputTokenDetails.textTokens).toBe(6)
    expect(result.usage.outputTokenDetails.reasoningTokens).toBe(3)
    expect(result.response.id).toBe('conv-123')
  })

  it('omits --model when no model id is provided and falls back to plain text stdout', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit('data', 'Plain text answer\n')
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderAntigravity()
    expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
    const model = factory('')
    const result = await generateText({
      model,
      prompt: 'Hello'
    })

    expect(spawnMock).toHaveBeenCalledWith(
      'agy',
      ['--output-format', 'json', '-p', 'Hello'],
      expect.objectContaining({
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(result.text).toBe('Plain text answer')
  })

  it('rejects with stderr details when agy exits with non-zero status', async () => {
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
    mockSpawn((fakeProcess) => {
      fakeProcess.stderr.emit('data', Buffer.from('Authentication required'))
      fakeProcess.emit('close', 1)
    })

    const factory = await aiProviderAntigravity()
    const model = factory('gemini-4-hydrogen')

    await expect(
      generateText({
        model,
        prompt: 'Fail please'
      })
    ).rejects.toThrow('Antigravity CLI exited with code 1: Authentication required')
    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'antigravity-cli',
      code: 'exit'
    }))
  })

  it('kills the spawned process when abortSignal is triggered', async () => {
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
    const abortController = new AbortController()
    const fakeProcess = mockSpawn(() => {
      abortController.abort(new Error('Cancelled by caller'))
    })

    const factory = await aiProviderAntigravity()
    const model = factory('gemini-4-hydrogen')

    await expect(
      generateText({
        model,
        prompt: 'Long running task',
        abortSignal: abortController.signal
      })
    ).rejects.toThrow('Cancelled by caller')

    expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'antigravity-cli',
      code: 'aborted'
    }))
  })

  it('streams text deltas from agy --output-format stream-json NDJSON output', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({ event: 'init', conversation_id: 'conv-stream-1' })}\n`
      )
      // Split an NDJSON line across two chunks to verify line buffering
      const deltaLine = `${JSON.stringify({
        event: 'step_update',
        step_update: { step_type: 'agent_response', text_delta: 'Hello ' }
      })}\n`
      fakeProcess.stdout.emit('data', deltaLine.slice(0, 20))
      fakeProcess.stdout.emit('data', deltaLine.slice(20))
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          event: 'step_update',
          step_update: { step_type: 'agent_response', text_delta: 'world!' }
        })}\n`
      )
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          event: 'result',
          result: {
            conversation_id: 'conv-stream-1',
            status: 'SUCCESS',
            response: 'Hello world!',
            usage: { input_tokens: 10, output_tokens: 2, thinking_tokens: 0 }
          }
        })}\n`
      )
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderAntigravity()
    const model = factory('gemini-4-hydrogen')
    const streamResult = streamText({
      model,
      prompt: 'Say ready'
    })

    const chunks: string[] = []
    for await (const chunk of streamResult.textStream) {
      chunks.push(chunk)
    }

    expect(spawnMock).toHaveBeenCalledWith(
      'agy',
      ['--output-format', 'stream-json', '--model', 'gemini-4-hydrogen', '-p', 'Say ready'],
      expect.objectContaining({
        stdio: ['ignore', 'pipe', 'pipe']
      })
    )
    expect(chunks).toEqual(['Hello ', 'world!'])
    expect(await streamResult.text).toBe('Hello world!')
  })

  it('emits result.response in stream mode when no prior text_delta events were received', async () => {
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          event: 'result',
          result: {
            status: 'SUCCESS',
            response: 'Pong'
          }
        })}\n`
      )
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderAntigravity()
    expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
    const model = factory('')
    const streamResult = streamText({
      model,
      prompt: 'Ping'
    })

    expect(await streamResult.text).toBe('Pong')
  })

  it('fails the stream when result event returns a non-SUCCESS status without emitted text', async () => {
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
    mockSpawn((fakeProcess) => {
      fakeProcess.stdout.emit(
        'data',
        `${JSON.stringify({
          event: 'result',
          result: {
            status: 'FAILED',
            response: ''
          }
        })}`
      )
      fakeProcess.emit('close', 0)
    })

    const factory = await aiProviderAntigravity()
    const model = factory('gemini-4-hydrogen')
    const streamResult = streamText({
      model,
      prompt: 'Fail in stream'
    })

    await expect(streamResult.text).rejects.toThrow('Antigravity CLI returned status "FAILED"')
    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'antigravity-cli',
      code: 'status'
    }))
  })
})
