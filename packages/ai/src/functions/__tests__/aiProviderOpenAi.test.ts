import { afterEach, describe, expect, it, vi } from 'vitest'
import { aiProviderOpenAi } from '../aiProviderOpenAi'

const { createOpenAIMock } = vi.hoisted(() => ({
  createOpenAIMock: vi.fn()
}))

vi.mock('@ai-sdk/openai', () => ({
  createOpenAI: createOpenAIMock
}))

describe('aiProviderOpenAi', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('dynamically imports @ai-sdk/openai and initializes createOpenAI from AiConfigOptions', async () => {
    const fakeFactory = vi.fn()
    createOpenAIMock.mockReturnValue(fakeFactory)

    const factory = await aiProviderOpenAi({
      key: 'openai-api-key',
      baseURL: 'https://api.openai.com/v1',
      headers: { 'x-custom': '1' }
    })

    expect(createOpenAIMock).toHaveBeenCalledWith({
      apiKey: 'openai-api-key',
      baseURL: 'https://api.openai.com/v1',
      headers: { 'x-custom': '1' }
    })
    expect(factory).toBe(fakeFactory)
  })
})
