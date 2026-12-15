import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderOpenRouter } from '../aiProviderOpenRouter'
import type { AiConfigOptions, AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock, chatMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn(),
  chatMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

/**
 * Extracts the lazy `apiKey` resolver passed to `createOpenAI` on the given call index.
 *
 * Извлекает ленивый резолвер `apiKey`, переданный в `createOpenAI` при указанном вызове.
 * @param callIndex zero-based call index / индекс вызова с нуля
 * @returns lazy apiKey resolver function / функция ленивого получения apiKey
 */
function getApiKeyResolver(callIndex = 0): () => string {
  const settings = createOpenAIMock.mock.calls[callIndex]?.[0] as
    | { apiKey?: unknown }
    | undefined

  expect(typeof settings?.apiKey).toBe('function')
  return settings?.apiKey as () => string
}

describe('aiProviderOpenRouter', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai, passes name "openrouter", defaults baseURL, and delegates models to provider.chat()', async () => {
      const firstModel = { modelId: 'anthropic/claude-sonnet-4' }
      const secondModel = { modelId: 'openai/gpt-4o-mini' }
      chatMock
        .mockReturnValueOnce(firstModel)
        .mockReturnValueOnce(secondModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = {
        'HTTP-Referer': 'https://example.com',
        'X-Title': 'DXT UI'
      }
      const pending = aiProviderOpenRouter({
        key: 'openrouter-api-key',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'openrouter',
        apiKey: 'openrouter-api-key',
        baseURL: 'https://openrouter.ai/api/v1',
        headers: {
          'HTTP-Referer': 'https://example.com',
          'X-Title': 'DXT UI'
        }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)

      expect(factory('anthropic/claude-sonnet-4')).toBe(firstModel)
      expect(factory('openai/gpt-4o-mini')).toBe(secondModel)
      expect(chatMock).toHaveBeenNthCalledWith(1, 'anthropic/claude-sonnet-4')
      expect(chatMock).toHaveBeenNthCalledWith(2, 'openai/gpt-4o-mini')
    })

    it('supports no-args invocation with default baseURL, name "openrouter", and lazy apiKey resolver', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderOpenRouter()

      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'openrouter',
        apiKey: expect.any(Function),
        baseURL: 'https://openrouter.ai/api/v1'
      })
    })
  })

  describe('Environment API key resolution and OPENAI_API_KEY isolation', () => {
    it('resolves and trims OPENROUTER_API_KEY when options.key is omitted or empty', async () => {
      vi.stubEnv('OPENROUTER_API_KEY', '  sk-or-v1-trimmed-key  ')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderOpenRouter()
      expect(getApiKeyResolver(0)()).toBe('sk-or-v1-trimmed-key')

      await aiProviderOpenRouter({ key: '' })
      expect(getApiKeyResolver(1)()).toBe('sk-or-v1-trimmed-key')
    })

    it('never falls back to OPENAI_API_KEY when OPENROUTER_API_KEY is missing', async () => {
      vi.stubEnv('OPENAI_API_KEY', 'sk-openai-do-not-leak')
      vi.stubEnv('OPENROUTER_API_KEY', '')
      delete process.env.OPENROUTER_API_KEY
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderOpenRouter()

      const resolveApiKey = getApiKeyResolver(0)
      expect(() => resolveApiKey()).toThrow(/OPENROUTER_API_KEY/)
    })

    it('uses OPENROUTER_API_KEY exclusively even when OPENAI_API_KEY is also set', async () => {
      vi.stubEnv('OPENAI_API_KEY', 'sk-openai-other')
      vi.stubEnv('OPENROUTER_API_KEY', 'sk-or-v1-exclusive')
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderOpenRouter()

      expect(getApiKeyResolver(0)()).toBe('sk-or-v1-exclusive')
    })

    it.each([
      { label: 'undefined', value: undefined },
      { label: 'empty string', value: '' },
      { label: 'whitespace-only string', value: '   \t\n  ' }
    ])('throws clear OpenRouter API key error when OPENROUTER_API_KEY is $label', async ({ value }) => {
      vi.stubEnv('OPENROUTER_API_KEY', '')
      if (value === undefined) {
        delete process.env.OPENROUTER_API_KEY
      } else {
        vi.stubEnv('OPENROUTER_API_KEY', value)
      }
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderOpenRouter()

      const resolveApiKey = getApiKeyResolver(0)
      expect(() => resolveApiKey()).toThrow(/OpenRouter API key is missing/)
    })

    it('handles SSR and non-Node runtimes without process safely', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderOpenRouter()
      const resolveApiKey = getApiKeyResolver(0)

      vi.stubGlobal('process', undefined)
      expect(() => resolveApiKey()).toThrow(/OpenRouter API key is missing/)
    })
  })

  describe('Boundary values, immutability, and error propagation', () => {
    it('supports custom baseURL override and falls back to default when baseURL is empty', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderOpenRouter({
        key: 'openrouter-key',
        baseURL: 'https://custom.openrouter.example/v1'
      })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {
        name: 'openrouter',
        apiKey: 'openrouter-key',
        baseURL: 'https://custom.openrouter.example/v1'
      })

      await aiProviderOpenRouter({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {
        name: 'openrouter',
        apiKey: expect.any(Function),
        baseURL: 'https://openrouter.ai/api/v1'
      })
    })

    it('does not mutate caller-passed options or headers objects', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = { 'HTTP-Referer': 'https://app.example.com' }
      const options: AiConfigOptions = {
        key: 'openrouter-api-key',
        baseURL: 'https://proxy.example.com/v1',
        headers
      }
      const optionsSnapshot = structuredClone(options)

      await aiProviderOpenRouter(options)

      const passedSettings = createOpenAIMock.mock.calls[0]?.[0] as {
        headers?: Record<string, string>
      }
      if (passedSettings.headers) {
        passedSettings.headers['X-Mutated'] = 'true'
      }

      expect(options).toEqual(optionsSnapshot)
      expect(headers).toEqual({ 'HTTP-Referer': 'https://app.example.com' })
    })

    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid OpenRouter config')
      })

      await expect(aiProviderOpenRouter({ key: 'bad' })).rejects.toThrow('Invalid OpenRouter config')
    })

    it('propagates model creation errors thrown by provider.chat()', async () => {
      chatMock.mockImplementationOnce(() => {
        throw new Error('Unsupported model id')
      })
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const factory = await aiProviderOpenRouter({ key: 'openrouter-key' })
      expect(() => factory('invalid/model')).toThrow('Unsupported model id')
    })
  })
})
