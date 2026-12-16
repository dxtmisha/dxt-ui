import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { streamText } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiSingle } from '../../AiSingle'
import { AiProviders } from '../../Ai/AiProviders'
import { AiCliGenerate } from '../AiCli/AiCliGenerate'
import { AiCliProcess } from '../AiCli/AiCliProcess'
import { AiCliPrompt } from '../AiCli/AiCliPrompt'
import { AiCliStream } from '../AiCli/AiCliStream'
import { AiOpenCodeCLI } from '../AiOpenCodeCLI'
import { AiOpenCodeCliConfig } from '../AiOpenCodeCLI/AiOpenCodeCliConfig'
import { AiOpenCodeCliParser } from '../AiOpenCodeCLI/AiOpenCodeCliParser'
import { aiProviderOpenCodeCli } from '../../../functions/cli/aiProviderOpenCodeCli'
import type { AiCliLanguageModel } from '../../../types/aiCliTypes'
import type { AiProviderFactory } from '../../../types/aiTypes'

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

describe('AiOpenCodeCLI', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Lazy manager getters, instance isolation, createModel, and createFactory)', () => {
    it('lazily initializes and memoizes sub-managers, isolates instances, and creates v4 LanguageModel instances', async () => {
      const cli = new AiOpenCodeCLI({
        openCodeCli: {
          command: '/opt/homebrew/bin/opencode',
          cwd: '/tmp/project'
        }
      })
      const secondCli = new AiOpenCodeCLI()

      expect(cli.getConfig()).toBeInstanceOf(AiOpenCodeCliConfig)
      expect(cli.getConfig().getCommand()).toBe('/opt/homebrew/bin/opencode')
      expect(cli.getConfig().getCwd()).toBe('/tmp/project')
      expect(cli.getConfig().getDescriptor()).toEqual({
        providerId: 'opencode-cli',
        displayName: 'OpenCode CLI',
        optionsKey: 'openCodeCli',
        defaultCommand: 'opencode'
      })
      expect(secondCli.getConfig().getCommand()).toBe('opencode')
      expect(secondCli.getConfig().getCwd()).toBeUndefined()

      const generator = cli.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(cli.getGenerator()).toBe(generator)
      expect(secondCli.getGenerator()).not.toBe(generator)

      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(AiOpenCodeCliParser)
      expect(cli.getParser()).toBe(parser)
      expect(secondCli.getParser()).not.toBe(parser)

      const processManager = cli.getProcessManager()
      expect(processManager).toBeInstanceOf(AiCliProcess)
      expect(cli.getProcessManager()).toBe(processManager)
      expect(secondCli.getProcessManager()).not.toBe(processManager)

      const prompt = cli.getPrompt()
      expect(prompt).toBeInstanceOf(AiCliPrompt)
      expect(cli.getPrompt()).toBe(prompt)
      expect(secondCli.getPrompt()).not.toBe(prompt)

      const streamer = cli.getStreamer()
      expect(streamer).toBeInstanceOf(AiCliStream)
      expect(cli.getStreamer()).toBe(streamer)
      expect(secondCli.getStreamer()).not.toBe(streamer)

      const defaultModel = cli.createModel()
      expectTypeOf(defaultModel).toEqualTypeOf<AiCliLanguageModel>()
      expect(defaultModel.specificationVersion).toBe('v4')
      expect(defaultModel.provider).toBe('opencode-cli')
      expect(defaultModel.modelId).toBe('default')

      const customModel = cli.createModel('  openai/gpt-4o-mini  ')
      expect(customModel.modelId).toBe('openai/gpt-4o-mini')

      const factory = await cli.createFactory()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
      const createdModel = factory('anthropic/claude-sonnet-4-5')
      expect(typeof createdModel === 'object' ? createdModel.modelId : undefined).toBe('anthropic/claude-sonnet-4-5')
    })
  })

  describe('Boundary values, empty, whitespace-only, and nullish inputs', () => {
    it('normalizes omitted, empty, whitespace-only, and null modelIds to default and omits --model flag', async () => {
      const cli = new AiOpenCodeCLI({
        openCodeCli: {
          command: '   ',
          cwd: '  \t  ',
          timeoutMs: 0
        }
      })

      expect(cli.getConfig().getCommand()).toBe('opencode')
      expect(cli.getConfig().getCwd()).toBeUndefined()
      expect(cli.getConfig().getTimeoutMs()).toBeUndefined()

      expect(cli.createModel().modelId).toBe('default')
      expect(cli.createModel('').modelId).toBe('default')
      expect(cli.createModel('   \t\n ').modelId).toBe('default')
      expect(cli.createModel(null).modelId).toBe('default')

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', [
          JSON.stringify({ type: 'step_start', sessionID: 'ses_default' }),
          JSON.stringify({ type: 'text', sessionID: 'ses_default', part: { type: 'text', text: 'Default OpenCode reply' } }),
          JSON.stringify({ type: 'step_finish', sessionID: 'ses_default', part: { reason: 'stop' } })
        ].join('\n'))
        fakeProcess.emit('close', 0)
      })

      const result = await cli.createModel(null).doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }]
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'opencode',
        ['run', '--format', 'json', '--', 'Ping'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(result.content).toEqual([{ type: 'text', text: 'Default OpenCode reply' }])
    })
  })

  describe('Streaming execution, multi-step NDJSON events, token usage, and error routing', () => {
    it('streams NDJSON text deltas with end-of-options separator, skips tool-calls step_finish, and parses cache/reasoning usage', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'step_start', sessionID: 'ses_unicode_1' })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'text',
            sessionID: 'ses_unicode_1',
            part: { type: 'text', text: 'Привет, ' }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'step_finish',
            sessionID: 'ses_unicode_1',
            part: { reason: 'tool-calls' }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'text',
            sessionID: 'ses_unicode_1',
            part: { type: 'text', text: 'tiếng Việt 🚀' }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'step_finish',
            sessionID: 'ses_unicode_1',
            part: {
              reason: 'stop',
              tokens: {
                input: 12,
                output: 9,
                reasoning: 5,
                cache: {
                  read: 24,
                  write: 6
                }
              }
            }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const cli = new AiOpenCodeCLI({
        openCodeCli: {
          args: ['--agent', 'plan']
        }
      })
      const streamResult = streamText({
        model: cli.createModel('openai/gpt-4o-mini'),
        prompt: '- Greet in Cyrillic, Vietnamese, and Emoji'
      })

      const chunks: string[] = []
      for await (const chunk of streamResult.textStream) {
        chunks.push(chunk)
      }

      expect(spawnMock).toHaveBeenCalledWith(
        'opencode',
        [
          'run',
          '--format',
          'json',
          '--model',
          'openai/gpt-4o-mini',
          '--agent',
          'plan',
          '--',
          '- Greet in Cyrillic, Vietnamese, and Emoji'
        ],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(chunks).toEqual(['Привет, ', 'tiếng Việt 🚀'])
      expect(await streamResult.text).toBe('Привет, tiếng Việt 🚀')

      const usage = await streamResult.usage
      expect(usage.inputTokens).toBe(42)
      expect(usage.inputTokenDetails.noCacheTokens).toBe(12)
      expect(usage.inputTokenDetails.cacheReadTokens).toBe(24)
      expect(usage.inputTokenDetails.cacheWriteTokens).toBe(6)
      expect(usage.outputTokens).toBe(14)
      expect(usage.outputTokenDetails.textTokens).toBe(9)
      expect(usage.outputTokenDetails.reasoningTokens).toBe(5)
    })

    it('routes OpenCode CLI error events through ErrorCenter', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', `${JSON.stringify({
          type: 'error',
          error: {
            name: 'APIError',
            data: { message: 'Quota exceeded' }
          }
        })}\n`)
        fakeProcess.emit('close', 0)
      })

      const cli = new AiOpenCodeCLI()

      await expect(
        cli.createModel('openai/gpt-4o-mini').doGenerate({
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Run check' }] }]
        })
      ).rejects.toThrow('OpenCode CLI returned error: Quota exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'opencode-cli',
        code: 'status'
      }))
    })
  })

  describe('Lifecycle, cancellation, and resource cleanup', () => {
    it('kills the spawned opencode child process with SIGTERM when abortSignal is triggered', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const abortController = new AbortController()
      const fakeProcess = mockSpawn(() => {
        abortController.abort(new Error('Aborted by caller'))
      })

      const cli = new AiOpenCodeCLI()

      await expect(
        cli.createModel('openai/gpt-4o-mini').doGenerate({
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Long task' }] }],
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Aborted by caller')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'opencode-cli',
        code: 'aborted'
      }))
    })
  })

  describe('End-to-end integration with single-request Ai client and URL attachments', () => {
    it('forwards HTTP(S) file URLs directly into opencode run --format json via supportedUrls without network pre-fetch', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', [
          JSON.stringify({ type: 'step_start', sessionID: 'ses_1' }),
          JSON.stringify({ type: 'text', sessionID: 'ses_1', part: { type: 'text', text: 'Spec reviewed by OpenCode' } }),
          JSON.stringify({ type: 'step_finish', sessionID: 'ses_1', part: { reason: 'stop' } })
        ].join('\n'))
        fakeProcess.emit('close', 0)
      })

      AiProviders.add('opencode-cli', aiProviderOpenCodeCli)

      const ai = new AiSingle({
        provider: 'opencode-cli',
        model: 'openai/gpt-4o-mini',
        logger: false
      })
      ai.getFiles().add({
        mime: 'application/pdf',
        url: 'https://example.com/architecture.pdf'
      })

      const reply = await ai.generate('Review architecture', false)
      expect(reply).toBe('Spec reviewed by OpenCode')
      expect(spawnMock).toHaveBeenCalledWith(
        'opencode',
        [
          'run',
          '--format',
          'json',
          '--model',
          'openai/gpt-4o-mini',
          '--',
          '[File (application/pdf): https://example.com/architecture.pdf]\nReview architecture'
        ],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
    })
  })
})
