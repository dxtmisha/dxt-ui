import { EventEmitter } from 'node:events'
import type { ChildProcess } from 'node:child_process'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AI_ANTIGRAVITY_CLI_DESCRIPTOR } from '../../../../types/aiAntigravityCliTypes'
import { AiCliConfig } from '../AiCliConfig'
import { AiCliProcess } from '../AiCliProcess'

const { spawnMock } = vi.hoisted(() => ({
  spawnMock: vi.fn()
}))

vi.mock('node:child_process', () => ({
  spawn: spawnMock
}))

function createFakeChildProcess(): ChildProcess & { kill: ReturnType<typeof vi.fn>, killed: boolean } {
  const emitter = new EventEmitter() as ChildProcess & { kill: ReturnType<typeof vi.fn>, killed: boolean }
  emitter.killed = false
  emitter.kill = vi.fn(() => {
    emitter.killed = true
    return true
  })
  return emitter
}

describe('AiCliProcess', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (ensureSpawn, spawn, terminate, and createExitError)', () => {
    it('throws via ErrorCenter if spawn() is called before ensureSpawn() and deduplicates concurrent ensureSpawn()', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const manager = new AiCliProcess(new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR))

      expect(() => manager.spawn('json', 'm1', 'hi', undefined, () => {})).toThrow(
        'Antigravity CLI spawn is not initialized. Call ensureSpawn() first.'
      )
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'spawnNotInitialized'
      }))

      const [spawnA, spawnB] = await Promise.all([manager.ensureSpawn(), manager.ensureSpawn()])
      expect(spawnA).toBe(spawnMock)
      expect(spawnB).toBe(spawnMock)
    })

    it('passes configured command, args, cwd, env, and stdio to spawn()', async () => {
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

      const spawned = manager.spawn('stream-json', 'model-x', 'Run task', undefined, () => {})
      expect(spawned.childProcess).toBe(fakeProcess)
      expect(spawnMock).toHaveBeenCalledWith(
        '/opt/bin/agy',
        ['--output-format', 'stream-json', '--model', 'model-x', '--no-color', '-p', 'Run task'],
        expect.objectContaining({
          cwd: '/workspace/demo',
          env: expect.objectContaining({ CUSTOM_ENV: '1' }),
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
    })

    it('formats exit errors preferring stderr over stdout and handles null exit codes via ErrorCenter', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const manager = new AiCliProcess(new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR))

      const errorWithStderr = manager.createExitError(2, '  Permission denied  ', 'stdout fallback')
      expect(errorWithStderr.message).toBe('Antigravity CLI exited with code 2: Permission denied')

      const errorWithStdout = manager.createExitError(null, '   ', '  CLI crashed  ')
      expect(errorWithStdout.message).toBe('Antigravity CLI exited with code unknown: CLI crashed')

      const errorEmpty = manager.createExitError(1, '', '')
      expect(errorEmpty.message).toBe('Antigravity CLI exited with code 1')
      expect(errorSpy).toHaveBeenCalledTimes(3)
    })
  })

  describe('AbortSignal, timeoutMs timers, mutual exclusion, and resource cleanup', () => {
    it('terminates child process on timeoutMs expiration using fake timers and clears timer on cleanup()', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeChildProcess()
      spawnMock.mockReturnValue(fakeProcess)

      const config = new AiCliConfig(AI_ANTIGRAVITY_CLI_DESCRIPTOR, { antigravity: { timeoutMs: 500 } })
      const manager = new AiCliProcess(config)
      await manager.ensureSpawn()

      const onCancel = vi.fn()
      const spawned = manager.spawn('json', '', 'Prompt', undefined, onCancel)

      vi.advanceTimersByTime(500)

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

      vi.advanceTimersByTime(1000)
      expect(secondProcess.kill).not.toHaveBeenCalled()
      expect(secondCancel).not.toHaveBeenCalled()
      expect(spawned.childProcess).toBe(fakeProcess)
    })

    it('handles pre-aborted AbortSignal without scheduling dangling timeout timer and prevents double kill', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeChildProcess()
      spawnMock.mockReturnValue(fakeProcess)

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
      const onTimeoutCancel = vi.fn()

      manager.spawn('json', '', 'Timeout first', lateAbortController.signal, onTimeoutCancel)
      vi.advanceTimersByTime(300)
      lateAbortController.abort(new Error('Late abort'))

      expect(onTimeoutCancel).toHaveBeenCalledTimes(1)
      expect(timeoutProcess.kill).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledTimes(2)
      expect(errorSpy).toHaveBeenLastCalledWith(expect.objectContaining({ code: 'timeout' }))
    })
  })
})
