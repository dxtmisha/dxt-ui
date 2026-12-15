import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { AiProviders } from '../../../classes/Ai/AiProviders'
import { AiClaudeAgent } from '../../../classes/AiClaudeAgent'
import { aiProviderClaudeAgent } from '../aiProviderClaudeAgent'
import type { AiCliLanguageModel, AiCliStreamPart } from '../../../types/aiCliTypes'
import type { AiConfigOptions, AiProviderFactory, AiProviderWrapper } from '../../../types/aiTypes'

const { queryMock, sdkState } = vi.hoisted(() => {
  const queryHandler = vi.fn()
  return {
    queryMock: queryHandler,
    sdkState: {
      query: queryHandler as unknown
    }
  }
})

vi.mock('@anthropic-ai/claude-agent-sdk', () => ({
  get query() {
    return sdkState.query
  }
}))

async function* toAsyncIterable<T>(items: T[]): AsyncIterable<T> {
  for (const item of items) {
    yield item
  }
}

async function readAllParts(stream: ReadableStream<AiCliStreamPart>): Promise<AiCliStreamPart[]> {
  const reader = stream.getReader()
  const parts: AiCliStreamPart[] = []

  while (true) {
    const { done, value } = await reader.read()
    if (done) {
      break
    }
    parts.push(value)
  }

  return parts
}

