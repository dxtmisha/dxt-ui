import { EventEmitter } from 'node:events'
import type { ChildProcess } from 'node:child_process'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AI_ANTIGRAVITY_CLI_DESCRIPTOR } from '../../../../types/aiAntigravityCliTypes'
import type { AiCliDescriptor } from '../../../../types/aiCliTypes'
import { AiCliConfig } from '../AiCliConfig'
import { AiCliProcess } from '../AiCliProcess'

const { spawnMock, childProcessModule } = vi.hoisted(() => {
  const mockFn = vi.fn()
  return {
    spawnMock: mockFn,
    childProcessModule: {
      spawn: mockFn as unknown
    }
  }
})

vi.mock('node:child_process', () => childProcessModule)

type FakeChildProcess = ChildProcess & {
  kill: ReturnType<typeof vi.fn>
  killed: boolean
  exitCode: number | null
  signalCode: NodeJS.Signals | null
}

function createFakeChildProcess(overrides?: Partial<Pick<FakeChildProcess, 'killed' | 'exitCode' | 'signalCode'>>): FakeChildProcess {
  const emitter = new EventEmitter() as FakeChildProcess
  emitter.killed = overrides?.killed ?? false
  emitter.exitCode = overrides?.exitCode ?? null
  emitter.signalCode = overrides?.signalCode ?? null
  emitter.kill = vi.fn(() => {
    emitter.killed = true
    return true
  })
  return emitter
}

const CUSTOM_CLI_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'custom-cli',
  displayName: 'Custom CLI',
  optionsKey: 'customCli',
  defaultCommand: 'custom-cli'
}

