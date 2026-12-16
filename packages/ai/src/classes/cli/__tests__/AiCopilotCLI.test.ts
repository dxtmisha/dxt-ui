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
import { AiCopilotCLI } from '../AiCopilotCLI'
import { AiCopilotCliConfig } from '../AiCopilotCLI/AiCopilotCliConfig'
import { AiCopilotCliParser } from '../AiCopilotCLI/AiCopilotCliParser'
import { aiProviderCopilotCli } from '../../../functions/cli/aiProviderCopilotCli'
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
  kill: ReturnType<typeof vi.fn>
}

function createFakeProcess(): FakeChildProcess {
  const processEmitter = new EventEmitter() as FakeChildProcess
  processEmitter.stdout = new EventEmitter()
  processEmitter.stderr = new EventEmitter()
  processEmitter.killed = false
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

describe('AiCopilotCLI', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Lazy manager getters, instance isolation, createModel, and createFactory)', () => {
    it('lazily initializes and memoizes sub-managers, isolates instances, and creates v4 LanguageModel instances', async () => {
      const cli = new AiCopilotCLI({
        copilotCli: {
          command: '/usr/local/bin/copilot',
          cwd: '/tmp/project'
        }
      })
      const secondCli = new AiCopilotCLI()

      expect(cli.getConfig()).toBeInstanceOf(AiCopilotCliConfig)
      expect(cli.getConfig().getCommand()).toBe('/usr/local/bin/copilot')
      expect(cli.getConfig().getCwd()).toBe('/tmp/project')
      expect(cli.getConfig().getDescriptor()).toEqual({
        providerId: 'copilot-cli',
        displayName: 'GitHub Copilot CLI',
        optionsKey: 'copilotCli',
        defaultCommand: 'copilot'
      })
      expect(secondCli.getConfig().getCommand()).toBe('copilot')
      expect(secondCli.getConfig().getCwd()).toBeUndefined()

      const generator = cli.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(cli.getGenerator()).toBe(generator)
      expect(secondCli.getGenerator()).not.toBe(generator)

      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(AiCopilotCliParser)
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
      expect(defaultModel.provider).toBe('copilot-cli')
      expect(defaultModel.modelId).toBe('default')

      const customModel = cli.createModel('  gpt-5  ')
      expect(customModel.modelId).toBe('gpt-5')

      const factory = await cli.createFactory()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
      const createdModel = factory('claude-sonnet-4.5')
      expect(typeof createdModel === 'object' ? createdModel.modelId : undefined).toBe('claude-sonnet-4.5')
    })
  })

  describe('Boundary values, empty, whitespace-only, and nullish inputs', () => {
    it('normalizes omitted, empty, whitespace-only, and null modelIds to default and omits --model flag', async () => {
      const cli = new AiCopilotCLI({
        copilotCli: {
          command: '   ',
          cwd: '  \t  ',
          timeoutMs: 0
        }
      })

      expect(cli.getConfig().getCommand()).toBe('copilot')
      expect(cli.getConfig().getCwd()).toBeUndefined()
      expect(cli.getConfig().getTimeoutMs()).toBeUndefined()

      expect(cli.createModel().modelId).toBe('default')
      expect(cli.createModel('').modelId).toBe('default')
      expect(cli.createModel('   \t\n ').modelId).toBe('default')
      expect(cli.createModel(null).modelId).toBe('default')

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', [
          JSON.stringify({ type: 'assistant.message', data: { content: 'Default Copilot reply' } }),
          JSON.stringify({ type: 'result', exitCode: 0 })
        ].join('\n'))
        fakeProcess.emit('close', 0)
      })

      const result = await cli.createModel(null).doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }]
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'copilot',
        ['--output-format', 'json', '-p', 'Ping'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(result.content).toEqual([{ type: 'text', text: 'Default Copilot reply' }])
    })
  })

  describe('Streaming execution, usage aggregation, and error routing', () => {
    it('streams assistant.message_delta without duplicating assistant.message and aggregates token usage', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'session.start', data: { sessionId: 'sess-copilot-1' } })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'assistant.message_delta',
            data: { deltaContent: 'Привет, ' }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'assistant.message_delta',
            data: { deltaContent: 'tiếng Việt 🚀' }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'assistant.message',
            data: { content: 'Привет, tiếng Việt 🚀' }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'result',
            exitCode: 0,
            usage: {
              inputTokens: 10,
              cacheReadTokens: 20,
              cacheWriteTokens: 5,
              outputTokens: 8
            }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const cli = new AiCopilotCLI({
        copilotCli: {
          args: ['--allow-all-tools']
        }
      })
      const streamResult = streamText({
        model: cli.createModel('gpt-5'),
        prompt: 'Greet in Cyrillic, Vietnamese, and Emoji'
      })

      const chunks: string[] = []
      for await (const chunk of streamResult.textStream) {
        chunks.push(chunk)
      }

      expect(spawnMock).toHaveBeenCalledWith(
        'copilot',
        [
          '--output-format',
          'json',
          '--model',
          'gpt-5',
          '--allow-all-tools',
          '-p',
          'Greet in Cyrillic, Vietnamese, and Emoji'
        ],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(chunks).toEqual(['Привет, ', 'tiếng Việt 🚀'])
      expect(await streamResult.text).toBe('Привет, tiếng Việt 🚀')

      const usage = await streamResult.usage
      expect(usage.inputTokens).toBe(35)
      expect(usage.inputTokenDetails.noCacheTokens).toBe(10)
      expect(usage.inputTokenDetails.cacheReadTokens).toBe(20)
      expect(usage.inputTokenDetails.cacheWriteTokens).toBe(5)
      expect(usage.outputTokens).toBe(8)
    })

    it('routes Copilot CLI session.error payloads through ErrorCenter', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'session.error',
          data: { message: 'Rate limit exceeded' }
        }))
        fakeProcess.emit('close', 0)
      })

      const cli = new AiCopilotCLI()

      await expect(
        cli.createModel('gpt-5').doGenerate({
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Run check' }] }]
        })
      ).rejects.toThrow('GitHub Copilot CLI returned error: Rate limit exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'copilot-cli',
        code: 'status'
      }))
    })

    it('routes non-zero Copilot CLI result exitCode payloads through ErrorCenter', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          exitCode: 2
        }))
        fakeProcess.emit('close', 0)
      })

      const cli = new AiCopilotCLI()

      await expect(
        cli.createModel('gpt-5').doGenerate({
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Run check' }] }]
        })
      ).rejects.toThrow('GitHub Copilot CLI exited with code 2')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'copilot-cli',
        code: 'status'
      }))
    })
  })

  describe('Lifecycle, cancellation, and resource cleanup', () => {
    it('kills the spawned copilot child process with SIGTERM when abortSignal is triggered', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const abortController = new AbortController()
      const fakeProcess = mockSpawn(() => {
        abortController.abort(new Error('Aborted by caller'))
      })

      const cli = new AiCopilotCLI()

      await expect(
        cli.createModel('gpt-5').doGenerate({
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Long task' }] }],
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Aborted by caller')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'copilot-cli',
        code: 'aborted'
      }))
    })
  })

  describe('End-to-end integration with single-request Ai client and URL attachments', () => {
    it('forwards HTTP(S) file URLs directly into copilot --output-format json via supportedUrls without network pre-fetch', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', [
          JSON.stringify({ type: 'session.start', data: { sessionId: 'copilot-1' } }),
          JSON.stringify({ type: 'assistant.message', data: { content: 'Spec reviewed by Copilot' } }),
          JSON.stringify({ type: 'result', exitCode: 0 })
        ].join('\n'))
        fakeProcess.emit('close', 0)
      })

      AiProviders.add('copilot-cli', aiProviderCopilotCli)

      const ai = new AiSingle({
        provider: 'copilot-cli',
        model: 'gpt-5',
        logger: false
      })
      ai.getFiles().add({
        mime: 'application/pdf',
        url: 'https://example.com/architecture.pdf'
      })

      const reply = await ai.generate('Review architecture', false)
      expect(reply).toBe('Spec reviewed by Copilot')
      expect(spawnMock).toHaveBeenCalledWith(
        'copilot',
        [
          '--output-format',
          'json',
          '--model',
          'gpt-5',
          '-p',
          '[File (application/pdf): https://example.com/architecture.pdf]\nReview architecture'
        ],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
    })
  })
})
