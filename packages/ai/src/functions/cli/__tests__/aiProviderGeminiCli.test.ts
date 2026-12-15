import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { generateText, streamText } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiProviders } from '../../../classes/Ai/AiProviders'
import { aiProviderGeminiCli } from '../aiProviderGeminiCli'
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

describe('aiProviderGeminiCli', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path, streaming, & AiProviders integration)', () => {
    it('generates text via gemini --output-format json and parses envelope metadata and usage', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', Buffer.from(JSON.stringify({
          session_id: 'gemini-sess-1',
          response: 'Hello from Gemini CLI',
          stats: {
            tokens: {
              prompt: 40,
              candidates: 12,
              cached: 10,
              thoughts: 5
            }
          }
        })))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderGeminiCli({
        options: {
          providerOptions: {
            geminiCli: {
              command: '/custom/gemini',
              cwd: '/tmp/workspace',
              args: ['--sandbox'],
              env: { CUSTOM_FLAG: '1' }
            }
          }
        }
      })

      expectTypeOf(aiProviderGeminiCli).toMatchTypeOf<AiProviderWrapper>()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

      const model = factory('gemini-2.5-pro')
      const result = await generateText({
        model,
        system: 'Be concise.',
        prompt: 'Hi'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        '/custom/gemini',
        [
          '--output-format',
          'json',
          '--model',
          'gemini-2.5-pro',
          '--sandbox',
          '-p',
          'System:\nBe concise.\n\nUser:\nHi'
        ],
        expect.objectContaining({
          cwd: '/tmp/workspace',
          stdio: ['ignore', 'pipe', 'pipe'],
          env: expect.objectContaining({ CUSTOM_FLAG: '1' })
        })
      )
      expect(result.text).toBe('Hello from Gemini CLI')
      expect(result.usage.inputTokens).toBe(40)
      expect(result.usage.inputTokenDetails.noCacheTokens).toBe(30)
      expect(result.usage.inputTokenDetails.cacheReadTokens).toBe(10)
      expect(result.usage.outputTokens).toBe(17)
      expect(result.usage.outputTokenDetails.textTokens).toBe(12)
      expect(result.usage.outputTokenDetails.reasoningTokens).toBe(5)
      expect(result.response.id).toBe('gemini-sess-1')
    })

    it('streams NDJSON text deltas and usage from gemini --output-format stream-json', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'init', session_id: 'gemini-stream-1', model: 'gemini-2.5-flash' })}\n`
        )
        const firstDeltaLine = `${JSON.stringify({
          type: 'message',
          role: 'assistant',
          content: 'Hello ',
          delta: true
        })}\n`
        fakeProcess.stdout.emit('data', firstDeltaLine.slice(0, 20))
        fakeProcess.stdout.emit('data', firstDeltaLine.slice(20))
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'message',
            role: 'assistant',
            content: 'Gemini!',
            delta: true
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'result',
            status: 'success',
            stats: { input_tokens: 15, output_tokens: 8, cached: 5 }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderGeminiCli()
      const model = factory('gemini-2.5-flash')
      const streamResult = streamText({
        model,
        prompt: 'Greet'
      })

      const chunks: string[] = []
      for await (const chunk of streamResult.textStream) {
        chunks.push(chunk)
      }

      expect(spawnMock).toHaveBeenCalledWith(
        'gemini',
        [
          '--output-format',
          'stream-json',
          '--model',
          'gemini-2.5-flash',
          '-p',
          'Greet'
        ],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(chunks).toEqual(['Hello ', 'Gemini!'])
      expect(await streamResult.text).toBe('Hello Gemini!')
      const usage = await streamResult.usage
      expect(usage.inputTokens).toBe(15)
      expect(usage.inputTokenDetails.noCacheTokens).toBe(10)
      expect(usage.inputTokenDetails.cacheReadTokens).toBe(5)
      expect(usage.outputTokens).toBe(8)
    })

    it('emits result response text in stream mode when no prior assistant message events were received', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'result',
            status: 'success',
            response: 'Pong'
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderGeminiCli()
      const model = factory('')
      const streamResult = streamText({
        model,
        prompt: 'Ping'
      })

      expect(await streamResult.text).toBe('Pong')
    })

    it('registers cleanly in AiProviders and resolves a cached provider factory', async () => {
      AiProviders.add('gemini-cli', aiProviderGeminiCli)

      const config: AiConfigOptions = {
        provider: 'gemini-cli',
        options: {
          providerOptions: {
            geminiCli: {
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
          session_id: 'gemini-cached-1',
          response: 'Resolved via AiProviders'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = resolvedFirst as AiProviderFactory
      const result = await generateText({
        model: factory('gemini-2.5-pro'),
        prompt: 'Ping'
      })

      expect(result.text).toBe('Resolved via AiProviders')
      expect(spawnMock).toHaveBeenCalledWith(
        'gemini',
        ['--output-format', 'json', '--model', 'gemini-2.5-pro', '-p', 'Ping'],
        expect.objectContaining({ cwd: '/repo/root' })
      )
    })

    it('isolates configuration between separate aiProviderGeminiCli invocations', async () => {
      const factoryA = await aiProviderGeminiCli({
        options: {
          providerOptions: {
            geminiCli: {
              command: '/opt/gemini-a',
              cwd: '/workspace/a'
            }
          }
        }
      })
      const factoryB = await aiProviderGeminiCli({
        options: {
          providerOptions: {
            geminiCli: {
              command: '/opt/gemini-b',
              cwd: '/workspace/b'
            }
          }
        }
      })

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({ response: 'A' }))
        fakeProcess.emit('close', 0)
      })
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({ response: 'B' }))
        fakeProcess.emit('close', 0)
      })

      const [resultA, resultB] = await Promise.all([
        generateText({ model: factoryA('gemini-2.5-pro'), prompt: 'From A' }),
        generateText({ model: factoryB('gemini-2.5-flash'), prompt: 'From B' })
      ])

      expect(resultA.text).toBe('A')
      expect(resultB.text).toBe('B')
      expect(spawnMock).toHaveBeenNthCalledWith(
        1,
        '/opt/gemini-a',
        ['--output-format', 'json', '--model', 'gemini-2.5-pro', '-p', 'From A'],
        expect.objectContaining({ cwd: '/workspace/a' })
      )
      expect(spawnMock).toHaveBeenNthCalledWith(
        2,
        '/opt/gemini-b',
        ['--output-format', 'json', '--model', 'gemini-2.5-flash', '-p', 'From B'],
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

      const factory = await aiProviderGeminiCli()
      const model = factory('   ')
      const result = await generateText({
        model,
        prompt: 'Hello'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'gemini',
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
              geminiCli: {
                command: '   ',
                cwd: ' \t\n ',
                timeoutMs: 0
              }
            }
          }
        }
      }
    ])('handles $label safely using default gemini command', async ({ input }) => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          response: 'OK'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderGeminiCli(input)
      const result = await generateText({
        model: factory(''),
        prompt: 'Ping'
      })

      expect(result.text).toBe('OK')
      expect(spawnMock).toHaveBeenCalledWith(
        'gemini',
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
      const args = ['--sandbox']
      const env = { CUSTOM_FLAG: '1' }
      const options: AiConfigOptions = {
        options: {
          providerOptions: {
            geminiCli: {
              command: '/custom/gemini',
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
          response: 'Immutable check passed'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderGeminiCli(options)
      await generateText({
        model: factory('gemini-2.5-pro'),
        prompt: 'Verify immutability'
      })

      expect(args).toEqual(argsSnapshot)
      expect(env).toEqual(envSnapshot)
    })

    it('filters prototype pollution keys from geminiCli env configuration', async () => {
      const maliciousEnv = JSON.parse('{"__proto__":{"POLLUTED":"yes"},"constructor":"bad","prototype":"bad","SAFE_KEY":"safe"}') as Record<string, string>

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          response: 'Safe'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderGeminiCli({
        options: {
          providerOptions: {
            geminiCli: {
              env: maliciousEnv
            }
          }
        }
      })
      await generateText({
        model: factory('gemini-2.5-pro'),
        prompt: 'Security check'
      })

      const spawnOptions = spawnMock.mock.calls[0]?.[2] as { env?: Record<string, string | undefined> }
      expect(spawnOptions.env?.SAFE_KEY).toBe('safe')
      expect(({} as Record<string, unknown>).POLLUTED).toBeUndefined()
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'prototype')).toBe(false)
    })

    it('rejects with stderr details when gemini exits with non-zero status', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stderr.emit('data', Buffer.from('Authentication required'))
        fakeProcess.emit('close', 1)
      })

      const factory = await aiProviderGeminiCli()
      const model = factory('gemini-2.5-pro')

      await expect(
        generateText({
          model,
          prompt: 'Fail please'
        })
      ).rejects.toThrow('Gemini CLI exited with code 1: Authentication required')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'gemini-cli',
        code: 'exit'
      }))
    })

    it('rejects when JSON envelope contains an error object', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          error: {
            type: 'ApiError',
            message: 'Quota exceeded',
            code: 429
          }
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderGeminiCli()
      const model = factory('gemini-2.5-pro')

      await expect(
        generateText({
          model,
          prompt: 'Trigger JSON error'
        })
      ).rejects.toThrow('Gemini CLI returned error: Quota exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'gemini-cli',
        code: 'status'
      }))
    })

    it('fails the stream when result event returns error status', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'result',
            status: 'error',
            error: {
              message: 'Rate limit exceeded'
            }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderGeminiCli()
      const model = factory('gemini-2.5-pro')
      const streamResult = streamText({
        model,
        prompt: 'Fail in stream'
      })

      await expect(streamResult.text).rejects.toThrow('Gemini CLI returned error: Rate limit exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'gemini-cli',
        code: 'status'
      }))
    })
  })

  describe('Multilingual and Unicode handling', () => {
    it('preserves Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji across split UTF-8 chunks', async () => {
      const unicodeText = 'Привет, tiếng Việt, 你好 🚀'
      const encodedPayload = Buffer.from(JSON.stringify({
        session_id: 'gemini-unicode-1',
        response: unicodeText
      }))
      const splitIndex = encodedPayload.indexOf(Buffer.from('🚀')) + 2

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', encodedPayload.subarray(0, splitIndex))
        fakeProcess.stdout.emit('data', encodedPayload.subarray(splitIndex))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderGeminiCli()
      const result = await generateText({
        model: factory('gemini-2.5-pro'),
        prompt: 'Переведи: Học tiếng Việt 🚀'
      })

      expect(result.text).toBe(unicodeText)
      expect(spawnMock).toHaveBeenCalledWith(
        'gemini',
        ['--output-format', 'json', '--model', 'gemini-2.5-pro', '-p', 'Переведи: Học tiếng Việt 🚀'],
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

      const factory = await aiProviderGeminiCli()
      const model = factory('gemini-2.5-pro')

      await expect(
        generateText({
          model,
          prompt: 'Long running task',
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Cancelled by caller')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'gemini-cli',
        code: 'aborted'
      }))
    })

    it('terminates the spawned process and reports timeout when geminiCli.timeoutMs expires', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => fakeProcess)

      const factory = await aiProviderGeminiCli({
        options: {
          providerOptions: {
            geminiCli: {
              timeoutMs: 5000
            }
          }
        }
      })

      const pendingRequest = generateText({
        model: factory('gemini-2.5-pro'),
        prompt: 'Hanging prompt'
      })
      const rejectionAssertion = expect(pendingRequest).rejects.toThrow('Gemini CLI timed out after 5000ms')

      await vi.advanceTimersByTimeAsync(5000)
      await rejectionAssertion

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'gemini-cli',
        code: 'timeout'
      }))
    })
  })
})
