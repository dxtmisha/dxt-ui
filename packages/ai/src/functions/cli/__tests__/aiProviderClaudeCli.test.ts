import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { generateText, streamText } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiProviders } from '../../../classes/Ai/AiProviders'
import { aiProviderClaudeCli } from '../aiProviderClaudeCli'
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

describe('aiProviderClaudeCli', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path, streaming, & AiProviders integration)', () => {
    it('generates text via claude --output-format json and parses envelope metadata and usage', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', Buffer.from(JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          session_id: 'sess-123',
          result: 'Rebase replays commits onto a new base.',
          usage: {
            input_tokens: 42,
            cache_read_input_tokens: 15,
            cache_creation_input_tokens: 5,
            output_tokens: 9
          }
        })))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderClaudeCli({
        options: {
          providerOptions: {
            claudeCli: {
              command: '/usr/local/bin/claude',
              cwd: '/workspace/project',
              args: ['--permission-mode', 'plan'],
              env: { CUSTOM_FLAG: '1' }
            }
          }
        }
      })

      expectTypeOf(aiProviderClaudeCli).toMatchTypeOf<AiProviderWrapper>()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

      const model = factory('claude-sonnet-4-5')
      const result = await generateText({
        model,
        system: 'Be concise.',
        prompt: 'Explain rebase.'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        '/usr/local/bin/claude',
        [
          '--output-format',
          'json',
          '--model',
          'claude-sonnet-4-5',
          '--permission-mode',
          'plan',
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
      expect(result.usage.inputTokens).toBe(62)
      expect(result.usage.inputTokenDetails.noCacheTokens).toBe(42)
      expect(result.usage.inputTokenDetails.cacheReadTokens).toBe(15)
      expect(result.usage.inputTokenDetails.cacheWriteTokens).toBe(5)
      expect(result.usage.outputTokens).toBe(9)
      expect(result.response.id).toBe('sess-123')
    })

    it('streams text deltas from claude --output-format stream-json --verbose --include-partial-messages NDJSON output', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'system', subtype: 'init', session_id: 'sess-stream-1' })}\n`
        )
        const deltaLine = `${JSON.stringify({
          type: 'stream_event',
          event: {
            type: 'content_block_delta',
            delta: { type: 'text_delta', text: 'Hello ' }
          }
        })}\n`
        fakeProcess.stdout.emit('data', deltaLine.slice(0, 20))
        fakeProcess.stdout.emit('data', deltaLine.slice(20))
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'stream_event',
            event: {
              type: 'content_block_delta',
              delta: { type: 'text_delta', text: 'world!' }
            }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'result',
            subtype: 'success',
            is_error: false,
            session_id: 'sess-stream-1',
            result: 'Hello world!',
            usage: { input_tokens: 10, output_tokens: 2 }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderClaudeCli()
      const model = factory('claude-sonnet-4-5')
      const streamResult = streamText({
        model,
        prompt: 'Say ready'
      })

      const chunks: string[] = []
      for await (const chunk of streamResult.textStream) {
        chunks.push(chunk)
      }

      expect(spawnMock).toHaveBeenCalledWith(
        'claude',
        [
          '--output-format',
          'stream-json',
          '--verbose',
          '--include-partial-messages',
          '--model',
          'claude-sonnet-4-5',
          '-p',
          'Say ready'
        ],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(chunks).toEqual(['Hello ', 'world!'])
      expect(await streamResult.text).toBe('Hello world!')
    })

    it('emits result text in stream mode when no prior text_delta events were received', async () => {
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

      const factory = await aiProviderClaudeCli()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
      const model = factory('')
      const streamResult = streamText({
        model,
        prompt: 'Ping'
      })

      expect(await streamResult.text).toBe('Pong')
    })

    it('registers cleanly in AiProviders and resolves a cached provider factory', async () => {
      AiProviders.add('claude-cli', aiProviderClaudeCli)

      const config: AiConfigOptions = {
        provider: 'claude-cli',
        options: {
          providerOptions: {
            claudeCli: {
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
        model: factory('claude-sonnet-4-5'),
        prompt: 'Ping'
      })

      expect(result.text).toBe('Resolved via AiProviders')
      expect(spawnMock).toHaveBeenCalledWith(
        'claude',
        ['--output-format', 'json', '--model', 'claude-sonnet-4-5', '-p', 'Ping'],
        expect.objectContaining({ cwd: '/repo/root' })
      )
    })

    it('isolates configuration between separate aiProviderClaudeCli invocations', async () => {
      const factoryA = await aiProviderClaudeCli({
        options: {
          providerOptions: {
            claudeCli: {
              command: '/opt/claude-a',
              cwd: '/workspace/a'
            }
          }
        }
      })
      const factoryB = await aiProviderClaudeCli({
        options: {
          providerOptions: {
            claudeCli: {
              command: '/opt/claude-b',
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
        generateText({ model: factoryA('claude-sonnet-4-5'), prompt: 'From A' }),
        generateText({ model: factoryB('claude-opus-4-5'), prompt: 'From B' })
      ])

      expect(resultA.text).toBe('A')
      expect(resultB.text).toBe('B')
      expect(spawnMock).toHaveBeenNthCalledWith(
        1,
        '/opt/claude-a',
        ['--output-format', 'json', '--model', 'claude-sonnet-4-5', '-p', 'From A'],
        expect.objectContaining({ cwd: '/workspace/a' })
      )
      expect(spawnMock).toHaveBeenNthCalledWith(
        2,
        '/opt/claude-b',
        ['--output-format', 'json', '--model', 'claude-opus-4-5', '-p', 'From B'],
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

      const factory = await aiProviderClaudeCli()
      const model = factory('   ')
      const result = await generateText({
        model,
        prompt: 'Hello'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'claude',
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
              claudeCli: {
                command: '   ',
                cwd: ' \t\n ',
                timeoutMs: 0
              }
            }
          }
        }
      }
    ])('handles $label safely using default claude command', async ({ input }) => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'OK'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderClaudeCli(input)
      const result = await generateText({
        model: factory(''),
        prompt: 'Ping'
      })

      expect(result.text).toBe('OK')
      expect(spawnMock).toHaveBeenCalledWith(
        'claude',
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
      const args = ['--permission-mode', 'plan']
      const env = { CUSTOM_FLAG: '1' }
      const options: AiConfigOptions = {
        options: {
          providerOptions: {
            claudeCli: {
              command: '/usr/local/bin/claude',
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

      const factory = await aiProviderClaudeCli(options)
      await generateText({
        model: factory('claude-sonnet-4-5'),
        prompt: 'Verify immutability'
      })

      expect(args).toEqual(argsSnapshot)
      expect(env).toEqual(envSnapshot)
    })

    it('filters prototype pollution keys from claudeCli env configuration', async () => {
      const maliciousEnv = JSON.parse('{"__proto__":{"POLLUTED":"yes"},"constructor":"bad","prototype":"bad","SAFE_KEY":"safe"}') as Record<string, string>

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          is_error: false,
          result: 'Safe'
        }))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderClaudeCli({
        options: {
          providerOptions: {
            claudeCli: {
              env: maliciousEnv
            }
          }
        }
      })
      await generateText({
        model: factory('claude-sonnet-4-5'),
        prompt: 'Security check'
      })

      const spawnOptions = spawnMock.mock.calls[0]?.[2] as { env?: Record<string, string | undefined> }
      expect(spawnOptions.env?.SAFE_KEY).toBe('safe')
      expect(({} as Record<string, unknown>).POLLUTED).toBeUndefined()
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'prototype')).toBe(false)
    })

    it('rejects with stderr details when claude exits with non-zero status', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stderr.emit('data', Buffer.from('Authentication required'))
        fakeProcess.emit('close', 1)
      })

      const factory = await aiProviderClaudeCli()
      const model = factory('claude-sonnet-4-5')

      await expect(
        generateText({
          model,
          prompt: 'Fail please'
        })
      ).rejects.toThrow('Claude Code CLI exited with code 1: Authentication required')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'claude-cli',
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

      const factory = await aiProviderClaudeCli()
      const model = factory('claude-sonnet-4-5')
      const streamResult = streamText({
        model,
        prompt: 'Fail in stream'
      })

      await expect(streamResult.text).rejects.toThrow('Claude Code CLI returned error "error_during_execution": Rate limit exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'claude-cli',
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

      const factory = await aiProviderClaudeCli()
      const result = await generateText({
        model: factory('claude-sonnet-4-5'),
        prompt: 'Переведи: Học tiếng Việt 🚀'
      })

      expect(result.text).toBe(unicodeText)
      expect(spawnMock).toHaveBeenCalledWith(
        'claude',
        ['--output-format', 'json', '--model', 'claude-sonnet-4-5', '-p', 'Переведи: Học tiếng Việt 🚀'],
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

      const factory = await aiProviderClaudeCli()
      const model = factory('claude-sonnet-4-5')

      await expect(
        generateText({
          model,
          prompt: 'Long running task',
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Cancelled by caller')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'claude-cli',
        code: 'aborted'
      }))
    })

    it('terminates the spawned process and reports timeout when claudeCli.timeoutMs expires', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => fakeProcess)

      const factory = await aiProviderClaudeCli({
        options: {
          providerOptions: {
            claudeCli: {
              timeoutMs: 5000
            }
          }
        }
      })

      const pendingRequest = generateText({
        model: factory('claude-sonnet-4-5'),
        prompt: 'Hanging prompt'
      })
      const rejectionAssertion = expect(pendingRequest).rejects.toThrow('Claude Code CLI timed out after 5000ms')

      await vi.advanceTimersByTimeAsync(5000)
      await rejectionAssertion

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'claude-cli',
        code: 'timeout'
      }))
    })
  })
})
