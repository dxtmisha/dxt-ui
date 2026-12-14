import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderGoogle } from '../aiProviderGoogle'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { createGoogleGenerativeAIMock } = vi.hoisted(() => ({
  createGoogleGenerativeAIMock: vi.fn()
}))

vi.mock('@ai-sdk/google', () => ({
  createGoogleGenerativeAI: createGoogleGenerativeAIMock
}))

describe('aiProviderGoogle', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/google and initializes createGoogleGenerativeAI from AiConfigOptions', async () => {
      const fakeFactory = vi.fn()
      createGoogleGenerativeAIMock.mockReturnValue(fakeFactory)

      const headers = { 'x-custom': '1' }
      const pending = aiProviderGoogle({
        key: 'google-api-key',
        baseURL: 'https://generativelanguage.googleapis.com/v1beta',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createGoogleGenerativeAIMock).toHaveBeenCalledWith({
        apiKey: 'google-api-key',
        baseURL: 'https://generativelanguage.googleapis.com/v1beta',
        headers: { 'x-custom': '1' }
      })
      expect(createGoogleGenerativeAIMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)
      expect(factory).toBe(fakeFactory)
    })
  })

  describe('Boundary values and error propagation', () => {
    it('passes empty settings when options are omitted or contain empty strings', async () => {
      const fakeFactory = vi.fn()
      createGoogleGenerativeAIMock.mockReturnValue(fakeFactory)

      await aiProviderGoogle()
      expect(createGoogleGenerativeAIMock).toHaveBeenNthCalledWith(1, {})

      await aiProviderGoogle({ key: '', baseURL: '' })
      expect(createGoogleGenerativeAIMock).toHaveBeenNthCalledWith(2, {})
    })

    it('propagates initialization errors thrown by createGoogleGenerativeAI', async () => {
      createGoogleGenerativeAIMock.mockImplementationOnce(() => {
        throw new Error('Invalid Google config')
      })

      await expect(aiProviderGoogle({ key: 'bad' })).rejects.toThrow('Invalid Google config')
    })
  })
})
