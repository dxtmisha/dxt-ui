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
import { AiQwenCLI } from '../AiQwenCLI'
import { AiQwenCliConfig } from '../AiQwenCLI/AiQwenCliConfig'
import { AiQwenCliParser } from '../AiQwenCLI/AiQwenCliParser'
import { aiProviderQwenCli } from '../../../functions/cli/aiProviderQwenCli'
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

describe('AiQwenCLI', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Lazy manager getters, instance isolation, createModel, and createFactory)', () => {
    it('lazily initializes and memoizes sub-managers, isolates instances, and creates v4 LanguageModel instances', async () => {
      const cli = new AiQwenCLI({
        qwenCli: {
          command: '/usr/local/bin/qwen',
          cwd: '/tmp/project'
        }
      })
      const secondCli = new AiQwenCLI()

      expect(cli.getConfig()).toBeInstanceOf(AiQwenCliConfig)
      expect(cli.getConfig().getCommand()).toBe('/usr/local/bin/qwen')
      expect(cli.getConfig().getCwd()).toBe('/tmp/project')
      expect(cli.getConfig().getDescriptor()).toEqual({
        providerId: 'qwen-cli',
        displayName: 'Qwen Code CLI',
        optionsKey: 'qwenCli',
        defaultCommand: 'qwen'
      })
      expect(secondCli.getConfig().getCommand()).toBe('qwen')
      expect(secondCli.getConfig().getCwd()).toBeUndefined()

      const generator = cli.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(cli.getGenerator()).toBe(generator)
      expect(secondCli.getGenerator()).not.toBe(generator)

      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(AiQwenCliParser)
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
      expect(defaultModel.provider).toBe('qwen-cli')
      expect(defaultModel.modelId).toBe('default')

      const customModel = cli.createModel('  qwen3-coder-plus  ')
      expect(customModel.modelId).toBe('qwen3-coder-plus')

      const factory = await cli.createFactory()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
      const createdModel = factory('qwen3-coder-flash')
      expect(typeof createdModel === 'object' ? createdModel.modelId : undefined).toBe('qwen3-coder-flash')
    })
  })

  describe('Boundary values, empty, whitespace-only, and nullish inputs', () => {
    it('normalizes omitted, empty, whitespace-only, and null modelIds to default and omits --model flag', async () => {
      const cli = new AiQwenCLI({
        qwenCli: {
          command: '   ',
          cwd: '  \t  ',
          timeoutMs: 0
        }
      })

      expect(cli.getConfig().getCommand()).toBe('qwen')
      expect(cli.getConfig().getCwd()).toBeUndefined()
      expect(cli.getConfig().getTimeoutMs()).toBeUndefined()

      expect(cli.createModel().modelId).toBe('default')
      expect(cli.createModel('').modelId).toBe('default')
      expect(cli.createModel('   \t\n ').modelId).toBe('default')
      expect(cli.createModel(null).modelId).toBe('default')

      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify([
          { type: 'system', subtype: 'init', session_id: 'qwen-arr-1' },
          {
            type: 'result',
            subtype: 'success',
            is_error: false,
            session_id: 'qwen-arr-1',
            result: 'Default Qwen model reply'
          }
        ]))
        fakeProcess.emit('close', 0)
      })

      const result = await cli.createModel(null).doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }]
      })

      expect(spawnMock).toHaveBeenCalledWith(
        'qwen',
        ['--output-format', 'json', '-p', 'Ping'],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(result.content).toEqual([{ type: 'text', text: 'Default Qwen model reply' }])
    })
  })

  describe('Streaming execution, usage aggregation, and error routing', () => {
    it('streams NDJSON text deltas with Qwen stream-json flags and parses prompt-cache usage', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({ type: 'system', subtype: 'init', session_id: 'sess-qwen-1' })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'stream_event',
            event: {
              type: 'content_block_delta',
              delta: { type: 'text_delta', text: 'Привет, ' }
            }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'stream_event',
            event: {
              type: 'content_block_delta',
              delta: { type: 'text_delta', text: 'tiếng Việt 🚀' }
            }
          })}\n`
        )
        fakeProcess.stdout.emit(
          'data',
          `${JSON.stringify({
            type: 'result',
            subtype: 'success',
            is_error: false,
            session_id: 'sess-qwen-1',
            result: 'Привет, tiếng Việt 🚀',
            usage: {
              input_tokens: 14,
              cache_read_input_tokens: 28,
              cache_creation_input_tokens: 4,
              output_tokens: 11
            }
          })}\n`
        )
        fakeProcess.emit('close', 0)
      })

      const cli = new AiQwenCLI({
        qwenCli: {
          args: ['--approval-mode', 'plan']
        }
      })
      const streamResult = streamText({
        model: cli.createModel('qwen3-coder-plus'),
        prompt: 'Greet in Cyrillic, Vietnamese, and Emoji'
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
          'qwen3-coder-plus',
          '--approval-mode',
          'plan',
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
      expect(usage.inputTokens).toBe(46)
      expect(usage.inputTokenDetails.noCacheTokens).toBe(14)
      expect(usage.inputTokenDetails.cacheReadTokens).toBe(28)
      expect(usage.inputTokenDetails.cacheWriteTokens).toBe(4)
      expect(usage.outputTokens).toBe(11)
    })

    it('routes Qwen CLI is_error status payloads through ErrorCenter', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          subtype: 'error_during_execution',
          is_error: true,
          result: 'Quota exceeded'
        }))
        fakeProcess.emit('close', 0)
      })

      const cli = new AiQwenCLI()

      await expect(
        cli.createModel('qwen3-coder-plus').doGenerate({
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Run check' }] }]
        })
      ).rejects.toThrow('Qwen Code CLI returned error "error_during_execution": Quota exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'qwen-cli',
        code: 'status'
      }))
    })
  })

  describe('Lifecycle, cancellation, and resource cleanup', () => {
    it('kills the spawned qwen child process with SIGTERM when abortSignal is triggered', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const abortController = new AbortController()
      const fakeProcess = mockSpawn(() => {
        abortController.abort(new Error('Aborted by caller'))
      })

      const cli = new AiQwenCLI()

      await expect(
        cli.createModel('qwen3-coder-plus').doGenerate({
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Long task' }] }],
          abortSignal: abortController.signal
        })
      ).rejects.toThrow('Aborted by caller')

      expect(fakeProcess.kill).toHaveBeenCalledWith('SIGTERM')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'qwen-cli',
        code: 'aborted'
      }))
    })
  })

  describe('End-to-end integration with single-request Ai client and URL attachments', () => {
    it('forwards HTTP(S) file URLs directly into qwen --output-format json via supportedUrls without network pre-fetch', async () => {
      mockSpawn((fakeProcess) => {
        fakeProcess.stdout.emit('data', JSON.stringify({
          type: 'result',
          subtype: 'success',
          is_error: false,
          result: 'Spec reviewed by Qwen',
          session_id: 'qwen-1'
        }))
        fakeProcess.emit('close', 0)
      })

      AiProviders.add('qwen-cli', aiProviderQwenCli)

      const ai = new AiSingle({
        provider: 'qwen-cli',
        model: 'qwen3-coder-plus',
        logger: false
      })
      ai.getFiles().add({
        mime: 'application/pdf',
        url: 'https://example.com/architecture.pdf'
      })

      const reply = await ai.generate('Review architecture', false)
      expect(reply).toBe('Spec reviewed by Qwen')
      expect(spawnMock).toHaveBeenCalledWith(
        'qwen',
        [
          '--output-format',
          'json',
          '--model',
          'qwen3-coder-plus',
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
