import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiSingle } from '../../AiSingle'
import { AiProviders } from '../../Ai/AiProviders'
import { AiCliGenerate } from '../AiCli/AiCliGenerate'
import { AiCliProcess } from '../AiCli/AiCliProcess'
import { AiCliPrompt } from '../AiCli/AiCliPrompt'
import { AiCliStream } from '../AiCli/AiCliStream'
import { AiAntigravityCLI } from '../AiAntigravityCLI'
import { AiAntigravityCliConfig } from '../AiAntigravityCLI/AiAntigravityCliConfig'
import { AiAntigravityCliParser } from '../AiAntigravityCLI/AiAntigravityCliParser'
import { aiProviderAntigravity } from '../../../functions/cli/aiProviderAntigravity'
import type { AiCliLanguageModel } from '../../../types/aiCliTypes'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { spawnMock } = vi.hoisted(() => ({
  spawnMock: vi.fn()
}))

vi.mock('node:child_process', () => ({
  spawn: spawnMock
}))

describe('AiAntigravityCLI', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Lazy manager getters, createModel, createFactory, and isolation)', () => {
    it('lazily initializes and memoizes sub-managers, isolates instances, and creates v4 LanguageModel instances', async () => {
      const cli = new AiAntigravityCLI({
        antigravity: {
          command: '/usr/bin/agy',
          cwd: '/tmp/project'
        }
      })
      const secondCli = new AiAntigravityCLI()

      expect(cli.getConfig()).toBeInstanceOf(AiAntigravityCliConfig)
      expect(cli.getConfig().getCommand()).toBe('/usr/bin/agy')
      expect(secondCli.getConfig().getCommand()).toBe('agy')

      const generator = cli.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(cli.getGenerator()).toBe(generator)
      expect(secondCli.getGenerator()).not.toBe(generator)

      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(AiAntigravityCliParser)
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
      expect(defaultModel.provider).toBe('antigravity-cli')
      expect(defaultModel.modelId).toBe('default')

      expect(cli.createModel('   ').modelId).toBe('default')

      const customModel = cli.createModel('  gemini-4-hydrogen  ')
      expect(customModel.modelId).toBe('gemini-4-hydrogen')

      const factory = await cli.createFactory()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
      const createdModel = factory('gemini-4-pro')
      expect(typeof createdModel === 'object' ? createdModel.modelId : undefined).toBe('gemini-4-pro')
    })
  })

  describe('End-to-end integration with single-request Ai client and URL attachments', () => {
    it('forwards HTTP(S) file URLs directly into agy -p via supportedUrls without network pre-fetch', async () => {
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
            status: 'SUCCESS',
            response: 'Spec reviewed'
          }))
          fakeProcess.emit('close', 0)
        })
        return fakeProcess
      })

      AiProviders.add('antigravity', aiProviderAntigravity)

      const ai = new AiSingle({
        provider: 'antigravity',
        model: 'gemini-4-hydrogen',
        logger: false
      })
      ai.getFiles().add({
        mime: 'application/pdf',
        url: 'https://example.com/architecture.pdf'
      })

      const reply = await ai.generate('Review architecture', false)
      expect(reply).toBe('Spec reviewed')
      expect(spawnMock).toHaveBeenCalledWith(
        'agy',
        [
          '--output-format',
          'json',
          '--model',
          'gemini-4-hydrogen',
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
