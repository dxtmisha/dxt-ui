import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { generateText, streamText } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiSingle } from '../../../classes/AiSingle'
import { AiProviders } from '../../../classes/Ai/AiProviders'
import { aiProviderOpenCodeCli } from '../aiProviderOpenCodeCli'
import type { AiConfigOptions, AiProviderFactory } from '../../../types/aiTypes'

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

function mockSpawn(onSpawn?: (fakeProcess: FakeChildProcess) => void): FakeChildProcess {
  const fakeProcess = createFakeProcess()

  spawnMock.mockImplementationOnce(() => {
    if (onSpawn) {
      queueMicrotask(() => {
        onSpawn(fakeProcess)
      })
    }

    return fakeProcess
  })

  return fakeProcess
}

describe('aiProviderOpenCodeCli', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (NDJSON generation, streaming & AiProviders integration)', () => {
    it('generates text via opencode run --format json and parses NDJSON session metadata and token usage', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', Buffer.from([
          JSON.stringify({ type: 'step_start', sessionID: 'ses_123' }),
          JSON.stringify({
            type: 'text',
            sessionID: 'ses_123',
            part: {
              type: 'text',
              text: 'Hello from OpenCode CLI'
            }
          }),
          JSON.stringify({
            type: 'step_finish',
            sessionID: 'ses_123',
            part: {
              reason: 'stop',
              tokens: {
                input: 20,
                output: 10,
                reasoning: 4,
                cache: {
                  read: 5,
                  write: 3
                }
              }
            }
          })
        ].join('\n')))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderOpenCodeCli({
        options: {
          providerOptions: {
            openCodeCli: {
              command: '/custom/opencode',
              cwd: '/workspace/project',
              args: ['--agent', 'plan'],
              env: { CUSTOM_FLAG: '1' }
            }
          }
        }
      })

      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

      const model = factory('openai/gpt-4o-mini')
      const result = await generateText({
        model,
        system: 'Be concise.',
        prompt: 'Hi'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        '/custom/opencode',
        [
          'run',
          '--format',
          'json',
          '--model',
          'openai/gpt-4o-mini',
          '--agent',
          'plan',
          '--',
          'System:\nBe concise.\n\nUser:\nHi'
        ],
        expect.objectContaining({
          cwd: '/workspace/project',
          stdio: ['ignore', 'pipe', 'pipe'],
          env: expect.objectContaining({ CUSTOM_FLAG: '1' })
        })
      )
      expect(result.text).toBe('Hello from OpenCode CLI')
      expect(result.usage.inputTokens).toBe(28)
      expect(result.usage.inputTokenDetails.noCacheTokens).toBe(20)
      expect(result.usage.inputTokenDetails.cacheReadTokens).toBe(5)
      expect(result.usage.inputTokenDetails.cacheWriteTokens).toBe(3)
      expect(result.usage.outputTokens).toBe(14)
      expect(result.usage.outputTokenDetails.textTokens).toBe(10)
      expect(result.usage.outputTokenDetails.reasoningTokens).toBe(4)
      expect(result.response.id).toBe('ses_123')
    })

    it('streams text parts across split chunks and ignores intermediate tool-calls step_finish events', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'step_start', sessionID: 'ses_stream' })}\n`
        )
        const firstTextLine = `${JSON.stringify({
          type: 'text',
          part: { type: 'text', text: 'Hello ' }
        })}\n`
        fakeProcess.stdout.emit('data', firstTextLine.slice(0, 18))
        fakeProcess.stdout.emit('data', firstTextLine.slice(18))
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'step_finish',
            part: { reason: 'tool-calls' }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'text',
            part: { type: 'text', text: 'OpenCode!' }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'step_finish',
            part: {
              reason: 'stop',
              tokens: { input: 20, output: 10, cache: { read: 5 } }
            }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderOpenCodeCli()
      const model = factory('anthropic/claude-sonnet-4-5')
      const streamResult = streamText({
        model,
        prompt: 'Greet'
      })

      const chunks: string[] = []
      for await (const chunk of streamResult.textStream) {
        chunks.push(chunk)
      }

      expect(spawnMock).toHaveBeenCalledWith(
        'opencode',
        ['run', '--format', 'json', '--model', 'anthropic/claude-sonnet-4-5', '--', 'Greet'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(chunks).toEqual(['Hello ', 'OpenCode!'])
      expect(await streamResult.text).toBe('Hello OpenCode!')
      expect((await streamResult.usage).inputTokens).toBe(25)
      expect((await streamResult.usage).outputTokens).toBe(10)
    })

    it('integrates cleanly with AiProviders registry and Ai client', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', [
          JSON.stringify({ type: 'step_start', sessionID: 'ses_ai_1' }),
          JSON.stringify({
            type: 'text',
            part: { type: 'text', text: 'Integrated OpenCode response' }
          }),
          JSON.stringify({
            type: 'step_finish',
            part: { reason: 'stop' }
          })
        ].join('\n'))
        fakeProcess.emit('close', 0)
      })

      AiProviders.add('opencode-cli', aiProviderOpenCodeCli)

      const ai = new AiSingle({
        provider: 'opencode-cli',
        model: 'anthropic/claude-sonnet-4-5',
        logger: false,
        options: {
          providerOptions: {
            openCodeCli: {
              cwd: '/workspace/monorepo'
            }
          }
        }
      })

      const reply = await ai.generate('Summarize workspace', false)

      expect(reply).toBe('Integrated OpenCode response')
      expect(spawnMock).toHaveBeenCalledWith(
        'opencode',
        ['run', '--format', 'json', '--model', 'anthropic/claude-sonnet-4-5', '--', 'Summarize workspace'],
        expect.objectContaining({
          cwd: '/workspace/monorepo',
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
    })
  })

  describe('Boundary values, omitted options, timeout, and CLI flag safety', () => {
    it('omits --model for empty or whitespace modelId and falls back to plain text stdout', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', 'Plain text answer\n')
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderOpenCodeCli()
      const model = factory('   ')
      const result = await generateText({
        model,
        prompt: 'Hello'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'opencode',
        ['run', '--format', 'json', '--', 'Hello'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(result.text).toBe('Plain text answer')
      expect(typeof model === 'object' ? model.modelId : undefined).toBe('default')
    })

    it('handles empty options objects and avoids duplicating -- when already present in args', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', 'Empty config ok')
        fakeProcess.emit('close', 0)
      })

      const factoryFromEmpty = await aiProviderOpenCodeCli({})
      const resultFromEmpty = await generateText({
        model: factoryFromEmpty(''),
        prompt: '--help explain flags'
      })

      expect(resultFromEmpty.text).toBe('Empty config ok')
      expect(spawnMock).toHaveBeenNthCalledWith(
        1,
        'opencode',
        ['run', '--format', 'json', '--', '--help explain flags'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', 'Explicit separator ok')
        fakeProcess.emit('close', 0)
      })

      const factoryWithSeparator = await aiProviderOpenCodeCli({
        options: {
          providerOptions: {
            openCodeCli: {
              args: ['--agent', 'plan', '--']
            }
          }
        }
      })
      const resultWithSeparator = await generateText({
        model: factoryWithSeparator('openai/gpt-4o-mini'),
        prompt: '-v check'
      })

      expect(resultWithSeparator.text).toBe('Explicit separator ok')
      expect(spawnMock).toHaveBeenNthCalledWith(
        2,
        'opencode',
        ['run', '--format', 'json', '--model', 'openai/gpt-4o-mini', '--agent', 'plan', '--', '-v check'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
    })

    it('terminates the process and reports timeout via ErrorCenter when timeoutMs elapses', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = mockSpawn()

      const factory = await aiProviderOpenCodeCli({
        options: {
          providerOptions: {
            openCodeCli: {
              timeoutMs: 500
            }
          }
        }
      })

      const model = factory('openai/gpt-4o-mini')
      const pending = generateText({
        model,
        prompt: 'Slow operation'
      })
      const assertion = expect(pending).rejects.toThrow('OpenCode CLI timed out after 500ms')

      await vi.advanceTimersByTimeAsync(500)
      await assertion

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'opencode-cli',
        code: 'timeout'
      }))
    })
  })

  describe('Error handling, abort lifecycle, and ErrorCenter routing', () => {
    it('rejects with stderr details when opencode exits with non-zero status', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stderr.emit('data', Buffer.from('Provider credentials missing'))
        fakeProcess.emit('close', 1)
      })

      const factory = await aiProviderOpenCodeCli()
      const model = factory('openai/gpt-4o-mini')

      await expect(
        generateText({
          model,
          prompt: 'Fail please'
        })
      ).rejects.toThrow('OpenCode CLI exited with code 1: Provider credentials missing')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'opencode-cli',
        code: 'exit'
      }))
    })

    it('kills the spawned process when abortSignal is triggered mid-execution', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const abortController = new AbortController()
      const fakeProcess = mockSpawn(() => {
        abortController.abort(new Error('Cancelled by caller'))
      })

      const factory = await aiProviderOpenCodeCli()
      const model = factory('openai/gpt-4o-mini')

      await expect(
        generateText({
          model,
          prompt: 'Long running task',
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Cancelled by caller')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'opencode-cli',
        code: 'aborted'
      }))
    })

    it('rejects immediately without spawning a process when abortSignal is pre-aborted', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const abortController = new AbortController()
      abortController.abort(new Error('Already aborted'))

      const factory = await aiProviderOpenCodeCli()
      const model = factory('openai/gpt-4o-mini')

      await expect(
        generateText({
          model,
          prompt: 'Should not run',
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Already aborted')

      expect(spawnMock).not.toHaveBeenCalled()
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'opencode-cli',
        code: 'aborted'
      }))
    })

    it('fails generation when a top-level NDJSON error event occurs without emitted text', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'error',
            error: {
              name: 'APIError',
              data: { message: 'Model quota exceeded' }
            }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderOpenCodeCli()
      const model = factory('openai/gpt-4o-mini')

      await expect(
        generateText({
          model,
          prompt: 'Trigger error event'
        })
      ).rejects.toThrow('OpenCode CLI returned error: Model quota exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'opencode-cli',
        code: 'status'
      }))
    })

    it('fails the stream when an NDJSON error event occurs without emitted text', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'error',
            error: 'Rate limit exceeded'
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderOpenCodeCli()
      const model = factory('anthropic/claude-sonnet-4-5')
      const streamResult = streamText({
        model,
        prompt: 'Fail in stream'
      })

      await expect(streamResult.text).rejects.toThrow('OpenCode CLI returned error: Rate limit exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'opencode-cli',
        code: 'status'
      }))
    })
  })

  describe('Immutability, security boundaries, and instance isolation', () => {
    it('does not mutate caller options and filters prototype-pollution keys from env', async () => {
      const callerArgs = ['--agent', 'plan']
      const callerEnv = JSON.parse('{"SAFE_VAR":"ok","__proto__":"polluted","constructor":"bad","prototype":"bad"}')
      const callerOptions: AiConfigOptions = {
        options: {
          providerOptions: {
            openCodeCli: {
              command: '/usr/bin/opencode',
              args: callerArgs,
              env: callerEnv
            }
          }
        }
      }

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', 'Secure')
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderOpenCodeCli(callerOptions)
      await generateText({
        model: factory('openai/gpt-4o-mini'),
        prompt: 'Audit'
      })

      expect(callerArgs).toEqual(['--agent', 'plan'])
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()

      const spawnOptions = spawnMock.mock.calls[0]?.[2] as { env?: Record<string, string> }
      expect(spawnOptions.env?.SAFE_VAR).toBe('ok')
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, '__proto__')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'prototype')).toBe(false)
    })

    it('isolates configuration across independent factory instances', async () => {
      const firstFactory = await aiProviderOpenCodeCli({
        options: {
          providerOptions: {
            openCodeCli: {
              command: '/opt/opencode-alpha',
              cwd: '/workspace/alpha'
            }
          }
        }
      })
      const secondFactory = await aiProviderOpenCodeCli({
        options: {
          providerOptions: {
            openCodeCli: {
              command: '/opt/opencode-beta',
              cwd: '/workspace/beta'
            }
          }
        }
      })

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', 'Alpha reply')
        fakeProcess.emit('close', 0)
      })
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', 'Beta reply')
        fakeProcess.emit('close', 0)
      })

      const firstResult = await generateText({
        model: firstFactory('openai/gpt-4o-mini'),
        prompt: 'First'
      })
      const secondResult = await generateText({
        model: secondFactory('anthropic/claude-sonnet-4-5'),
        prompt: 'Second'
      })

      expect(firstResult.text).toBe('Alpha reply')
      expect(secondResult.text).toBe('Beta reply')
      expect(spawnMock).toHaveBeenNthCalledWith(
        1,
        '/opt/opencode-alpha',
        ['run', '--format', 'json', '--model', 'openai/gpt-4o-mini', '--', 'First'],
        expect.objectContaining({ cwd: '/workspace/alpha' })
      )
      expect(spawnMock).toHaveBeenNthCalledWith(
        2,
        '/opt/opencode-beta',
        ['run', '--format', 'json', '--model', 'anthropic/claude-sonnet-4-5', '--', 'Second'],
        expect.objectContaining({ cwd: '/workspace/beta' })
      )
    })
  })

  describe('Multilingual and Unicode handling', () => {
    it('preserves Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji in prompts and NDJSON replies', async () => {
      const multilingualText = 'Привет, tiếng Việt, 你好 🚀 👨‍👩‍👧‍👦'

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', Buffer.from([
          JSON.stringify({
            type: 'text',
            part: { type: 'text', text: multilingualText }
          }),
          JSON.stringify({
            type: 'step_finish',
            part: { reason: 'stop' }
          })
        ].join('\n')))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderOpenCodeCli()
      const result = await generateText({
        model: factory('openai/gpt-4o-mini'),
        prompt: multilingualText
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'opencode',
        ['run', '--format', 'json', '--model', 'openai/gpt-4o-mini', '--', multilingualText],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(result.text).toBe(multilingualText)
    })
  })
})
