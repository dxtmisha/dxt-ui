import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderOpenAi } from '../aiProviderOpenAi'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { createOpenAIMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

describe('aiProviderOpenAi', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/openai and initializes createOpenAI from AiConfigOptions', async () => {
      const fakeFactory = vi.fn()
      createOpenAIMock.mockReturnValue(fakeFactory)

      const headers = { 'x-custom': '1' }
      const pending = aiProviderOpenAi({
        key: 'openai-api-key',
        baseURL: 'https://api.openai.com/v1',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createOpenAIMock).toHaveBeenCalledWith({
        apiKey: 'openai-api-key',
        baseURL: 'https://api.openai.com/v1',
        headers: { 'x-custom': '1' }
      })
      expect(createOpenAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)
      expect(factory).toBe(fakeFactory)
    })
  })

  describe('Boundary values and error propagation', () => {
    it('passes empty settings when options are omitted or contain empty strings', async () => {
      const fakeFactory = vi.fn()
      createOpenAIMock.mockReturnValue(fakeFactory)

      await aiProviderOpenAi()
      expect(createOpenAIMock).toHaveBeenNthCalledWith(1, {})

      await aiProviderOpenAi({ key: '', baseURL: '' })
      expect(createOpenAIMock).toHaveBeenNthCalledWith(2, {})
    })

    it('propagates initialization errors thrown by createOpenAI', async () => {
      createOpenAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid OpenAI config')
      })

      await expect(aiProviderOpenAi({ key: 'bad' })).rejects.toThrow('Invalid OpenAI config')
    })
  })
})
