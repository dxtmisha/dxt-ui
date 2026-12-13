import { afterEach, describe, expect, it, vi } from 'vitest'
import { aiProviderClaude } from '../aiProviderClaude'

const { createAnthropicMock } = vi.hoisted(() => ({
  createAnthropicMock: vi.fn()
}))

vi.mock('@ai-sdk/anthropic', () => ({
  createAnthropic: createAnthropicMock
}))

describe('aiProviderClaude', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('dynamically imports @ai-sdk/anthropic and initializes createAnthropic from AiConfigOptions', async () => {
    const fakeFactory = vi.fn()
    createAnthropicMock.mockReturnValue(fakeFactory)

    const factory = await aiProviderClaude({
      key: 'claude-api-key',
      baseURL: 'https://api.anthropic.com/v1',
      headers: { 'x-custom': '1' }
    })

    expect(createAnthropicMock).toHaveBeenCalledWith({
      apiKey: 'claude-api-key',
      baseURL: 'https://api.anthropic.com/v1',
      headers: { 'x-custom': '1' }
    })
    expect(factory).toBe(fakeFactory)
  })
})
