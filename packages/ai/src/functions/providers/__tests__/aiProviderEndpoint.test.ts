import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiProviders } from '../../../classes/Ai/AiProviders'
import { AiEndpoint } from '../../../classes/AiEndpoint'
import { aiProviderEndpoint } from '../aiProviderEndpoint'
import type { AiCliCallOptions, AiCliLanguageModel, AiCliStreamPart } from '../../../types/aiCliTypes'
import type {
  AiConfigOptions,
  AiEndpointOptions,
  AiEndpointRequestPayload,
  AiProviderFactory,
  AiProviderWrapper
} from '../../../types/aiTypes'

function createTextResponse(body: string, contentType: string, status: number = 200): Response {
  return new Response(body, {
    status,
    headers: { 'content-type': contentType }
  })
}

function createStreamResponse(
  chunks: Array<string | Uint8Array>,
  contentType: string = 'text/event-stream'
): Response {
  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(typeof chunk === 'string' ? encoder.encode(chunk) : chunk)
      }
      controller.close()
    }
  })

  return new Response(stream, {
    status: 200,
    headers: { 'content-type': contentType }
  })
}

async function readAllParts(stream: ReadableStream<AiCliStreamPart>): Promise<AiCliStreamPart[]> {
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

describe('aiProviderEndpoint', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Standard functional requirements (Happy path, types, and options forwarding)', () => {
    it('returns a synchronous AiProviderFactory matching AiProviderWrapper and executes doGenerate()', async () => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createTextResponse(
          JSON.stringify({
            text: 'Order #42 is on the way',
            reasoning: 'Checked fulfillment status',
            finishReason: 'stop',
            usage: { inputTokens: 12, outputTokens: 8 }
          }),
          'application/json'
        )
      )

      expectTypeOf(aiProviderEndpoint).toMatchTypeOf<AiProviderWrapper>()

      const factory = aiProviderEndpoint({
        endpoint: '/api/chat',
        headers: { 'x-csrf': 'csrf-token' },
        credentials: 'include',
        fetch: fetchMock
      })
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

      const model = factory('  support-bot  ') as AiCliLanguageModel
      expect(model.specificationVersion).toBe('v4')
      expect(model.provider).toBe('endpoint')
      expect(model.modelId).toBe('support-bot')
      expect(model.supportedUrls).toBeDefined()

      const callOptions = {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Where is order #42?' }] }],
        temperature: 0
      } as unknown as AiCliCallOptions

      const result = await model.doGenerate(callOptions)

      expect(fetchMock).toHaveBeenCalledTimes(1)
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/chat',
        expect.objectContaining({
          method: 'POST',
          credentials: 'include',
          headers: expect.objectContaining({
            'content-type': 'application/json',
            'accept': 'application/json, text/plain',
            'x-csrf': 'csrf-token'
          })
        })
      )

      const sentBody = JSON.parse(fetchMock.mock.calls[0]?.[1]?.body as string) as AiEndpointRequestPayload
      expect(sentBody).toEqual({
        model: 'support-bot',
        stream: false,
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Where is order #42?' }] }],
        options: { temperature: 0 }
      })
      expect(result.content).toEqual([
        { type: 'reasoning', text: 'Checked fulfillment status' },
        { type: 'text', text: 'Order #42 is on the way' }
      ])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'stop' })
      expect(result.usage.inputTokens.total).toBe(12)
      expect(result.usage.outputTokens.total).toBe(8)
      expect(result.response?.modelId).toBe('support-bot')
      expect(result.warnings).toEqual([])
    })

    it('resolves endpoint precedence (endpoint > providerOptions.endpoint > baseURL) and forwards custom protocol hooks', async () => {
      const fetchMock = vi.fn<typeof fetch>()
        .mockResolvedValueOnce(
          createTextResponse(JSON.stringify({ answer: 'from top-level' }), 'application/json')
        )
        .mockResolvedValueOnce(
          createTextResponse(JSON.stringify({ answer: 'from nested' }), 'application/json')
        )
        .mockResolvedValueOnce(
          createTextResponse(JSON.stringify({ answer: 'from baseURL' }), 'application/json')
        )

      const buildBody = vi.fn((payload: AiEndpointRequestPayload) => ({
        customModel: payload.model,
        streaming: payload.stream
      }))
      const parseResponse = vi.fn((data: unknown) => ({
        text: (data as { answer: string }).answer,
        finishReason: 'stop' as const
      }))

      const topLevelFactory = aiProviderEndpoint({
        endpoint: '/api/v1/primary',
        baseURL: '/api/v1/fallback',
        options: {
          providerOptions: {
            endpoint: { endpoint: '/api/v1/nested' }
          }
        },
        fetch: fetchMock,
        buildBody,
        parseResponse
      })
      const nestedFactory = aiProviderEndpoint({
        baseURL: '/api/v1/fallback',
        options: {
          providerOptions: {
            endpoint: { endpoint: '/api/v1/nested' }
          }
        },
        fetch: fetchMock,
        parseResponse
      })
      const baseUrlFactory = aiProviderEndpoint({
        baseURL: '/api/v1/fallback',
        fetch: fetchMock,
        parseResponse
      })

      const callOptions = { prompt: [] } as unknown as AiCliCallOptions

      const topLevelResult = await (topLevelFactory('model-primary') as AiCliLanguageModel).doGenerate(callOptions)
      const nestedResult = await (nestedFactory('model-nested') as AiCliLanguageModel).doGenerate(callOptions)
      const baseUrlResult = await (baseUrlFactory('model-fallback') as AiCliLanguageModel).doGenerate(callOptions)

      expect(fetchMock.mock.calls[0]?.[0]).toBe('/api/v1/primary')
      expect(JSON.parse(fetchMock.mock.calls[0]?.[1]?.body as string)).toEqual({
        customModel: 'model-primary',
        streaming: false
      })
      expect(fetchMock.mock.calls[1]?.[0]).toBe('/api/v1/nested')
      expect(fetchMock.mock.calls[2]?.[0]).toBe('/api/v1/fallback')

      expect(topLevelResult.content).toEqual([{ type: 'text', text: 'from top-level' }])
      expect(nestedResult.content).toEqual([{ type: 'text', text: 'from nested' }])
      expect(baseUrlResult.content).toEqual([{ type: 'text', text: 'from baseURL' }])
      expect(buildBody).toHaveBeenCalledTimes(1)
      expect(parseResponse).toHaveBeenCalledTimes(3)
    })

    it('streams SSE reasoning, text deltas, custom SSE events, and finish metadata via doStream()', async () => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createStreamResponse([
          'event: custom-think\ndata: Thinking...\n\n',
          'event: custom-text\ndata: Hello \n\n',
          'event: custom-text\ndata: world!\n\n',
          'event: custom-done\ndata: stop\n\n'
        ])
      )

      const factory = aiProviderEndpoint({
        endpoint: '/api/stream',
        fetch: fetchMock,
        parseSseEvent: (data, event) => {
          if (event === 'custom-think') {
            return { type: 'reasoning', text: data }
          }
          if (event === 'custom-text') {
            return { type: 'text', text: data }
          }
          if (event === 'custom-done') {
            return { type: 'finish', finishReason: 'stop', usage: { inputTokens: 5, outputTokens: 3 } }
          }
          return undefined
        }
      })

      const model = factory('stream-bot') as AiCliLanguageModel
      const { stream } = await model.doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Greet me' }] }]
      } as unknown as AiCliCallOptions)

      const parts = await readAllParts(stream)

      expect(fetchMock).toHaveBeenCalledWith(
        '/api/stream',
        expect.objectContaining({
          headers: expect.objectContaining({
            accept: 'text/event-stream, text/plain, application/json'
          })
        })
      )
      expect(parts).toEqual([
        { type: 'stream-start', warnings: [] },
        { type: 'reasoning-start', id: expect.any(String) },
        { type: 'reasoning-delta', id: expect.any(String), delta: 'Thinking...' },
        { type: 'reasoning-end', id: expect.any(String) },
        { type: 'text-start', id: expect.any(String) },
        { type: 'text-delta', id: expect.any(String), delta: 'Hello ' },
        { type: 'text-delta', id: expect.any(String), delta: 'world!' },
        { type: 'text-end', id: expect.any(String) },
        {
          type: 'finish',
          finishReason: { unified: 'stop', raw: 'stop' },
          usage: {
            inputTokens: { total: 5, noCache: 5, cacheRead: undefined, cacheWrite: undefined },
            outputTokens: { total: 3, text: 3, reasoning: undefined }
          }
        }
      ])
    })

    it('registers cleanly in AiProviders and resolves via AiProviders.resolve()', async () => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createTextResponse(JSON.stringify({ text: 'Resolved via registry' }), 'application/json')
      )
      vi.stubGlobal('fetch', fetchMock)

      AiProviders.add('endpoint', aiProviderEndpoint)

      const resolved = await AiProviders.resolve({
        provider: 'endpoint',
        baseURL: '/api/registry-chat',
        headers: { 'x-client': 'web' },
        options: {
          providerOptions: {
            endpoint: {
              credentials: 'same-origin'
            }
          }
        }
      })

      expect(typeof resolved).toBe('function')
      const factory = resolved as AiProviderFactory
      const model = factory('assistant-v1') as AiCliLanguageModel
      const result = await model.doGenerate({ prompt: [] } as unknown as AiCliCallOptions)

      expect(model.provider).toBe('endpoint')
      expect(model.modelId).toBe('assistant-v1')
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/registry-chat',
        expect.objectContaining({
          credentials: 'same-origin',
          headers: expect.objectContaining({ 'x-client': 'web' })
        })
      )
      expect(result.content).toEqual([{ type: 'text', text: 'Resolved via registry' }])
    })
  })

  describe('Boundary values, defaults, HTTP methods, and multi-instance SSR isolation', () => {
    it('handles omitted or empty options, defaults blank modelId to default, and rejects when endpoint is missing', async () => {
      const factoryFromUndefined = aiProviderEndpoint()
      const factoryFromEmpty = aiProviderEndpoint({})

      const emptyModel = factoryFromUndefined('') as AiCliLanguageModel
      const whitespaceModel = factoryFromEmpty('   \t\n  ') as AiCliLanguageModel

      expect(emptyModel.modelId).toBe('default')
      expect(whitespaceModel.modelId).toBe('default')

      await expect(
        emptyModel.doGenerate({ prompt: [] } as unknown as AiCliCallOptions)
      ).rejects.toThrow('AiEndpoint requires a non-empty `endpoint` or `baseURL`.')
    })

    it('supports GET requests without body or content-type header', async () => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createTextResponse('GET ok', 'text/plain')
      )

      const factory = aiProviderEndpoint({
        endpoint: '/api/status',
        method: 'get',
        fetch: fetchMock
      })

      const model = factory('status-model') as AiCliLanguageModel
      const result = await model.doGenerate({ prompt: [] } as unknown as AiCliCallOptions)

      const requestInit = fetchMock.mock.calls[0]?.[1]
      expect(requestInit?.method).toBe('GET')
      expect(requestInit?.body).toBeUndefined()
      expect((requestInit?.headers as Record<string, string>)['content-type']).toBeUndefined()
      expect(result.content).toEqual([{ type: 'text', text: 'GET ok' }])
    })

    it('isolates separate factory invocations without cross-request leakage and supports multiple models per factory', async () => {
      const fetchA = vi.fn<typeof fetch>().mockImplementation(async () =>
        createTextResponse(JSON.stringify({ text: 'Tenant A' }), 'application/json'))
      const fetchB = vi.fn<typeof fetch>().mockImplementation(async () =>
        createTextResponse(JSON.stringify({ text: 'Tenant B' }), 'application/json'))

      const factoryA = aiProviderEndpoint({
        endpoint: '/api/tenant-a',
        headers: { 'x-tenant': 'A' },
        fetch: fetchA
      })
      const factoryB = aiProviderEndpoint({
        endpoint: '/api/tenant-b',
        headers: { 'x-tenant': 'B' },
        fetch: fetchB
      })

      const modelA1 = factoryA('model-fast') as AiCliLanguageModel
      const modelA2 = factoryA('model-pro') as AiCliLanguageModel
      const modelB = factoryB('model-b') as AiCliLanguageModel

      const callOptions = { prompt: [] } as unknown as AiCliCallOptions
      const [resultA1, resultA2, resultB] = await Promise.all([
        modelA1.doGenerate(callOptions),
        modelA2.doGenerate(callOptions),
        modelB.doGenerate(callOptions)
      ])

      expect(fetchA).toHaveBeenCalledTimes(2)
      expect(fetchB).toHaveBeenCalledTimes(1)
      expect((JSON.parse(fetchA.mock.calls[0]?.[1]?.body as string) as AiEndpointRequestPayload).model).toBe('model-fast')
      expect((JSON.parse(fetchA.mock.calls[1]?.[1]?.body as string) as AiEndpointRequestPayload).model).toBe('model-pro')
      expect((JSON.parse(fetchB.mock.calls[0]?.[1]?.body as string) as AiEndpointRequestPayload).model).toBe('model-b')
      expect((fetchA.mock.calls[0]?.[1]?.headers as Record<string, string>)['x-tenant']).toBe('A')
      expect((fetchB.mock.calls[0]?.[1]?.headers as Record<string, string>)['x-tenant']).toBe('B')
      expect(resultA1.content).toEqual([{ type: 'text', text: 'Tenant A' }])
      expect(resultA2.content).toEqual([{ type: 'text', text: 'Tenant A' }])
      expect(resultB.content).toEqual([{ type: 'text', text: 'Tenant B' }])
    })

    it('preserves multilingual Unicode text across JSON and SSE responses (Cyrillic, Vietnamese, CJK, Emoji)', async () => {
      const multilingual = 'Привет, tiếng Việt (Nguyễn), 你好 🚀'
      const fetchMock = vi.fn<typeof fetch>()
        .mockResolvedValueOnce(
          createTextResponse(JSON.stringify({ text: multilingual }), 'application/json')
        )
        .mockResolvedValueOnce(
          createStreamResponse([`data: ${JSON.stringify({ text: multilingual })}\n\ndata: [DONE]\n\n`])
        )

      const factory = aiProviderEndpoint({ endpoint: '/api/unicode', fetch: fetchMock })
      const model = factory('unicode-model') as AiCliLanguageModel
      const callOptions = {
        prompt: [{ role: 'user', content: [{ type: 'text', text: multilingual }] }]
      } as unknown as AiCliCallOptions

      const generated = await model.doGenerate(callOptions)
      expect(generated.content).toEqual([{ type: 'text', text: multilingual }])

      const { stream } = await model.doStream(callOptions)
      const parts = await readAllParts(stream)
      const deltas = parts
        .filter((part): part is Extract<AiCliStreamPart, { type: 'text-delta' }> => part.type === 'text-delta')
        .map(part => part.delta)
        .join('')

      expect(deltas).toBe(multilingual)
    })
  })

  describe('Immutability and security boundaries', () => {
    it('does not mutate caller-passed options and filters prototype-polluting header keys case-insensitively', async () => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createTextResponse(JSON.stringify({ text: 'Secured' }), 'application/json')
      )

      const unsafeHeaders = JSON.parse(
        '{"__proto__":"polluted","constructor":"bad","prototype":"bad","X-Token":"base"}'
      ) as Record<string, string>
      const options: AiConfigOptions & AiEndpointOptions = {
        endpoint: '/api/secure',
        headers: unsafeHeaders,
        fetch: fetchMock
      }
      const headersSnapshot = { ...unsafeHeaders }

      const factory = aiProviderEndpoint(options)
      const model = factory('secure-model') as AiCliLanguageModel

      await model.doGenerate({
        prompt: [],
        headers: { 'x-token': 'override', 'x-call': '1' }
      } as unknown as AiCliCallOptions)

      expect(options.headers).toEqual(headersSnapshot)
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()

      const sentHeaders = fetchMock.mock.calls[0]?.[1]?.headers as Record<string, string>
      expect(sentHeaders['x-token']).toBe('override')
      expect(sentHeaders['X-Token']).toBeUndefined()
      expect(sentHeaders['x-call']).toBe('1')
      expect(Object.prototype.hasOwnProperty.call(sentHeaders, '__proto__')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(sentHeaders, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(sentHeaders, 'prototype')).toBe(false)
    })
  })

  describe('Error propagation, HTTP status handling, and cancellation', () => {
    it('throws a statusCode-annotated error on non-2xx HTTP responses', async () => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createTextResponse('Unauthorized session', 'text/plain', 401)
      )

      const factory = aiProviderEndpoint({ endpoint: '/api/chat', fetch: fetchMock })
      const model = factory('chat') as AiCliLanguageModel

      await expect(
        model.doGenerate({ prompt: [] } as unknown as AiCliCallOptions)
      ).rejects.toMatchObject({
        message: 'AiEndpoint HTTP 401: Unauthorized session',
        statusCode: 401
      })
    })

    it('propagates synchronous initialization errors thrown by AiEndpoint.createFactory()', () => {
      vi.spyOn(AiEndpoint.prototype, 'createFactory').mockImplementationOnce(() => {
        throw new Error('Factory init failed')
      })

      expect(() => aiProviderEndpoint({ endpoint: '/api/chat' })).toThrow('Factory init failed')
    })

    it('forwards AbortSignal to fetch and cancels the upstream body reader on stream cancellation', async () => {
      const cancelSpy = vi.fn()
      const encoder = new TextEncoder()
      const upstream = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(encoder.encode('data: {"text":"chunk-1"}\n\n'))
        },
        cancel() {
          cancelSpy()
        }
      })

      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        new Response(upstream, {
          status: 200,
          headers: { 'content-type': 'text/event-stream' }
        })
      )

      const abortController = new AbortController()
      const factory = aiProviderEndpoint({ endpoint: '/api/stream', fetch: fetchMock })
      const model = factory('cancel-model') as AiCliLanguageModel

      const { stream } = await model.doStream({
        prompt: [],
        abortSignal: abortController.signal
      } as unknown as AiCliCallOptions)

      expect(fetchMock).toHaveBeenCalledWith(
        '/api/stream',
        expect.objectContaining({ signal: abortController.signal })
      )

      const reader = stream.getReader()
      const firstPart = await reader.read()
      expect(firstPart.done).toBe(false)

      await reader.cancel()
      reader.releaseLock()

      expect(cancelSpy).toHaveBeenCalledTimes(1)
    })
  })
})
