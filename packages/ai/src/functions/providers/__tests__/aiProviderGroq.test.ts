import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderGroq } from '../aiProviderGroq'
import type { AiConfigOptions, AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock, chatMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn(),
  chatMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

describe('aiProviderGroq', () => {
  const originalGroqApiKey = process.env.GROQ_API_KEY
  const originalOpenAiApiKey = process.env.OPENAI_API_KEY

  beforeEach(() => {
    delete process.env.GROQ_API_KEY
    delete process.env.OPENAI_API_KEY
  })

  afterEach(() => {
    vi.unstubAllGlobals()

    if (originalGroqApiKey === undefined) {
      delete process.env.GROQ_API_KEY
    } else {
      process.env.GROQ_API_KEY = originalGroqApiKey
    }

    if (originalOpenAiApiKey === undefined) {
      delete process.env.OPENAI_API_KEY
    } else {
      process.env.OPENAI_API_KEY = originalOpenAiApiKey
    }

    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai, passes name "groq" and explicit key, defaults baseURL, and delegates to provider.chat()', async () => {
      const fakeModel = { modelId: 'llama-3.3-70b-versatile' }
      chatMock.mockReturnValue(fakeModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = { 'x-custom': '1' }
      const pending = aiProviderGroq({
        key: 'groq-api-key',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createOpenAIMock).toHaveBeenCalledTimes(1)
      expect(createOpenAIMock).toHaveBeenCalledWith({
        name: 'groq',
        apiKey: 'groq-api-key',
        baseURL: 'https://api.groq.com/openai/v1',
        headers: { 'x-custom': '1' }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)

      const model = factory('llama-3.3-70b-versatile')
      expect(chatMock).toHaveBeenCalledWith('llama-3.3-70b-versatile')
      expect(model).toBe(fakeModel)
    })

    it('supports no-args invocation using default baseURL, name "groq", and lazy GROQ_API_KEY resolver', async () => {
      process.env.GROQ_API_KEY = '  gsk_env_key_123  '
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderGroq()

      const passedSettings = createOpenAIMock.mock.calls[0]?.[0]
      expect(passedSettings).toEqual({
        name: 'groq',
        apiKey: expect.any(Function),
        baseURL: 'https://api.groq.com/openai/v1'
      })
      expect(passedSettings.apiKey()).toBe('gsk_env_key_123')
    })
  })

  describe('Environment variable resolution and credential isolation', () => {
    it('reads GROQ_API_KEY and strictly ignores OPENAI_API_KEY when both are present', async () => {
      process.env.GROQ_API_KEY = 'gsk_groq_secret'
      process.env.OPENAI_API_KEY = 'sk_openai_secret'
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderGroq()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as () => string
      expect(apiKeyResolver()).toBe('gsk_groq_secret')
    })

    it('never falls back to OPENAI_API_KEY and throws a Groq API key error when GROQ_API_KEY is missing', async () => {
      process.env.OPENAI_API_KEY = 'sk_openai_should_not_leak'
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderGroq()

      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as () => string
      expect(() => apiKeyResolver()).toThrow('GROQ_API_KEY')
    })

    it('throws a clear error when GROQ_API_KEY is empty or whitespace-only', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderGroq({ key: '' })
      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as () => string

      process.env.GROQ_API_KEY = ''
      expect(() => apiKeyResolver()).toThrow('Groq API key is missing')

      process.env.GROQ_API_KEY = '   \t\n  '
      expect(() => apiKeyResolver()).toThrow('Groq API key is missing')
    })

    it('resolves GROQ_API_KEY safely in non-Node/SSR runtimes where process is undefined', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderGroq()
      const apiKeyResolver = createOpenAIMock.mock.calls[0]?.[0]?.apiKey as () => string

      vi.stubGlobal('process', undefined)
      try {
        expect(() => apiKeyResolver()).toThrow('Groq API key is missing')
      } finally {
        vi.unstubAllGlobals()
      }
    })
  })

  describe('Boundary values, immutability, and error propagation', () => {
    it('supports custom baseURL override and falls back to default when baseURL is empty', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderGroq({ baseURL: 'https://custom.groq.example/v1' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {
        name: 'groq',
        apiKey: expect.any(Function),
        baseURL: 'https://custom.groq.example/v1'
      })

      await aiProviderGroq({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {
        name: 'groq',
        apiKey: expect.any(Function),
        baseURL: 'https://api.groq.com/openai/v1'
      })
    })

    it('does not mutate caller-passed options or headers objects', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = Object.freeze({ 'x-trace-id': 'abc-123' })
      const options: AiConfigOptions = Object.freeze({
        key: 'gsk_immutable',
        baseURL: 'https://proxy.groq.example/v1',
        headers
      })

      await aiProviderGroq(options)

      expect(options).toEqual({
        key: 'gsk_immutable',
        baseURL: 'https://proxy.groq.example/v1',
        headers: { 'x-trace-id': 'abc-123' }
      })
      const passedHeaders = createOpenAIMock.mock.calls[0]?.[0]?.headers
      expect(passedHeaders).toEqual({ 'x-trace-id': 'abc-123' })
      expect(passedHeaders).not.toBe(headers)
    })

    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid Groq config')
      })

      await expect(aiProviderGroq({ key: 'bad' })).rejects.toThrow('Invalid Groq config')
    })

    it('propagates errors thrown by provider.chat()', async () => {
      chatMock.mockImplementationOnce(() => {
        throw new Error('Unsupported Groq model')
      })
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const factory = await aiProviderGroq({ key: 'gsk_valid' })
      expect(() => factory('unknown-model')).toThrow('Unsupported Groq model')
    })
  })
})
