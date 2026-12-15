import { EventEmitter } from 'node:events'
import type { ChildProcess } from 'node:child_process'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AI_ANTIGRAVITY_CLI_DESCRIPTOR } from '../../../../types/aiAntigravityCliTypes'
import type { AiCliGenerateResult, AiCliGenerateState } from '../../../../types/aiCliTypes'
import { AiAntigravityCliConfig } from '../../AiAntigravityCLI/AiAntigravityCliConfig'
import { AiAntigravityCliParser } from '../../AiAntigravityCLI/AiAntigravityCliParser'
import { AiCliGenerate } from '../AiCliGenerate'
import { AiCliProcess } from '../AiCliProcess'
import { AiCliPrompt } from '../AiCliPrompt'

const { spawnMock } = vi.hoisted(() => ({
  spawnMock: vi.fn()
}))

vi.mock('node:child_process', () => ({
  spawn: spawnMock
}))

type FakeChildProcess = ChildProcess & {
  stdout: EventEmitter | null
  stderr: EventEmitter | null
  killed: boolean
  exitCode: number | null
  signalCode: NodeJS.Signals | null
  kill: ReturnType<typeof vi.fn>
}

function createFakeProcess(options?: {
  withStdio?: boolean
}): FakeChildProcess {
  const withStdio = options?.withStdio ?? true
  const childProcess = new EventEmitter() as FakeChildProcess
  childProcess.stdout = withStdio ? (new EventEmitter() as FakeChildProcess['stdout']) : null
  childProcess.stderr = withStdio ? (new EventEmitter() as FakeChildProcess['stderr']) : null
  childProcess.killed = false
  childProcess.exitCode = null
  childProcess.signalCode = null
  childProcess.kill = vi.fn(() => {
    childProcess.killed = true
    return true
  })
  return childProcess
}

class MinimalStateAiCliGenerate extends AiCliGenerate {
  protected override createGenerateState(
    displayModelId: string,
    resolve: (value: AiCliGenerateResult) => void,
    reject: (reason: Error) => void
  ): AiCliGenerateState {
    return {
      displayModelId,
      stdoutText: '',
      stderrText: '',
      settled: false,
      resolve,
      reject
    }
  }

  invokeHandleProcessClose(state: AiCliGenerateState, exitCode?: number | null): void {
    this.handleProcessClose(state, exitCode)
  }
}

