import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderZai } from '../aiProviderZai'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock, chatMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn(),
  chatMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

describe('aiProviderZai', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai, defaults baseURL to Z.ai API, and delegates models to provider.chat()', async () => {
      const fakeModel = { modelId: 'glm-4.5' }
      chatMock.mockReturnValue(fakeModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = { 'x-custom': '1' }
      const pending = aiProviderZai({
        key: 'zai-api-key',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createOpenAIMock).toHaveBeenCalledWith({
        apiKey: 'zai-api-key',
        baseURL: 'https://api.z.ai/api/paas/v4',
        headers: { 'x-custom': '1' }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)

      const model = factory('glm-4.5')
      expect(chatMock).toHaveBeenCalledWith('glm-4.5')
      expect(model).toBe(fakeModel)
    })
  })

  describe('Boundary values and error propagation', () => {
    it('supports custom baseURL override and falls back to default when baseURL is empty', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderZai({ baseURL: 'https://open.bigmodel.cn/api/paas/v4' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {
        baseURL: 'https://open.bigmodel.cn/api/paas/v4'
      })

      await aiProviderZai({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {
        baseURL: 'https://api.z.ai/api/paas/v4'
      })
    })

    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid Z.ai config')
      })

      await expect(aiProviderZai({ key: 'bad' })).rejects.toThrow('Invalid Z.ai config')
    })
  })
})
