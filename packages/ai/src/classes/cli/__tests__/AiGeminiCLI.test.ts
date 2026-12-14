import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { Ai } from '../../Ai'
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

describe('AiGeminiCLI', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Lazy manager getters, createModel, and createFactory)', () => {
    it('lazily initializes and memoizes sub-managers and creates v4 LanguageModel instances', async () => {
      const cli = new AiGeminiCLI({
        geminiCli: {
          command: '/usr/bin/gemini',
          cwd: '/tmp/project'
        }
      })

      expect(cli.getConfig()).toBeInstanceOf(AiGeminiCliConfig)
      expect(cli.getConfig().getCommand()).toBe('/usr/bin/gemini')

      const generator = cli.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(cli.getGenerator()).toBe(generator)

      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(AiGeminiCliParser)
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

  describe('End-to-end integration with single-request Ai client and URL attachments', () => {
    it('forwards HTTP(S) file URLs directly into gemini --output-format json via supportedUrls without network pre-fetch', async () => {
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
        return fakeProcess
      })

      AiProviders.add('gemini-cli', aiProviderGeminiCli)

      const ai = new Ai({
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
