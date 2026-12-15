import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AI_ANTIGRAVITY_CLI_DESCRIPTOR } from '../../../../types/aiAntigravityCliTypes'
import type {
  AiCliGenerateResult,
  AiCliStreamAction,
  AiCliStreamPart,
  AiCliStreamResult
} from '../../../../types/aiCliTypes'
import { AiAntigravityCliConfig } from '../../AiAntigravityCLI/AiAntigravityCliConfig'
import { AiAntigravityCliParser } from '../../AiAntigravityCLI/AiAntigravityCliParser'
import { AiCliParser } from '../AiCliParser'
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
  exitCode: number | null
  signalCode: NodeJS.Signals | null
  kill: ReturnType<typeof vi.fn>
}

function createFakeProcess(): FakeChildProcess {
  const childProcess = new EventEmitter() as FakeChildProcess
  childProcess.stdout = new EventEmitter()
  childProcess.stderr = new EventEmitter()
  childProcess.killed = false
  childProcess.exitCode = null
  childProcess.signalCode = null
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

class CustomStreamParser extends AiCliParser {
  constructor(
    protected readonly lineHandler: (rawLine: string) => AiCliStreamAction | undefined
  ) {
    super(AI_ANTIGRAVITY_CLI_DESCRIPTOR)
  }

  parseStreamLine(rawLine: string): AiCliStreamAction | undefined {
    return this.lineHandler(rawLine)
  }

  toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult {
    return this.toTextGenerateResult(stdoutText, displayModelId)
  }
}

describe('AiCliStream', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function createStreamer(options?: {
    timeoutMs?: number
    parser?: AiCliParser
  }): AiCliStream {
    const config = new AiAntigravityCliConfig(
      options?.timeoutMs !== undefined
        ? { antigravity: { timeoutMs: options.timeoutMs } }
        : undefined
    )
    return new AiCliStream(
      new AiCliPrompt(),
      new AiCliProcess(config),
      options?.parser ?? new AiAntigravityCliParser(),
      AI_ANTIGRAVITY_CLI_DESCRIPTOR
    )
  }

  describe('Standard functional requirements (Happy path, protocol sequence, and return types)', () => {
    it('emits full Vercel AI SDK v4 stream sequence with exact return types and usage metrics', async () => {
      const fakeProcess = createFakeProcess()
      const ndjson = [
        JSON.stringify({ event: 'init', conversation_id: 'stream-happy' }),
        JSON.stringify({
          event: 'step_update',
          step_update: { step_type: 'agent_response', text_delta: 'Hello ' }
        }),
        JSON.stringify({
          event: 'step_update',
          step_update: { step_type: 'agent_response', text_delta: 'world!' }
        }),
        JSON.stringify({
          event: 'result',
          result: {
            status: 'SUCCESS',
            response: 'Hello world!',
            usage: { input_tokens: 12, output_tokens: 5 }
          }
        })
      ].join('\r\n') + '\r\n'

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', ndjson)
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      const streamer = createStreamer()
      const result = await streamer.execute('gemini-4', 'gemini-4-display', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Greet' }] }]
      })

      expectTypeOf(result).toEqualTypeOf<AiCliStreamResult>()

      const parts = await readAllStreamParts(result.stream)

      expect(parts).toEqual([
        { type: 'stream-start', warnings: [] },
        {
          type: 'response-metadata',
          id: 'stream-happy',
          modelId: 'gemini-4-display',
          timestamp: expect.any(Date)
        },
        { type: 'text-start', id: 'text-0' },
        { type: 'text-delta', id: 'text-0', delta: 'Hello ' },
        { type: 'text-delta', id: 'text-0', delta: 'world!' },
        { type: 'text-end', id: 'text-0' },
        {
          type: 'finish',
          finishReason: { unified: 'stop', raw: 'SUCCESS' },
          usage: expect.objectContaining({
            inputTokens: expect.objectContaining({ total: 12 }),
            outputTokens: expect.objectContaining({ total: 5 })
          })
        }
      ])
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
      expect(fallbackParts).toContainEqual({ type: 'text-start', id: 'text-0' })
      expect(fallbackParts).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Final summary only' })
      expect(fallbackParts).toContainEqual({ type: 'text-end', id: 'text-0' })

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
  })

  describe('Boundary values, empty output, metadata id handling, and partial-text preservation', () => {
    it('omits text-start/text-end and uses empty usage when stdout is empty, whitespace-only, or emits empty deltas', async () => {
      const emptyProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          emptyProcess.stdout.emit('data', '   \n\t\r\n')
          emptyProcess.stdout.emit('data', `${JSON.stringify({
            event: 'step_update',
            step_update: { step_type: 'agent_response', text_delta: '' }
          })}\n`)
          emptyProcess.emit('close', 0)
        })
        return emptyProcess
      })

      const streamer = createStreamer()
      const { stream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Empty' }] }]
      })

      const parts = await readAllStreamParts(stream)
      expect(parts).toEqual([
        { type: 'stream-start', warnings: [] },
        {
          type: 'finish',
          finishReason: { unified: 'stop', raw: undefined },
          usage: {
            inputTokens: {
              total: undefined,
              noCache: undefined,
              cacheRead: undefined,
              cacheWrite: undefined
            },
            outputTokens: {
              total: undefined,
              text: undefined,
              reasoning: undefined
            }
          }
        }
      ])
    })

    it('omits empty metadata id while preserving non-empty falsy-like id such as "0"', async () => {
      const parser = new CustomStreamParser((rawLine) => {
        if (rawLine === 'META_EMPTY') {
          return { type: 'metadata', id: '' }
        }
        if (rawLine === 'META_ZERO') {
          return { type: 'metadata', id: '0' }
        }
        return { type: 'ignore' }
      })

      const fakeProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', 'META_EMPTY\nMETA_ZERO\n')
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      const streamer = createStreamer({ parser })
      const { stream } = await streamer.execute('m1', 'm1', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Meta' }] }]
      })

      const parts = await readAllStreamParts(stream)
      const metadataParts = parts.filter(part => part.type === 'response-metadata')

      expect(metadataParts).toHaveLength(2)
      expect('id' in (metadataParts[0] ?? {})).toBe(false)
      expect(metadataParts[1]).toEqual(expect.objectContaining({
        type: 'response-metadata',
        id: '0',
        modelId: 'm1'
      }))
    })

    it('preserves already emitted partial text when a trailing result carries an errorMessage', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const parser = new CustomStreamParser((rawLine) => {
        if (rawLine === 'DELTA') {
          return { type: 'text-delta', delta: 'Partial answer' }
        }
        if (rawLine === 'ERR_RESULT') {
          return {
            type: 'result',
            finishStatus: 'error',
            errorMessage: 'Trailing status error',
            errorDetails: { code: 'partial' }
          }
        }
        return { type: 'ignore' }
      })

      const fakeProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', 'DELTA\nERR_RESULT\n')
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      const streamer = createStreamer({ parser })
      const { stream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Partial' }] }]
      })

      const parts = await readAllStreamParts(stream)
      expect(parts).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Partial answer' })
      expect(parts[parts.length - 1]).toEqual(expect.objectContaining({
        type: 'finish',
        finishReason: { unified: 'stop', raw: 'error' }
      }))
      expect(errorSpy).not.toHaveBeenCalled()
    })
  })

  describe('Multilingual, Unicode, and mid-byte UTF-8 chunk boundary decoding', () => {
    it('decodes multi-byte UTF-8 NDJSON lines split mid-byte across Buffer chunks (Cyrillic, Vietnamese, CJK, Emoji)', async () => {
      const fakeProcess = createFakeProcess()
      const ndjson = [
        JSON.stringify({ event: 'init', conversation_id: 'stream-utf8' }),
        JSON.stringify({
          event: 'step_update',
          step_update: { step_type: 'agent_response', text_delta: 'Привет — ' }
        }),
        JSON.stringify({
          event: 'step_update',
          step_update: { step_type: 'agent_response', text_delta: 'Học tiếng Việt (Nguyễn) 你好 🚀' }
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
      expect(parts[4]).toEqual({ type: 'text-delta', id: 'text-0', delta: 'Học tiếng Việt (Nguyễn) 你好 🚀' })
      expect(parts[5]).toEqual({ type: 'text-end', id: 'text-0' })
      expect(parts[6]).toEqual(expect.objectContaining({
        type: 'finish',
        finishReason: { unified: 'stop', raw: 'SUCCESS' }
      }))
    })

    it('decodes multi-byte UTF-8 stderr split mid-byte across Buffer chunks and reports unknown exitCode for null', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()
      const stderrBytes = Buffer.from('Ошибка CLI — Lỗi tiếng Việt 🔥', 'utf8')

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          for (let offset = 0; offset < stderrBytes.length; offset += 5) {
            fakeProcess.stderr.emit('data', stderrBytes.subarray(offset, offset + 5))
          }
          fakeProcess.emit('close', null)
        })
        return fakeProcess
      })

      const streamer = createStreamer()
      const { stream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'UTF-8 stderr' }] }]
      })

      await expect(readAllStreamParts(stream)).rejects.toThrow(
        'Antigravity CLI exited with code unknown: Ошибка CLI — Lỗi tiếng Việt 🔥'
      )
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'exit'
      }))
    })
  })

  describe('Error handling (pre-abort, mid-stream abort, parser throws, result error, process error, timeout, non-zero exit)', () => {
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

    it('terminates child process and coerces non-Error abort reasons on mid-stream AbortSignal', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()
      spawnMock.mockReturnValueOnce(fakeProcess)

      const abortController = new AbortController()
      const streamer = createStreamer()
      const { stream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Abort mid-stream' }] }],
        abortSignal: abortController.signal
      })

      const drainAssertion = expect(readAllStreamParts(stream)).rejects.toThrow('user-cancelled-string')
      abortController.abort('user-cancelled-string')
      await drainAssertion

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'aborted'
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

    it('flushes buffered result error without trailing newline on close without double-reporting exit error', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', JSON.stringify({
            event: 'result',
            result: { status: 'ERROR', response: '' }
          }))
          fakeProcess.emit('close', 1)
        })
        return fakeProcess
      })

      const streamer = createStreamer()
      const { stream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'No newline error' }] }]
      })

      await expect(readAllStreamParts(stream)).rejects.toThrow('Antigravity CLI returned status "ERROR"')
      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({ code: 'status' }))
    })

    it('catches synchronous exceptions from custom parseStreamLine, terminates process, and stops parsing remaining buffered lines', async () => {
      const parseSpy = vi.fn((rawLine: string): AiCliStreamAction | undefined => {
        if (rawLine === 'BOOM') {
          throw new Error('Custom parser crash')
        }
        return { type: 'text-delta', delta: rawLine }
      })
      const parser = new CustomStreamParser(parseSpy)
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', 'BOOM\nNEVER_REACHED_1\nNEVER_REACHED_2\n')
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      const streamer = createStreamer({ parser })
      const { stream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Parser throw' }] }]
      })

      await expect(readAllStreamParts(stream)).rejects.toThrow('Custom parser crash')
      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(parseSpy).toHaveBeenCalledTimes(1)
      expect(parseSpy).toHaveBeenCalledWith('BOOM')
    })

    it('reports processError on childProcess error event and handles timeout expiration', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const streamer = createStreamer({ timeoutMs: 300 })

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

  describe('Lifecycle, stream cancellation, concurrency isolation, and resource cleanup', () => {
    it('terminates the active child process with SIGTERM when consumer cancels the ReadableStream and suppresses late events', async () => {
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

      // Late stdout/stderr/error/close events after cancellation must be ignored
      fakeProcess.stdout.emit('data', Buffer.from('late stdout\n'))
      fakeProcess.stderr.emit('data', Buffer.from('late stderr'))
      fakeProcess.emit('error', new Error('late error'))
      fakeProcess.emit('close', 1)
      expect(errorSpy).not.toHaveBeenCalled()
    })

    it('clears timeout timers and removes abortSignal listeners on normal process completion', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', 'Done quickly\n')
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      const abortController = new AbortController()
      const removeListenerSpy = vi.spyOn(abortController.signal, 'removeEventListener')
      const streamer = createStreamer({ timeoutMs: 500 })

      const { stream } = await streamer.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Fast' }] }],
        abortSignal: abortController.signal
      })

      const parts = await readAllStreamParts(stream)
      expect(parts).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Done quickly' })
      expect(removeListenerSpy).toHaveBeenCalledWith('abort', expect.any(Function))

      await vi.advanceTimersByTimeAsync(1000)
      expect(fakeProcess.kill).not.toHaveBeenCalled()
      expect(errorSpy).not.toHaveBeenCalled()
    })

    it('isolates concurrent streams executed on the same AiCliStream instance without cross-contamination', async () => {
      const processA = createFakeProcess()
      const processB = createFakeProcess()
      spawnMock
        .mockReturnValueOnce(processA)
        .mockReturnValueOnce(processB)

      const streamer = createStreamer()
      const [{ stream: streamA }, { stream: streamB }] = await Promise.all([
        streamer.execute('model-a', 'model-a', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'First' }] }]
        }),
        streamer.execute('model-b', 'model-b', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Second' }] }]
        })
      ])

      const readPromiseA = readAllStreamParts(streamA)
      const readPromiseB = readAllStreamParts(streamB)

      processB.stdout.emit('data', `${JSON.stringify({ event: 'init', conversation_id: 'id-b' })}\n`)
      processA.stdout.emit('data', `${JSON.stringify({ event: 'init', conversation_id: 'id-a' })}\n`)
      processA.stdout.emit('data', `${JSON.stringify({
        event: 'step_update',
        step_update: { step_type: 'agent_response', text_delta: 'Alpha' }
      })}\n`)
      processB.stdout.emit('data', `${JSON.stringify({
        event: 'step_update',
        step_update: { step_type: 'agent_response', text_delta: 'Beta' }
      })}\n`)
      processB.emit('close', 0)
      processA.emit('close', 0)

      const [partsA, partsB] = await Promise.all([readPromiseA, readPromiseB])

      expect(partsA).toContainEqual(expect.objectContaining({ type: 'response-metadata', id: 'id-a', modelId: 'model-a' }))
      expect(partsA).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Alpha' })
      expect(partsA).not.toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Beta' })

      expect(partsB).toContainEqual(expect.objectContaining({ type: 'response-metadata', id: 'id-b', modelId: 'model-b' }))
      expect(partsB).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Beta' })
      expect(partsB).not.toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Alpha' })
    })
  })
})
