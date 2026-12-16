import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiSingle } from '../../AiSingle'
import { AiProviders } from '../../Ai/AiProviders'
import { AiCliGenerate } from '../AiCli/AiCliGenerate'
import { AiCliProcess } from '../AiCli/AiCliProcess'
import { AiCliPrompt } from '../AiCli/AiCliPrompt'
import { AiCliStream } from '../AiCli/AiCliStream'
import { AiCodexCLI } from '../AiCodexCLI'
import { AiCodexCliConfig } from '../AiCodexCLI/AiCodexCliConfig'
import { AiCodexCliParser } from '../AiCodexCLI/AiCodexCliParser'
import { aiProviderCodexCli } from '../../../functions/cli/aiProviderCodexCli'
import type { AiCliLanguageModel, AiCliStreamPart } from '../../../types/aiCliTypes'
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
  const child = new EventEmitter() as FakeChildProcess
  child.stdout = new EventEmitter()
  child.stderr = new EventEmitter()
  child.killed = false
  child.exitCode = null
  child.signalCode = null
  child.kill = vi.fn(() => {
    child.killed = true
    return true
  })
  return child
}

async function readAllParts(stream: ReadableStream<AiCliStreamPart>): Promise<AiCliStreamPart[]> {
  const reader = stream.getReader()
  const parts: AiCliStreamPart[] = []

  while (true) {
    const chunk = await reader.read()
    if (chunk.done) {
      break
    }
    parts.push(chunk.value)
  }

  return parts
}

