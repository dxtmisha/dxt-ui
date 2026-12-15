import { EventEmitter } from 'node:events'
import { ErrorCenter } from '@dxtmisha/functional-basic'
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

    if (rawLine.startsWith('META:')) {
      return { type: 'metadata', id: rawLine.slice(5) }
    }

    return undefined
  }

  toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult {
    return this.toTextGenerateResult(stdoutText.trim(), displayModelId)
  }
}

class MockCli extends AiCli<AiCliConfig, MockCliParser> {
  createParserCalls: number = 0
  shouldThrowOnCreateParser: boolean = false

  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new AiCliConfig(MOCK_DESCRIPTOR, providerOptions))
  }

  protected createParser(): MockCliParser {
    this.createParserCalls += 1

    if (this.shouldThrowOnCreateParser) {
      throw new Error('Parser initialization failed')
    }

    return new MockCliParser()
  }
}

interface FakeChildProcess extends EventEmitter {
  stdout: EventEmitter
  stderr: EventEmitter
  killed: boolean
  exitCode: number | null
  signalCode: NodeJS.Signals | null
  kill: ReturnType<typeof vi.fn>
}

function createFakeProcess(): FakeChildProcess {
  const childProcess = new EventEmitter() as FakeChildProcess
  childProcess.stdout = new EventEmitter()
  childProcess.stderr = new EventEmitter()
  childProcess.killed = false
  childProcess.exitCode = null
  childProcess.signalCode = null
  childProcess.kill = vi.fn(() => {
    childProcess.killed = true
    return true
  })
  return childProcess
}

async function readAllStreamParts(stream: ReadableStream<AiCliStreamPart>): Promise<AiCliStreamPart[]> {
  const parts: AiCliStreamPart[] = []
  const reader = stream.getReader()

  try {
    while (true) {
      const { done, value } = await reader.read()

      if (done) {
        break
      }

      parts.push(value)
    }
  } finally {
    reader.releaseLock()
  }

  return parts
}

