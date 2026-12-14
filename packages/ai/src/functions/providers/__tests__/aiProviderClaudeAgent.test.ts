import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderClaudeAgent } from '../aiProviderClaudeAgent'
import type { AiCliLanguageModel } from '../../../types/aiCliTypes'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { queryMock } = vi.hoisted(() => ({
  queryMock: vi.fn()
}))

vi.mock('@anthropic-ai/claude-agent-sdk', () => ({
  query: queryMock
}))

async function* toAsyncIterable<T>(items: T[]): AsyncIterable<T> {
  for (const item of items) {
    yield item
  }
}

describe('aiProviderClaudeAgent', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it('creates a LanguageModel v4 factory and executes doGenerate via query()', async () => {
    queryMock.mockImplementationOnce(() => toAsyncIterable([
      { type: 'system', subtype: 'init', session_id: 'agent-1' },
      {
        type: 'result',
        subtype: 'success',
        is_error: false,
        result: 'Hello from Claude Agent SDK',
        usage: { input_tokens: 15, output_tokens: 7 }
      }
    ]))

    const factory = await aiProviderClaudeAgent({ key: 'sk-ant-key' })
    expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

    const model = factory('claude-sonnet-4-5') as AiCliLanguageModel
    const result = await model.doGenerate({
      prompt: [{ role: 'user', content: [{ type: 'text', text: 'Hi' }] }]
    })

    expect(result.content).toEqual([{ type: 'text', text: 'Hello from Claude Agent SDK' }])
    expect(result.finishReason).toEqual({ unified: 'stop', raw: 'success' })
    expect(result.response).toMatchObject({ id: 'agent-1', modelId: 'claude-sonnet-4-5' })
  })

  it('streams partial text deltas and usage via doStream()', async () => {
    queryMock.mockImplementationOnce(() => toAsyncIterable([
      { type: 'system', subtype: 'init', session_id: 'agent-stream-1' },
      {
        type: 'stream_event',
        event: { type: 'content_block_delta', delta: { type: 'text_delta', text: 'Hello ' } }
      },
      {
        type: 'stream_event',
        event: { type: 'content_block_delta', delta: { type: 'text_delta', text: 'Agent!' } }
      },
      {
        type: 'result',
        subtype: 'success',
        is_error: false,
        result: 'Hello Agent!',
        usage: { input_tokens: 20, output_tokens: 10, cache_read_input_tokens: 5 }
      }
    ]))

    const factory = await aiProviderClaudeAgent()
    const model = factory('claude-sonnet-4-5') as AiCliLanguageModel

    const { stream } = await model.doStream({
      prompt: [{ role: 'user', content: [{ type: 'text', text: 'Greet' }] }]
    })

    const reader = stream.getReader()
    const parts: unknown[] = []
    while (true) {
      const { done, value } = await reader.read()
      if (done) {
        break
      }
      parts.push(value)
    }

    expect(parts).toEqual([
      { type: 'stream-start', warnings: [] },
      { type: 'response-metadata', id: 'agent-stream-1', modelId: 'claude-sonnet-4-5', timestamp: expect.any(Date) },
      { type: 'text-start', id: expect.any(String) },
      { type: 'text-delta', id: expect.any(String), delta: 'Hello ' },
      { type: 'text-delta', id: expect.any(String), delta: 'Agent!' },
      { type: 'text-end', id: expect.any(String) },
      {
        type: 'finish',
        finishReason: { unified: 'stop', raw: 'success' },
        usage: {
          inputTokens: { total: 25, noCache: 20, cacheRead: 5, cacheWrite: undefined },
          outputTokens: { total: 10, text: 10, reasoning: undefined }
        }
      }
    ])
  })
})