describe('AiCliProcess', () => {
  afterEach(() => {
    childProcessModule.spawn = spawnMock
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (ensureSpawn, spawn, assertNotAborted, reportProcessError, createExitError, terminate)', () => {
    it('throws via ErrorCenter if spawn() is called before ensureSpawn(), deduplicates concurrent ensureSpawn(), and caches result', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const manager = new AiCliProcess(new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR))

      expect(() => manager.spawn('json', 'm1', 'hi')).toThrow(
        'Antigravity CLI spawn is not initialized. Call ensureSpawn() first.'
      )
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'spawnNotInitialized'
      }))

      const [spawnA, spawnB] = await Promise.all([manager.ensureSpawn(), manager.ensureSpawn()])
      const spawnCached = await manager.ensureSpawn()

      expect(spawnA).toBe(spawnMock)
      expect(spawnB).toBe(spawnMock)
      expect(spawnCached).toBe(spawnMock)
    })

    it('passes configured command, args, cwd, env, and stdio to spawn() without shell interpolation', async () => {
      const fakeProcess = createFakeChildProcess()
      spawnMock.mockReturnValueOnce(fakeProcess)

      const config = new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR, {
        antigravity: {
          command: '/opt/bin/agy',
          cwd: '/workspace/demo',
          args: ['--no-color'],
          env: { CUSTOM_ENV: '1' }
        }
      })
      const manager = new AiCliProcess(config)
      await manager.ensureSpawn()

      const spawned = manager.spawn('stream-json', 'model-x', 'Run task $(whoami)')
      expect(spawned.childProcess).toBe(fakeProcess)
      expect(spawnMock).toHaveBeenCalledWith(
        '/opt/bin/agy',
        ['--output-format', 'stream-json', '--model', 'model-x', '--no-color', '-p', 'Run task $(whoami)'],
        expect.objectContaining({
          cwd: '/workspace/demo',
          env: expect.objectContaining({ CUSTOM_ENV: '1' }),
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(spawnMock.mock.calls[0]?.[2]).not.toHaveProperty('shell', true)
    })

    it('assertNotAborted() ignores undefined and active signals, and throws/reports aborted signals with custom, fallback, and falsy reasons', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const manager = new AiCliProcess(new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR))
      const activeController = new AbortController()

      expect(() => manager.assertNotAborted()).not.toThrow()
      expect(() => manager.assertNotAborted(activeController.signal)).not.toThrow()
      expect(errorSpy).not.toHaveBeenCalled()

      const customController = new AbortController()
      const customReason = new Error('User cancelled')
      customController.abort(customReason)

      expect(() => manager.assertNotAborted(customController.signal)).toThrow(customReason)
      expect(errorSpy).toHaveBeenCalledWith({
        group: 'antigravity-cli',
        code: 'aborted',
        message: 'Antigravity CLI request was aborted',
        details: customReason
      })

      const fallbackSignal = { aborted: true, reason: undefined } as unknown as AbortSignal
      expect(() => manager.assertNotAborted(fallbackSignal)).toThrow('Antigravity CLI request was aborted')
      expect(errorSpy).toHaveBeenLastCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'aborted',
        message: 'Antigravity CLI request was aborted',
        details: expect.any(Error)
      }))

      const falsyReasonSignal = { aborted: true, reason: 0 } as unknown as AbortSignal
      let caughtReason: unknown
      try {
        manager.assertNotAborted(falsyReasonSignal)
      } catch (caught) {
        caughtReason = caught
      }
      expect(caughtReason).toBe(0)
    })

    it('reportProcessError() reports Error instances and non-Error unknown values via ErrorCenter', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const manager = new AiCliProcess(new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR))

      const spawnError = new Error('spawn agy ENOENT')
      manager.reportProcessError(spawnError)
      expect(errorSpy).toHaveBeenCalledWith({
        group: 'antigravity-cli',
        code: 'processError',
        message: 'spawn agy ENOENT',
        details: spawnError
      })

      manager.reportProcessError('raw failure text')
      expect(errorSpy).toHaveBeenLastCalledWith({
        group: 'antigravity-cli',
        code: 'processError',
        message: 'raw failure text',
        details: 'raw failure text'
      })

      manager.reportProcessError(null)
      expect(errorSpy).toHaveBeenLastCalledWith({
        group: 'antigravity-cli',
        code: 'processError',
        message: 'null',
        details: null
      })
    })

    it('formats exit errors preferring stderr over stdout, preserves exit code 0, and handles null/undefined/omitted parameters via ErrorCenter', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const manager = new AiCliProcess(new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR))

      const errorWithStderr = manager.createExitError(2, '  Permission denied  ', 'stdout fallback')
      expect(errorWithStderr.message).toBe('Antigravity CLI exited with code 2: Permission denied')

      const errorWithStdout = manager.createExitError(null, '   ', '  CLI crashed  ')
      expect(errorWithStdout.message).toBe('Antigravity CLI exited with code unknown: CLI crashed')

      const errorWithZeroCode = manager.createExitError(0, 'unexpected zero exit')
      expect(errorWithZeroCode.message).toBe('Antigravity CLI exited with code 0: unexpected zero exit')

      const errorWithUndefinedCode = manager.createExitError()
      expect(errorWithUndefinedCode.message).toBe('Antigravity CLI exited with code unknown')

      const errorEmpty = manager.createExitError(1, '', '')
      expect(errorEmpty.message).toBe('Antigravity CLI exited with code 1')

      expect(errorSpy).toHaveBeenCalledTimes(5)
      expect(errorSpy).toHaveBeenCalledWith({
        group: 'antigravity-cli',
        code: 'exit',
        message: 'Antigravity CLI exited with code 2: Permission denied',
        details: {
          exitCode: 2,
          stderrText: '  Permission denied  ',
          stdoutText: 'stdout fallback'
        }
      })
    })
  })

  describe('Boundary values, unavailable spawn recovery, termination guards, and multilingual Unicode output', () => {
    it('guards terminate() against already-killed, exited (including code 0), and signal-terminated child processes', () => {
      const manager = new AiCliProcess(new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR))

      const activeProcess = createFakeChildProcess()
      manager.terminate(activeProcess)
      manager.terminate(activeProcess)
      expect(activeProcess.kill).toHaveBeenCalledTimes(1)
      expect(activeProcess.kill).toHaveBeenCalledWith('SIGTERM')

      const exitedZeroProcess = createFakeChildProcess({ exitCode: 0 })
      manager.terminate(exitedZeroProcess)
      expect(exitedZeroProcess.kill).not.toHaveBeenCalled()

      const exitedNonZeroProcess = createFakeChildProcess({ exitCode: 1 })
      manager.terminate(exitedNonZeroProcess)
      expect(exitedNonZeroProcess.kill).not.toHaveBeenCalled()

      const signalTerminatedProcess = createFakeChildProcess({ signalCode: 'SIGKILL' })
      manager.terminate(signalTerminatedProcess)
      expect(signalTerminatedProcess.kill).not.toHaveBeenCalled()
    })

    it('rejects via ErrorCenter when child_process.spawn is unavailable and recovers on subsequent retry', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const manager = new AiCliProcess(new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR))

      childProcessModule.spawn = undefined

      await expect(manager.ensureSpawn()).rejects.toThrow(
        'Antigravity CLI requires Node.js child_process.spawn'
      )
      expect(errorSpy).toHaveBeenCalledWith({
        group: 'antigravity-cli',
        code: 'spawnUnavailable',
        message: 'Antigravity CLI requires Node.js child_process.spawn'
      })

      childProcessModule.spawn = spawnMock
      const recoveredSpawn = await manager.ensureSpawn()
      expect(recoveredSpawn).toBe(spawnMock)
    })

    it.each([undefined, 0, -100, Number.NaN, Number.POSITIVE_INFINITY])(
      'does not schedule a timeout timer when getTimeoutMs() returns %s',
      async (invalidTimeout) => {
        vi.useFakeTimers()
        const setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout')
        const fakeProcess = createFakeChildProcess()
        spawnMock.mockReturnValueOnce(fakeProcess)

        const config = new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR)
        vi.spyOn(config, 'getTimeoutMs').mockReturnValue(invalidTimeout)

        const manager = new AiCliProcess(config)
        await manager.ensureSpawn()

        const onCancel = vi.fn()
        manager.spawn('json', '', 'Prompt', undefined, onCancel)

        expect(setTimeoutSpy).not.toHaveBeenCalled()
        vi.advanceTimersByTime(10000)
        expect(fakeProcess.kill).not.toHaveBeenCalled()
        expect(onCancel).not.toHaveBeenCalled()
      }
    )

    it('preserves Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji in exit error messages', () => {
      vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const manager = new AiCliProcess(new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR))
      const unicodeStderr = '  Ошибка: Học tiếng Việt (Nguyễn) — 你好 🚀  '

      const error = manager.createExitError(1, unicodeStderr, '')
      expect(error.message).toBe(
        'Antigravity CLI exited with code 1: Ошибка: Học tiếng Việt (Nguyễn) — 你好 🚀'
      )
    })
  })

  describe('AbortSignal, timeoutMs timers, mutual exclusion, instance isolation, and resource cleanup', () => {
    it('terminates child process on timeoutMs expiration using fake timers and clears timer idempotently on cleanup()', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout')
      const fakeProcess = createFakeChildProcess()
      spawnMock.mockReturnValue(fakeProcess)

      const config = new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR, { antigravity: { timeoutMs: 500 } })
      const manager = new AiCliProcess(config)
      await manager.ensureSpawn()

      const onCancel = vi.fn()
      const spawned = manager.spawn('json', '', 'Prompt', undefined, onCancel)

      vi.advanceTimersByTime(499)
      expect(fakeProcess.kill).not.toHaveBeenCalled()

      vi.advanceTimersByTime(1)
      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(onCancel).toHaveBeenCalledWith(expect.objectContaining({
        message: 'Antigravity CLI timed out after 500ms'
      }))
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'timeout'
      }))

      const secondProcess = createFakeChildProcess()
      spawnMock.mockReturnValueOnce(secondProcess)
      const secondCancel = vi.fn()
      const secondSpawned = manager.spawn('json', '', 'Prompt 2', undefined, secondCancel)
      secondSpawned.cleanup()
      secondSpawned.cleanup()

      vi.advanceTimersByTime(1000)
      expect(clearTimeoutSpy).toHaveBeenCalled()
      expect(secondProcess.kill).not.toHaveBeenCalled()
      expect(secondCancel).not.toHaveBeenCalled()
      expect(spawned.childProcess).toBe(fakeProcess)
    })

    it('handles pre-aborted AbortSignal without scheduling dangling timeout timer, supports fallback reason and omitted onCancel', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeChildProcess()
      spawnMock.mockReturnValueOnce(fakeProcess)

      const config = new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR, { antigravity: { timeoutMs: 500 } })
      const manager = new AiCliProcess(config)
      await manager.ensureSpawn()

      const preAborted = new AbortController()
      preAborted.abort(new Error('Already aborted'))
      const onCancel = vi.fn()

      manager.spawn('json', '', 'Prompt', preAborted.signal, onCancel)
      expect(fakeProcess.kill).toHaveBeenCalledTimes(1)
      expect(onCancel).toHaveBeenCalledTimes(1)
      expect(onCancel).toHaveBeenCalledWith(expect.objectContaining({ message: 'Already aborted' }))

      vi.advanceTimersByTime(1000)
      expect(onCancel).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledTimes(1)

      manager.terminate(fakeProcess)
      expect(fakeProcess.kill).toHaveBeenCalledTimes(1)

      const fallbackProcess = createFakeChildProcess()
      spawnMock.mockReturnValueOnce(fallbackProcess)
      const fallbackAbortedSignal = { aborted: true, reason: undefined } as unknown as AbortSignal

      expect(() => manager.spawn('json', '', 'Prompt 2', fallbackAbortedSignal)).not.toThrow()
      expect(fallbackProcess.kill).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenLastCalledWith(expect.objectContaining({
        code: 'aborted',
        message: 'Antigravity CLI request was aborted'
      }))
    })

    it('mutually cleans up abort listener on timeout and clears timeout timer on in-flight abort', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const config = new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR, { antigravity: { timeoutMs: 300 } })
      const manager = new AiCliProcess(config)
      await manager.ensureSpawn()

      // Case 1: in-flight abort cancels timeout timer
      const abortProcess = createFakeChildProcess()
      spawnMock.mockReturnValueOnce(abortProcess)
      const abortController = new AbortController()
      const onAbortCancel = vi.fn()

      manager.spawn('json', '', 'Abort first', abortController.signal, onAbortCancel)
      abortController.abort(new Error('Cancelled by user'))
      vi.advanceTimersByTime(500)

      expect(onAbortCancel).toHaveBeenCalledTimes(1)
      expect(abortProcess.kill).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({ code: 'aborted' }))

      // Case 2: timeout removes abort listener so later abort does not trigger duplicate cancel
      const timeoutProcess = createFakeChildProcess()
      spawnMock.mockReturnValueOnce(timeoutProcess)
      const lateAbortController = new AbortController()
      const removeListenerSpy = vi.spyOn(lateAbortController.signal, 'removeEventListener')
      const onTimeoutCancel = vi.fn()

      manager.spawn('json', '', 'Timeout first', lateAbortController.signal, onTimeoutCancel)
      vi.advanceTimersByTime(300)
      lateAbortController.abort(new Error('Late abort'))

      expect(removeListenerSpy).toHaveBeenCalledWith('abort', expect.any(Function))
      expect(onTimeoutCancel).toHaveBeenCalledTimes(1)
      expect(timeoutProcess.kill).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledTimes(2)
      expect(errorSpy).toHaveBeenLastCalledWith(expect.objectContaining({ code: 'timeout' }))
    })

    it('isolates state and ErrorCenter telemetry groups across separate AiCliProcess instances', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const firstManager = new AiCliProcess(new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR))
      const secondManager = new AiCliProcess(new AiCliConfig(CUSTOM_CLI_DESCRIPTOR))

      await firstManager.ensureSpawn()

      expect(() => secondManager.spawn('json', '', 'Isolated')).toThrow(
        'Custom CLI spawn is not initialized. Call ensureSpawn() first.'
      )
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'custom-cli',
        code: 'spawnNotInitialized'
      }))

      firstManager.reportProcessError(new Error('First error'))
      secondManager.reportProcessError(new Error('Second error'))

      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'processError',
        message: 'First error'
      }))
      expect(errorSpy).toHaveBeenLastCalledWith(expect.objectContaining({
        group: 'custom-cli',
        code: 'processError',
        message: 'Second error'
      }))
    })
  })
})
