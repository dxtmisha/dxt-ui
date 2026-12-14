import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderQwen } from '../aiProviderQwen'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock, chatMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn(),
  chatMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

describe('aiProviderQwen', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai, defaults baseURL to DashScope API, and delegates models to provider.chat()', async () => {
      const fakeModel = { modelId: 'qwen-plus' }
      chatMock.mockReturnValue(fakeModel)
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      const headers = { 'x-custom': '1' }
      const pending = aiProviderQwen({
        key: 'qwen-api-key',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createOpenAIMock).toHaveBeenCalledWith({
        apiKey: 'qwen-api-key',
        baseURL: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1',
        headers: { 'x-custom': '1' }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)

      const model = factory('qwen-plus')
      expect(chatMock).toHaveBeenCalledWith('qwen-plus')
      expect(model).toBe(fakeModel)
    })
  })

  describe('Boundary values and error propagation', () => {
    it('supports custom baseURL override and falls back to default when baseURL is empty', async () => {
      createOpenAIMock.mockReturnValue({ chat: chatMock })

      await aiProviderQwen({ baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {
        baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1'
      })

      await aiProviderQwen({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {
        baseURL: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'
      })
    })

    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid Qwen config')
      })

      await expect(aiProviderQwen({ key: 'bad' })).rejects.toThrow('Invalid Qwen config')
    })
  })
})
