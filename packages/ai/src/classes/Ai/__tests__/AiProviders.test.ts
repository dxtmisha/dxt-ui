import { afterEach, describe, expect, it, vi } from 'vitest'
import { AiProviders } from '../AiProviders'
import type { AiProviderFactory, AiProviderWrapper } from '../../../types/aiTypes'

describe('AiProviders', () => {
  afterEach(() => {
    AiProviders.reset()
  })

  it('adds, retrieves, lists, removes, and resets lazy provider wrapper functions', async () => {
    const xaiWrapper: AiProviderWrapper = async (config) => {
      const { createXai } = await import('@ai-sdk/xai')
      return createXai({
        apiKey: config?.key ?? 'test-key',
        ...(config?.options ?? {})
      }) as unknown as AiProviderFactory
    }

    const customWrapper: AiProviderWrapper = () => modelId => modelId

    AiProviders.addList({ xai: xaiWrapper })

    expect(AiProviders.has('xai')).toBe(true)
    expect(AiProviders.get('xai')).toBe(xaiWrapper)
    expect(AiProviders.get('missing')).toBeUndefined()

    AiProviders.add('custom', customWrapper)
    expect(AiProviders.getNames()).toEqual(['xai', 'custom'])
    expect(AiProviders.getAll()).toEqual({ xai: xaiWrapper, custom: customWrapper })

    // Verify returned wrapper works lazily with @ai-sdk/xai
    const loadedXai = await AiProviders.get('xai')?.({ key: 'demo-key' })
    expect(typeof loadedXai).toBe('function')

    // Immutability of returned map
    const snapshot = AiProviders.getAll()
    delete snapshot.xai
    expect(AiProviders.has('xai')).toBe(true)

    AiProviders.remove('custom')
    expect(AiProviders.has('custom')).toBe(false)
    expect(AiProviders.getNames()).toEqual(['xai'])

    AiProviders.reset()
    expect(AiProviders.getNames()).toEqual([])
    expect(AiProviders.getAll()).toEqual({})
    expect(AiProviders.has('xai')).toBe(false)
  })

  it('caches resolved provider instances by id, provider, key, baseURL, and sorted headers', async () => {
    let counter = 0
    const wrapper = vi.fn<AiProviderWrapper>(async () => {
      counter += 1
      const instanceId = counter
      return ((modelId: string) => ({ modelId, instanceId })) as never
    })

    AiProviders.add('openai', wrapper)

    const first = await AiProviders.resolve({
      provider: 'openai',
      key: 'key-1',
      baseURL: 'https://api.example.com',
      headers: { 'x-b': '2', 'x-a': '1' },
      options: { temperature: 0.2 }
    })

    // Same connection settings with different header key order & generation options -> cached instance
    const second = await AiProviders.resolve({
      provider: 'openai',
      key: 'key-1',
      baseURL: 'https://api.example.com',
      headers: { 'x-a': '1', 'x-b': '2' },
      options: { temperature: 0.9 }
    })

    expect(first).toBe(second)
    expect(wrapper).toHaveBeenCalledTimes(1)

    // Different id -> separate cached instance
    const withId = await AiProviders.resolve({
      id: 'tenant-2',
      provider: 'openai',
      key: 'key-1',
      baseURL: 'https://api.example.com',
      headers: { 'x-a': '1', 'x-b': '2' }
    })

    expect(withId).not.toBe(first)
    expect(wrapper).toHaveBeenCalledTimes(2)

    // Removing provider clears its cache
    AiProviders.remove('openai')
    expect(await AiProviders.resolve({ provider: 'openai', key: 'key-1' })).toBeUndefined()
  })
})
