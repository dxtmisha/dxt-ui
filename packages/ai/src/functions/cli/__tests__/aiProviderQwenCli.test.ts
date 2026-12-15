import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { generateText, streamText } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiProviders } from '../../../classes/Ai/AiProviders'
import { aiProviderQwenCli } from '../aiProviderQwenCli'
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

describe('aiProviderQwenCli', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path, streaming, & AiProviders integration)', () => {
    it('generates text via qwen --output-format json and parses envelope metadata and usage', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', Buffer.from(JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          session_id: 'qwen-sess-1',
          result: 'Hello from Qwen Code CLI',
          usage: {
            input_tokens: 30,
            cache_read_input_tokens: 10,
            cache_creation_input_tokens: 4,
            output_tokens: 12
          }
        })))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderQwenCli({
        options: {
          providerOptions: {
            qwenCli: {
              command: '/custom/qwen',
              cwd: '/tmp/workspace',
              args: ['--approval-mode', 'plan'],
              env: { CUSTOM_FLAG: '1' }
            }
          }
        }
      })

      expectTypeOf(aiProviderQwenCli).toMatchTypeOf<AiProviderWrapper>()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

      const model = factory('qwen3-coder-plus')
      const result = await generateText({
        model,
        system: 'Be concise.',
        prompt: 'Hi'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        '/custom/qwen',
        [
          '--output-format',
          'json',
          '--model',
          'qwen3-coder-plus',
          '--approval-mode',
          'plan',
          '-p',
          'System:\nBe concise.\n\nUser:\nHi'
        ],
        expect.objectContaining({
          cwd: '/tmp/workspace',
          stdio: ['ignore', 'pipe', 'pipe'],
          env: expect.objectContaining({ CUSTOM_FLAG: '1' })
        })
      )
      expect(result.text).toBe('Hello from Qwen Code CLI')
      expect(result.usage.inputTokens).toBe(44)
      expect(result.usage.inputTokenDetails.noCacheTokens).toBe(30)
      expect(result.usage.inputTokenDetails.cacheReadTokens).toBe(10)
      expect(result.usage.inputTokenDetails.cacheWriteTokens).toBe(4)
      expect(result.usage.outputTokens).toBe(12)
      expect(result.response.id).toBe('qwen-sess-1')
    })

    it('resolves result envelope from a JSON array of event objects', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', Buffer.from(JSON.stringify([
          { type: 'system', subtype: 'init', session_id: 'qwen-arr-1' },
          {
            type: 'result',
            subtype: 'success',
            is_error: false,
            session_id: 'qwen-arr-1',
            result: 'Resolved from event array'
          }
        ])))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderQwenCli()
      const result = await generateText({
        model: factory('qwen3-coder-plus'),
        prompt: 'Array envelope test'
      })

      expect(result.text).toBe('Resolved from event array')
      expect(result.response.id).toBe('qwen-arr-1')
    })

    it('streams NDJSON text deltas and usage from qwen --output-format stream-json --include-partial-messages', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'system', subtype: 'init', session_id: 'qwen-stream-1' })}\n`
        )
        const firstDeltaLine = `${JSON.stringify({
          type: 'stream_event',
          event: { type: 'content_block_delta', delta: { type: 'text_delta', text: 'Hello ' } }
        })}\n`
        fakeProcess.stdout.emit('data', firstDeltaLine.slice(0, 20))
        fakeProcess.stdout.emit('data', firstDeltaLine.slice(20))
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'stream_event',
            event: { type: 'content_block_delta', delta: { type: 'text_delta', text: 'Qwen!' } }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'result',
            subtype: 'success',
            is_error: false,
            session_id: 'qwen-stream-1',
            result: 'Hello Qwen!',
            usage: { input_tokens: 18, output_tokens: 9, cache_read_input_tokens: 6 }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderQwenCli()
      const model = factory('qwen3-coder-flash')
      const streamResult = streamText({
        model,
        prompt: 'Greet'
      })

      const chunks: string[] = []
      for await (const chunk of streamResult.textStream) {
        chunks.push(chunk)
      }

      expect(spawnMock).toHaveBeenCalledWith(
        'qwen',
        [
          '--output-format',
          'stream-json',
          '--include-partial-messages',
          '--model',
          'qwen3-coder-flash',
          '-p',
          'Greet'
        ],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(chunks).toEqual(['Hello ', 'Qwen!'])
      expect(await streamResult.text).toBe('Hello Qwen!')
      const usage = await streamResult.usage
      expect(usage.inputTokens).toBe(24)
      expect(usage.inputTokenDetails.noCacheTokens).toBe(18)
      expect(usage.inputTokenDetails.cacheReadTokens).toBe(6)
      expect(usage.outputTokens).toBe(9)
    })

    it('emits result text in stream mode when no prior delta events were received', async () => {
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

      const factory = await aiProviderQwenCli()
      const model = factory('')
      const streamResult = streamText({
        model,
        prompt: 'Ping'
      })

      expect(await streamResult.text).toBe('Pong')
    })

    it('registers cleanly in AiProviders and resolves a cached provider factory', async () => {
      AiProviders.add('qwen-cli', aiProviderQwenCli)

      const config: AiConfigOptions = {
        provider: 'qwen-cli',
        options: {
          providerOptions: {
            qwenCli: {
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
        model: factory('qwen3-coder-plus'),
        prompt: 'Ping'
      })

      expect(result.text).toBe('Resolved via AiProviders')
      expect(spawnMock).toHaveBeenCalledWith(
        'qwen',
        ['--output-format', 'json', '--model', 'qwen3-coder-plus', '-p', 'Ping'],
        expect.objectContaining({ cwd: '/repo/root' })
      )
    })

    it('isolates configuration between separate aiProviderQwenCli invocations', async () => {
      const factoryA = await aiProviderQwenCli({
        options: {
          providerOptions: {
            qwenCli: {
              command: '/opt/qwen-a',
              cwd: '/workspace/a'
            }
          }
        }
      })
      const factoryB = await aiProviderQwenCli({
        options: {
          providerOptions: {
            qwenCli: {
              command: '/opt/qwen-b',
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
        generateText({ model: factoryA('qwen3-coder-plus'), prompt: 'From A' }),
        generateText({ model: factoryB('qwen3-coder-flash'), prompt: 'From B' })
      ])

      expect(resultA.text).toBe('A')
      expect(resultB.text).toBe('B')
      expect(spawnMock).toHaveBeenNthCalledWith(
        1,
        '/opt/qwen-a',
        ['--output-format', 'json', '--model', 'qwen3-coder-plus', '-p', 'From A'],
        expect.objectContaining({ cwd: '/workspace/a' })
      )
      expect(spawnMock).toHaveBeenNthCalledWith(
        2,
        '/opt/qwen-b',
        ['--output-format', 'json', '--model', 'qwen3-coder-flash', '-p', 'From B'],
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

      const factory = await aiProviderQwenCli()
      const model = factory('   ')
      const result = await generateText({
        model,
        prompt: 'Hello'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'qwen',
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
              qwenCli: {
                command: '   ',
                cwd: ' \t\n ',
                timeoutMs: 0
              }
            }
          }
        }
      }
    ])('handles $label safely using default qwen command', async ({ input }) => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'OK'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderQwenCli(input)
      const result = await generateText({
        model: factory(''),
        prompt: 'Ping'
      })

      expect(result.text).toBe('OK')
      expect(spawnMock).toHaveBeenCalledWith(
        'qwen',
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
      const args = ['--approval-mode', 'plan']
      const env = { CUSTOM_FLAG: '1' }
      const options: AiConfigOptions = {
        options: {
          providerOptions: {
            qwenCli: {
              command: '/custom/qwen',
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

      const factory = await aiProviderQwenCli(options)
      await generateText({
        model: factory('qwen3-coder-plus'),
        prompt: 'Verify immutability'
      })

      expect(args).toEqual(argsSnapshot)
      expect(env).toEqual(envSnapshot)
    })

    it('filters prototype pollution keys from qwenCli env configuration', async () => {
      const maliciousEnv = JSON.parse('{"__proto__":{"POLLUTED":"yes"},"constructor":"bad","prototype":"bad","SAFE_KEY":"safe"}') as Record<string, string>

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          is_error: false,
          result: 'Safe'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderQwenCli({
        options: {
          providerOptions: {
            qwenCli: {
              env: maliciousEnv
            }
          }
        }
      })
      await generateText({
        model: factory('qwen3-coder-plus'),
        prompt: 'Security check'
      })

      const spawnOptions = spawnMock.mock.calls[0]?.[2] as { env?: Record<string, string | undefined> }
      expect(spawnOptions.env?.SAFE_KEY).toBe('safe')
      expect(({} as Record<string, unknown>).POLLUTED).toBeUndefined()
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'prototype')).toBe(false)
    })

    it('rejects with stderr details when qwen exits with non-zero status', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stderr.emit('data', Buffer.from('Authentication required'))
        fakeProcess.emit('close', 1)
      })

      const factory = await aiProviderQwenCli()
      const model = factory('qwen3-coder-plus')

      await expect(
        generateText({
          model,
          prompt: 'Fail please'
        })
      ).rejects.toThrow('Qwen Code CLI exited with code 1: Authentication required')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'qwen-cli',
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

      const factory = await aiProviderQwenCli()
      const model = factory('qwen3-coder-plus')
      const streamResult = streamText({
        model,
        prompt: 'Fail in stream'
      })

      await expect(streamResult.text).rejects.toThrow('Qwen Code CLI returned error "error_during_execution": Rate limit exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'qwen-cli',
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

      const factory = await aiProviderQwenCli()
      const result = await generateText({
        model: factory('qwen3-coder-plus'),
        prompt: 'Переведи: Học tiếng Việt 🚀'
      })

      expect(result.text).toBe(unicodeText)
      expect(spawnMock).toHaveBeenCalledWith(
        'qwen',
        ['--output-format', 'json', '--model', 'qwen3-coder-plus', '-p', 'Переведи: Học tiếng Việt 🚀'],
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

      const factory = await aiProviderQwenCli()
      const model = factory('qwen3-coder-plus')

      await expect(
        generateText({
          model,
          prompt: 'Long running task',
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Cancelled by caller')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'qwen-cli',
        code: 'aborted'
      }))
    })

    it('terminates the spawned process and reports timeout when qwenCli.timeoutMs expires', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => fakeProcess)

      const factory = await aiProviderQwenCli({
        options: {
          providerOptions: {
            qwenCli: {
              timeoutMs: 5000
            }
          }
        }
      })

      const pendingRequest = generateText({
        model: factory('qwen3-coder-plus'),
        prompt: 'Hanging prompt'
      })
      const rejectionAssertion = expect(pendingRequest).rejects.toThrow('Qwen Code CLI timed out after 5000ms')

      await vi.advanceTimersByTimeAsync(5000)
      await rejectionAssertion

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'qwen-cli',
        code: 'timeout'
      }))
    })
  })
})
