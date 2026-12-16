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
import { AiGeminiCLI } from '../AiGeminiCLI'
import { AiGeminiCliConfig } from '../AiGeminiCLI/AiGeminiCliConfig'
import { AiGeminiCliParser } from '../AiGeminiCLI/AiGeminiCliParser'
import { aiProviderGeminiCli } from '../../../functions/cli/aiProviderGeminiCli'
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

describe('AiGeminiCLI', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Lazy manager getters, instance isolation, createModel, and createFactory)', () => {
    it('lazily initializes and memoizes sub-managers, isolates instances, and creates v4 LanguageModel instances', async () => {
      const cli = new AiGeminiCLI({
        geminiCli: {
          command: '/usr/bin/gemini',
          cwd: '/tmp/project'
        }
      })
      const secondCli = new AiGeminiCLI()

      expect(cli.getConfig()).toBeInstanceOf(AiGeminiCliConfig)
      expect(cli.getConfig().getCommand()).toBe('/usr/bin/gemini')
      expect(cli.getConfig().getCwd()).toBe('/tmp/project')
      expect(cli.getConfig().getDescriptor()).toEqual({
        providerId: 'gemini-cli',
        displayName: 'Gemini CLI',
        optionsKey: 'geminiCli',
        defaultCommand: 'gemini'
      })
      expect(secondCli.getConfig().getCommand()).toBe('gemini')
      expect(secondCli.getConfig().getCwd()).toBeUndefined()

      const generator = cli.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(cli.getGenerator()).toBe(generator)
      expect(secondCli.getGenerator()).not.toBe(generator)

      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(AiGeminiCliParser)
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
      expect(defaultModel.provider).toBe('gemini-cli')
      expect(defaultModel.modelId).toBe('default')

      const customModel = cli.createModel('  gemini-2.5-pro  ')
      expect(customModel.modelId).toBe('gemini-2.5-pro')

      const factory = await cli.createFactory()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
      const createdModel = factory('gemini-2.5-flash')
      expect(typeof createdModel === 'object' ? createdModel.modelId : undefined).toBe('gemini-2.5-flash')
    })
  })

  describe('Boundary values, empty, whitespace-only, and nullish inputs', () => {
    it('normalizes omitted, empty, whitespace-only, and null modelIds to default and omits --model flag', async () => {
      const cli = new AiGeminiCLI({
        geminiCli: {
          command: '   ',
          cwd: '  \t  ',
          timeoutMs: 0
        }
      })

      expect(cli.getConfig().getCommand()).toBe('gemini')
      expect(cli.getConfig().getCwd()).toBeUndefined()
      expect(cli.getConfig().getTimeoutMs()).toBeUndefined()

      expect(cli.createModel().modelId).toBe('default')
      expect(cli.createModel('').modelId).toBe('default')
      expect(cli.createModel('   \t\n ').modelId).toBe('default')
      expect(cli.createModel(null).modelId).toBe('default')

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          session_id: 'gemini-default-1',
          response: 'Default Gemini model reply'
        }))
        fakeProcess.emit('close', 0)
      })

      const result = await cli.createModel(null).doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }]
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'gemini',
        ['--output-format', 'json', '-p', 'Ping'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(result.content).toEqual([{ type: 'text', text: 'Default Gemini model reply' }])
    })
  })

  describe('Streaming execution, usage aggregation, and error routing', () => {
    it('streams NDJSON assistant deltas with Gemini stream-json flags, ignores warning events, and parses token usage', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'init', session_id: 'sess-gemini-1', model: 'gemini-2.5-pro' })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'error', severity: 'warning', message: 'Experimental flag' })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'message', role: 'assistant', content: 'Привет, ', delta: true })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'message', role: 'assistant', content: 'tiếng Việt 🚀', delta: true })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'result',
            status: 'success',
            stats: {
              input_tokens: 30,
              cached: 12,
              output_tokens: 9,
              tokens: {
                thoughts: 4
              }
            }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const cli = new AiGeminiCLI({
        geminiCli: {
          args: ['--sandbox']
        }
      })
      const streamResult = streamText({
        model: cli.createModel('gemini-2.5-pro'),
        prompt: 'Greet in Cyrillic, Vietnamese, and Emoji'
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
          'gemini-2.5-pro',
          '--sandbox',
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
      expect(usage.inputTokens).toBe(30)
      expect(usage.inputTokenDetails.noCacheTokens).toBe(18)
      expect(usage.inputTokenDetails.cacheReadTokens).toBe(12)
      expect(usage.outputTokens).toBe(13)
      expect(usage.outputTokenDetails.textTokens).toBe(9)
      expect(usage.outputTokenDetails.reasoningTokens).toBe(4)
    })

    it('routes Gemini CLI error payloads through ErrorCenter', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          error: {
            type: 'QuotaError',
            message: 'Quota exceeded'
          }
        }))
        fakeProcess.emit('close', 0)
      })

      const cli = new AiGeminiCLI()

      await expect(
        cli.createModel('gemini-2.5-pro').doGenerate({
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Run check' }] }]
        })
      ).rejects.toThrow('Gemini CLI returned error: Quota exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'gemini-cli',
        code: 'status'
      }))
    })
  })

  describe('Lifecycle, cancellation, and resource cleanup', () => {
    it('kills the spawned gemini child process with SIGTERM when abortSignal is triggered', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const abortController = new AbortController()
      const fakeProcess = mockSpawn(() => {
        abortController.abort(new Error('Aborted by caller'))
      })

      const cli = new AiGeminiCLI()

      await expect(
        cli.createModel('gemini-2.5-pro').doGenerate({
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Long task' }] }],
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Aborted by caller')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'gemini-cli',
        code: 'aborted'
      }))
    })
  })

  describe('End-to-end integration with single-request Ai client and URL attachments', () => {
    it('forwards HTTP(S) file URLs directly into gemini --output-format json via supportedUrls without network pre-fetch', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          session_id: 'gemini-session-1',
          response: 'Spec reviewed by Gemini',
          stats: {
            tokens: {
              prompt: 20,
              candidates: 10
            }
          }
        }))
        fakeProcess.emit('close', 0)
      })

      AiProviders.add('gemini-cli', aiProviderGeminiCli)

      const ai = new AiSingle({
        provider: 'gemini-cli',
        model: 'gemini-2.5-pro',
        logger: false
      })
      ai.getFiles().add({
        mime: 'application/pdf',
        url: 'https://example.com/architecture.pdf'
      })

      const reply = await ai.generate('Review architecture', false)
      expect(reply).toBe('Spec reviewed by Gemini')
      expect(spawnMock).toHaveBeenCalledWith(
        'gemini',
        [
          '--output-format',
          'json',
          '--model',
          'gemini-2.5-pro',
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
