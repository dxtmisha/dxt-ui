import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AI_ANTIGRAVITY_CLI_DESCRIPTOR } from '../../../../types/aiAntigravityCliTypes'
import type { AiCliStreamPart } from '../../../../types/aiCliTypes'
import { AiAntigravityCliConfig } from '../../AiAntigravityCLI/AiAntigravityCliConfig'
import { AiAntigravityCliParser } from '../../AiAntigravityCLI/AiAntigravityCliParser'
import { AiCliProcess } from '../AiCliProcess'
import { AiCliPrompt } from '../AiCliPrompt'
import { AiCliStream } from '../AiCliStream'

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
  const childProcess = new EventEmitter() as FakeChildProcess
  childProcess.stdout = new EventEmitter()
  childProcess.stderr = new EventEmitter()
  childProcess.killed = false
  childProcess.kill = vi.fn(() => {
    childProcess.killed = true
    return true
  })
  return childProcess
}

async function readAllStreamParts(stream: ReadableStream<AiCliStreamPart>): Promise<AiCliStreamPart[]> {
  const parts: AiCliStreamPart[] = []
  const reader = stream.getReader()
  while (true) {
    const { done, value } = await reader.read()
    if (done) {
      break
    }
    parts.push(value)
  }
  return parts
}

describe('AiCliStream', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function createStreamer(timeoutMs?: number): AiCliStream {
    const config = new AiAntigravityCliConfig(
      timeoutMs !== undefined ? { antigravity: { timeoutMs } } : undefined
    )
    return new AiCliStream(
      new AiCliPrompt(),
      new AiCliProcess(config),
      new AiAntigravityCliParser(),
      AI_ANTIGRAVITY_CLI_DESCRIPTOR
    )
  }

  describe('Standard functional requirements, multi-byte UTF-8 splits, fallback response, and stream cancellation', () => {
    it('decodes multi-byte UTF-8 NDJSON lines split mid-byte across Buffer chunks and emits full v4 stream sequence', async () => {
      const fakeProcess = createFakeProcess()
      const ndjson = [
        JSON.stringify({ event: 'init', conversation_id: 'stream-utf8' }),
        JSON.stringify({
          event: 'step_update',
          step_update: { step_type: 'agent_response', text_delta: 'Привет — ' }
        }),
        JSON.stringify({
          event: 'step_update',
          step_update: { step_type: 'agent_response', text_delta: 'Học tiếng Việt 🚀' }
        }),
        JSON.stringify({
          event: 'result',
          result: { status: 'SUCCESS', usage: { input_tokens: 8, output_tokens: 6 } }
        })
      ].join('\n')

      const rawBytes = Buffer.from(ndjson, 'utf8')

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          for (let offset = 0; offset < rawBytes.length; offset += 7) {
            fakeProcess.stdout.emit('data', rawBytes.subarray(offset, offset + 7))
          }
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      const streamer = createStreamer()
      const { stream } = await streamer.execute('gemini-4', 'gemini-4', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Stream UTF-8' }] }]
      })

      const parts = await readAllStreamParts(stream)

      expect(parts[0]).toEqual({ type: 'stream-start', warnings: [] })
      expect(parts[1]).toEqual(expect.objectContaining({
        type: 'response-metadata',
        id: 'stream-utf8',
        modelId: 'gemini-4'
      }))
      expect(parts[2]).toEqual({ type: 'text-start', id: 'text-0' })
      expect(parts[3]).toEqual({ type: 'text-delta', id: 'text-0', delta: 'Привет — ' })
      expect(parts[4]).toEqual({ type: 'text-delta', id: 'text-0', delta: 'Học tiếng Việt 🚀' })
      expect(parts[5]).toEqual({ type: 'text-end', id: 'text-0' })
      expect(parts[6]).toEqual(expect.objectContaining({
        type: 'finish',
        finishReason: { unified: 'stop', raw: 'SUCCESS' }
      }))
    })

    it('emits fallback response from result when no text deltas arrived and handles plain-text fallback lines', async () => {
      const fallbackProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fallbackProcess.stdout.emit('data', `${JSON.stringify({ event: 'step_update', step_update: { step_type: 'tool' } })}\n`)
          fallbackProcess.stdout.emit('data', JSON.stringify({
            event: 'result',
            result: { status: 'SUCCESS', response: 'Final summary only' }
          }))
          fallbackProcess.emit('close', 0)
        })
        return fallbackProcess
      })

      const streamer = createStreamer()
      const { stream: fallbackStream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Fallback' }] }]
      })
      const fallbackParts = await readAllStreamParts(fallbackStream)
      expect(fallbackParts).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Final summary only' })

      const plainTextProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          plainTextProcess.stdout.emit('data', 'Plain output line\n')
          plainTextProcess.emit('close', 0)
        })
        return plainTextProcess
      })

      const { stream: plainStream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Plain' }] }]
      })
      const plainParts = await readAllStreamParts(plainStream)
      expect(plainParts).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Plain output line' })
    })

    it('terminates the active child process with SIGTERM when consumer cancels the ReadableStream', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()
      spawnMock.mockReturnValueOnce(fakeProcess)

      const streamer = createStreamer()
      const { stream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Cancel me' }] }]
      })

      const reader = stream.getReader()
      const first = await reader.read()
      expect(first.value).toEqual({ type: 'stream-start', warnings: [] })

      await reader.cancel('Consumer stopped')
      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')

      // Late stderr/error events after cancellation must be ignored
      fakeProcess.stderr.emit('data', Buffer.from('late stderr'))
      fakeProcess.emit('error', new Error('late error'))
      fakeProcess.emit('close', 1)
      expect(errorSpy).not.toHaveBeenCalled()
    })
  })

  describe('Error handling (pre-abort, result error with process termination, process error, timeout, and non-zero exit)', () => {
    it('rejects before spawning when abortSignal is pre-aborted and errors stream on non-zero exit', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const streamer = createStreamer()

      const aborted = new AbortController()
      aborted.abort(new Error('Aborted before stream'))

      await expect(
        streamer.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'No' }] }],
          abortSignal: aborted.signal
        })
      ).rejects.toThrow('Aborted before stream')
      expect(spawnMock).not.toHaveBeenCalled()

      const failingProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          failingProcess.stderr.emit('data', Buffer.from('CLI crash'))
          failingProcess.emit('close', 2)
        })
        return failingProcess
      })

      const { stream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Crash' }] }]
      })
      await expect(readAllStreamParts(stream)).rejects.toThrow('Antigravity CLI exited with code 2: CLI crash')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'exit'
      }))
    })

    it('errors stream, notifies ErrorCenter, and terminates child process on terminal result error when no text was emitted', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', `${JSON.stringify({
            event: 'result',
            result: { status: 'FAILED', response: '' }
          })}\n`)
        })
        return fakeProcess
      })

      const streamer = createStreamer()
      const { stream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Fail result' }] }]
      })

      await expect(readAllStreamParts(stream)).rejects.toThrow('Antigravity CLI returned status "FAILED"')
      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'status'
      }))
    })

    it('reports processError on childProcess error event and handles timeout expiration', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const streamer = createStreamer(300)

      const errorProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          errorProcess.emit('error', new Error('spawn ENOENT'))
        })
        return errorProcess
      })

      const { stream: errorStream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Error' }] }]
      })
      await expect(readAllStreamParts(errorStream)).rejects.toThrow('spawn ENOENT')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'processError'
      }))

      const timeoutProcess = createFakeProcess()
      spawnMock.mockReturnValueOnce(timeoutProcess)

      const { stream: timeoutStream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Slow stream' }] }]
      })
      const drainAssertion = expect(readAllStreamParts(timeoutStream)).rejects.toThrow('Antigravity CLI timed out after 300ms')
      await vi.advanceTimersByTimeAsync(300)
      await drainAssertion
      expect(timeoutProcess.kill).toHaveBeenCalledWith('SIGTERM')
    })
  })
})
