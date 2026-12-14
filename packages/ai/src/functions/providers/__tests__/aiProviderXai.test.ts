import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderXai } from '../aiProviderXai'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { createXaiMock } = vi.hoisted(() => ({
  createXaiMock: vi.fn()
}))

vi.mock('@ai-sdk/xai', () => ({
  createXai: createXaiMock
}))

describe('aiProviderXai', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/xai and initializes createXai from AiConfigOptions', async () => {
      const fakeFactory = vi.fn()
      createXaiMock.mockReturnValue(fakeFactory)

      const headers = { 'x-custom': '1' }
      const pending = aiProviderXai({
        key: 'xai-api-key',
        baseURL: 'https://api.x.ai/v1',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createXaiMock).toHaveBeenCalledWith({
        apiKey: 'xai-api-key',
        baseURL: 'https://api.x.ai/v1',
        headers: { 'x-custom': '1' }
      })
      expect(createXaiMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)
      expect(factory).toBe(fakeFactory)
    })
  })

  describe('Boundary values and error propagation', () => {
    it('passes empty settings when options are omitted or contain empty strings', async () => {
      const fakeFactory = vi.fn()
      createXaiMock.mockReturnValue(fakeFactory)

      await aiProviderXai()
      expect(createXaiMock).toHaveBeenNthCalledWith(1, {})

      await aiProviderXai({ key: '', baseURL: '' })
      expect(createXaiMock).toHaveBeenNthCalledWith(2, {})
    })

    it('propagates initialization errors thrown by createXai', async () => {
      createXaiMock.mockImplementationOnce(() => {
        throw new Error('Invalid xAI config')
      })

      await expect(aiProviderXai({ key: 'bad' })).rejects.toThrow('Invalid xAI config')
    })
  })
})
