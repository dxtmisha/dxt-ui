import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiEndpoint } from '../AiEndpoint'
import { AiEndpointParser } from '../AiEndpoint/AiEndpointParser'
import { aiProviderEndpoint } from '../../functions/providers/aiProviderEndpoint'
import type { AiCliCallOptions, AiCliLanguageModel, AiCliStreamPart } from '../../types/aiCliTypes'
import type {
  AiEndpointRequestPayload,
  AiEndpointResponsePayload,
  AiEndpointStreamChunk,
  AiProviderFactory
} from '../../types/aiTypes'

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

describe('AiEndpoint & aiProviderEndpoint', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('exposes a lazily cached AiEndpointParser and valid v4 LanguageModel contract', () => {
      const endpoint = new AiEndpoint({ endpoint: '/api/chat' })
      const parserFirst = endpoint.getParser()
      const parserSecond = endpoint.getParser()

      expect(parserFirst).toBeInstanceOf(AiEndpointParser)
      expect(parserFirst).toBe(parserSecond)

      const factory = endpoint.createFactory()
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

      const model = endpoint.createModel('  support-bot  ')
      expectTypeOf(model).toEqualTypeOf<AiCliLanguageModel>()
      expect(model.specificationVersion).toBe('v4')
      expect(model.provider).toBe('endpoint')
      expect(model.modelId).toBe('support-bot')
      expect(model.supportedUrls).toBeDefined()
    })

    it('executes non-streaming JSON generation with custom headers, credentials, usage, and reasoning', async () => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createTextResponse(
          JSON.stringify({
            text: 'Order #42 is on the way',
            reasoning: 'Checked order database',
            finishReason: 'stop',
            usage: { inputTokens: 15, outputTokens: 7 }
          }),
          'application/json'
        )
      )

      const factory = aiProviderEndpoint({
        baseURL: '/api/chat',
        headers: { 'x-csrf': 'token-1' },
        credentials: 'include',
        fetch: fetchMock
      })

      const model = factory('support-bot') as AiCliLanguageModel
      const callOptions = {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Where is order #42?' }] }]
      } as unknown as AiCliCallOptions

      const result = await model.doGenerate(callOptions)

      expect(fetchMock).toHaveBeenCalledWith(
        '/api/chat',
        expect.objectContaining({
          method: 'POST',
          credentials: 'include',
          headers: expect.objectContaining({
            'content-type': 'application/json',
            'accept': 'application/json, text/plain',
            'x-csrf': 'token-1'
          })
        })
      )
      expect(result.content).toEqual([
        { type: 'reasoning', text: 'Checked order database' },
        { type: 'text', text: 'Order #42 is on the way' }
      ])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'stop' })
      expect(result.usage.inputTokens.total).toBe(15)
      expect(result.usage.outputTokens.total).toBe(7)
      expect(result.response?.modelId).toBe('support-bot')
      expect(result.response?.timestamp).toBeInstanceOf(Date)
      expect(result.warnings).toEqual([])
    })

    it('handles plain-text and case-insensitive +json responses in doGenerate()', async () => {
      const fetchMock = vi.fn<typeof fetch>()
        .mockResolvedValueOnce(createTextResponse('Plain hello', 'text/plain; charset=utf-8'))
        .mockResolvedValueOnce(
          createTextResponse(
            JSON.stringify({ content: 'Vendor JSON reply', finishReason: 'length' }),
            'Application/Vnd.Api+JSON; charset=utf-8'
          )
        )

      const model = new AiEndpoint({ endpoint: '/api/chat', fetch: fetchMock }).createModel('m1')
      const callOptions = { prompt: [] } as unknown as AiCliCallOptions

      const plainResult = await model.doGenerate(callOptions)
      expect(plainResult.content).toEqual([{ type: 'text', text: 'Plain hello' }])
      expect(plainResult.finishReason).toEqual({ unified: 'stop', raw: undefined })

      const vendorJsonResult = await model.doGenerate(callOptions)
      expect(vendorJsonResult.content).toEqual([{ type: 'text', text: 'Vendor JSON reply' }])
      expect(vendorJsonResult.finishReason).toEqual({ unified: 'length', raw: 'length' })
    })

    it('streams SSE events (reasoning, text, error, finish), CRLF frames, and plain-text chunks via doStream()', async () => {
      const fetchMock = vi.fn<typeof fetch>()
        .mockResolvedValueOnce(
          createStreamResponse([
            'data: {"type":"reasoning-delta","delta":"Thinking..."}\r\n\r\n',
            'data: {"delta":"Hello "}\n\n',
            'data: {"delta":"wor',
            'ld!"}\n\n',
            'event: error\ndata: {"message":"Rate limit warning"}\n\n',
            'data: {"type":"finish","finishReason":"stop","usage":{"inputTokens":10,"outputTokens":4}}\n\n',
            'data: {"delta":"ignored after finish"}\n\n'
          ], 'TEXT/EVENT-STREAM; charset=utf-8')
        )
        .mockResolvedValueOnce(
          createStreamResponse(['Plain ', 'text'], 'text/plain')
        )

      const endpoint = new AiEndpoint({
        endpoint: '/api/chat',
        fetch: fetchMock
      })
      const model = endpoint.createModel('chat-v1')
      const callOptions = {
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Hi' }] }]
      } as unknown as AiCliCallOptions

      const sseResult = await model.doStream(callOptions)
      const sseParts = await readAllParts(sseResult.stream)

      expect(sseParts.some(part => part.type === 'reasoning-delta' && part.delta === 'Thinking...')).toBe(true)
      expect(sseParts.filter(part => part.type === 'text-delta').map(part => part.delta)).toEqual(['Hello ', 'world!'])
      expect(sseParts.some(part => part.type === 'error' && part.error === 'Rate limit warning')).toBe(true)
      expect(sseParts.filter(part => part.type === 'finish')).toHaveLength(1)
      expect(sseParts.some(part => part.type === 'finish' && part.usage.outputTokens.total === 4)).toBe(true)

      const plainResult = await model.doStream(callOptions)
      const plainParts = await readAllParts(plainResult.stream)

      expect(plainParts.filter(part => part.type === 'text-delta').map(part => part.delta)).toEqual(['Plain ', 'text'])
      expect(plainParts.some(part => part.type === 'finish')).toBe(true)
    })

    it('parses application/json fallback responses during doStream() via parser and custom parseResponse', async () => {
      const parseResponse = vi.fn((data: unknown): AiEndpointResponsePayload => ({
        text: `parsed:${(data as { answer: string }).answer}`,
        reasoning: 'json-reasoning',
        finishReason: 'stop',
        usage: { inputTokens: 8, outputTokens: 3 }
      }))

      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createTextResponse(JSON.stringify({ answer: 'ok' }), 'application/json; charset=utf-8')
      )

      const model = new AiEndpoint({
        endpoint: '/api/chat',
        fetch: fetchMock,
        parseResponse
      }).createModel('fallback-model')

      const result = await model.doStream({ prompt: [] } as unknown as AiCliCallOptions)
      const parts = await readAllParts(result.stream)

      expect(parseResponse).toHaveBeenCalledWith({ answer: 'ok' })
      expect(parts.some(part => part.type === 'reasoning-delta' && part.delta === 'json-reasoning')).toBe(true)
      expect(parts.filter(part => part.type === 'text-delta').map(part => part.delta)).toEqual(['parsed:ok'])
      expect(parts.some(part => part.type === 'finish' && part.usage.inputTokens.total === 8 && part.usage.outputTokens.total === 3)).toBe(true)
    })

    it('supports custom buildBody and parseSseEvent hooks while forwarding defined call options', async () => {
      const buildBody = vi.fn((payload: AiEndpointRequestPayload) => ({
        customModel: payload.model,
        streaming: payload.stream,
        messages: payload.prompt,
        settings: payload.options
      }))
      const parseSseEvent = vi.fn((data: string, event?: string): AiEndpointStreamChunk | undefined => {
        if (event === 'chunk') {
          return { type: 'text', text: data.toUpperCase() }
        }
        return undefined
      })

      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createStreamResponse(['event: chunk\ndata: hello'])
      )

      const abortController = new AbortController()
      const model = new AiEndpoint({
        endpoint: '/api/custom',
        fetch: fetchMock,
        buildBody,
        parseSseEvent
      }).createModel('custom-model')

      const result = await model.doStream({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }],
        temperature: 0,
        maxOutputTokens: undefined,
        headers: { 'x-req': '1' },
        abortSignal: abortController.signal
      } as unknown as AiCliCallOptions)
      const parts = await readAllParts(result.stream)

      expect(buildBody).toHaveBeenCalledWith({
        model: 'custom-model',
        stream: true,
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }],
        options: { temperature: 0 }
      })

      const [, init] = fetchMock.mock.calls[0]!
      expect(JSON.parse(String(init?.body))).toEqual({
        customModel: 'custom-model',
        streaming: true,
        messages: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }],
        settings: { temperature: 0 }
      })
      expect(init?.signal).toBe(abortController.signal)
      expect(parts.filter(part => part.type === 'text-delta').map(part => part.delta)).toEqual(['HELLO'])
    })
  })

  describe('Boundary values, configuration merging, headers, and error paths', () => {
    it('resolves providerOptions.endpoint without overwriting defined values with explicit undefined', async () => {
      const customFetch = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createTextResponse(JSON.stringify({ text: 'ok' }), 'application/json')
      )

      const endpoint = new AiEndpoint({
        baseURL: '/api/fallback',
        endpoint: undefined,
        method: undefined,
        credentials: undefined,
        fetch: undefined,
        headers: { 'Authorization': 'Bearer base', 'x-base': '1' },
        options: {
          providerOptions: {
            endpoint: {
              endpoint: '/api/provider-endpoint',
              method: 'put',
              credentials: 'same-origin',
              fetch: customFetch as never,
              headers: { authorization: 'Bearer override' }
            }
          }
        }
      })

      await endpoint.createModel('').doGenerate({ prompt: [] } as unknown as AiCliCallOptions)

      expect(customFetch).toHaveBeenCalledWith(
        '/api/provider-endpoint',
        expect.objectContaining({
          method: 'PUT',
          credentials: 'same-origin',
          headers: {
            'content-type': 'application/json',
            'accept': 'application/json, text/plain',
            'x-base': '1',
            'authorization': 'Bearer override'
          }
        })
      )
      expect(JSON.parse(String(customFetch.mock.calls[0]?.[1]?.body))).toEqual({
        model: 'default',
        stream: false,
        prompt: []
      })
    })

    it('deduplicates headers case-insensitively, strips undefined entries, and ignores prototype keys', async () => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createTextResponse(JSON.stringify({ text: 'ok' }), 'application/json')
      )

      const inputHeaders = {
        'Content-Type': 'application/vnd.custom+json',
        'Accept': 'application/json',
        'Authorization': 'Bearer initial'
      }
      const snapshotHeaders = { ...inputHeaders }

      const model = new AiEndpoint({
        endpoint: '/api/headers',
        headers: inputHeaders,
        fetch: fetchMock
      }).createModel('m1')

      const maliciousHeaders = Object.assign(
        Object.create(null) as Record<string, string | undefined>,
        {
          'authorization': 'Bearer refreshed',
          'x-optional': undefined,
          ['__proto__']: 'polluted',
          'constructor': 'polluted',
          'prototype': 'polluted'
        }
      )

      await model.doGenerate({
        prompt: [],
        headers: maliciousHeaders
      } as unknown as AiCliCallOptions)

      const sentHeaders = fetchMock.mock.calls[0]?.[1]?.headers as Record<string, string>

      expect(sentHeaders).toEqual({
        'Content-Type': 'application/vnd.custom+json',
        'Accept': 'application/json',
        'authorization': 'Bearer refreshed'
      })
      expect(inputHeaders).toEqual(snapshotHeaders)
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })

    it('omits body and default content-type for GET and HEAD methods', async () => {
      const fetchMock = vi.fn<typeof fetch>()
        .mockResolvedValueOnce(createTextResponse(JSON.stringify({ text: 'get-ok' }), 'application/json'))
        .mockResolvedValueOnce(createTextResponse('', 'text/plain'))

      const getModel = new AiEndpoint({
        endpoint: '/api/get',
        method: ' get ',
        fetch: fetchMock
      }).createModel('m1')

      const headModel = new AiEndpoint({
        endpoint: '/api/head',
        method: 'HEAD',
        fetch: fetchMock
      }).createModel('m1')

      await getModel.doGenerate({ prompt: [] } as unknown as AiCliCallOptions)
      await headModel.doGenerate({ prompt: [] } as unknown as AiCliCallOptions)

      expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('GET')
      expect(fetchMock.mock.calls[0]?.[1]?.body).toBeUndefined()
      expect((fetchMock.mock.calls[0]?.[1]?.headers as Record<string, string>)['content-type']).toBeUndefined()

      expect(fetchMock.mock.calls[1]?.[1]?.method).toBe('HEAD')
      expect(fetchMock.mock.calls[1]?.[1]?.body).toBeUndefined()
    })

    it('returns empty content array when response text and reasoning are empty', async () => {
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        createTextResponse(JSON.stringify({ text: '', reasoning: '' }), 'application/json')
      )

      const model = new AiEndpoint({ endpoint: '/api/chat', fetch: fetchMock }).createModel('m1')
      const result = await model.doGenerate({ prompt: [] } as unknown as AiCliCallOptions)

      expect(result.content).toEqual([])
    })

    it('throws status-annotated errors on non-2xx responses and validates endpoint & fetch availability', async () => {
      const fetchMock = vi.fn<typeof fetch>()
        .mockResolvedValueOnce(createTextResponse('Unauthorized', 'text/plain', 401))
        .mockResolvedValueOnce(createTextResponse('', 'text/plain', 500))
        .mockResolvedValueOnce({
          ok: false,
          status: 503,
          text: () => Promise.reject(new Error('stream read failed'))
        } as unknown as Response)

      const model = new AiEndpoint({ endpoint: '/api/chat', fetch: fetchMock }).createModel()
      const callOptions = { prompt: [] } as unknown as AiCliCallOptions

      await expect(model.doGenerate(callOptions)).rejects.toMatchObject({
        message: 'AiEndpoint HTTP 401: Unauthorized',
        statusCode: 401
      })
      await expect(model.doGenerate(callOptions)).rejects.toMatchObject({
        message: 'AiEndpoint HTTP 500',
        statusCode: 500
      })
      await expect(model.doGenerate(callOptions)).rejects.toMatchObject({
        message: 'AiEndpoint HTTP 503',
        statusCode: 503
      })

      const missingModel = new AiEndpoint({ endpoint: '   ', fetch: fetchMock }).createModel()
      await expect(missingModel.doGenerate(callOptions)).rejects.toThrow('requires a non-empty')

      vi.stubGlobal('fetch', undefined)
      const noFetchModel = new AiEndpoint({ endpoint: '/api/chat' }).createModel()
      await expect(noFetchModel.doGenerate(callOptions)).rejects.toThrow('Global `fetch` is unavailable')
    })
  })

  describe('Multilingual and multi-byte UTF-8 streaming', () => {
    it('decodes split multi-byte UTF-8 sequences (Cyrillic, Vietnamese, CJK, Emoji) without corruption', async () => {
      const encoder = new TextEncoder()
      const sseBytes = encoder.encode('data: {"delta":"Привет, tiếng Việt, 你好 🚀 👨‍👩‍👧‍👦"}\n\n')
      const plainBytes = encoder.encode('Học tiếng Việt 🔥')

      // Split directly inside multi-byte UTF-8 sequences
      const fetchMock = vi.fn<typeof fetch>()
        .mockResolvedValueOnce(createStreamResponse([sseBytes.slice(0, 21), sseBytes.slice(21)]))
        .mockResolvedValueOnce(createStreamResponse([plainBytes.slice(0, 7), plainBytes.slice(7)], 'text/plain'))

      const model = new AiEndpoint({ endpoint: '/api/chat', fetch: fetchMock }).createModel('unicode')
      const callOptions = { prompt: [] } as unknown as AiCliCallOptions

      const sseParts = await readAllParts((await model.doStream(callOptions)).stream)
      expect(sseParts.filter(part => part.type === 'text-delta').map(part => part.delta).join(''))
        .toBe('Привет, tiếng Việt, 你好 🚀 👨‍👩‍👧‍👦')

      const plainParts = await readAllParts((await model.doStream(callOptions)).stream)
      expect(plainParts.filter(part => part.type === 'text-delta').map(part => part.delta).join(''))
        .toBe('Học tiếng Việt 🔥')
    })
  })

  describe('Lifecycle, cancellation, null body fallback, and instance isolation', () => {
    it('cancels upstream reader cleanly without ERR_INVALID_STATE or parsing truncated SSE frames', async () => {
      let releaseSecondRead: (() => void) | undefined
      const upstreamCancel = vi.fn()
      const parseSseEvent = vi.fn((data: string): AiEndpointStreamChunk => ({
        type: 'text',
        text: data
      }))

      const encoder = new TextEncoder()
      const upstream = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(encoder.encode('data: first\n\ndata: partial-truncated'))
        },
        pull() {
          return new Promise<void>((resolve) => {
            releaseSecondRead = resolve
          })
        },
        cancel() {
          upstreamCancel()
          releaseSecondRead?.()
        }
      })

      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        new Response(upstream, {
          status: 200,
          headers: { 'content-type': 'text/event-stream' }
        })
      )

      const model = new AiEndpoint({
        endpoint: '/api/stream',
        fetch: fetchMock,
        parseSseEvent
      }).createModel('cancel-test')

      const { stream } = await model.doStream({ prompt: [] } as unknown as AiCliCallOptions)
      const reader = stream.getReader()

      expect((await reader.read()).value).toEqual({ type: 'stream-start', warnings: [] })
      expect((await reader.read()).value).toEqual({ type: 'text-start', id: 'text-0' })
      expect((await reader.read()).value).toEqual({ type: 'text-delta', id: 'text-0', delta: 'first' })

      await expect(reader.cancel('user-abort')).resolves.toBeUndefined()
      reader.releaseLock()

      expect(upstreamCancel).toHaveBeenCalledTimes(1)
      expect(parseSseEvent).toHaveBeenCalledTimes(1)
      expect(parseSseEvent).toHaveBeenCalledWith('first', undefined)
      expect(upstream.locked).toBe(false)
    })

    it('propagates upstream stream read errors and releases the upstream reader lock', async () => {
      const upstreamError = new Error('network reset')
      const upstream = new ReadableStream<Uint8Array>({
        pull() {
          return Promise.reject(upstreamError)
        }
      })

      const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
        new Response(upstream, {
          status: 200,
          headers: { 'content-type': 'text/event-stream' }
        })
      )

      const model = new AiEndpoint({ endpoint: '/api/stream', fetch: fetchMock }).createModel('err-test')
      const { stream } = await model.doStream({ prompt: [] } as unknown as AiCliCallOptions)

      await expect(readAllParts(stream)).rejects.toThrow('network reset')
      expect(upstream.locked).toBe(false)
    })

    it('handles null response.body fallback for both SSE and plain-text responses', async () => {
      const fetchMock = vi.fn<typeof fetch>()
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          headers: new Headers({ 'content-type': 'text/event-stream' }),
          body: null,
          text: () => Promise.resolve('data: {"delta":"NoBody "}\n\ndata: {"delta":"SSE"}\n\ndata: [DONE]\n\n')
        } as unknown as Response)
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          headers: new Headers({ 'content-type': 'text/plain' }),
          body: null,
          text: () => Promise.resolve('Fallback text')
        } as unknown as Response)

      const model = new AiEndpoint({ endpoint: '/api/fallback', fetch: fetchMock }).createModel('m1')
      const callOptions = { prompt: [] } as unknown as AiCliCallOptions

      const sseParts = await readAllParts((await model.doStream(callOptions)).stream)
      expect(sseParts.filter(part => part.type === 'text-delta').map(part => part.delta)).toEqual(['NoBody ', 'SSE'])

      const plainParts = await readAllParts((await model.doStream(callOptions)).stream)
      expect(plainParts.filter(part => part.type === 'text-delta').map(part => part.delta)).toEqual(['Fallback text'])
    })

    it('isolates configuration and parser instances between separate AiEndpoint instances', () => {
      const first = new AiEndpoint({ endpoint: '/api/first' })
      const second = new AiEndpoint({ endpoint: '/api/second' })

      expect(first.getParser()).not.toBe(second.getParser())
      expect(first.createModel('a').modelId).toBe('a')
      expect(second.createModel('b').modelId).toBe('b')
    })
  })
})
