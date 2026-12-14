import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { Ai } from '../../Ai'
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

describe('AiCopilotCLI', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Lazy manager getters, createModel, and createFactory)', () => {
    it('lazily initializes and memoizes sub-managers and creates v4 LanguageModel instances', async () => {
      const cli = new AiCopilotCLI({
        copilotCli: {
          command: '/usr/local/bin/copilot',
          cwd: '/tmp/project'
        }
      })

      expect(cli.getConfig()).toBeInstanceOf(AiCopilotCliConfig)
      expect(cli.getConfig().getCommand()).toBe('/usr/local/bin/copilot')

      const generator = cli.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(cli.getGenerator()).toBe(generator)

      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(AiCopilotCliParser)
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

  describe('End-to-end integration with single-request Ai client and URL attachments', () => {
    it('forwards HTTP(S) file URLs directly into copilot --output-format json via supportedUrls without network pre-fetch', async () => {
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
            JSON.stringify({ type: 'session.start', data: { sessionId: 'copilot-1' } }),
            JSON.stringify({ type: 'assistant.message', data: { content: 'Spec reviewed by Copilot' } }),
            JSON.stringify({ type: 'result', exitCode: 0 })
          ].join('\n'))
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      AiProviders.add('copilot-cli', aiProviderCopilotCli)

      const ai = new Ai({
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
