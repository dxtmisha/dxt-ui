import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { generateText, streamText } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiSingle } from '../../../classes/AiSingle'
import { AiProviders } from '../../../classes/Ai/AiProviders'
import { aiProviderCodexCli } from '../aiProviderCodexCli'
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

describe('aiProviderCodexCli', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (NDJSON generation, streaming & AiProviders integration)', () => {
    it('generates text via codex exec --json and parses NDJSON thread metadata and usage', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', Buffer.from([
          JSON.stringify({ type: 'thread.started', thread_id: 'thread-123' }),
          JSON.stringify({ type: 'turn.started' }),
          JSON.stringify({
            type: 'item.completed',
            item: {
              id: 'item_1',
              type: 'agent_message',
              text: 'Rebase replays commits onto a new base.'
            }
          }),
          JSON.stringify({
            type: 'turn.completed',
            usage: {
              input_tokens: 42,
              cached_input_tokens: 15,
              output_tokens: 9
            }
          })
        ].join('\n')))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCodexCli({
        options: {
          providerOptions: {
            codexCli: {
              command: '/usr/local/bin/codex',
              cwd: '/workspace/project',
              args: ['--sandbox', 'read-only'],
              env: { CUSTOM_FLAG: '1' }
            }
          }
        }
      })

      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

      const model = factory('gpt-5-codex')
      const result = await generateText({
        model,
        system: 'Be concise.',
        prompt: 'Explain rebase.'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        '/usr/local/bin/codex',
        [
          'exec',
          '--json',
          '--model',
          'gpt-5-codex',
          '--sandbox',
          'read-only',
          '--',
          'System:\nBe concise.\n\nUser:\nExplain rebase.'
        ],
        expect.objectContaining({
          cwd: '/workspace/project',
          stdio: ['ignore', 'pipe', 'pipe'],
          env: expect.objectContaining({ CUSTOM_FLAG: '1' })
        })
      )
      expect(result.text).toBe('Rebase replays commits onto a new base.')
      expect(result.usage.inputTokens).toBe(42)
      expect(result.usage.inputTokenDetails.noCacheTokens).toBe(27)
      expect(result.usage.inputTokenDetails.cacheReadTokens).toBe(15)
      expect(result.usage.outputTokens).toBe(9)
      expect(result.response.id).toBe('thread-123')
    })

    it('streams agent_message items from codex exec --json NDJSON output across split chunks', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'thread.started', thread_id: 'thread-stream-1' })}\n`
        )
        const messageLine = `${JSON.stringify({
          type: 'item.completed',
          item: { id: 'item_1', type: 'agent_message', text: 'Hello ' }
        })}\n`
        fakeProcess.stdout.emit('data', messageLine.slice(0, 20))
        fakeProcess.stdout.emit('data', messageLine.slice(20))
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'item.completed',
            item: { id: 'item_2', type: 'agent_message', text: 'world!' }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'turn.completed',
            usage: { input_tokens: 10, cached_input_tokens: 2, output_tokens: 4 }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCodexCli()
      const model = factory('gpt-5-codex')
      const streamResult = streamText({
        model,
        prompt: 'Say ready'
      })

      const chunks: string[] = []
      for await (const chunk of streamResult.textStream) {
        chunks.push(chunk)
      }

      expect(spawnMock).toHaveBeenCalledWith(
        'codex',
        ['exec', '--json', '--model', 'gpt-5-codex', '--', 'Say ready'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(chunks).toEqual(['Hello ', 'world!'])
      expect(await streamResult.text).toBe('Hello world!')
    })

    it('integrates cleanly with AiProviders registry and Ai client', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', [
          JSON.stringify({ type: 'thread.started', thread_id: 'thread-ai-1' }),
          JSON.stringify({
            type: 'item.completed',
            item: { id: 'item_1', type: 'agent_message', text: 'Integrated response' }
          }),
          JSON.stringify({ type: 'turn.completed' })
        ].join('\n'))
        fakeProcess.emit('close', 0)
      })

      AiProviders.add('codex-cli', aiProviderCodexCli)

      const ai = new AiSingle({
        provider: 'codex-cli',
        model: 'gpt-5-codex',
        logger: false,
        options: {
          providerOptions: {
            codexCli: {
              cwd: '/workspace/monorepo'
            }
          }
        }
      })

      const reply = await ai.generate('Summarize workspace', false)

      expect(reply).toBe('Integrated response')
      expect(spawnMock).toHaveBeenCalledWith(
        'codex',
        ['exec', '--json', '--model', 'gpt-5-codex', '--', 'Summarize workspace'],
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

      const factory = await aiProviderCodexCli()
      const model = factory('   ')
      const result = await generateText({
        model,
        prompt: 'Hello'
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'codex',
        ['exec', '--json', '--', 'Hello'],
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

      const factoryFromEmpty = await aiProviderCodexCli({})
      const resultFromEmpty = await generateText({
        model: factoryFromEmpty(''),
        prompt: '--help explain flags'
      })

      expect(resultFromEmpty.text).toBe('Empty config ok')
      expect(spawnMock).toHaveBeenNthCalledWith(
        1,
        'codex',
        ['exec', '--json', '--', '--help explain flags'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', 'Explicit separator ok')
        fakeProcess.emit('close', 0)
      })

      const factoryWithSeparator = await aiProviderCodexCli({
        options: {
          providerOptions: {
            codexCli: {
              args: ['--sandbox', 'read-only', '--']
            }
          }
        }
      })
      const resultWithSeparator = await generateText({
        model: factoryWithSeparator('gpt-5-codex'),
        prompt: '-v check'
      })

      expect(resultWithSeparator.text).toBe('Explicit separator ok')
      expect(spawnMock).toHaveBeenNthCalledWith(
        2,
        'codex',
        ['exec', '--json', '--model', 'gpt-5-codex', '--sandbox', 'read-only', '--', '-v check'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
    })

    it('terminates the process and reports timeout via ErrorCenter when timeoutMs elapses', async () => {
      vi.useFakeTimers()
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const fakeProcess = mockSpawn()

      const factory = await aiProviderCodexCli({
        options: {
          providerOptions: {
            codexCli: {
              timeoutMs: 500
            }
          }
        }
      })

      const model = factory('gpt-5-codex')
      const pending = generateText({
        model,
        prompt: 'Slow operation'
      })
      const assertion = expect(pending).rejects.toThrow('OpenAI Codex CLI timed out after 500ms')

      await vi.advanceTimersByTimeAsync(500)
      await assertion

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'codex-cli',
        code: 'timeout'
      }))
    })
  })

  describe('Error handling, abort lifecycle, and ErrorCenter routing', () => {
    it('rejects with stderr details when codex exits with non-zero status', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stderr.emit('data', Buffer.from('Authentication required'))
        fakeProcess.emit('close', 1)
      })

      const factory = await aiProviderCodexCli()
      const model = factory('gpt-5-codex')

      await expect(
        generateText({
          model,
          prompt: 'Fail please'
        })
      ).rejects.toThrow('OpenAI Codex CLI exited with code 1: Authentication required')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'codex-cli',
        code: 'exit'
      }))
    })

    it('kills the spawned process when abortSignal is triggered mid-execution', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const abortController = new AbortController()
      const fakeProcess = mockSpawn(() => {
        abortController.abort(new Error('Cancelled by caller'))
      })

      const factory = await aiProviderCodexCli()
      const model = factory('gpt-5-codex')

      await expect(
        generateText({
          model,
          prompt: 'Long running task',
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Cancelled by caller')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'codex-cli',
        code: 'aborted'
      }))
    })

    it('rejects immediately without spawning a process when abortSignal is pre-aborted', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const abortController = new AbortController()
      abortController.abort(new Error('Already aborted'))

      const factory = await aiProviderCodexCli()
      const model = factory('gpt-5-codex')

      await expect(
        generateText({
          model,
          prompt: 'Should not run',
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Already aborted')

      expect(spawnMock).not.toHaveBeenCalled()
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'codex-cli',
        code: 'aborted'
      }))
    })

    it('fails the stream when turn.failed event occurs without emitted text', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'turn.failed',
            error: { message: 'Rate limit exceeded' }
          })}`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCodexCli()
      const model = factory('gpt-5-codex')
      const streamResult = streamText({
        model,
        prompt: 'Fail in stream'
      })

      await expect(streamResult.text).rejects.toThrow('OpenAI Codex CLI turn failed: Rate limit exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'codex-cli',
        code: 'status'
      }))
    })

    it('fails generation when a top-level NDJSON error event occurs without emitted text', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'error',
            message: 'Model unavailable'
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCodexCli()
      const model = factory('gpt-5-codex')

      await expect(
        generateText({
          model,
          prompt: 'Trigger top-level error'
        })
      ).rejects.toThrow('OpenAI Codex CLI returned error: Model unavailable')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'codex-cli',
        code: 'status'
      }))
    })
  })

  describe('Immutability, security boundaries, and instance isolation', () => {
    it('does not mutate caller options and filters prototype-pollution keys from env', async () => {
      const callerArgs = ['--sandbox', 'read-only']
      const callerEnv = JSON.parse('{"SAFE_VAR":"ok","__proto__":"polluted","constructor":"bad","prototype":"bad"}')
      const callerOptions: AiConfigOptions = {
        options: {
          providerOptions: {
            codexCli: {
              command: '/usr/bin/codex',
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

      const factory = await aiProviderCodexCli(callerOptions)
      await generateText({
        model: factory('gpt-5-codex'),
        prompt: 'Audit'
      })

      expect(callerArgs).toEqual(['--sandbox', 'read-only'])
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()

      const spawnOptions = spawnMock.mock.calls[0]?.[2] as { env?: Record<string, string> }
      expect(spawnOptions.env?.SAFE_VAR).toBe('ok')
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, '__proto__')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(spawnOptions.env ?? {}, 'prototype')).toBe(false)
    })

    it('isolates configuration across independent factory instances', async () => {
      const firstFactory = await aiProviderCodexCli({
        options: {
          providerOptions: {
            codexCli: {
              command: '/opt/codex-alpha',
              cwd: '/workspace/alpha'
            }
          }
        }
      })
      const secondFactory = await aiProviderCodexCli({
        options: {
          providerOptions: {
            codexCli: {
              command: '/opt/codex-beta',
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
        model: firstFactory('gpt-5-codex'),
        prompt: 'First'
      })
      const secondResult = await generateText({
        model: secondFactory('o4-mini'),
        prompt: 'Second'
      })

      expect(firstResult.text).toBe('Alpha reply')
      expect(secondResult.text).toBe('Beta reply')
      expect(spawnMock).toHaveBeenNthCalledWith(
        1,
        '/opt/codex-alpha',
        ['exec', '--json', '--model', 'gpt-5-codex', '--', 'First'],
        expect.objectContaining({ cwd: '/workspace/alpha' })
      )
      expect(spawnMock).toHaveBeenNthCalledWith(
        2,
        '/opt/codex-beta',
        ['exec', '--json', '--model', 'o4-mini', '--', 'Second'],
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
            type: 'item.completed',
            item: { id: 'item_1', type: 'agent_message', text: multilingualText }
          }),
          JSON.stringify({ type: 'turn.completed' })
        ].join('\n')))
        fakeProcess.emit('close', 0)
      })

      const factory = await aiProviderCodexCli()
      const result = await generateText({
        model: factory('gpt-5-codex'),
        prompt: multilingualText
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'codex',
        ['exec', '--json', '--model', 'gpt-5-codex', '--', multilingualText],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(result.text).toBe(multilingualText)
    })
  })
})
