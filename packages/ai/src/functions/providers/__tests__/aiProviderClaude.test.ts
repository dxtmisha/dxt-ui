import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderClaude } from '../aiProviderClaude'
import type { AiProviderFactory } from '../../../types/aiTypes'

const { createAnthropicMock } = vi.hoisted(() => ({
  createAnthropicMock: vi.fn()
}))

vi.mock('@ai-sdk/anthropic', () => ({
  createAnthropic: createAnthropicMock
}))

describe('aiProviderClaude', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('dynamically imports @ai-sdk/anthropic and initializes createAnthropic from AiConfigOptions', async () => {
      const fakeFactory = vi.fn()
      createAnthropicMock.mockReturnValue(fakeFactory)

      const headers = { 'x-custom': '1' }
      const pending = aiProviderClaude({
        key: 'claude-api-key',
        baseURL: 'https://api.anthropic.com/v1',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createAnthropicMock).toHaveBeenCalledWith({
        apiKey: 'claude-api-key',
        baseURL: 'https://api.anthropic.com/v1',
        headers: { 'x-custom': '1' }
      })
      // Verify headers were defensively cloned
      expect(createAnthropicMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)
      expect(factory).toBe(fakeFactory)
    })
  })

  describe('Boundary values and error propagation', () => {
    it('passes empty settings when options are omitted or contain empty strings', async () => {
      const fakeFactory = vi.fn()
      createAnthropicMock.mockReturnValue(fakeFactory)

      await aiProviderClaude()
      expect(createAnthropicMock).toHaveBeenNthCalledWith(1, {})

      await aiProviderClaude({ key: '', baseURL: '' })
      expect(createAnthropicMock).toHaveBeenNthCalledWith(2, {})
    })

    it('propagates initialization errors thrown by createAnthropic', async () => {
      createAnthropicMock.mockImplementationOnce(() => {
        throw new Error('Invalid Anthropic config')
      })

      await expect(aiProviderClaude({ key: 'bad' })).rejects.toThrow('Invalid Anthropic config')
    })
  })
})
