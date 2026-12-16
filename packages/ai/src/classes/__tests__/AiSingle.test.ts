import { jsonSchema, tool } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiSingle } from '../AiSingle'
import { AiConfig } from '../Ai/AiConfig'
import { AiContents } from '../Ai/AiContents'
import { AiFiles } from '../Ai/AiFiles'
import { AiImages } from '../Ai/AiImages'
import { AiLogger } from '../Ai/AiLogger'
import { AiModel } from '../Ai/AiModel'
import { AiPrompt } from '../Ai/AiPrompt'
import { AiProviders } from '../Ai/AiProviders'
import { AiRunner } from '../Ai/AiRunner'
import { AiTools } from '../Ai/AiTools'
import type { AiGenerateResult, AiProviderWrapper, AiStreamEvent, AiTotalUsage } from '../../types/aiTypes'

const { generateTextMock, streamTextMock } = vi.hoisted(() => ({
  generateTextMock: vi.fn(),
  streamTextMock: vi.fn()
}))

vi.mock('ai', async importOriginal => ({
  ...(await importOriginal<typeof import('ai')>()),
  generateText: generateTextMock,
  streamText: streamTextMock
}))

describe('AiSingle', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Lazy managers, generation, and reset)', () => {
    it('accumulates and resets prompt, images, files, and contents and initializes lazily via AiProviders', async () => {
      vi.spyOn(console, 'log').mockImplementation(() => {})
      generateTextMock.mockResolvedValue({ text: 'generated reply' })

      const mockModel = { modelId: 'grok-3' } as never
      const providerFactory = vi.fn().mockReturnValue(mockModel)
      const wrapper = vi.fn<AiProviderWrapper>().mockResolvedValue(providerFactory)
      AiProviders.add('xai', wrapper)

      const ai = new AiSingle({
        provider: 'xai',
        key: 'api-key-1',
        model: 'grok-3',
        compress: { maxSize: 1024, mime: 'image/webp' },
        options: { temperature: 0.2 }
      })

      expect(ai.getConfig().isCompress()).toBe(true)
      expect(ai.getConfig().getCompress()).toEqual({ maxSize: 1024, mime: 'image/webp' })

      ai.getImages().add({ mime: 'image/png', base64: 'abc' })
      ai.getFiles().add({ mime: 'application/pdf', filename: 'doc.pdf', base64: 'pdf123' })
      ai.getContents().add('Static doc')
      ai.getPrompt().add('System rule')

      expect(ai.getPrompt().get()).toBe('\nSystem rule')
      expect(ai.getImages().get()).toEqual([{ mime: 'image/png', base64: 'abc' }])
      expect(ai.getFiles().get()).toEqual([{ mime: 'application/pdf', filename: 'doc.pdf', base64: 'pdf123' }])
      expect(ai.getContents().get()).toEqual(['Static doc'])

      const result = await ai.generate('Build Button', false)
      expect(result).toBe('generated reply')
      expect(wrapper).toHaveBeenCalledWith({
        provider: 'xai',
        key: 'api-key-1',
        model: 'grok-3',
        compress: { maxSize: 1024, mime: 'image/webp' },
        options: { temperature: 0.2 }
      })
      expect(providerFactory).toHaveBeenCalledWith('grok-3')
      expect(generateTextMock).toHaveBeenCalledWith({
        temperature: 0.2,
        maxRetries: 0,
        model: mockModel,
        system: 'System rule',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'file', mediaType: 'image/png', data: 'abc' },
              { type: 'file', mediaType: 'application/pdf', filename: 'doc.pdf', data: 'pdf123' },
              { type: 'text', text: 'Static doc' },
              { type: 'text', text: 'Build Button' }
            ]
          }
        ]
      })

      // Switching model reuses providerFactory without re-importing wrapper
      ai.getConfig().setModel('grok-4')
      expect(providerFactory).toHaveBeenCalledWith('grok-4')

      // Updating compress in config syncs AiImages without resetting client
      ai.getConfig().setCompress({ maxSize: 640, mime: 'image/jpeg' })
      expect(ai.getConfig().getCompress()).toEqual({ maxSize: 640, mime: 'image/jpeg' })
      ai.getConfig().setCompress(false)
      expect(ai.getConfig().isCompress()).toBe(false)

      // Switching key resets initialized client
      ai.getConfig().setKey('api-key-2')
      await ai.generate('Second call', false)
      expect(wrapper).toHaveBeenCalledTimes(2)
      expect(wrapper).toHaveBeenLastCalledWith({
        provider: 'xai',
        key: 'api-key-2',
        model: 'grok-4',
        compress: false,
        options: { temperature: 0.2 }
      })

      expect(ai.reset()).toBe(ai)
      expect(ai.getPrompt().get()).toBe('')
      expect(ai.getImages().get()).toEqual([])
      expect(ai.getFiles().get()).toEqual([])
      expect(ai.getContents().get()).toEqual([])
    })

    it('exposes exact return types for manager getters and generation methods', () => {
      const ai = new AiSingle()

      expectTypeOf(ai.getConfig()).toEqualTypeOf<AiConfig>()
      expectTypeOf(ai.getContents()).toEqualTypeOf<AiContents>()
      expectTypeOf(ai.getFiles()).toEqualTypeOf<AiFiles>()
      expectTypeOf(ai.getImages()).toEqualTypeOf<AiImages>()
      expectTypeOf(ai.getLogger()).toEqualTypeOf<AiLogger>()
      expectTypeOf(ai.getModel()).toEqualTypeOf<AiModel>()
      expectTypeOf(ai.getPrompt()).toEqualTypeOf<AiPrompt>()
      expectTypeOf(ai.getRunner()).toEqualTypeOf<AiRunner>()
      expectTypeOf(ai.getTools()).toEqualTypeOf<AiTools>()
      expectTypeOf(ai.getTotalUsage()).toEqualTypeOf<AiTotalUsage>()
      expectTypeOf(ai.generate('hi')).toEqualTypeOf<Promise<string>>()
      expectTypeOf(ai.generateFullStream('hi')).toEqualTypeOf<AsyncGenerator<AiStreamEvent>>()
      expectTypeOf(ai.generateResult('hi')).toEqualTypeOf<Promise<AiGenerateResult>>()
      expectTypeOf(
        ai.generateObject<{ ok: boolean }>({ type: 'object', properties: { ok: { type: 'boolean' } } }, 'hi')
      ).toEqualTypeOf<Promise<{ ok: boolean } | undefined>>()
      expectTypeOf(
        ai.generateObjectResult<{ ok: boolean }>({ type: 'object', properties: { ok: { type: 'boolean' } } }, 'hi')
      ).toEqualTypeOf<Promise<AiGenerateResult<{ ok: boolean }>>>()
      expectTypeOf(ai.generateStream('hi')).toEqualTypeOf<AsyncGenerator<string>>()
    })
  })

  describe('Structured result, tools, stopWhen, and schema-validated JSON output', () => {
    it('returns status, text, usage, finishReason, and transparent errors via generateResult() and getLastResult()', async () => {
      const model = { modelId: 'gpt-4o' } as never
      AiProviders.add('openai', () => model)

      const usage = {
        inputTokens: 25,
        outputTokens: 15,
        totalTokens: 40,
        inputTokenDetails: { noCacheTokens: 25, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 15, reasoningTokens: 0 }
      }

      generateTextMock.mockResolvedValueOnce({
        text: 'Detailed reply',
        finishReason: 'stop',
        usage
      })

      const ai = new AiSingle({
        provider: 'openai',
        model: 'gpt-4o',
        logger: false
      })

      const success = await ai.generateResult('Hello')
      expect(success).toEqual({
        status: 'success',
        completed: true,
        text: 'Detailed reply',
        finishReason: 'stop',
        usage
      })
      expect(ai.getLastResult()).toEqual(success)

      const rateLimitError = new Error('Rate limit exceeded')
      generateTextMock.mockRejectedValueOnce(rateLimitError)

      const failed = await ai.generateResult('Hello again')
      expect(failed).toEqual({
        status: 'error',
        completed: false,
        text: '',
        error: rateLimitError
      })
      expect(ai.getLastResult()).toEqual(failed)
    })

    it('forwards registered tools, toolChoice, and stopWhen to generateText() and exposes toolCalls/toolResults', async () => {
      const model = { modelId: 'gpt-4o' } as never
      AiProviders.add('openai', () => model)

      const lookupOrder = tool({
        description: 'Lookup order by id',
        inputSchema: jsonSchema<{ id: string }>({
          type: 'object',
          properties: { id: { type: 'string' } },
          required: ['id']
        }),
        execute: async ({ id }) => ({ id, state: 'delivered' })
      })

      const toolCalls = [{ type: 'tool-call', toolCallId: 'c1', toolName: 'lookupOrder', input: { id: '42' } }]
      const toolResults = [{ type: 'tool-result', toolCallId: 'c1', toolName: 'lookupOrder', input: { id: '42' }, output: { id: '42', state: 'delivered' } }]

      generateTextMock.mockResolvedValueOnce({
        text: 'Order #42 was delivered.',
        finishReason: 'stop',
        toolCalls,
        toolResults
      })

      const ai = new AiSingle({
        provider: 'openai',
        model: 'gpt-4o',
        logger: false,
        tools: { lookupOrder },
        stopWhen: 4,
        toolChoice: 'auto'
      })

      const result = await ai.generateResult('Status of order #42?')
      expect(result.status).toBe('success')
      expect(result.text).toBe('Order #42 was delivered.')
      expect(result.toolCalls).toEqual(toolCalls)
      expect(result.toolResults).toEqual(toolResults)
      expect(generateTextMock).toHaveBeenCalledWith(expect.objectContaining({
        model,
        tools: { lookupOrder },
        toolChoice: 'auto',
        stopWhen: expect.any(Function)
      }))
    })

    it('generates structured JSON objects via generateObject() and generateObjectResult()', async () => {
      const model = { modelId: 'gpt-4o' } as never
      AiProviders.add('openai', () => model)

      type LeadInfo = {
        name: string
        intent: 'buy' | 'support'
      }

      const leadSchema = {
        type: 'object',
        properties: {
          name: { type: 'string' },
          intent: { type: 'string', enum: ['buy', 'support'] }
        },
        required: ['name', 'intent']
      } as const

      generateTextMock
        .mockResolvedValueOnce({
          text: '{"name":"Anna","intent":"buy"}',
          output: { name: 'Anna', intent: 'buy' },
          finishReason: 'stop'
        })
        .mockRejectedValueOnce(new Error('Schema mismatch'))

      const ai = new AiSingle({
        provider: 'openai',
        model: 'gpt-4o',
        logger: false
      })

      const lead = await ai.generateObject<LeadInfo>(
        { schema: leadSchema, name: 'LeadInfo', description: 'Client lead extraction' },
        'Hi, I am Anna and I want to buy a subscription'
      )

      expect(lead).toEqual({ name: 'Anna', intent: 'buy' })
      expect(generateTextMock).toHaveBeenCalledWith(expect.objectContaining({
        model,
        output: expect.objectContaining({ name: 'object' })
      }))

      const failedResult = await ai.generateObjectResult<LeadInfo>(leadSchema, 'Malformed')
      expect(failedResult.status).toBe('error')
      expect(failedResult.output).toBeUndefined()
      expect(failedResult.error).toBeInstanceOf(Error)
    })
  })

  describe('Retries forwarding, error handling, and streaming', () => {
    it('forwards maxRetries to generateText() and handles exitOnError', async () => {
      vi.spyOn(console, 'log').mockImplementation(() => {})
      vi.spyOn(console, 'error').mockImplementation(() => {})
      const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never)

      generateTextMock.mockResolvedValueOnce({ text: 'recovered' })

      AiProviders.add('mock', () => ({ modelId: 'model-1' } as never))

      const ai = new AiSingle({
        key: 'key',
        model: 'model-1',
        provider: 'mock',
        maxRetries: 2
      })

      expect(await ai.generate('Ping', false)).toBe('recovered')
      expect(generateTextMock).toHaveBeenCalledWith(expect.objectContaining({
        maxRetries: 2
      }))

      ai.getConfig().setMaxRetries(0)
      generateTextMock.mockRejectedValueOnce(new Error('fatal'))
      expect(await ai.generate('Fail', true)).toBe('')
      expect(exitSpy).toHaveBeenCalledWith(1)
    })

    it('streams non-empty chunks from generateStream() and compresses images when enabled', async () => {
      const model = { modelId: 'stream-model' } as never
      AiProviders.add('mock', () => model)

      streamTextMock.mockReturnValue({
        textStream: (async function* () {
          yield 'Hello '
          yield ''
          yield 'stream'
        })()
      })

      const ai = new AiSingle({
        provider: 'mock',
        model: 'stream-model',
        logger: false,
        compress: true
      })
      const compressSpy = vi.spyOn(ai.getImages(), 'compress').mockResolvedValue(ai.getImages())
      ai.getPrompt().add('Stream system')

      const chunks: string[] = []
      for await (const chunk of ai.generateStream('Stream me')) {
        chunks.push(chunk)
      }

      expect(compressSpy).toHaveBeenCalledTimes(1)
      expect(streamTextMock).toHaveBeenCalledWith(expect.objectContaining({
        model,
        system: 'Stream system'
      }))
      expect(chunks).toEqual(['Hello ', 'stream'])
    })

    it('returns empty string from generate() and yields nothing from generateStream() when no provider is configured', async () => {
      const ai = new AiSingle({ logger: false })

      expect(await ai.generate('No provider', false)).toBe('')

      const chunks: string[] = []
      for await (const chunk of ai.generateStream('No provider')) {
        chunks.push(chunk)
      }
      expect(chunks).toEqual([])
      expect(generateTextMock).not.toHaveBeenCalled()
      expect(streamTextMock).not.toHaveBeenCalled()
    })

    it('supports single-request builder execution without contents argument, forwards headers, and does not retain chat history', async () => {
      generateTextMock
        .mockResolvedValueOnce({ text: 'first response' })
        .mockResolvedValueOnce({ text: 'second response' })

      const model = { modelId: 'claude-sonnet' } as never
      AiProviders.add('claude', () => model)

      const ai = new AiSingle({
        provider: 'claude',
        model: 'claude-sonnet',
        headers: { 'x-tenant': 'dxt' },
        logger: false
      })

      ai.getContents().add('Analyze attached spec')
      ai.getFiles().add({ mime: 'application/pdf', filename: 'spec.pdf', base64: 'JVBERi0=' })

      // Call generate() with omitted contents -> no trailing empty { type: 'text', text: '' } block
      expect(await ai.generate(undefined, false)).toBe('first response')
      expect(generateTextMock).toHaveBeenNthCalledWith(1, {
        maxRetries: 0,
        headers: { 'x-tenant': 'dxt' },
        model,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'file', mediaType: 'application/pdf', filename: 'spec.pdf', data: 'JVBERi0=' },
              { type: 'text', text: 'Analyze attached spec' }
            ]
          }
        ]
      })

      // Second stateless 1-shot call after reset() with empty input still emits a valid non-empty content array
      ai.reset()
      expect(await ai.generate('', false)).toBe('second response')
      expect(generateTextMock).toHaveBeenNthCalledWith(2, {
        maxRetries: 0,
        headers: { 'x-tenant': 'dxt' },
        model,
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: '' }
            ]
          }
        ]
      })
    })

    it('routes generate() and streamText() errors via AiLogger while forwarding maxRetries', async () => {
      const customLogger = vi.fn()
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

      const model = { modelId: 'gpt-4o' } as never
      const flakyWrapper = vi.fn<AiProviderWrapper>()
        .mockRejectedValueOnce(new Error('SDK import timeout'))
        .mockResolvedValueOnce(model)

      AiProviders.add('flaky-sdk', flakyWrapper)
      generateTextMock.mockResolvedValueOnce({ text: 'ok after init' })

      const ai = new AiSingle({
        provider: 'flaky-sdk',
        model: 'gpt-4o',
        maxRetries: 1,
        logger: customLogger
      })

      expect(await ai.generate('Run task', false)).toBe('')
      expect(flakyWrapper).toHaveBeenCalledTimes(1)
      expect(customLogger).toHaveBeenCalledWith('error', '[Ai] Generation error:', expect.any(Error))

      expect(await ai.generate('Run task', false)).toBe('ok after init')
      expect(generateTextMock).toHaveBeenCalledWith(expect.objectContaining({
        maxRetries: 1
      }))

      // Stream error routing through AiLogger instead of raw console.error
      streamTextMock.mockImplementationOnce((options: { onError?: (event: { error: unknown }) => void }) => {
        options.onError?.({ error: new Error('Stream interrupted') })
        return {
          textStream: (async function* () {
            yield 'partial'
          })()
        }
      })

      const chunks: string[] = []
      for await (const chunk of ai.generateStream()) {
        chunks.push(chunk)
      }

      expect(chunks).toEqual(['partial'])
      expect(streamTextMock).toHaveBeenCalledWith(expect.objectContaining({
        maxRetries: 1,
        onError: expect.any(Function)
      }))
      expect(customLogger).toHaveBeenCalledWith('error', '[Ai] Stream generation error:', expect.any(Error))
      expect(consoleErrorSpy).not.toHaveBeenCalled()
    })

    it('streams typed events via generateFullStream() and tracks cumulative totalUsage()', async () => {
      AiProviders.add('mock', () => ({ modelId: 'gpt-4o' } as never))

      const usage = {
        inputTokens: 8,
        outputTokens: 6,
        totalTokens: 14,
        inputTokenDetails: { noCacheTokens: 8, cacheReadTokens: 0, cacheWriteTokens: 0 },
        outputTokenDetails: { textTokens: 6, reasoningTokens: 0 }
      }

      streamTextMock.mockReturnValueOnce({
        fullStream: (async function* () {
          yield { type: 'reasoning-delta', text: 'Step 1' }
          yield { type: 'text-delta', text: 'Final' }
        })(),
        usage: Promise.resolve(usage),
        finishReason: Promise.resolve('stop')
      })

      const ai = new AiSingle({ provider: 'mock', model: 'gpt-4o', logger: false })
      const events = []
      for await (const event of ai.generateFullStream('Compute')) {
        events.push(event)
      }

      expect(events.map(event => event.type)).toEqual(['reasoning', 'text', 'finish'])
      expect(ai.getTotalUsage()).toEqual({
        inputTokens: 8,
        outputTokens: 6,
        totalTokens: 14,
        requests: 1
      })
      ai.resetTotalUsage()
      expect(ai.getTotalUsage().requests).toBe(0)
    })

    it('forwards timeoutMs as native timeout across generate, generateObjectResult, generateStream, and generateFullStream', async () => {
      const model = { modelId: 'gpt-4o' } as never
      AiProviders.add('mock', () => model)

      generateTextMock
        .mockResolvedValueOnce({ text: 'timed text', finishReason: 'stop' })
        .mockResolvedValueOnce({ text: '{"ok":true}', output: { ok: true }, finishReason: 'stop' })

      streamTextMock
        .mockReturnValueOnce({
          textStream: (async function* () {
            yield 'chunk'
          })()
        })
        .mockReturnValueOnce({
          fullStream: (async function* () {
            yield { type: 'text-delta', text: 'event' }
          })(),
          finishReason: Promise.resolve('stop')
        })

      const ai = new AiSingle({
        provider: 'mock',
        model: 'gpt-4o',
        timeoutMs: 15000,
        logger: false
      })

      expect(await ai.generate('Hello', false)).toBe('timed text')
      expect(generateTextMock).toHaveBeenNthCalledWith(1, expect.objectContaining({
        timeout: 15000
      }))

      const objectResult = await ai.generateObjectResult<{ ok: boolean }>(
        { type: 'object', properties: { ok: { type: 'boolean' } }, required: ['ok'] },
        'Check'
      )
      expect(objectResult.output).toEqual({ ok: true })
      expect(generateTextMock).toHaveBeenNthCalledWith(2, expect.objectContaining({
        timeout: 15000
      }))

      const chunks: string[] = []
      for await (const chunk of ai.generateStream('Stream')) {
        chunks.push(chunk)
      }
      expect(chunks).toEqual(['chunk'])
      expect(streamTextMock).toHaveBeenNthCalledWith(1, expect.objectContaining({
        timeout: 15000
      }))

      const events: AiStreamEvent[] = []
      for await (const event of ai.generateFullStream('Full stream')) {
        events.push(event)
      }
      expect(events.map(event => event.type)).toEqual(['text', 'finish'])
      expect(streamTextMock).toHaveBeenNthCalledWith(2, expect.objectContaining({
        timeout: 15000
      }))
    })
  })

  describe('AbortSignal cancellation, early stream termination, and boundary conditions', () => {
    it('aborts cleanly without calling provider or process.exit when AbortSignal is already aborted', async () => {
      const model = { modelId: 'gpt-4o' } as never
      AiProviders.add('mock', () => model)
      const exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => undefined) as never)

      const ai = new AiSingle({ provider: 'mock', model: 'gpt-4o', logger: false })
      const controller = new AbortController()
      const abortReason = new Error('User cancelled')
      controller.abort(abortReason)

      expect(await ai.generate('Cancelled', true, controller.signal)).toBe('')
      expect(exitSpy).not.toHaveBeenCalled()
      expect(ai.getLastResult()).toEqual({
        status: 'aborted',
        completed: false,
        text: '',
        error: abortReason
      })

      const objectValue = await ai.generateObject<{ ok: boolean }>(
        { type: 'object', properties: { ok: { type: 'boolean' } } },
        'Cancelled object',
        true,
        controller.signal
      )
      expect(objectValue).toBeUndefined()
      expect(exitSpy).not.toHaveBeenCalled()
      expect(ai.getLastResult()?.status).toBe('aborted')

      const streamChunks: string[] = []
      for await (const chunk of ai.generateStream('Cancelled stream', controller.signal)) {
        streamChunks.push(chunk)
      }
      expect(streamChunks).toEqual([])
      expect(ai.getLastResult()?.status).toBe('aborted')

      const fullEvents: AiStreamEvent[] = []
      for await (const event of ai.generateFullStream('Cancelled full stream', controller.signal)) {
        fullEvents.push(event)
      }
      expect(fullEvents).toEqual([
        {
          type: 'finish',
          result: {
            status: 'aborted',
            completed: false,
            text: '',
            error: abortReason
          }
        }
      ])

      expect(generateTextMock).not.toHaveBeenCalled()
      expect(streamTextMock).not.toHaveBeenCalled()
    })

    it('records aborted status with partial text when consumer breaks out of generateStream() or generateFullStream() early', async () => {
      AiProviders.add('mock', () => ({ modelId: 'gpt-4o' } as never))

      streamTextMock
        .mockReturnValueOnce({
          textStream: (async function* () {
            yield 'Part 1 '
            yield 'Part 2'
          })()
        })
        .mockReturnValueOnce({
          fullStream: (async function* () {
            yield { type: 'text-delta', text: 'Alpha ' }
            yield { type: 'text-delta', text: 'Beta' }
          })()
        })

      const ai = new AiSingle({ provider: 'mock', model: 'gpt-4o', logger: false })

      for await (const chunk of ai.generateStream('Break early')) {
        expect(chunk).toBe('Part 1 ')
        break
      }
      expect(ai.getLastResult()).toEqual({
        status: 'aborted',
        completed: false,
        text: 'Part 1 '
      })

      for await (const event of ai.generateFullStream('Break full early')) {
        expect(event).toEqual({ type: 'text', text: 'Alpha ' })
        break
      }
      expect(ai.getLastResult()).toEqual({
        status: 'aborted',
        completed: false,
        text: 'Alpha '
      })
    })

    it('returns undefined from generateObject() when unconfigured and compresses images before building messages', async () => {
      const unconfigured = new AiSingle({ logger: false })
      const schema = {
        type: 'object',
        properties: { title: { type: 'string' } },
        required: ['title']
      } as const

      expect(await unconfigured.generateObject<{ title: string }>(schema, 'Extract')).toBeUndefined()
      expect(unconfigured.getLastResult()).toEqual({
        status: 'no-model',
        completed: false,
        text: ''
      })

      const model = { modelId: 'gpt-4o' } as never
      AiProviders.add('mock', () => model)
      generateTextMock.mockResolvedValueOnce({
        text: '{"title":"Compressed"}',
        output: { title: 'Compressed' },
        finishReason: 'stop'
      })

      const ai = new AiSingle({
        provider: 'mock',
        model: 'gpt-4o',
        compress: true,
        logger: false
      })
      ai.getPrompt().add('Extract title')
      ai.getImages().add({ mime: 'image/png', base64: 'raw-data' })
      const compressSpy = vi.spyOn(ai.getImages(), 'compress').mockImplementation(async () => {
        ai.getImages().reset().add({ mime: 'image/webp', base64: 'compressed-data' })
        return ai.getImages()
      })

      const result = await ai.generateObject<{ title: string }>(schema, 'Inspect image')
      expect(result).toEqual({ title: 'Compressed' })
      expect(compressSpy).toHaveBeenCalledTimes(1)
      expect(generateTextMock).toHaveBeenCalledWith(expect.objectContaining({
        model,
        system: 'Extract title',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'file', mediaType: 'image/webp', data: 'compressed-data' },
              { type: 'text', text: 'Inspect image' }
            ]
          }
        ]
      }))
    })
  })

  describe('Multilingual Unicode inputs and instance isolation', () => {
    it('preserves Cyrillic, Vietnamese diacritics, CJK, and Emoji across prompt, contents, and structured output', async () => {
      const model = { modelId: 'gpt-4o' } as never
      AiProviders.add('mock', () => model)

      const multilingualPayload = {
        greeting: 'Привет, Nguyễn! Học tiếng Việt 🚀 👨‍👩‍👧‍👦 你好'
      }

      generateTextMock.mockResolvedValueOnce({
        text: JSON.stringify(multilingualPayload),
        output: multilingualPayload,
        finishReason: 'stop'
      })

      const ai = new AiSingle({ provider: 'mock', model: 'gpt-4o', logger: false })
      ai.getPrompt().add('Отвечай на tiếng Việt и 日本語')

      const output = await ai.generateObject<{ greeting: string }>(
        {
          type: 'object',
          properties: { greeting: { type: 'string' } },
          required: ['greeting']
        },
        'Привет Nguyễn 🚀 你好'
      )

      expect(output).toEqual(multilingualPayload)
      expect(generateTextMock).toHaveBeenCalledWith(expect.objectContaining({
        system: 'Отвечай на tiếng Việt и 日本語',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: 'Привет Nguyễn 🚀 你好' }
            ]
          }
        ]
      }))
    })

    it('keeps state, results, and cumulative usage isolated across separate Ai instances', async () => {
      AiProviders.add('mock', () => ({ modelId: 'gpt-4o' } as never))

      generateTextMock
        .mockResolvedValueOnce({
          text: 'reply-A',
          finishReason: 'stop',
          usage: {
            inputTokens: 10,
            outputTokens: 5,
            totalTokens: 15,
            inputTokenDetails: { noCacheTokens: 10, cacheReadTokens: 0, cacheWriteTokens: 0 },
            outputTokenDetails: { textTokens: 5, reasoningTokens: 0 }
          }
        })
        .mockResolvedValueOnce({
          text: 'reply-B',
          finishReason: 'stop',
          usage: {
            inputTokens: 20,
            outputTokens: 10,
            totalTokens: 30,
            inputTokenDetails: { noCacheTokens: 20, cacheReadTokens: 0, cacheWriteTokens: 0 },
            outputTokenDetails: { textTokens: 10, reasoningTokens: 0 }
          }
        })

      const firstClient = new AiSingle({ provider: 'mock', model: 'gpt-4o', logger: false })
      const secondClient = new AiSingle({ provider: 'mock', model: 'gpt-4o', logger: false })

      firstClient.getPrompt().add('Prompt A')
      firstClient.getContents().add('Context A')
      secondClient.getPrompt().add('Prompt B')

      expect(await firstClient.generate('Input A', false)).toBe('reply-A')
      expect(await secondClient.generate('Input B', false)).toBe('reply-B')

      expect(firstClient.getLastResult()?.text).toBe('reply-A')
      expect(secondClient.getLastResult()?.text).toBe('reply-B')
      expect(firstClient.getTotalUsage()).toEqual({
        inputTokens: 10,
        outputTokens: 5,
        totalTokens: 15,
        requests: 1
      })
      expect(secondClient.getTotalUsage()).toEqual({
        inputTokens: 20,
        outputTokens: 10,
        totalTokens: 30,
        requests: 1
      })

      firstClient.reset()
      expect(firstClient.getPrompt().get()).toBe('')
      expect(secondClient.getPrompt().get()).toBe('\nPrompt B')
    })
  })
})
