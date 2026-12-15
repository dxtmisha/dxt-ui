import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { Ai } from '../../Ai'
import { AiProviders } from '../../Ai/AiProviders'
import { AiCliGenerate } from '../AiCli/AiCliGenerate'
import { AiCliProcess } from '../AiCli/AiCliProcess'
import { AiCliPrompt } from '../AiCli/AiCliPrompt'
import { AiCliStream } from '../AiCli/AiCliStream'
import { AiCodexCLI } from '../AiCodexCLI'
import { AiCodexCliConfig } from '../AiCodexCLI/AiCodexCliConfig'
import { AiCodexCliParser } from '../AiCodexCLI/AiCodexCliParser'
import { aiProviderCodexCli } from '../../../functions/cli/aiProviderCodexCli'
import type { AiCliLanguageModel } from '../../../types/aiCliTypes'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { spawnMock } = vi.hoisted(() => ({
  spawnMock: vi.fn()
}))

vi.mock('node:child_process', () => ({
  spawn: spawnMock
}))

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
  })

  describe('End-to-end integration with single-request Ai client and URL attachments', () => {
    it('forwards HTTP(S) file URLs directly into codex exec --json via supportedUrls without network pre-fetch', async () => {
      const fakeProcess = new EventEmitter() as EventEmitter & {
        stdout: EventEmitter
        stderr: EventEmitter
        killed: boolean
        kill: ReturnType<typeof vi.fn>
      }
      fakeProcess.stdout = new EventEmitter()
      fakeProcess.stderr = new EventEmitter()
      fakeProcess.killed = false
      fakeProcess.kill = vi.fn()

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

      const ai = new Ai({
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
          '[File (application/pdf): https://example.com/architecture.pdf]\nReview architecture'
        ],
        expect.objectContaining({
          stdio: ['ignore', 'pipe', 'pipe']
        })
      )
    })
  })
})
