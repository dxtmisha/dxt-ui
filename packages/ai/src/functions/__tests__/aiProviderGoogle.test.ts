import { afterEach, describe, expect, it, vi } from 'vitest'
import { aiProviderGoogle } from '../aiProviderGoogle'

const { createGoogleGenerativeAIMock } = vi.hoisted(() => ({
  createGoogleGenerativeAIMock: vi.fn()
}))

vi.mock('@ai-sdk/google', () => ({
  createGoogleGenerativeAI: createGoogleGenerativeAIMock
}))

describe('aiProviderGoogle', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('dynamically imports @ai-sdk/google and initializes createGoogleGenerativeAI from AiConfigOptions', async () => {
    const fakeFactory = vi.fn()
    createGoogleGenerativeAIMock.mockReturnValue(fakeFactory)

    const factory = await aiProviderGoogle({
      key: 'google-api-key',
      baseURL: 'https://generativelanguage.googleapis.com/v1beta',
      headers: { 'x-custom': '1' }
    })

    expect(createGoogleGenerativeAIMock).toHaveBeenCalledWith({
      apiKey: 'google-api-key',
      baseURL: 'https://generativelanguage.googleapis.com/v1beta',
      headers: { 'x-custom': '1' }
    })
    expect(factory).toBe(fakeFactory)
  })
})
