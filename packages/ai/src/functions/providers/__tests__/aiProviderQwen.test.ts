import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderQwen } from '../aiProviderQwen'
import type { AiConfigOptions, AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock, chatMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn(),
  chatMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

const MISSING_KEY_ERROR = 'Qwen (DashScope) API key is missing. Pass it using the "key" option or the DASHSCOPE_API_KEY / QWEN_API_KEY environment variable.'

describe('aiProviderQwen', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai, configures name "qwen" and default DashScope baseURL, and delegates models to provider.chat()', async () => {
      const fakePlusModel = { modelId: 'qwen-plus' }
      const fakeMaxModel = { modelId: 'qwen-max' }
      chatMock
        .mockReturnValueOnce(fakePlusModel)
        .mockReturnValueOnce(fakeMaxModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = { 'x-custom': '1' }
      const pending = aiProviderQwen({
        key: 'qwen-api-key',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'qwen',
        apiKey: 'qwen-api-key',
        baseURL: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1',
        headers: { 'x-custom': '1' }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)

      const plusModel = factory('qwen-plus')
      const maxModel = factory('qwen-max')
      expect(chatMock).toHaveBeenNthCalledWith(1, 'qwen-plus')
      expect(chatMock).toHaveBeenNthCalledWith(2, 'qwen-max')
      expect(plusModel).toBe(fakePlusModel)
      expect(maxModel).toBe(fakeMaxModel)
    })

    it('supports invocation with no arguments using defaults and a lazy API key resolver', async () => {
      const fakeModel = { modelId: 'qwen-plus' }
      chatMock.mockReturnValue(fakeModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const factory = await aiProviderQwen()
      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'qwen',
        apiKey: expect.any(Function),
        baseURL: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]).not.toHaveProperty('headers')

      expect(factory('qwen-plus')).toBe(fakeModel)
    })
  })

  describe('Environment API key resolution and OPENAI_API_KEY isolation', () => {
    it('resolves and trims DASHSCOPE_API_KEY with priority over QWEN_API_KEY and OPENAI_API_KEY', async () => {
      vi.stubEnv('DASHSCOPE_API_KEY', '  sk-dashscope-env-secret  ')
      vi.stubEnv('QWEN_API_KEY', 'sk-qwen-fallback-secret')
      vi.stubEnv('OPENAI_API_KEY', 'sk-openai-should-not-be-used')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderQwen()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(apiKeyResolver?.()).toBe('sk-dashscope-env-secret')
    })

    it('falls back to trimmed QWEN_API_KEY when DASHSCOPE_API_KEY is missing or whitespace-only', async () => {
      vi.stubEnv('DASHSCOPE_API_KEY', '   ')
      vi.stubEnv('QWEN_API_KEY', '  sk-qwen-env-secret  ')
      vi.stubEnv('OPENAI_API_KEY', 'sk-openai-should-not-be-used')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderQwen()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(apiKeyResolver?.()).toBe('sk-qwen-env-secret')

      delete process.env.DASHSCOPE_API_KEY
      expect(apiKeyResolver?.()).toBe('sk-qwen-env-secret')
    })

    it('prefers explicit options.key string over DASHSCOPE_API_KEY and QWEN_API_KEY environment variables', async () => {
      vi.stubEnv('DASHSCOPE_API_KEY', 'sk-dashscope-env-secret')
      vi.stubEnv('QWEN_API_KEY', 'sk-qwen-env-secret')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderQwen({ key: 'sk-qwen-explicit' })

      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'qwen',
        apiKey: 'sk-qwen-explicit',
        baseURL: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'
      })
    })

    it('never falls back to OPENAI_API_KEY and throws when both DASHSCOPE_API_KEY and QWEN_API_KEY are missing', async () => {
      vi.stubEnv('DASHSCOPE_API_KEY', 'placeholder')
      vi.stubEnv('QWEN_API_KEY', 'placeholder')
      delete process.env.DASHSCOPE_API_KEY
      delete process.env.QWEN_API_KEY
      vi.stubEnv('OPENAI_API_KEY', 'sk-proj-openai-secret')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderQwen()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(() => apiKeyResolver?.()).toThrow(MISSING_KEY_ERROR)
    })

    it.each([
      { label: 'empty strings', envValue: '' },
      { label: 'spaces only', envValue: '   ' },
      { label: 'tabs and newlines', envValue: '\t \n\r' }
    ])('throws a clear Qwen/DashScope API key error when both env vars are $label even if OPENAI_API_KEY is set', async ({ envValue }) => {
      vi.stubEnv('DASHSCOPE_API_KEY', envValue)
      vi.stubEnv('QWEN_API_KEY', envValue)
      vi.stubEnv('OPENAI_API_KEY', 'sk-proj-openai-secret')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderQwen()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(() => apiKeyResolver?.()).toThrow(MISSING_KEY_ERROR)
    })

    it('is SSR/browser-safe when global process is undefined and throws missing key error instead of ReferenceError', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderQwen()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      vi.stubGlobal('process', undefined)

      expect(() => apiKeyResolver?.()).toThrow(MISSING_KEY_ERROR)
    })
  })

  describe('Boundary values, custom baseURL, and caller immutability', () => {
    it('supports custom baseURL override and falls back to default when baseURL or key is empty', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderQwen({ baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {
        name: 'qwen',
        apiKey: expect.any(Function),
        baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1'
      })

      await aiProviderQwen({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {
        name: 'qwen',
        apiKey: expect.any(Function),
        baseURL: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'
      })
    })

    it('does not mutate caller-passed options or headers objects', async () => {
      createOpenAIMock.mockImplementation((config: { headers?: Record<string, string> }) => {
        if (config.headers) {
          config.headers['x-injected'] = 'mutated'
        }

        return { chat: chatMock }
      })

      const headers: Record<string, string> = { 'x-trace-id': 'trace-123' }
      Object.freeze(headers)

      const options: AiConfigOptions = {
        key: 'sk-qwen-key',
        baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
        headers
      }
      Object.freeze(options)

      await aiProviderQwen(options)

      expect(headers).toEqual({ 'x-trace-id': 'trace-123' })
      expect(options).toEqual({
        key: 'sk-qwen-key',
        baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
        headers: { 'x-trace-id': 'trace-123' }
      })
    })
  })

  describe('Error propagation', () => {
    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid Qwen config')
      })

      await expect(aiProviderQwen({ key: 'bad' })).rejects.toThrow('Invalid Qwen config')
    })

    it('propagates errors thrown by provider.chat(modelId)', async () => {
      chatMock.mockImplementationOnce(() => {
        throw new Error('Unsupported Qwen model')
      })
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const factory = await aiProviderQwen({ key: 'sk-qwen-key' })
      expect(() => factory('unknown-model')).toThrow('Unsupported Qwen model')
    })

    it('propagates dynamic import errors when @ai-sdk/openai fails to load', async () => {
      vi.resetModules()
      vi.doMock('@ai-sdk/openai', () => Promise.reject(new Error('Cannot find package "@ai-sdk/openai"')))

      try {
        const { aiProviderQwen: freshAiProviderQwen } = await import('../aiProviderQwen')
        await expect(freshAiProviderQwen({ key: 'sk-qwen-key' })).rejects.toThrow()
      } finally {
        vi.doMock('@ai-sdk/openai', () => ({
          createOpenAI: createOpenAIMock
        }))
        vi.resetModules()
      }
    })
  })
})
