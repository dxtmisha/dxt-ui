import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderGroq } from '../aiProviderGroq'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock, chatMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn(),
  chatMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

describe('aiProviderGroq', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai, defaults baseURL to Groq API, and delegates models to provider.chat()', async () => {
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
      expect(createOpenAIMock).toHaveBeenCalledWith({
        apiKey: 'groq-api-key',
        baseURL: 'https://api.groq.com/openai/v1',
        headers: { 'x-custom': '1' }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)

      const model = factory('llama-3.3-70b-versatile')
      expect(chatMock).toHaveBeenCalledWith('llama-3.3-70b-versatile')
      expect(model).toBe(fakeModel)
    })
  })

  describe('Boundary values and error propagation', () => {
    it('supports custom baseURL override and falls back to default when baseURL is empty', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderGroq({ baseURL: 'https://custom.groq.example/v1' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {
        baseURL: 'https://custom.groq.example/v1'
      })

      await aiProviderGroq({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {
        baseURL: 'https://api.groq.com/openai/v1'
      })
    })

    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid Groq config')
      })

      await expect(aiProviderGroq({ key: 'bad' })).rejects.toThrow('Invalid Groq config')
    })
  })
})
