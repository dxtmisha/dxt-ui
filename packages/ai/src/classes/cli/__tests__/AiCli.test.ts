import { EventEmitter } from 'node:events'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type {
  AiCliDescriptor,
  AiCliGenerateResult,
  AiCliLanguageModel,
  AiCliStreamAction,
  AiCliStreamPart
} from '../../../types/aiCliTypes'
import type { AiCallOptions, AiProviderFactory } from '../../../types/aiTypes'
import { AiCli } from '../AiCli'
import { AiCliConfig } from '../AiCli/AiCliConfig'
import { AiCliGenerate } from '../AiCli/AiCliGenerate'
import { AiCliParser } from '../AiCli/AiCliParser'
import { AiCliProcess } from '../AiCli/AiCliProcess'
import { AiCliPrompt } from '../AiCli/AiCliPrompt'
import { AiCliStream } from '../AiCli/AiCliStream'

const { spawnMock } = vi.hoisted(() => ({
  spawnMock: vi.fn()
}))

vi.mock('node:child_process', () => ({
  spawn: spawnMock
}))

const MOCK_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'mock-cli',
  displayName: 'Mock CLI',
  optionsKey: 'mockCli',
  defaultCommand: 'mock-cli'
}

class MockCliParser extends AiCliParser {
  constructor() {
    super(MOCK_DESCRIPTOR)
  }

  parseStreamLine(rawLine: string): AiCliStreamAction | undefined {
    if (rawLine.startsWith('DELTA:')) {
      return { type: 'text-delta', delta: rawLine.slice(6) }
    }

    return undefined
  }

  toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult {
    return this.toTextGenerateResult(stdoutText.trim(), displayModelId)
  }
}

class MockCli extends AiCli<AiCliConfig, MockCliParser> {
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new AiCliConfig(MOCK_DESCRIPTOR, providerOptions))
  }

  protected createParser(): MockCliParser {
    return new MockCliParser()
  }
}

interface FakeChildProcess extends EventEmitter {
  stdout: EventEmitter
  stderr: EventEmitter
  killed: boolean
  kill: ReturnType<typeof vi.fn>
}

function createFakeProcess(): FakeChildProcess {
  const childProcess = new EventEmitter() as FakeChildProcess
  childProcess.stdout = new EventEmitter()
  childProcess.stderr = new EventEmitter()
  childProcess.killed = false
  childProcess.kill = vi.fn(() => {
    childProcess.killed = true
    return true
  })
  return childProcess
}

describe('AiCli', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Lazy manager accessors, createModel, and createFactory)', () => {
    it('lazily creates and memoizes sub-managers and keeps separate instances isolated', async () => {
      const first = new MockCli({ mockCli: { command: '/bin/mock-1' } })
      const second = new MockCli({ mockCli: { command: '/bin/mock-2' } })

      expect(first.getConfig()).toBeInstanceOf(AiCliConfig)
      expect(first.getConfig().getCommand()).toBe('/bin/mock-1')
      expect(second.getConfig().getCommand()).toBe('/bin/mock-2')

      const prompt = first.getPrompt()
      expect(prompt).toBeInstanceOf(AiCliPrompt)
      expect(first.getPrompt()).toBe(prompt)
      expect(second.getPrompt()).not.toBe(prompt)

      const parser = first.getParser()
      expect(parser).toBeInstanceOf(MockCliParser)
      expect(first.getParser()).toBe(parser)

      const processManager = first.getProcessManager()
      expect(processManager).toBeInstanceOf(AiCliProcess)
      expect(first.getProcessManager()).toBe(processManager)

      const generator = first.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(first.getGenerator()).toBe(generator)

      const streamer = first.getStreamer()
      expect(streamer).toBeInstanceOf(AiCliStream)
      expect(first.getStreamer()).toBe(streamer)

      const factory = await first.createFactory()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

      const model = factory('custom-model')
      expect(typeof model === 'object' ? model.modelId : undefined).toBe('custom-model')
    })

    it('creates v4 LanguageModel with default/trimmed modelId and supportedUrls patterns', () => {
      const cli = new MockCli()

      const defaultModel = cli.createModel()
      expectTypeOf(defaultModel).toEqualTypeOf<AiCliLanguageModel>()
      expect(defaultModel.specificationVersion).toBe('v4')
      expect(defaultModel.provider).toBe('mock-cli')
      expect(defaultModel.modelId).toBe('default')

      const whitespaceModel = cli.createModel('   ')
      expect(whitespaceModel.modelId).toBe('default')

      const trimmedModel = cli.createModel('  gpt-custom  ')
      expect(trimmedModel.modelId).toBe('gpt-custom')

      const urlPatterns = defaultModel.supportedUrls
      expect(typeof urlPatterns === 'object' && urlPatterns !== null && '*/*' in urlPatterns).toBe(true)
      const patterns = (urlPatterns as Record<string, RegExp[]>)['*/*']
      expect(patterns?.[0]?.test('https://example.com/file.pdf')).toBe(true)
      expect(patterns?.[0]?.test('http://example.com/img.png')).toBe(true)
      expect(patterns?.[0]?.test('file:///etc/passwd')).toBe(false)
    })
  })

  describe('Delegation of doGenerate and doStream', () => {
    it('delegates doGenerate and doStream to generator and streamer with resolved modelId', async () => {
      const cli = new MockCli()
      const model = cli.createModel('  mock-model-1  ')

      const generateProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          generateProcess.stdout.emit('data', 'Generated reply')
          generateProcess.emit('close', 0)
        })
        return generateProcess
      })

      const generateResult = await model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Hello' }] }]
      })
      expect(generateResult.content).toEqual([{ type: 'text', text: 'Generated reply' }])
      expect(generateResult.response?.modelId).toBe('mock-model-1')

      const streamProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          streamProcess.stdout.emit('data', 'DELTA:Chunk 1\n')
          streamProcess.emit('close', 0)
        })
        return streamProcess
      })

      const { stream } = await model.doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Stream' }] }]
      })

      const parts: AiCliStreamPart[] = []
      const reader = stream.getReader()
      while (true) {
        const { done, value } = await reader.read()
        if (done) {
          break
        }
        parts.push(value)
      }

      expect(parts.some(part => part.type === 'text-delta' && part.delta === 'Chunk 1')).toBe(true)
      expect(parts[parts.length - 1]?.type).toBe('finish')
    })
  })
})
