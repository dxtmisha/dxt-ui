import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AI_ANTIGRAVITY_CLI_DESCRIPTOR } from '../../../../types/aiAntigravityCliTypes'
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

describe('AiCliGenerate', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  function createGenerator(timeoutMs?: number): AiCliGenerate {
    const config = new AiAntigravityCliConfig(
      timeoutMs !== undefined ? { antigravity: { timeoutMs } } : undefined
    )
    return new AiCliGenerate(
      new AiCliPrompt(),
      new AiCliProcess(config),
      new AiAntigravityCliParser(),
      AI_ANTIGRAVITY_CLI_DESCRIPTOR
    )
  }

  describe('Standard functional requirements and multi-byte UTF-8 chunk boundary decoding', () => {
    it('decodes multi-byte UTF-8 characters split mid-character across binary Buffer chunks without corruption', async () => {
      const fakeProcess = createFakeProcess()
      const expectedText = 'Привет Мир — Học tiếng Việt (Nguyễn) — 你好 🚀🔥'
      const fullPayload = Buffer.from(JSON.stringify({
        conversation_id: 'conv-utf8',
        status: 'SUCCESS',
        response: expectedText
      }), 'utf8')

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          for (let offset = 0; offset < fullPayload.length; offset += 5) {
            fakeProcess.stdout.emit('data', fullPayload.subarray(offset, offset + 5))
          }
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      const generator = createGenerator()
      const result = await generator.execute('gemini-4-hydrogen', 'gemini-4-hydrogen', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Test UTF-8' }] }]
      })

      expect(result.content).toEqual([{ type: 'text', text: expectedText }])
      expect(result.response?.id).toBe('conv-utf8')
    })

    it('handles string stdout/stderr chunks and reports non-zero exit with stderr details', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', 'ignored stdout')
          fakeProcess.stderr.emit('data', 'Invalid CLI flag')
          fakeProcess.emit('close', 2)
        })
        return fakeProcess
      })

      const generator = createGenerator()
      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Fail' }] }]
        })
      ).rejects.toThrow('Antigravity CLI exited with code 2: Invalid CLI flag')

      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'exit'
      }))
    })
  })

  describe('Pre-abort, timeout, parser errors, and settled idempotency', () => {
    it('rejects immediately without spawning when abortSignal is already aborted', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const controller = new AbortController()
      controller.abort(new Error('Pre-aborted call'))

      const generator = createGenerator()
      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Skip' }] }],
          abortSignal: controller.signal
        })
      ).rejects.toThrow('Pre-aborted call')

      expect(spawnMock).not.toHaveBeenCalled()
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'aborted'
      }))
    })

    it('rejects and reports processError via ErrorCenter when childProcess emits error followed by close', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.emit('error', new Error('spawn agy ENOENT'))
          fakeProcess.emit('close', 1)
        })
        return fakeProcess
      })

      const generator = createGenerator()
      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Run' }] }]
        })
      ).rejects.toThrow('spawn agy ENOENT')

      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'processError'
      }))
    })

    it('rejects when parser throws a CLI status error on exit code 0', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', JSON.stringify({ status: 'ERROR', response: '' }))
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      const generator = createGenerator()
      await expect(
        generator.execute('', 'default', {
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Status error' }] }]
        })
      ).rejects.toThrow('Antigravity CLI returned status "ERROR"')

      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'antigravity-cli',
        code: 'status'
      }))
    })

    it('terminates on timeout and suppresses late stdout/stderr/error events after settlement', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()
      spawnMock.mockReturnValueOnce(fakeProcess)

      const generator = createGenerator(400)
      const promise = generator.execute('', 'default', {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Slow' }] }]
      })
      const assertion = expect(promise).rejects.toThrow('Antigravity CLI timed out after 400ms')

      await vi.advanceTimersByTimeAsync(400)
      await assertion

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')

      // Late events after settlement must not emit spurious processError telemetry
      fakeProcess.stdout.emit('data', Buffer.from('late stdout'))
      fakeProcess.stderr.emit('data', Buffer.from('late stderr'))
      fakeProcess.emit('error', new Error('late process error'))
      fakeProcess.emit('close', 1)

      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({ code: 'timeout' }))
    })
  })
})
