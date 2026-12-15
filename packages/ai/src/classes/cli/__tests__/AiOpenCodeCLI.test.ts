import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { Ai } from '../../Ai'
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

describe('AiOpenCodeCLI', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Lazy manager getters, createModel, and createFactory)', () => {
    it('lazily initializes and memoizes sub-managers and creates v4 LanguageModel instances', async () => {
      const cli = new AiOpenCodeCLI({
        openCodeCli: {
          command: '/opt/homebrew/bin/opencode',
          cwd: '/tmp/project'
        }
      })

      expect(cli.getConfig()).toBeInstanceOf(AiOpenCodeCliConfig)
      expect(cli.getConfig().getCommand()).toBe('/opt/homebrew/bin/opencode')

      const generator = cli.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(cli.getGenerator()).toBe(generator)

      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(AiOpenCodeCliParser)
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

  describe('End-to-end integration with single-request Ai client and URL attachments', () => {
    it('forwards HTTP(S) file URLs directly into opencode run --format json via supportedUrls without network pre-fetch', async () => {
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
            JSON.stringify({ type: 'step_start', sessionID: 'ses_1' }),
            JSON.stringify({ type: 'text', sessionID: 'ses_1', part: { type: 'text', text: 'Spec reviewed by OpenCode' } }),
            JSON.stringify({ type: 'step_finish', sessionID: 'ses_1', part: { reason: 'stop' } })
          ].join('\n'))
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      AiProviders.add('opencode-cli', aiProviderOpenCodeCli)

      const ai = new Ai({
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
