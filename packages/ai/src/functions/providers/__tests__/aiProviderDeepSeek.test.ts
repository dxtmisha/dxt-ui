import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderDeepSeek } from '../aiProviderDeepSeek'
import type { AiConfigOptions, AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock, chatMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn(),
  chatMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

const MISSING_KEY_ERROR = 'DeepSeek API key is missing. Pass it using the "key" option or the DEEPSEEK_API_KEY environment variable.'

describe('aiProviderDeepSeek', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai, configures name "deepseek" and default baseURL, and delegates models to provider.chat()', async () => {
      const fakeChatModel = { modelId: 'deepseek-chat' }
      const fakeReasonerModel = { modelId: 'deepseek-reasoner' }
      chatMock
        .mockReturnValueOnce(fakeChatModel)
        .mockReturnValueOnce(fakeReasonerModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = { 'x-custom': '1' }
      const pending = aiProviderDeepSeek({
        key: 'deepseek-api-key',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'deepseek',
        apiKey: 'deepseek-api-key',
        baseURL: 'https://api.deepseek.com',
        headers: { 'x-custom': '1' }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)

      const chatModel = factory('deepseek-chat')
      const reasonerModel = factory('deepseek-reasoner')
      expect(chatMock).toHaveBeenNthCalledWith(1, 'deepseek-chat')
      expect(chatMock).toHaveBeenNthCalledWith(2, 'deepseek-reasoner')
      expect(chatModel).toBe(fakeChatModel)
      expect(reasonerModel).toBe(fakeReasonerModel)
    })

    it('supports invocation with no arguments using defaults and a lazy API key resolver', async () => {
      const fakeModel = { modelId: 'deepseek-chat' }
      chatMock.mockReturnValue(fakeModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const factory = await aiProviderDeepSeek()
      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'deepseek',
        apiKey: expect.any(Function),
        baseURL: 'https://api.deepseek.com'
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]).not.toHaveProperty('headers')

      expect(factory('deepseek-chat')).toBe(fakeModel)
    })
  })

  describe('Environment API key resolution and OPENAI_API_KEY isolation', () => {
    it('resolves and trims DEEPSEEK_API_KEY when options.key is omitted', async () => {
      vi.stubEnv('DEEPSEEK_API_KEY', '  sk-deepseek-env-secret  ')
      vi.stubEnv('OPENAI_API_KEY', 'sk-openai-should-not-be-used')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderDeepSeek()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(apiKeyResolver?.()).toBe('sk-deepseek-env-secret')
    })

    it('prefers explicit options.key string over DEEPSEEK_API_KEY environment variable', async () => {
      vi.stubEnv('DEEPSEEK_API_KEY', 'sk-deepseek-env-secret')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderDeepSeek({ key: 'sk-deepseek-explicit' })

      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'deepseek',
        apiKey: 'sk-deepseek-explicit',
        baseURL: 'https://api.deepseek.com'
      })
    })

    it('never falls back to OPENAI_API_KEY and throws when DEEPSEEK_API_KEY is missing', async () => {
      vi.stubEnv('DEEPSEEK_API_KEY', 'placeholder')
      delete process.env.DEEPSEEK_API_KEY
      vi.stubEnv('OPENAI_API_KEY', 'sk-proj-openai-secret')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderDeepSeek()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(() => apiKeyResolver?.()).toThrow(MISSING_KEY_ERROR)
    })

    it.each([
      { label: 'empty string', envValue: '' },
      { label: 'spaces only', envValue: '   ' },
      { label: 'tabs and newlines', envValue: '\t \n\r' }
    ])('throws a clear DeepSeek API key error when DEEPSEEK_API_KEY is $label even if OPENAI_API_KEY is set', async ({ envValue }) => {
      vi.stubEnv('DEEPSEEK_API_KEY', envValue)
      vi.stubEnv('OPENAI_API_KEY', 'sk-proj-openai-secret')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderDeepSeek()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(() => apiKeyResolver?.()).toThrow(MISSING_KEY_ERROR)
    })

    it('is SSR/browser-safe when global process is undefined and throws missing key error instead of ReferenceError', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderDeepSeek()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      vi.stubGlobal('process', undefined)

      expect(() => apiKeyResolver?.()).toThrow(MISSING_KEY_ERROR)
    })
  })

  describe('Boundary values, custom baseURL, and caller immutability', () => {
    it('supports custom baseURL override and falls back to default when baseURL or key is empty', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderDeepSeek({ baseURL: 'https://custom.deepseek.example/v1' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {
        name: 'deepseek',
        apiKey: expect.any(Function),
        baseURL: 'https://custom.deepseek.example/v1'
      })

      await aiProviderDeepSeek({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {
        name: 'deepseek',
        apiKey: expect.any(Function),
        baseURL: 'https://api.deepseek.com'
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
        key: 'sk-deepseek-key',
        baseURL: 'https://proxy.deepseek.example/v1',
        headers
      }
      Object.freeze(options)

      await aiProviderDeepSeek(options)

      expect(headers).toEqual({ 'x-trace-id': 'trace-123' })
      expect(options).toEqual({
        key: 'sk-deepseek-key',
        baseURL: 'https://proxy.deepseek.example/v1',
        headers: { 'x-trace-id': 'trace-123' }
      })
    })
  })

  describe('Error propagation', () => {
    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid DeepSeek config')
      })

      await expect(aiProviderDeepSeek({ key: 'bad' })).rejects.toThrow('Invalid DeepSeek config')
    })

    it('propagates errors thrown by provider.chat(modelId)', async () => {
      chatMock.mockImplementationOnce(() => {
        throw new Error('Unsupported DeepSeek model')
      })
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const factory = await aiProviderDeepSeek({ key: 'sk-deepseek-key' })
      expect(() => factory('unknown-model')).toThrow('Unsupported DeepSeek model')
    })

    it('propagates dynamic import errors when @ai-sdk/openai fails to load', async () => {
      vi.resetModules()
      vi.doMock('@ai-sdk/openai', () => Promise.reject(new Error('Cannot find package "@ai-sdk/openai"')))

      try {
        const { aiProviderDeepSeek: freshAiProviderDeepSeek } = await import('../aiProviderDeepSeek')
        await expect(freshAiProviderDeepSeek({ key: 'sk-deepseek-key' })).rejects.toThrow()
      } finally {
        vi.doMock('@ai-sdk/openai', () => ({
          createOpenAI: createOpenAIMock
        }))
        vi.resetModules()
      }
    })
  })
})