describe('aiProviderClaudeAgent', () => {
  const originalApiKey = process.env.ANTHROPIC_API_KEY

  beforeEach(() => {
    sdkState.query = queryMock
  })

  afterEach(() => {
    sdkState.query = queryMock
    if (originalApiKey === undefined) {
      delete process.env.ANTHROPIC_API_KEY
    } else {
      process.env.ANTHROPIC_API_KEY = originalApiKey
    }
    AiProviders.reset()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path, types, and options forwarding)', () => {
    it('creates a LanguageModel v4 factory, verifies types, and executes doGenerate via query()', async () => {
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

      expectTypeOf(aiProviderClaudeAgent).toMatchTypeOf<AiProviderWrapper>()

      const pending = aiProviderClaudeAgent({ key: 'sk-ant-key' })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expectTypeOf(factory).toEqualTypeOf<AiProviderFactory>()

      const model = factory('claude-sonnet-4-5') as AiCliLanguageModel
      expect(model.specificationVersion).toBe('v4')
      expect(model.provider).toBe('claude-agent')
      expect(model.modelId).toBe('claude-sonnet-4-5')

      const result = await model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Hi' }] }]
      })

      expect(queryMock).toHaveBeenCalledTimes(1)
      expect(queryMock).toHaveBeenCalledWith({
        prompt: 'Hi',
        options: expect.objectContaining({
          model: 'claude-sonnet-4-5',
          includePartialMessages: false,
          env: expect.objectContaining({
            ANTHROPIC_API_KEY: 'sk-ant-key'
          })
        })
      })
      expect(result.content).toEqual([{ type: 'text', text: 'Hello from Claude Agent SDK' }])
      expect(result.finishReason).toEqual({ unified: 'stop', raw: 'success' })
      expect(result.response).toMatchObject({ id: 'agent-1', modelId: 'claude-sonnet-4-5' })
    })

    it('forwards base providerOptions.claudeAgent and non-destructively merges per-call overrides', async () => {
      queryMock.mockImplementationOnce(() => toAsyncIterable([
        { type: 'result', subtype: 'success', is_error: false, result: 'Done' }
      ]))

      const factory = await aiProviderClaudeAgent({
        key: 'sk-base-key',
        options: {
          providerOptions: {
            claudeAgent: {
              cwd: '/workspace/base',
              permissionMode: 'acceptEdits',
              maxTurns: 4,
              env: { BASE_FLAG: '1', SHARED: 'base' }
            }
          }
        }
      })

      const model = factory('claude-sonnet-4-5') as AiCliLanguageModel
      await model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Inspect files' }] }],
        providerOptions: {
          claudeAgent: {
            cwd: undefined,
            maxTurns: 8,
            env: { SHARED: 'call', CALL_FLAG: '2' }
          }
        }
      })

      expect(queryMock).toHaveBeenCalledWith({
        prompt: 'Inspect files',
        options: expect.objectContaining({
          cwd: '/workspace/base',
          permissionMode: 'acceptEdits',
          maxTurns: 8,
          model: 'claude-sonnet-4-5',
          env: expect.objectContaining({
            ANTHROPIC_API_KEY: 'sk-base-key',
            BASE_FLAG: '1',
            SHARED: 'call',
            CALL_FLAG: '2'
          })
        })
      })
    })

    it('streams partial text deltas, metadata, and normalized cache usage via doStream()', async () => {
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

      const parts = await readAllParts(stream)

      expect(queryMock).toHaveBeenCalledWith({
        prompt: 'Greet',
        options: expect.objectContaining({
          model: 'claude-sonnet-4-5',
          includePartialMessages: true
        })
      })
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

    it('registers cleanly in AiProviders and resolves via AiProviders.resolve()', async () => {
      AiProviders.add('claude-agent', aiProviderClaudeAgent)

      const resolved = await AiProviders.resolve({
        provider: 'claude-agent',
        key: 'sk-registered-key'
      })

      expect(typeof resolved).toBe('function')
      const factory = resolved as AiProviderFactory
      const model = factory('claude-sonnet-4-5') as AiCliLanguageModel
      expect(model.provider).toBe('claude-agent')
      expect(model.modelId).toBe('claude-sonnet-4-5')
    })
  })

  describe('Boundary values, defaults, and multi-instance SSR isolation', () => {
    it('handles omitted or empty options and normalizes empty/whitespace modelId to default', async () => {
      delete process.env.ANTHROPIC_API_KEY

      queryMock.mockImplementation(() => toAsyncIterable([
        { type: 'result', subtype: 'success', is_error: false, result: 'OK' }
      ]))

      const factoryFromUndefined = await aiProviderClaudeAgent()
      const emptyModel = factoryFromUndefined('') as AiCliLanguageModel
      expect(emptyModel.modelId).toBe('default')

      await emptyModel.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Ping' }] }]
      })

      const firstCallOptions = queryMock.mock.calls[0]?.[0]?.options as Record<string, unknown>
      expect(firstCallOptions.model).toBeUndefined()
      expect((firstCallOptions.env as Record<string, unknown>).ANTHROPIC_API_KEY).toBeUndefined()

      const factoryFromEmpty = await aiProviderClaudeAgent({})
      const whitespaceModel = factoryFromEmpty('   ') as AiCliLanguageModel
      expect(whitespaceModel.modelId).toBe('default')
    })

    it('isolates separate factory invocations without cross-request API key leakage and supports multiple models', async () => {
      queryMock.mockImplementation(() => toAsyncIterable([
        { type: 'result', subtype: 'success', is_error: false, result: 'Isolated' }
      ]))

      const factoryA = await aiProviderClaudeAgent({ key: 'sk-tenant-a' })
      const factoryB = await aiProviderClaudeAgent({ key: 'sk-tenant-b' })

      const modelA1 = factoryA('claude-sonnet-4-5') as AiCliLanguageModel
      const modelA2 = factoryA('claude-opus-4-1') as AiCliLanguageModel
      const modelB = factoryB('claude-haiku-4-5') as AiCliLanguageModel

      await modelA1.doGenerate({ prompt: [{ role: 'user', content: [{ type: 'text', text: 'A1' }] }] })
      await modelA2.doGenerate({ prompt: [{ role: 'user', content: [{ type: 'text', text: 'A2' }] }] })
      await modelB.doGenerate({ prompt: [{ role: 'user', content: [{ type: 'text', text: 'B' }] }] })

      const envA1 = queryMock.mock.calls[0]?.[0]?.options?.env as Record<string, unknown>
      const envA2 = queryMock.mock.calls[1]?.[0]?.options?.env as Record<string, unknown>
      const envB = queryMock.mock.calls[2]?.[0]?.options?.env as Record<string, unknown>

      expect(envA1.ANTHROPIC_API_KEY).toBe('sk-tenant-a')
      expect(queryMock.mock.calls[0]?.[0]?.options?.model).toBe('claude-sonnet-4-5')
      expect(envA2.ANTHROPIC_API_KEY).toBe('sk-tenant-a')
      expect(queryMock.mock.calls[1]?.[0]?.options?.model).toBe('claude-opus-4-1')
      expect(envB.ANTHROPIC_API_KEY).toBe('sk-tenant-b')
      expect(queryMock.mock.calls[2]?.[0]?.options?.model).toBe('claude-haiku-4-5')
    })

    it('preserves multilingual Unicode prompt and response content (Cyrillic, Vietnamese, CJK, Emoji)', async () => {
      const multilingual = 'Привет, tiếng Việt, 你好 🚀'
      queryMock.mockImplementationOnce(() => toAsyncIterable([
        { type: 'result', subtype: 'success', is_error: false, result: multilingual }
      ]))

      const factory = await aiProviderClaudeAgent({ key: 'sk-unicode' })
      const model = factory('claude-sonnet-4-5') as AiCliLanguageModel
      const result = await model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: multilingual }] }]
      })

      expect(queryMock).toHaveBeenCalledWith(expect.objectContaining({ prompt: multilingual }))
      expect(result.content).toEqual([{ type: 'text', text: multilingual }])
    })
  })

  describe('Immutability and security boundaries', () => {
    it('does not mutate caller-passed options and blocks prototype-polluting env keys', async () => {
      queryMock.mockImplementationOnce(() => toAsyncIterable([
        { type: 'result', subtype: 'success', is_error: false, result: 'Safe' }
      ]))

      const unsafeEnv = JSON.parse('{"__proto__":{"polluted":"yes"},"constructor":"bad","prototype":"bad","SAFE_KEY":"ok"}') as Record<string, string>
      const options: AiConfigOptions = {
        key: 'sk-secure',
        options: {
          providerOptions: {
            claudeAgent: {
              cwd: '/workspace',
              env: unsafeEnv
            }
          }
        }
      }
      const snapshot = structuredClone(options)

      const factory = await aiProviderClaudeAgent(options)
      const model = factory('claude-sonnet-4-5') as AiCliLanguageModel
      await model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Check security' }] }]
      })

      expect(options).toEqual(snapshot)
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()

      const forwardedEnv = queryMock.mock.calls[0]?.[0]?.options?.env as Record<string, unknown>
      expect(forwardedEnv.SAFE_KEY).toBe('ok')
      expect(Object.prototype.hasOwnProperty.call(forwardedEnv, '__proto__')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(forwardedEnv, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(forwardedEnv, 'prototype')).toBe(false)
    })
  })

  describe('Error propagation and abort handling', () => {
    it('rejects and reports to ErrorCenter when @anthropic-ai/claude-agent-sdk lacks a valid query export', async () => {
      sdkState.query = undefined
      const errorCenterSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => ErrorCenter)

      await expect(aiProviderClaudeAgent({ key: 'sk-ant-key' })).rejects.toThrow(
        '@anthropic-ai/claude-agent-sdk does not export a valid `query` function'
      )

      expect(errorCenterSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'claude-agent',
        code: 'queryUnavailable'
      }))
    })

    it('propagates initialization errors thrown by AiClaudeAgent.createFactory()', async () => {
      vi.spyOn(AiClaudeAgent.prototype, 'createFactory').mockRejectedValueOnce(
        new Error('SDK load failed')
      )

      await expect(aiProviderClaudeAgent({ key: 'bad' })).rejects.toThrow('SDK load failed')
    })

    it('rejects immediately on an already-aborted AbortSignal without invoking query()', async () => {
      const factory = await aiProviderClaudeAgent({ key: 'sk-abort' })
      const model = factory('claude-sonnet-4-5') as AiCliLanguageModel
      const abortController = new AbortController()
      abortController.abort(new Error('Cancelled before start'))

      await expect(model.doGenerate({
        prompt: [{ role: 'user', content: [{ type: 'text', text: 'Never run' }] }],
        abortSignal: abortController.signal
      })).rejects.toThrow('Cancelled before start')

      expect(queryMock).not.toHaveBeenCalled()
    })
  })
})
