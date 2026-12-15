import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { generateText, streamText } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiProviders } from '../../../classes/Ai/AiProviders'
import { aiProviderCursorCli } from '../aiProviderCursorCli'
import type { AiConfigOptions, AiProviderFactory, AiProviderWrapper } from '../../../types/aiTypes'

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
  const processEmitter = new EventEmitter() as FakeChildProcess
  processEmitter.stdout = new EventEmitter()
  processEmitter.stderr = new EventEmitter()
  processEmitter.killed = false
  processEmitter.exitCode = null
  processEmitter.signalCode = null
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

describe('aiProviderCursorCli', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path, streaming, & AiProviders integration)', () => {
    it('generates text via agent --output-format json and parses envelope metadata and usage', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', Buffer.from(JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          session_id: 'cursor-sess-1',
          result: 'Hello from Cursor Agent CLI',
          usage: {
            input_tokens: 30,
            cache_read_input_tokens: 10,
            cache_creation_input_tokens: 4,
            output_tokens: 12
          }
        })))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCursorCli({
        options: {
          providerOptions: {
            cursorCli: {
              command: '/custom/agent',
              cwd: '/tmp/workspace',
              args: ['--mode', 'ask'],
              env: { CUSTOM_FLAG: '1' }
            }
          }
        }
      })

      expectTypeOf(aiProviderCursorCli).toMatchTypeOf<AiProviderWrapper>()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

      const model = factory('gpt-5')
      const result = await generateText({
        model,
        system: 'Be concise.',
        prompt: 'Hi'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        '/custom/agent',
        [
          '--output-format',
          'json',
          '--model',
          'gpt-5',
          '--mode',
          'ask',
          '-p',
          'System:\nBe concise.\n\nUser:\nHi'
        ],
        expect.objectContaining({
          cwd: '/tmp/workspace',
          stdio: ['ignore', 'pipe', 'pipe'],
          env: expect.objectContaining({ CUSTOM_FLAG: '1' })
        })
      )
      expect(result.text).toBe('Hello from Cursor Agent CLI')
      expect(result.usage.inputTokens).toBe(44)
      expect(result.usage.inputTokenDetails.noCacheTokens).toBe(30)
      expect(result.usage.inputTokenDetails.cacheReadTokens).toBe(10)
      expect(result.usage.inputTokenDetails.cacheWriteTokens).toBe(4)
      expect(result.usage.outputTokens).toBe(12)
      expect(result.response.id).toBe('cursor-sess-1')
    })

    it('streams NDJSON assistant deltas and usage from agent --output-format stream-json --stream-partial-output', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'system', subtype: 'init', session_id: 'cursor-stream-1' })}\n`
        )
        const firstDeltaLine = `${JSON.stringify({
          type: 'assistant',
          message: { role: 'assistant', content: [{ type: 'text', text: 'Hello ' }] }
        })}\n`
        fakeProcess.stdout.emit('data', firstDeltaLine.slice(0, 18))
        fakeProcess.stdout.emit('data', firstDeltaLine.slice(18))
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'assistant',
            message: { role: 'assistant', content: [{ type: 'text', text: 'Cursor!' }] }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'result',
            subtype: 'success',
            is_error: false,
            session_id: 'cursor-stream-1',
            result: 'Hello Cursor!',
            usage: { input_tokens: 18, output_tokens: 9, cache_read_input_tokens: 6 }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCursorCli()
      const model = factory('claude-4-sonnet')
      const streamResult = streamText({
        model,
        prompt: 'Greet'
      })

      const chunks: string[] = []
      for await (const chunk of streamResult.textStream) {
        chunks.push(chunk)
      }

      expect(spawnMock).toHaveBeenCalledWith(
        'agent',
        [
          '--output-format',
          'stream-json',
          '--stream-partial-output',
          '--model',
          'claude-4-sonnet',
          '-p',
          'Greet'
        ],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(chunks).toEqual(['Hello ', 'Cursor!'])
      expect(await streamResult.text).toBe('Hello Cursor!')
      const usage = await streamResult.usage
      expect(usage.inputTokens).toBe(24)
      expect(usage.inputTokenDetails.noCacheTokens).toBe(18)
      expect(usage.inputTokenDetails.cacheReadTokens).toBe(6)
      expect(usage.outputTokens).toBe(9)
    })

    it('emits result text in stream mode when no prior assistant or delta events were received', async () => {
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

      const factory = await aiProviderCursorCli()
      const model = factory('')
      const streamResult = streamText({
        model,
        prompt: 'Ping'
      })

      expect(await streamResult.text).toBe('Pong')
    })

    it('registers cleanly in AiProviders and resolves a cached provider factory', async () => {
      AiProviders.add('cursor-cli', aiProviderCursorCli)

      const config: AiConfigOptions = {
        provider: 'cursor-cli',
        options: {
          providerOptions: {
            cursorCli: {
              cwd: '/repo/root'
            }
          }
        }
      }

      const resolvedFirst = await AiProviders.resolve(config)
      const resolvedSecond = await AiProviders.resolve(config)

      expect(typeof resolvedFirst).toBe('function')
      expect(resolvedSecond).toBe(resolvedFirst)

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'Resolved via AiProviders'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = resolvedFirst as AiProviderFactory
      const result = await generateText({
        model: factory('gpt-5'),
        prompt: 'Ping'
      })

      expect(result.text).toBe('Resolved via AiProviders')
      expect(spawnMock).toHaveBeenCalledWith(
        'agent',
        ['--output-format', 'json', '--model', 'gpt-5', '-p', 'Ping'],
        expect.objectContaining({ cwd: '/repo/root' })
      )
    })

    it('isolates configuration between separate aiProviderCursorCli invocations', async () => {
      const factoryA = await aiProviderCursorCli({
        options: {
          providerOptions: {
            cursorCli: {
              command: '/opt/agent-a',
              cwd: '/workspace/a'
            }
          }
        }
      })
      const factoryB = await aiProviderCursorCli({
        options: {
          providerOptions: {
            cursorCli: {
              command: '/opt/agent-b',
              cwd: '/workspace/b'
            }
          }
        }
      })

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({ type: 'result', is_error: false, result: 'A' }))
        fakeProcess.emit('close', 0)
      })
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({ type: 'result', is_error: false, result: 'B' }))
        fakeProcess.emit('close', 0)
      })

      const [resultA, resultB] = await Promise.all([
        generateText({ model: factoryA('gpt-5'), prompt: 'From A' }),
        generateText({ model: factoryB('claude-4-sonnet'), prompt: 'From B' })
      ])

      expect(resultA.text).toBe('A')
      expect(resultB.text).toBe('B')
      expect(spawnMock).toHaveBeenNthCalledWith(
        1,
        '/opt/agent-a',
        ['--output-format', 'json', '--model', 'gpt-5', '-p', 'From A'],
        expect.objectContaining({ cwd: '/workspace/a' })
      )
      expect(spawnMock).toHaveBeenNthCalledWith(
        2,
        '/opt/agent-b',
        ['--output-format', 'json', '--model', 'claude-4-sonnet', '-p', 'From B'],
        expect.objectContaining({ cwd: '/workspace/b' })
      )
    })
  })

  describe('Boundary values, empty/whitespace/nullish options, and fallback behavior', () => {
    it('omits --model when model id is empty or whitespace-only and falls back to plain text stdout', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', 'Plain text answer\n')
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCursorCli()
      const model = factory('   ')
      const result = await generateText({
        model,
        prompt: 'Hello'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'agent',
        ['--output-format', 'json', '-p', 'Hello'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(result.text).toBe('Plain text answer')
    })

    it.each<{ label: string, input: AiConfigOptions | undefined }>([
      { label: 'undefined options', input: undefined },
      { label: 'empty config object', input: {} },
      { label: 'empty nested options object', input: { options: {} } },
      { label: 'empty providerOptions object', input: { options: { providerOptions: {} } } },
      {
        label: 'whitespace command/cwd and zero timeoutMs',
        input: {
          options: {
            providerOptions: {
              cursorCli: {
                command: '   ',
                cwd: ' \t\n ',
                timeoutMs: 0
              }
            }
          }
        }
      }
    ])('handles $label safely using default agent command', async ({ input }) => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'OK'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCursorCli(input)
      const result = await generateText({
        model: factory(''),
        prompt: 'Ping'
      })

      expect(result.text).toBe('OK')
      expect(spawnMock).toHaveBeenCalledWith(
        'agent',
        ['--output-format', 'json', '-p', 'Ping'],
        expect.objectContaining({
          cwd: undefined,
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
    })
  })

  describe('Immutability, security boundaries, and error routing', () => {
    it('does not mutate caller-passed options, args, or env objects', async () => {
      const args = ['--mode', 'ask']
      const env = { CUSTOM_FLAG: '1' }
      const options: AiConfigOptions = {
        options: {
          providerOptions: {
            cursorCli: {
              command: '/custom/agent',
              cwd: '/workspace/immutable',
              args,
              env
            }
          }
        }
      }
      const argsSnapshot = [...args]
      const envSnapshot = { ...env }

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          is_error: false,
          result: 'Immutable check passed'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCursorCli(options)
      await generateText({
        model: factory('gpt-5'),
        prompt: 'Verify immutability'
      })

      expect(args).toEqual(argsSnapshot)
      expect(env).toEqual(envSnapshot)
    })

    it('filters prototype pollution keys from cursorCli env configuration', async () => {
      const maliciousEnv = JSON.parse('{"__proto__":{"POLLUTED":"yes"},"constructor":"bad","prototype":"bad","SAFE_KEY":"safe"}') as Record<string, string>

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          is_error: false,
          result: 'Safe'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCursorCli({
        options: {
          providerOptions: {
            cursorCli: {
              env: maliciousEnv
            }
          }
        }
      })
      await generateText({
        model: factory('gpt-5'),
        prompt: 'Security check'
      })

      const spawnOptions = spawnMock.mock.calls[0]?.[2] as { env?: Record<string, string | undefined> }
      expect(spawnOptions.env?.SAFE_KEY).toBe('safe')
      expect(({} as Record<string, unknown>).POLLUTED).toBeUndefined()
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'prototype')).toBe(false)
    })

    it('rejects with stderr details when agent exits with non-zero status', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stderr.emit('data', Buffer.from('Authentication required'))
        fakeProcess.emit('close', 1)
      })

      const factory = await aiProviderCursorCli()
      const model = factory('gpt-5')

      await expect(
        generateText({
          model,
          prompt: 'Fail please'
        })
      ).rejects.toThrow('Cursor Agent CLI exited with code 1: Authentication required')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'cursor-cli',
        code: 'exit'
      }))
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

      const factory = await aiProviderCursorCli()
      const model = factory('gpt-5')
      const streamResult = streamText({
        model,
        prompt: 'Fail in stream'
      })

      await expect(streamResult.text).rejects.toThrow('Cursor Agent CLI returned error "error_during_execution": Rate limit exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'cursor-cli',
        code: 'status'
      }))
    })
  })

  describe('Multilingual and Unicode handling', () => {
    it('preserves Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji across split UTF-8 chunks', async () => {
      const unicodeText = 'Привет, tiếng Việt, 你好 🚀'
      const encodedPayload = Buffer.from(JSON.stringify({
        type: 'result',
        subtype: 'success',
        is_error: false,
        result: unicodeText
      }))
      const splitIndex = encodedPayload.indexOf(Buffer.from('🚀')) + 2

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', encodedPayload.subarray(0, splitIndex))
        fakeProcess.stdout.emit('data', encodedPayload.subarray(splitIndex))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCursorCli()
      const result = await generateText({
        model: factory('gpt-5'),
        prompt: 'Переведи: Học tiếng Việt 🚀'
      })

      expect(result.text).toBe(unicodeText)
      expect(spawnMock).toHaveBeenCalledWith(
        'agent',
        ['--output-format', 'json', '--model', 'gpt-5', '-p', 'Переведи: Học tiếng Việt 🚀'],
        expect.any(Object)
      )
    })
  })

  describe('Lifecycle, cancellation, timeout, and resource cleanup', () => {
    it('kills the spawned process when abortSignal is triggered', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const abortController = new AbortController()
      const fakeProcess = mockSpawn(() => {
        abortController.abort(new Error('Cancelled by caller'))
      })

      const factory = await aiProviderCursorCli()
      const model = factory('gpt-5')

      await expect(
        generateText({
          model,
          prompt: 'Long running task',
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Cancelled by caller')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'cursor-cli',
        code: 'aborted'
      }))
    })

    it('terminates the spawned process and reports timeout when cursorCli.timeoutMs expires', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => fakeProcess)

      const factory = await aiProviderCursorCli({
        options: {
          providerOptions: {
            cursorCli: {
              timeoutMs: 5000
            }
          }
        }
      })

      const pendingRequest = generateText({
        model: factory('gpt-5'),
        prompt: 'Hanging prompt'
      })
      const rejectionAssertion = expect(pendingRequest).rejects.toThrow('Cursor Agent CLI timed out after 5000ms')

      await vi.advanceTimersByTimeAsync(5000)
      await rejectionAssertion

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'cursor-cli',
        code: 'timeout'
      }))
    })
  })
})
