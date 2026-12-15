import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderZai } from '../aiProviderZai'
import type { AiConfigOptions, AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock, chatMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn(),
  chatMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

const MISSING_KEY_ERROR = 'Z.ai API key is missing. Pass it using the "key" option or the ZAI_API_KEY / ZHIPU_API_KEY environment variable.'

describe('aiProviderZai', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai, configures name "zai" and default baseURL, and delegates models to provider.chat()', async () => {
      const fakeMainModel = { modelId: 'glm-4.5' }
      const fakeAirModel = { modelId: 'glm-4.5-air' }
      chatMock
        .mockReturnValueOnce(fakeMainModel)
        .mockReturnValueOnce(fakeAirModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = { 'x-custom': '1' }
      const pending = aiProviderZai({
        key: 'zai-api-key',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'zai',
        apiKey: 'zai-api-key',
        baseURL: 'https://api.z.ai/api/paas/v4',
        headers: { 'x-custom': '1' }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)

      const mainModel = factory('glm-4.5')
      const airModel = factory('glm-4.5-air')
      expect(chatMock).toHaveBeenNthCalledWith(1, 'glm-4.5')
      expect(chatMock).toHaveBeenNthCalledWith(2, 'glm-4.5-air')
      expect(mainModel).toBe(fakeMainModel)
      expect(airModel).toBe(fakeAirModel)
    })

    it('supports invocation with no arguments using defaults and a lazy API key resolver', async () => {
      const fakeModel = { modelId: 'glm-4.5' }
      chatMock.mockReturnValue(fakeModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const factory = await aiProviderZai()
      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'zai',
        apiKey: expect.any(Function),
        baseURL: 'https://api.z.ai/api/paas/v4'
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]).not.toHaveProperty('headers')

      expect(factory('glm-4.5')).toBe(fakeModel)
    })
  })

  describe('Environment API key resolution and OPENAI_API_KEY isolation', () => {
    it('resolves and trims ZAI_API_KEY when options.key is omitted and prioritizes it over ZHIPU_API_KEY', async () => {
      vi.stubEnv('ZAI_API_KEY', '  sk-zai-env-secret  ')
      vi.stubEnv('ZHIPU_API_KEY', 'sk-zhipu-fallback-secret')
      vi.stubEnv('OPENAI_API_KEY', 'sk-openai-should-not-be-used')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderZai()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(apiKeyResolver?.()).toBe('sk-zai-env-secret')
    })

    it('falls back to trimmed ZHIPU_API_KEY when ZAI_API_KEY is missing', async () => {
      vi.stubEnv('ZAI_API_KEY', 'placeholder')
      delete process.env.ZAI_API_KEY
      vi.stubEnv('ZHIPU_API_KEY', '  sk-zhipu-env-secret  ')
      vi.stubEnv('OPENAI_API_KEY', 'sk-openai-should-not-be-used')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderZai()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(apiKeyResolver?.()).toBe('sk-zhipu-env-secret')
    })

    it('falls back to trimmed ZHIPU_API_KEY when ZAI_API_KEY is whitespace-only', async () => {
      vi.stubEnv('ZAI_API_KEY', '  \t\n  ')
      vi.stubEnv('ZHIPU_API_KEY', '  sk-zhipu-fallback-secret  ')
      vi.stubEnv('OPENAI_API_KEY', 'sk-openai-should-not-be-used')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderZai()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(apiKeyResolver?.()).toBe('sk-zhipu-fallback-secret')
    })

    it('prefers explicit options.key string over ZAI_API_KEY and ZHIPU_API_KEY environment variables', async () => {
      vi.stubEnv('ZAI_API_KEY', 'sk-zai-env-secret')
      vi.stubEnv('ZHIPU_API_KEY', 'sk-zhipu-env-secret')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderZai({ key: 'sk-zai-explicit' })

      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'zai',
        apiKey: 'sk-zai-explicit',
        baseURL: 'https://api.z.ai/api/paas/v4'
      })
    })

    it('never falls back to OPENAI_API_KEY and throws when both ZAI_API_KEY and ZHIPU_API_KEY are missing', async () => {
      vi.stubEnv('ZAI_API_KEY', 'placeholder')
      delete process.env.ZAI_API_KEY
      vi.stubEnv('ZHIPU_API_KEY', 'placeholder')
      delete process.env.ZHIPU_API_KEY
      vi.stubEnv('OPENAI_API_KEY', 'sk-proj-openai-secret')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderZai()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(() => apiKeyResolver?.()).toThrow(MISSING_KEY_ERROR)
    })

    it.each([
      { label: 'empty string', envValue: '' },
      { label: 'spaces only', envValue: '   ' },
      { label: 'tabs and newlines', envValue: '\t \n\r' }
    ])('throws a clear Z.ai API key error when ZAI_API_KEY and ZHIPU_API_KEY are $label even if OPENAI_API_KEY is set', async ({ envValue }) => {
      vi.stubEnv('ZAI_API_KEY', envValue)
      vi.stubEnv('ZHIPU_API_KEY', envValue)
      vi.stubEnv('OPENAI_API_KEY', 'sk-proj-openai-secret')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderZai()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      expect(typeof apiKeyResolver).toBe('function')
      expect(() => apiKeyResolver?.()).toThrow(MISSING_KEY_ERROR)
    })

    it('is SSR/browser-safe when global process is undefined and throws missing key error instead of ReferenceError', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderZai()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as (() => string) | undefined
      vi.stubGlobal('process', undefined)

      expect(() => apiKeyResolver?.()).toThrow(MISSING_KEY_ERROR)
    })
  })

  describe('Boundary values, custom baseURL, and caller immutability', () => {
    it('supports custom baseURL override and falls back to default when baseURL or key is empty', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderZai({ baseURL: 'https://open.bigmodel.cn/api/paas/v4' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {
        name: 'zai',
        apiKey: expect.any(Function),
        baseURL: 'https://open.bigmodel.cn/api/paas/v4'
      })

      await aiProviderZai({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {
        name: 'zai',
        apiKey: expect.any(Function),
        baseURL: 'https://api.z.ai/api/paas/v4'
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
        key: 'sk-zai-key',
        baseURL: 'https://open.bigmodel.cn/api/paas/v4',
        headers
      }
      Object.freeze(options)

      await aiProviderZai(options)

      expect(headers).toEqual({ 'x-trace-id': 'trace-123' })
      expect(options).toEqual({
        key: 'sk-zai-key',
        baseURL: 'https://open.bigmodel.cn/api/paas/v4',
        headers: { 'x-trace-id': 'trace-123' }
      })
    })
  })

  describe('Error propagation', () => {
    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid Z.ai config')
      })

      await expect(aiProviderZai({ key: 'bad' })).rejects.toThrow('Invalid Z.ai config')
    })

    it('propagates errors thrown by provider.chat(modelId)', async () => {
      chatMock.mockImplementationOnce(() => {
        throw new Error('Unsupported Z.ai model')
      })
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const factory = await aiProviderZai({ key: 'sk-zai-key' })
      expect(() => factory('unknown-model')).toThrow('Unsupported Z.ai model')
    })

    it('propagates dynamic import errors when @ai-sdk/openai fails to load', async () => {
      vi.resetModules()
      vi.doMock('@ai-sdk/openai', () => Promise.reject(new Error('Cannot find package "@ai-sdk/openai"')))

      try {
        const { aiProviderZai: freshAiProviderZai } = await import('../aiProviderZai')
        await expect(freshAiProviderZai({ key: 'sk-zai-key' })).rejects.toThrow()
      } finally {
        vi.doMock('@ai-sdk/openai', () => ({
          createOpenAI: createOpenAIMock
        }))
        vi.resetModules()
      }
    })
  })
})
