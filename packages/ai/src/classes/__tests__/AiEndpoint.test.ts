import { describe, expect, it, vi } from 'vitest'
import { AiEndpoint } from '../AiEndpoint'
import { aiProviderEndpoint } from '../../functions/providers/aiProviderEndpoint'
import type { AiCliCallOptions, AiCliStreamPart } from '../../types/aiCliTypes'

function createTextResponse(body: string, contentType: string, status: number = 200): Response {
  return new Response(body, {
    status,
    headers: { 'content-type': contentType }
  })
}

function createSseResponse(frames: string[], contentType: string = 'text/event-stream'): Response {
  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const frame of frames) {
        controller.enqueue(encoder.encode(frame))
      }
      controller.close()
    }
  })

  return new Response(stream, {
    status: 200,
    headers: { 'content-type': contentType }
  })
}

describe('AiEndpoint & aiProviderEndpoint', () => {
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

    const model = factory('support-bot')
    const callOptions = {
      prompt: [{ role: 'user', content: [{ type: 'text', text: 'Where is order #42?' }] }]
    } as unknown as AiCliCallOptions

    const result = await (model as ReturnType<AiEndpoint['createModel']>).doGenerate(callOptions)

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/chat',
      expect.objectContaining({
        method: 'POST',
        credentials: 'include',
        headers: expect.objectContaining({
          'content-type': 'application/json',
          'x-csrf': 'token-1'
        })
      })
    )
    expect(result.content).toEqual([
      { type: 'reasoning', text: 'Checked order database' },
      { type: 'text', text: 'Order #42 is on the way' }
    ])
    expect(result.finishReason.unified).toBe('stop')
    expect(result.usage.inputTokens.total).toBe(15)
    expect(result.usage.outputTokens.total).toBe(7)
  })

  it('streams SSE events (reasoning, text, finish) and plain-text chunks via doStream()', async () => {
    const fetchMock = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(
        createSseResponse([
          'data: {"type":"reasoning-delta","delta":"Thinking..."}\n\n',
          'data: {"delta":"Hello "}\n\n',
          'data: {"delta":"world!"}\n\n',
          'data: {"type":"finish","finishReason":"stop","usage":{"inputTokens":10,"outputTokens":4}}\n\n'
        ])
      )
      .mockResolvedValueOnce(
        createSseResponse(['Plain ', 'text'], 'text/plain')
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
    const sseParts: AiCliStreamPart[] = []
    const reader = sseResult.stream.getReader()
    while (true) {
      const { done, value } = await reader.read()
      if (done) {
        break
      }
      sseParts.push(value)
    }

    expect(sseParts.some(part => part.type === 'reasoning-delta' && part.delta === 'Thinking...')).toBe(true)
    expect(sseParts.filter(part => part.type === 'text-delta').map(part => part.delta)).toEqual(['Hello ', 'world!'])
    expect(sseParts.some(part => part.type === 'finish' && part.usage.outputTokens.total === 4)).toBe(true)

    const plainResult = await model.doStream(callOptions)
    const plainParts: AiCliStreamPart[] = []
    const plainReader = plainResult.stream.getReader()
    while (true) {
      const { done, value } = await plainReader.read()
      if (done) {
        break
      }
      plainParts.push(value)
    }

    expect(plainParts.filter(part => part.type === 'text-delta').map(part => part.delta)).toEqual(['Plain ', 'text'])
  })

  it('throws status-annotated errors on non-2xx responses and validates missing endpoint', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(
      createTextResponse('Unauthorized', 'text/plain', 401)
    )

    const model = new AiEndpoint({ endpoint: '/api/chat', fetch: fetchMock }).createModel()
    const callOptions = { prompt: [] } as unknown as AiCliCallOptions

    await expect(model.doGenerate(callOptions)).rejects.toMatchObject({
      message: 'AiEndpoint HTTP 401: Unauthorized',
      statusCode: 401
    })

    const missingModel = new AiEndpoint({ fetch: fetchMock }).createModel()
    await expect(missingModel.doGenerate(callOptions)).rejects.toThrow('requires a non-empty')
  })
})
