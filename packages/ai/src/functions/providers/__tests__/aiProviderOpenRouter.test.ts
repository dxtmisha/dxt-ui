import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderOpenRouter } from '../aiProviderOpenRouter'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock, chatMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn(),
  chatMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

describe('aiProviderOpenRouter', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai, defaults baseURL to OpenRouter API, and delegates models to provider.chat()', async () => {
      const fakeModel = { modelId: 'anthropic/claude-sonnet-4' }
      chatMock.mockReturnValue(fakeModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = { 'HTTP-Referer': 'https://example.com' }
      const pending = aiProviderOpenRouter({
        key: 'openrouter-api-key',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createOpenAIMock).toHaveBeenCalledWith({
        apiKey: 'openrouter-api-key',
        baseURL: 'https://openrouter.ai/api/v1',
        headers: { 'HTTP-Referer': 'https://example.com' }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)

      const model = factory('anthropic/claude-sonnet-4')
      expect(chatMock).toHaveBeenCalledWith('anthropic/claude-sonnet-4')
      expect(model).toBe(fakeModel)
    })
  })

  describe('Boundary values and error propagation', () => {
    it('supports custom baseURL override and falls back to default when baseURL is empty', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderOpenRouter({ baseURL: 'https://custom.openrouter.example/v1' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {
        baseURL: 'https://custom.openrouter.example/v1'
      })

      await aiProviderOpenRouter({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {
        baseURL: 'https://openrouter.ai/api/v1'
      })
    })

    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid OpenRouter config')
      })

      await expect(aiProviderOpenRouter({ key: 'bad' })).rejects.toThrow('Invalid OpenRouter config')
    })
  })
})