describe('AiCodexCLI', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Lazy manager getters, createModel, and createFactory)', () => {
    it('lazily initializes and memoizes sub-managers and creates v4 LanguageModel instances', async () => {
      const cli = new AiCodexCLI({
        codexCli: {
          command: '/usr/bin/codex',
          cwd: '/tmp/project'
        }
      })

      expect(cli.getConfig()).toBeInstanceOf(AiCodexCliConfig)
      expect(cli.getConfig().getCommand()).toBe('/usr/bin/codex')
      expect(cli.getConfig().getCwd()).toBe('/tmp/project')

      const generator = cli.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(cli.getGenerator()).toBe(generator)

      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(AiCodexCliParser)
      expect(cli.getParser()).toBe(parser)

      const processManager = cli.getProcessManager()
      expect(processManager).toBeInstanceOf(AiCliProcess)
      expect(cli.getProcessManager()).toBe(processManager)

      const prompt = cli.getPrompt()
      expect(prompt).toBeInstanceOf(AiCliPrompt)
      expect(cli.getPrompt()).toBe(prompt)

      const streamer = cli.getStreamer()
      expect(streamer).toBeInstanceOf(AiCliStream)
      expect(cli.getStreamer()).toBe(streamer)

      const defaultModel = cli.createModel()
      expectTypeOf(defaultModel).toEqualTypeOf<AiCliLanguageModel>()
      expect(defaultModel.specificationVersion).toBe('v4')
      expect(defaultModel.provider).toBe('codex-cli')
      expect(defaultModel.modelId).toBe('default')

      const customModel = cli.createModel('  gpt-5-codex  ')
      expect(customModel.modelId).toBe('gpt-5-codex')

      const factory = await cli.createFactory()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
      const createdModel = factory('o4-mini')
      expect(typeof createdModel === 'object' ? createdModel.modelId : undefined).toBe('o4-mini')
    })

    it('isolates configuration and sub-managers across independent AiCodexCLI instances', () => {
      const first = new AiCodexCLI({
        codexCli: {
          command: '/opt/codex-one',
          args: ['--sandbox', 'read-only']
        }
      })
      const second = new AiCodexCLI({
        codexCli: {
          command: '/opt/codex-two',
          args: ['--full-auto']
        }
      })

      expect(first.getConfig()).not.toBe(second.getConfig())
      expect(first.getParser()).not.toBe(second.getParser())
      expect(first.getProcessManager()).not.toBe(second.getProcessManager())
      expect(first.getConfig().getCommand()).toBe('/opt/codex-one')
      expect(second.getConfig().getCommand()).toBe('/opt/codex-two')
      expect(first.createModel(null).modelId).toBe('default')
      expect(second.createModel('   ').modelId).toBe('default')
    })
  })

  describe('Streaming, Error Routing & Abort Lifecycle', () => {
    it('streams NDJSON events with end-of-options separator and cached token usage', async () => {
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', [
            JSON.stringify({ type: 'thread.started', thread_id: 'thread-unicode-1' }),
            JSON.stringify({
              type: 'item.completed',
              item: { id: 'item_1', type: 'agent_message', text: 'Привет, Việt Nam 🚀' }
            }),
            JSON.stringify({
              type: 'turn.completed',
              usage: {
                input_tokens: 120,
                cached_input_tokens: 40,
                output_tokens: 30
              }
            })
          ].join('\n') + '\n')
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      const cli = new AiCodexCLI({
        codexCli: {
          args: ['--sandbox', 'read-only']
        }
      })
      const model = cli.createModel('gpt-5-codex')
      const { stream } = await model.doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: '- Summarize changes' }] }]
      })

      const parts = await readAllParts(stream)

      expect(spawnMock).toHaveBeenCalledWith(
        'codex',
        [
          'exec',
          '--json',
          '--model',
          'gpt-5-codex',
          '--sandbox',
          'read-only',
          '--',
          '- Summarize changes'
        ],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
      expect(parts).toContainEqual(expect.objectContaining({
        type: 'response-metadata',
        id: 'thread-unicode-1',
        modelId: 'gpt-5-codex'
      }))
      expect(parts).toContainEqual({ type: 'text-delta', id: 'text-0', delta: 'Привет, Việt Nam 🚀' })
      expect(parts).toContainEqual(expect.objectContaining({
        type: 'finish',
        usage: {
          inputTokens: {
            total: 120,
            noCache: 80,
            cacheRead: 40,
            cacheWrite: undefined
          },
          outputTokens: {
            total: 30,
            text: 30,
            reasoning: undefined
          }
        }
      }))
    })

    it('routes CLI error events through ErrorCenter and terminates subprocess on abort', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})

      const failingProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          failingProcess.stdout.emit('data', `${JSON.stringify({
            type: 'turn.failed',
            error: { message: 'Quota exceeded' }
          })}\n`)
          failingProcess.emit('close', 0)
        })
        return failingProcess
      })

      const cli = new AiCodexCLI()
      const model = cli.createModel('gpt-5-codex')

      await expect(model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }]
      })).rejects.toThrow('Quota exceeded')
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'codex-cli',
        code: 'status'
      }))

      const abortController = new AbortController()
      const runningProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => runningProcess)

      const pending = model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Cancel me' }] }],
        abortSignal: abortController.signal
      })

      await new Promise(resolve => setTimeout(resolve, 0))
      abortController.abort(new Error('Cancelled by caller'))

      await expect(pending).rejects.toThrow('Cancelled by caller')
      expect(runningProcess.kill).toHaveBeenCalledWith('SIGTERM')
    })
  })

  describe('End-to-end integration with single-request Ai client and URL attachments', () => {
    it('forwards HTTP(S) file URLs directly into codex exec --json via supportedUrls without network pre-fetch', async () => {
      const fakeProcess = createFakeProcess()

      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          fakeProcess.stdout.emit('data', [
            JSON.stringify({ type: 'thread.started', thread_id: 'thread-1' }),
            JSON.stringify({
              type: 'item.completed',
              item: { id: 'item_1', type: 'agent_message', text: 'Spec reviewed' }
            }),
            JSON.stringify({ type: 'turn.completed' })
          ].join('\n'))
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      AiProviders.add('codex-cli', aiProviderCodexCli)

      const ai = new AiSingle({
        provider: 'codex-cli',
        model: 'gpt-5-codex',
        logger: false
      })
      ai.getFiles().add({
        mime: 'application/pdf',
        url: 'https://example.com/architecture.pdf'
      })

      const reply = await ai.generate('Review architecture', false)
      expect(reply).toBe('Spec reviewed')
      expect(spawnMock).toHaveBeenCalledWith(
        'codex',
        [
          'exec',
          '--json',
          '--model',
          'gpt-5-codex',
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
