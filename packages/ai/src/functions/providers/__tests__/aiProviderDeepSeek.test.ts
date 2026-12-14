import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderDeepSeek } from '../aiProviderDeepSeek'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock, chatMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn(),
  chatMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

describe('aiProviderDeepSeek', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai, defaults baseURL to DeepSeek API, and delegates models to provider.chat()', async () => {
      const fakeModel = { modelId: 'deepseek-chat' }
      chatMock.mockReturnValue(fakeModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = { 'x-custom': '1' }
      const pending = aiProviderDeepSeek({
        key: 'deepseek-api-key',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createOpenAIMock).toHaveBeenCalledWith({
        apiKey: 'deepseek-api-key',
        baseURL: 'https://api.deepseek.com',
        headers: { 'x-custom': '1' }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)

      const model = factory('deepseek-chat')
      expect(chatMock).toHaveBeenCalledWith('deepseek-chat')
      expect(model).toBe(fakeModel)
    })
  })

  describe('Boundary values and error propagation', () => {
    it('supports custom baseURL override and falls back to default when baseURL is empty', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderDeepSeek({ baseURL: 'https://custom.deepseek.example/v1' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {
        baseURL: 'https://custom.deepseek.example/v1'
      })

      await aiProviderDeepSeek({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {
        baseURL: 'https://api.deepseek.com'
      })
    })

    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid DeepSeek config')
      })

      await expect(aiProviderDeepSeek({ key: 'bad' })).rejects.toThrow('Invalid DeepSeek config')
    })
  })
})