describe('AiCliGenerate', () => {
  afterEach(() => {
    vi.resetAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function createGenerator(options?: {
    timeoutMs?: number
    parser?: AiAntigravityCliParser
    processManager?: AiCliProcess
  }): {
    generator: AiCliGenerate
    processManager: AiCliProcess
    parser: AiAntigravityCliParser
  } {
    const config = new AiAntigravityCliConfig(
      options?.timeoutMs !== undefined ? { antigravity: { timeoutMs: options.timeoutMs } } : undefined
    )
    const processManager = options?.processManager ?? new AiCliProcess(config)
    const parser = options?.parser ?? new AiAntigravityCliParser()
    const generator = new AiCliGenerate(
      new AiCliPrompt(),
      processManager,
      parser,
      AI_ANTIGRAVITY_CLI_DESCRIPTOR
    )

    return { generator, processManager, parser }
  }

  describe('Standard functional requirements (execute, type contract, exit errors, and resource cleanup)', () => {
    it('executes json generation with serialized prompt, preserves modelId contract, and cleans up abort/timeout hooks on close', async () => {
      vi.useFakeTimers()
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const controller = new AbortController()
      const removeListenerSpy = vi.spyOn(controller.signal, 'removeEventListener')
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout?.emit('data', JSON.stringify({
            conversation_id: 'conv-1',
            status: 'SUCCESS',
            response: 'Structured reply',
            usage: { input_tokens: 12, output_tokens: 8 }
          }))
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      const { generator } = createGenerator({ timeoutMs: 5000 })
      const result = await generator.execute('gemini-4-hydrogen', 'display-model', {
        prompt: [
          { role: 'system', content: 'Be concise' },
          { role: 'user', content: [{ type: 'text', text: 'Hello' }] }
        ],
        abortSignal: controller.signal
      })

      expectTypeOf(result).toEqualTypeOf<AiCliGenerateResult>()
      expect(result.content).toEqual([{ type: 'text', text: 'Structured reply' }])
      expect(result.response?.id).toBe('conv-1')
      expect(result.response?.modelId).toBe('display-model')
      expect(result.usage.inputTokens.total).toBe(12)
      expect(result.usage.outputTokens.total).toBe(8)

      expect(spawnMock).toHaveBeenCalledWith(
        'agy',
        ['--output-format', 'json', '--model', 'gemini-4-hydrogen', '-p', 'System:\nBe concise\n\nUser:\nHello'],
        expect.objectContaining({ stdio: ['ignore', 'pipe', 'pipe'] })
      )
      expect(removeListenerSpy).toHaveBeenCalledWith('abort', expect.any(Function))
      expect(clearTimeoutSpy).toHaveBeenCalled()

      // Timer must be cleared so advancing time does not terminate or fail anything
      vi.advanceTimersByTime(10000)
      expect(fakeProcess.kill).not.toHaveBeenCalled()
    })

    it('handles string stdout/stderr chunks and reports non-zero or null exit codes via ErrorCenter', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const stderrProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          stderrProcess.stdout?.emit('data', 'ignored stdout')
          stderrProcess.stderr?.emit('data', 'Invalid CLI flag')
          stderrProcess.emit('close', 2)
        })
        return stderrProcess
      })

      const { generator } = createGenerator()
      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Fail' }] }]
        })
      ).rejects.toThrow('Antigravity CLI exited with code 2: Invalid CLI flag')

      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'exit'
      }))

      // Signal-killed process (exitCode === null) falls back to stdout when stderr is empty
      const signalKilledProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          signalKilledProcess.stdout?.emit('data', 'partial crash log')
          signalKilledProcess.emit('close', null)
        })
        return signalKilledProcess
      })

      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Crash' }] }]
        })
      ).rejects.toThrow('Antigravity CLI exited with code unknown: partial crash log')
    })

    it('handles empty stdout and plain-text fallback on exit code 0', async () => {
      const emptyProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          emptyProcess.emit('close', 0)
        })
        return emptyProcess
      })

      const { generator } = createGenerator()
      const emptyResult = await generator.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Empty' }] }]
      })
      expect(emptyResult.content).toEqual([])
      expect(emptyResult.response?.modelId).toBe('default')

      const plainTextProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          plainTextProcess.stdout?.emit('data', '  Plain CLI answer  ')
          plainTextProcess.emit('close', 0)
        })
        return plainTextProcess
      })

      const plainResult = await generator.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Plain' }] }]
      })
      expect(plainResult.content).toEqual([{ type: 'text', text: 'Plain CLI answer' }])
    })
  })

  describe('Boundary values, multi-byte UTF-8 chunk decoding, null stdio, and non-Error throwables', () => {
    it('decodes multi-byte UTF-8 split mid-character across Buffer and Uint8Array chunks in both stdout and stderr', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const stdoutProcess = createFakeProcess()
      const expectedText = 'Привет Мир — Học tiếng Việt (Nguyễn) — 你好 🚀🔥'
      const fullPayload = Buffer.from(JSON.stringify({
        conversation_id: 'conv-utf8',
        status: 'SUCCESS',
        response: expectedText
      }), 'utf8')

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          for (let offset = 0; offset < fullPayload.length; offset += 5) {
            const slice = fullPayload.subarray(offset, offset + 5)
            // Mix Buffer and raw Uint8Array chunks
            stdoutProcess.stdout?.emit('data', offset % 10 === 0 ? slice : new Uint8Array(slice))
          }
          stdoutProcess.emit('close', 0)
        })
        return stdoutProcess
      })

      const { generator } = createGenerator()
      const result = await generator.execute('gemini-4-hydrogen', 'gemini-4-hydrogen', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Test UTF-8' }] }]
      })

      expect(result.content).toEqual([{ type: 'text', text: expectedText }])
      expect(result.response?.id).toBe('conv-utf8')

      // Verify streaming UTF-8 decoding across split chunks in stderr as well
      const stderrProcess = createFakeProcess()
      const expectedStderr = 'Ошибка: Không thể kết nối — 错误 💥'
      const stderrBytes = Buffer.from(expectedStderr, 'utf8')

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          for (let offset = 0; offset < stderrBytes.length; offset += 3) {
            stderrProcess.stderr?.emit('data', stderrBytes.subarray(offset, offset + 3))
          }
          stderrProcess.emit('close', 1)
        })
        return stderrProcess
      })

      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Stderr UTF-8' }] }]
        })
      ).rejects.toThrow(`Antigravity CLI exited with code 1: ${expectedStderr}`)

      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'exit'
      }))
    })

    it('handles child processes with null stdout/stderr, lazy decoder initialization, and omitted exitCode safely', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const nullStdioProcess = createFakeProcess({ withStdio: false })

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          nullStdioProcess.emit('close', 0)
        })
        return nullStdioProcess
      })

      const { generator } = createGenerator()
      const result = await generator.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Null stdio' }] }]
      })
      expect(result.content).toEqual([])

      // Subclass returning minimal state without pre-created decoders still decodes Buffers lazily
      const config = new AiAntigravityCliConfig()
      const minimalGenerator = new MinimalStateAiCliGenerate(
        new AiCliPrompt(),
        new AiCliProcess(config),
        new AiAntigravityCliParser(),
        AI_ANTIGRAVITY_CLI_DESCRIPTOR
      )

      const bufferProcess = createFakeProcess()
      const textPayload = Buffer.from('Привет 🚀', 'utf8')
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          bufferProcess.stdout?.emit('data', textPayload.subarray(0, 5))
          bufferProcess.stdout?.emit('data', textPayload.subarray(5))
          bufferProcess.emit('close', 0)
        })
        return bufferProcess
      })

      const lazyDecoded = await minimalGenerator.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Lazy decoder' }] }]
      })
      expect(lazyDecoded.content).toEqual([{ type: 'text', text: 'Привет 🚀' }])

      // Omitted exitCode (undefined) maps cleanly to unknown exit code error
      const rejectedErrors: Error[] = []
      const minimalState: AiCliGenerateState = {
        displayModelId: 'default',
        stdoutText: '',
        stderrText: 'terminated without code',
        settled: false,
        resolve: vi.fn(),
        reject: error => rejectedErrors.push(error)
      }

      minimalGenerator.invokeHandleProcessClose(minimalState)
      expect(rejectedErrors).toHaveLength(1)
      expect(rejectedErrors[0]?.message).toBe('Antigravity CLI exited with code unknown: terminated without code')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({ code: 'exit' }))
    })

    it('rejects on parser status errors, wraps non-Error parser throwables, and handles synchronous spawn throws', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const statusErrorProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          statusErrorProcess.stdout?.emit('data', JSON.stringify({ status: 'ERROR', response: '' }))
          statusErrorProcess.emit('close', 0)
        })
        return statusErrorProcess
      })

      const { generator, parser, processManager } = createGenerator()
      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Status error' }] }]
        })
      ).rejects.toThrow('Antigravity CLI returned status "ERROR"')

      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'status'
      }))

      // Non-Error string thrown by parser is wrapped into Error
      const nonErrorProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          nonErrorProcess.stdout?.emit('data', 'payload')
          nonErrorProcess.emit('close', 0)
        })
        return nonErrorProcess
      })
      vi.spyOn(parser, 'toGenerateResult').mockImplementationOnce(() => {
        throw 'corrupt parser state'
      })

      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Non-error throw' }] }]
        })
      ).rejects.toThrow('corrupt parser state')

      // Synchronous throw from processManager.spawn rejects the returned promise cleanly
      vi.spyOn(processManager, 'spawn').mockImplementationOnce(() => {
        throw new Error('EMFILE: too many open files')
      })

      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Sync spawn throw' }] }]
        })
      ).rejects.toThrow('EMFILE: too many open files')
    })
  })

  describe('Abort lifecycle, timeout, error handling, settled idempotency, and concurrency isolation', () => {
    it('rejects immediately without spawning when abortSignal is already aborted or aborts during ensureSpawn()', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const preAbortedController = new AbortController()
      preAbortedController.abort(new Error('Pre-aborted call'))

      const { generator, processManager } = createGenerator()
      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Skip' }] }],
          abortSignal: preAbortedController.signal
        })
      ).rejects.toThrow('Pre-aborted call')

      expect(spawnMock).not.toHaveBeenCalled()
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'aborted'
      }))

      // Aborted while awaiting ensureSpawn()
      const midInitController = new AbortController()
      vi.spyOn(processManager, 'ensureSpawn').mockImplementationOnce(async () => {
        midInitController.abort(new Error('Aborted during ensureSpawn'))
        return spawnMock as unknown as Awaited<ReturnType<AiCliProcess['ensureSpawn']>>
      })

      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Mid-init abort' }] }],
          abortSignal: midInitController.signal
        })
      ).rejects.toThrow('Aborted during ensureSpawn')

      expect(spawnMock).not.toHaveBeenCalled()
    })

    it('terminates child process on in-flight abort, wraps non-Error abort reasons, and ignores subsequent close events', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()
      const controller = new AbortController()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          controller.abort('User clicked stop')
        })
        return fakeProcess
      })

      const { generator } = createGenerator()
      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'In-flight abort' }] }],
          abortSignal: controller.signal
        })
      ).rejects.toThrow('User clicked stop')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')

      // Subsequent close must be ignored without creating an exit error
      fakeProcess.emit('close', 143)
      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({ code: 'aborted' }))
    })

    it('rejects, cleans up listeners/timers, and reports processError via ErrorCenter when childProcess emits error followed by close', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const controller = new AbortController()
      const removeListenerSpy = vi.spyOn(controller.signal, 'removeEventListener')
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.emit('error', new Error('spawn agy ENOENT'))
          fakeProcess.emit('close', 1)
        })
        return fakeProcess
      })

      const { generator } = createGenerator({ timeoutMs: 2000 })
      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Run' }] }],
          abortSignal: controller.signal
        })
      ).rejects.toThrow('spawn agy ENOENT')

      expect(removeListenerSpy).toHaveBeenCalledWith('abort', expect.any(Function))
      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'processError'
      }))

      // Advancing timers after error must not emit a timeout error
      vi.advanceTimersByTime(5000)
      expect(errorSpy).toHaveBeenCalledTimes(1)
    })

    it('terminates on timeout and suppresses late stdout/stderr/error/close events after settlement', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()
      spawnMock.mockReturnValueOnce(fakeProcess)

      const { generator } = createGenerator({ timeoutMs: 400 })
      const promise = generator.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Slow' }] }]
      })
      const assertion = expect(promise).rejects.toThrow('Antigravity CLI timed out after 400ms')

      await vi.advanceTimersByTimeAsync(400)
      await assertion

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')

      // Late events after settlement must not emit spurious processError or exit telemetry
      fakeProcess.stdout?.emit('data', Buffer.from('late stdout'))
      fakeProcess.stderr?.emit('data', Buffer.from('late stderr'))
      fakeProcess.emit('error', new Error('late process error'))
      fakeProcess.emit('close', 1)

      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({ code: 'timeout' }))
    })

    it('guards against unhandled error events and runs cleanup when spawn settles synchronously via onCancel', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()
      const cleanupSpy = vi.fn()
      const { generator, processManager } = createGenerator()

      vi.spyOn(processManager, 'spawn').mockImplementationOnce((_format, _model, _prompt, _signal, onCancel) => {
        onCancel?.(new Error('Synchronously cancelled'))
        return { childProcess: fakeProcess, cleanup: cleanupSpy }
      })

      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Sync cancel' }] }]
        })
      ).rejects.toThrow('Synchronously cancelled')

      expect(cleanupSpy).toHaveBeenCalledTimes(1)

      // Emitting a delayed 'error' event on the synchronously settled process must not crash Node.js
      expect(() => fakeProcess.emit('error', new Error('Late ENOENT'))).not.toThrow()
      expect(errorSpy).not.toHaveBeenCalled()
    })

    it('isolates state and decoders across concurrent execute() calls settling out of order', async () => {
      const firstProcess = createFakeProcess()
      const secondProcess = createFakeProcess()
      let spawnedCount = 0
      let resolveBothSpawned: () => void = () => {}
      const bothSpawned = new Promise<void>((resolve) => {
        resolveBothSpawned = resolve
      })

      const trackSpawn = (processInstance: FakeChildProcess) => {
        spawnedCount += 1
        if (spawnedCount === 2) {
          queueMicrotask(resolveBothSpawned)
        }
        return processInstance
      }

      spawnMock
        .mockImplementationOnce(() => trackSpawn(firstProcess))
        .mockImplementationOnce(() => trackSpawn(secondProcess))

      const { generator } = createGenerator()

      const firstPromise = generator.execute('model-a', 'display-a', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'First' }] }]
      })
      const secondPromise = generator.execute('model-b', 'display-b', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Second' }] }]
      })

      await bothSpawned

      // Interleave chunks and resolve second call before first call
      firstProcess.stdout?.emit('data', Buffer.from('{"status":"SUCCESS","response":"First '))
      secondProcess.stdout?.emit('data', Buffer.from('{"status":"SUCCESS","response":"Second reply"}'))
      secondProcess.emit('close', 0)

      const secondResult = await secondPromise
      expect(secondResult.content).toEqual([{ type: 'text', text: 'Second reply' }])
      expect(secondResult.response?.modelId).toBe('display-b')

      firstProcess.stdout?.emit('data', Buffer.from('reply"}'))
      firstProcess.emit('close', 0)

      const firstResult = await firstPromise
      expect(firstResult.content).toEqual([{ type: 'text', text: 'First reply' }])
      expect(firstResult.response?.modelId).toBe('display-a')
    })
  })
})