describe('AiCli', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Lazy manager accessors, createModel, and createFactory)', () => {
    it('lazily creates and memoizes sub-managers without eager parser instantiation', async () => {
      const cli = new MockCli({ mockCli: { command: '/bin/mock-1' } })

      expect(cli.createParserCalls).toBe(0)
      expect(cli.getConfig()).toBeInstanceOf(AiCliConfig)
      expect(cli.getConfig().getCommand()).toBe('/bin/mock-1')

      const prompt = cli.getPrompt()
      expect(prompt).toBeInstanceOf(AiCliPrompt)
      expect(cli.getPrompt()).toBe(prompt)
      expect(cli.createParserCalls).toBe(0)

      const processManager = cli.getProcessManager()
      expect(processManager).toBeInstanceOf(AiCliProcess)
      expect(cli.getProcessManager()).toBe(processManager)
      expect(cli.createParserCalls).toBe(0)

      const model = cli.createModel('custom-model')
      expect(model.modelId).toBe('custom-model')
      expect(cli.createParserCalls).toBe(0)

      const factory = await cli.createFactory()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()
      expect(cli.createParserCalls).toBe(0)

      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(MockCliParser)
      expect(cli.getParser()).toBe(parser)
      expect(cli.createParserCalls).toBe(1)

      const generator = cli.getGenerator()
      expect(generator).toBeInstanceOf(AiCliGenerate)
      expect(cli.getGenerator()).toBe(generator)

      const streamer = cli.getStreamer()
      expect(streamer).toBeInstanceOf(AiCliStream)
      expect(cli.getStreamer()).toBe(streamer)
      expect(cli.createParserCalls).toBe(1)
    })

    it('keeps separate AiCli instances completely isolated without shared mutable state', () => {
      const first = new MockCli({ mockCli: { command: '/bin/mock-1' } })
      const second = new MockCli({ mockCli: { command: '/bin/mock-2' } })

      expect(first.getConfig()).not.toBe(second.getConfig())
      expect(first.getConfig().getCommand()).toBe('/bin/mock-1')
      expect(second.getConfig().getCommand()).toBe('/bin/mock-2')

      expect(first.getPrompt()).not.toBe(second.getPrompt())
      expect(first.getParser()).not.toBe(second.getParser())
      expect(first.getProcessManager()).not.toBe(second.getProcessManager())
      expect(first.getGenerator()).not.toBe(second.getGenerator())
      expect(first.getStreamer()).not.toBe(second.getStreamer())
    })

    it('creates v4 LanguageModel with exact metadata, supportedUrls patterns, and factory bindings', async () => {
      const cli = new MockCli()

      const defaultModel = cli.createModel()
      expectTypeOf(defaultModel).toEqualTypeOf<AiCliLanguageModel>()
      expect(defaultModel.specificationVersion).toBe('v4')
      expect(defaultModel.provider).toBe('mock-cli')
      expect(defaultModel.modelId).toBe('default')

      const urlPatterns = defaultModel.supportedUrls
      expect(typeof urlPatterns === 'object' && urlPatterns !== null && '*/*' in urlPatterns).toBe(true)
      const patterns = (urlPatterns as Record<string, RegExp[]>)['*/*']
      expect(patterns?.[0]?.test('https://example.com/file.pdf')).toBe(true)
      expect(patterns?.[0]?.test('http://example.com/img.png')).toBe(true)
      expect(patterns?.[0]?.test('HTTPS://EXAMPLE.COM/UPPER')).toBe(true)
      expect(patterns?.[0]?.test('file:///etc/passwd')).toBe(false)
      expect(patterns?.[0]?.test('javascript:alert(1)')).toBe(false)
      expect(patterns?.[0]?.test('data:text/plain;base64,SGVsbG8=')).toBe(false)

      const factory = await cli.createFactory()
      const modelA = factory('model-alpha')
      const modelB = factory('model-beta')
      expect(typeof modelA === 'object' ? modelA.modelId : undefined).toBe('model-alpha')
      expect(typeof modelB === 'object' ? modelB.modelId : undefined).toBe('model-beta')
      expect(typeof modelA === 'object' ? modelA.provider : undefined).toBe('mock-cli')
    })
  })

  describe('Boundary values, empty/whitespace, nullish, and Unicode modelId inputs', () => {
    it('falls back to "default" for omitted, undefined, null, empty, and whitespace-only modelId', () => {
      const cli = new MockCli()

      expect(cli.createModel().modelId).toBe('default')
      expect(cli.createModel(undefined).modelId).toBe('default')
      expect(cli.createModel(null).modelId).toBe('default')
      expect(cli.createModel('').modelId).toBe('default')
      expect(cli.createModel('   \t\n\r  ').modelId).toBe('default')
    })

    it('guards against non-string runtime modelId values without crashing', () => {
      const cli = new MockCli()
      const createModelUntyped = cli.createModel.bind(cli) as (value: unknown) => AiCliLanguageModel

      expect(createModelUntyped(123).modelId).toBe('default')
      expect(createModelUntyped({}).modelId).toBe('default')
      expect(createModelUntyped(false).modelId).toBe('default')
    })

    it('trims surrounding whitespace and preserves valid Unicode or namespaced model IDs', () => {
      const cli = new MockCli()

      expect(cli.createModel('  gpt-custom  ').modelId).toBe('gpt-custom')
      expect(cli.createModel('\t openai/gpt-4o-mini \n').modelId).toBe('openai/gpt-4o-mini')
      expect(cli.createModel('  модель-v1-🚀-tiếng-Việt  ').modelId).toBe('модель-v1-🚀-tiếng-Việt')
    })
  })

  describe('Delegation of doGenerate and doStream', () => {
    it('delegates doGenerate and doStream directly via createModel() without calling createFactory() first', async () => {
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
      expect(spawnMock).toHaveBeenNthCalledWith(
        1,
        'mock-cli',
        ['--output-format', 'json', '--model', 'mock-model-1', '-p', 'Hello'],
        expect.objectContaining({ stdio: ['ignore', 'pipe', 'pipe'] })
      )

      const streamProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          streamProcess.stdout.emit('data', 'META:session-42\nDELTA:Chunk 1\n')
          streamProcess.emit('close', 0)
        })
        return streamProcess
      })

      const { stream } = await model.doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Stream' }] }]
      })

      const parts = await readAllStreamParts(stream)

      expect(parts).toContainEqual(expect.objectContaining({
        type: 'response-metadata',
        id: 'session-42',
        modelId: 'mock-model-1'
      }))
      expect(parts.some(part => part.type === 'text-delta' && part.delta === 'Chunk 1')).toBe(true)
      expect(parts[parts.length - 1]?.type).toBe('finish')
      expect(spawnMock).toHaveBeenNthCalledWith(
        2,
        'mock-cli',
        ['--output-format', 'stream-json', '--model', 'mock-model-1', '-p', 'Stream'],
        expect.objectContaining({ stdio: ['ignore', 'pipe', 'pipe'] })
      )
    })

    it('omits --model flag when modelId is empty or null while reporting "default" in metadata', async () => {
      const cli = new MockCli()
      const model = cli.createModel(null)

      const generateProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          generateProcess.stdout.emit('data', 'Default reply')
          generateProcess.emit('close', 0)
        })
        return generateProcess
      })

      const generateResult = await model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }]
      })

      expect(generateResult.content).toEqual([{ type: 'text', text: 'Default reply' }])
      expect(generateResult.response?.modelId).toBe('default')
      expect(spawnMock).toHaveBeenCalledWith(
        'mock-cli',
        ['--output-format', 'json', '-p', 'Ping'],
        expect.any(Object)
      )
    })

    it('reflects dynamic config updates across subsequent doGenerate invocations', async () => {
      const cli = new MockCli({ mockCli: { command: '/bin/cli-v1' } })
      const model = cli.createModel('model-x')

      const firstProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          firstProcess.stdout.emit('data', 'Reply 1')
          firstProcess.emit('close', 0)
        })
        return firstProcess
      })

      await model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'First' }] }]
      })

      cli.getConfig().setCommand('/bin/cli-v2')

      const secondProcess = createFakeProcess()
      spawnMock.mockImplementationOnce(() => {
        queueMicrotask(() => {
          secondProcess.stdout.emit('data', 'Reply 2')
          secondProcess.emit('close', 0)
        })
        return secondProcess
      })

      await model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Second' }] }]
      })

      expect(spawnMock).toHaveBeenNthCalledWith(1, '/bin/cli-v1', expect.any(Array), expect.any(Object))
      expect(spawnMock).toHaveBeenNthCalledWith(2, '/bin/cli-v2', expect.any(Array), expect.any(Object))
    })

    it('keeps multiple models from the same factory isolated in their resolved modelId', async () => {
      const cli = new MockCli()
      const factory = await cli.createFactory()
      const modelAlpha = factory('alpha') as AiCliLanguageModel
      const modelBeta = factory('beta') as AiCliLanguageModel

      const alphaProcess = createFakeProcess()
      const betaProcess = createFakeProcess()

      spawnMock
        .mockImplementationOnce(() => {
          queueMicrotask(() => {
            alphaProcess.stdout.emit('data', 'From A')
            alphaProcess.emit('close', 0)
          })
          return alphaProcess
        })
        .mockImplementationOnce(() => {
          queueMicrotask(() => {
            betaProcess.stdout.emit('data', 'From B')
            betaProcess.emit('close', 0)
          })
          return betaProcess
        })

      const [resultA, resultB] = await Promise.all([
        modelAlpha.doGenerate({ prompt: [{ role: 'user', content: [{ type: 'text', text: 'A' }] }] }),
        modelBeta.doGenerate({ prompt: [{ role: 'user', content: [{ type: 'text', text: 'B' }] }] })
      ])

      expect(resultA.response?.modelId).toBe('alpha')
      expect(resultB.response?.modelId).toBe('beta')
      expect(cli.createParserCalls).toBe(1)
    })
  })

  describe('Error handling, abort lifecycle, and SSR / non-DOM safety', () => {
    it('propagates ensureSpawn() failures cleanly from createFactory()', async () => {
      const cli = new MockCli()
      vi.spyOn(cli.getProcessManager(), 'ensureSpawn').mockRejectedValueOnce(
        new Error('Mock CLI requires Node.js child_process.spawn')
      )

      await expect(cli.createFactory()).rejects.toThrow('Mock CLI requires Node.js child_process.spawn')
    })

    it('does not cache failed createParser() attempts and recovers on subsequent calls', () => {
      const cli = new MockCli()
      cli.shouldThrowOnCreateParser = true

      expect(() => cli.getParser()).toThrow('Parser initialization failed')
      expect(cli.createParserCalls).toBe(1)

      cli.shouldThrowOnCreateParser = false
      const parser = cli.getParser()
      expect(parser).toBeInstanceOf(MockCliParser)
      expect(cli.createParserCalls).toBe(2)
      expect(cli.getParser()).toBe(parser)
      expect(cli.createParserCalls).toBe(2)
    })

    it('propagates pre-aborted AbortSignal without spawning a child process', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      const cli = new MockCli()
      const model = cli.createModel('mock-model')
      const controller = new AbortController()
      controller.abort(new Error('Cancelled by caller'))

      await expect(
        model.doGenerate({
          prompt: [{ role: 'user', content: [{ type: 'text', text: 'Abort me' }] }],
          abortSignal: controller.signal
        })
      ).rejects.toThrow('Cancelled by caller')

      expect(spawnMock).not.toHaveBeenCalled()
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'mock-cli',
        code: 'aborted'
      }))
    })

    it('instantiates and creates LanguageModel without triggering child_process spawn (SSR-safe)', () => {
      const cli = new MockCli({ mockCli: { command: '/usr/local/bin/mock' } })
      const model = cli.createModel('ssr-model')

      expect(model.specificationVersion).toBe('v4')
      expect(model.provider).toBe('mock-cli')
      expect(model.modelId).toBe('ssr-model')
      expect(spawnMock).not.toHaveBeenCalled()
    })
  })
})
