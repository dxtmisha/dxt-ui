import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { aiProviderXai } from '../aiProviderXai'
import type { AiConfigOptions, AiProviderFactory } from '../../../types/aiTypes'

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

  describe('Standard functional requirements (Happy path, model invocation, and types)', () => {
    it('dynamically imports @ai-sdk/xai, initializes createXai from AiConfigOptions, and returns a callable provider factory', async () => {
      const fakeModel = { modelId: 'grok-3' }
      const fakeFactory = vi.fn().mockReturnValue(fakeModel)
      createXaiMock.mockReturnValue(fakeFactory)

      const headers = { 'x-custom': '1' }
      const pending = aiProviderXai({
        key: 'xai-api-key',
        baseURL: 'https://api.x.ai/v1',
        headers
      })
      expectTypeOf(pending).toEqualTypeOf<Promise<AiProviderFactory>>()

      const factory = await pending
      expect(createXaiMock).toHaveBeenCalledTimes(1)
      expect(createXaiMock).toHaveBeenCalledWith({
        apiKey: 'xai-api-key',
        baseURL: 'https://api.x.ai/v1',
        headers: { 'x-custom': '1' }
      })
      expect(createXaiMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)
      expect(factory).toBe(fakeFactory)

      const model = factory('grok-3')
      expect(fakeFactory).toHaveBeenCalledWith('grok-3')
      expect(model).toBe(fakeModel)
    })

    it('forwards partial option combinations without adding undefined keys', async () => {
      createXaiMock.mockReturnValue(vi.fn())

      await aiProviderXai({ key: 'xai-only-key' })
      expect(createXaiMock).toHaveBeenNthCalledWith(1, { apiKey: 'xai-only-key' })
      expect(createXaiMock.mock.calls[0]?.[0]).not.toHaveProperty('baseURL')
      expect(createXaiMock.mock.calls[0]?.[0]).not.toHaveProperty('headers')

      await aiProviderXai({ baseURL: 'https://proxy.x.ai/v1' })
      expect(createXaiMock).toHaveBeenNthCalledWith(2, { baseURL: 'https://proxy.x.ai/v1' })
      expect(createXaiMock.mock.calls[1]?.[0]).not.toHaveProperty('apiKey')
      expect(createXaiMock.mock.calls[1]?.[0]).not.toHaveProperty('headers')

      await aiProviderXai({ headers: { 'x-tenant': 'acme' } })
      expect(createXaiMock).toHaveBeenNthCalledWith(3, { headers: { 'x-tenant': 'acme' } })
      expect(createXaiMock.mock.calls[2]?.[0]).not.toHaveProperty('apiKey')
      expect(createXaiMock.mock.calls[2]?.[0]).not.toHaveProperty('baseURL')
    })

    it('strips unrelated AiConfigOptions fields before calling createXai', async () => {
      createXaiMock.mockReturnValue(vi.fn())

      await aiProviderXai({
        id: 'xai-instance',
        provider: 'xai',
        key: 'xai-secret',
        model: 'grok-3',
        baseURL: 'https://api.x.ai/v1',
        headers: { 'x-trace': 'abc' },
        compress: false,
        maxRetries: 2,
        timeoutMs: 15000,
        logger: false,
        options: { temperature: 0.2 }
      })

      expect(createXaiMock).toHaveBeenCalledWith({
        apiKey: 'xai-secret',
        baseURL: 'https://api.x.ai/v1',
        headers: { 'x-trace': 'abc' }
      })
    })
  })

  describe('Boundary values, immutability, and isolation', () => {
    it('passes empty settings when options are omitted, empty, or contain empty strings', async () => {
      createXaiMock.mockReturnValue(vi.fn())

      await aiProviderXai()
      expect(createXaiMock).toHaveBeenNthCalledWith(1, {})

      await aiProviderXai({})
      expect(createXaiMock).toHaveBeenNthCalledWith(2, {})

      await aiProviderXai({ key: '', baseURL: '' })
      expect(createXaiMock).toHaveBeenNthCalledWith(3, {})
    })

    it('clones an empty headers object into a distinct object reference', async () => {
      createXaiMock.mockReturnValue(vi.fn())
      const headers: Record<string, string> = {}

      await aiProviderXai({ headers })

      expect(createXaiMock).toHaveBeenCalledWith({ headers: {} })
      expect(createXaiMock.mock.calls[0]?.[0]?.headers).not.toBe(headers)
    })

    it('does not mutate caller-passed options or headers objects even if createXai mutates settings', async () => {
      createXaiMock.mockImplementation((settings: { headers?: Record<string, string> }) => {
        if (settings.headers) {
          settings.headers['x-injected'] = 'mutated'
        }

        return vi.fn()
      })

      const headers: Record<string, string> = Object.freeze({ 'x-trace-id': 'trace-123' })
      const options: AiConfigOptions = Object.freeze({
        key: 'xai-immutable-key',
        baseURL: 'https://proxy.xai.example/v1',
        headers
      })

      await aiProviderXai(options)

      expect(headers).toEqual({ 'x-trace-id': 'trace-123' })
      expect(options).toEqual({
        key: 'xai-immutable-key',
        baseURL: 'https://proxy.xai.example/v1',
        headers: { 'x-trace-id': 'trace-123' }
      })
    })

    it('isolates consecutive calls with different credentials and settings (SSR / multi-tenant safety)', async () => {
      const factoryA = vi.fn()
      const factoryB = vi.fn()
      createXaiMock
        .mockReturnValueOnce(factoryA)
        .mockReturnValueOnce(factoryB)

      const resultA = await aiProviderXai({
        key: 'tenant-a-key',
        headers: { 'x-tenant': 'a' }
      })
      const resultB = await aiProviderXai({
        key: 'tenant-b-key',
        baseURL: 'https://tenant-b.xai.example/v1',
        headers: { 'x-tenant': 'b' }
      })

      expect(resultA).toBe(factoryA)
      expect(resultB).toBe(factoryB)
      expect(createXaiMock).toHaveBeenNthCalledWith(1, {
        apiKey: 'tenant-a-key',
        headers: { 'x-tenant': 'a' }
      })
      expect(createXaiMock).toHaveBeenNthCalledWith(2, {
        apiKey: 'tenant-b-key',
        baseURL: 'https://tenant-b.xai.example/v1',
        headers: { 'x-tenant': 'b' }
      })
    })
  })

  describe('Error propagation', () => {
    it('propagates initialization errors thrown by createXai', async () => {
      createXaiMock.mockImplementationOnce(() => {
        throw new Error('Invalid xAI config')
      })

      await expect(aiProviderXai({ key: 'bad' })).rejects.toThrow('Invalid xAI config')
    })

    it('propagates errors thrown when invoking the returned factory', async () => {
      const fakeFactory = vi.fn(() => {
        throw new Error('Unsupported xAI model')
      })
      createXaiMock.mockReturnValueOnce(fakeFactory)

      const factory = await aiProviderXai({ key: 'xai-valid-key' })
      expect(() => factory('unknown-model')).toThrow('Unsupported xAI model')
    })

    it('propagates dynamic import errors when @ai-sdk/xai fails to load', async () => {
      vi.resetModules()
      vi.doMock('@ai-sdk/xai', () => Promise.reject(new Error('Cannot find package "@ai-sdk/xai"')))

      try {
        const { aiProviderXai: freshAiProviderXai } = await import('../aiProviderXai')
        await expect(freshAiProviderXai({ key: 'xai-api-key' })).rejects.toThrow()
      } finally {
        vi.doMock('@ai-sdk/xai', () => ({
          createXai: createXaiMock
        }))
        vi.resetModules()
      }
    })
  })
})
