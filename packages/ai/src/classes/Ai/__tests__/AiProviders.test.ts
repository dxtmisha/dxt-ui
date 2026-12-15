import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiProviders } from '../AiProviders'
import type { AiProviderClient, AiProviderFactory, AiProviderMap, AiProviderWrapper } from '../../../types/aiTypes'

describe('AiProviders', () => {
  afterEach(() => {
    AiProviders.reset()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Registry CRUD and fluent chaining)', () => {
    it('adds, retrieves, lists, removes, and resets lazy provider wrapper functions', async () => {
      const xaiWrapper: AiProviderWrapper = async (config) => {
        const { createXai } = await import('@ai-sdk/xai')
        return createXai({
          apiKey: config?.key ?? 'test-key',
          ...(config?.options ?? {})
        }) as unknown as AiProviderFactory
      }

      const customWrapper: AiProviderWrapper = () => modelId => modelId

      expect(AiProviders.addList({ xai: xaiWrapper })).toBe(AiProviders)

      expect(AiProviders.has('xai')).toBe(true)
      expect(AiProviders.get('xai')).toBe(xaiWrapper)
      expect(AiProviders.get('missing')).toBeUndefined()

      expect(AiProviders.add('custom', customWrapper)).toBe(AiProviders)
      expect(AiProviders.getNames()).toEqual(['xai', 'custom'])
      expect(AiProviders.getAll()).toEqual({ xai: xaiWrapper, custom: customWrapper })

      const loadedXai = await AiProviders.get('xai')?.({ key: 'demo-key' })
      expect(typeof loadedXai).toBe('function')

      // Immutability of returned map
      const snapshot = AiProviders.getAll()
      delete snapshot.xai
      expect(AiProviders.has('xai')).toBe(true)

      expect(AiProviders.remove('custom')).toBe(AiProviders)
      expect(AiProviders.has('custom')).toBe(false)
      expect(AiProviders.getNames()).toEqual(['xai'])

      expect(AiProviders.reset()).toBe(AiProviders)
      expect(AiProviders.getNames()).toEqual([])
      expect(AiProviders.getAll()).toEqual({})
      expect(AiProviders.has('xai')).toBe(false)
    })

    it('exposes exact return types for registry methods', () => {
      expectTypeOf(AiProviders.has('x')).toEqualTypeOf<boolean>()
      expectTypeOf(AiProviders.get('x')).toEqualTypeOf<AiProviderWrapper | undefined>()
      expectTypeOf(AiProviders.getNames()).toEqualTypeOf<string[]>()
      expectTypeOf(AiProviders.getAll()).toEqualTypeOf<AiProviderMap>()
      expectTypeOf(AiProviders.resolve({})).toEqualTypeOf<Promise<AiProviderClient | undefined>>()
    })
  })

  describe('Caching, invalidation, and error resilience', () => {
    it('caches resolved provider instances by id, provider, key, baseURL, sorted headers, and sorted providerOptions', async () => {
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

      // Different providerOptions -> separate cached instance; same providerOptions with different key order -> same cached instance
      const withProviderOptionsA = await AiProviders.resolve({
        provider: 'openai',
        options: {
          providerOptions: {
            antigravity: { cwd: '/workspace/a', env: { B: '2', A: '1' } }
          }
        }
      })
      const withProviderOptionsASame = await AiProviders.resolve({
        provider: 'openai',
        options: {
          providerOptions: {
            antigravity: { env: { A: '1', B: '2' }, cwd: '/workspace/a' }
          }
        }
      })
      const withProviderOptionsB = await AiProviders.resolve({
        provider: 'openai',
        options: {
          providerOptions: {
            antigravity: { cwd: '/workspace/b' }
          }
        }
      })

      expect(withProviderOptionsA).toBe(withProviderOptionsASame)
      expect(withProviderOptionsB).not.toBe(withProviderOptionsA)
      expect(wrapper).toHaveBeenCalledTimes(4)

      // Removing provider clears its cache
      AiProviders.remove('openai')
      expect(await AiProviders.resolve({ provider: 'openai', key: 'key-1' })).toBeUndefined()
    })

    it('evicts rejected promises from cache so subsequent calls retry initialization', async () => {
      const model = { modelId: 'recovered' } as never
      const wrapper = vi.fn<AiProviderWrapper>()
        .mockRejectedValueOnce(new Error('Transient failure'))
        .mockResolvedValueOnce(model)

      AiProviders.add('flaky', wrapper)

      await expect(AiProviders.resolve({ provider: 'flaky' })).rejects.toThrow('Transient failure')
      expect(await AiProviders.resolve({ provider: 'flaky' })).toBe(model)
      expect(wrapper).toHaveBeenCalledTimes(2)
    })

    it('handles missing provider name, replacing a provider wrapper, and circular providerOptions safely', async () => {
      expect(await AiProviders.resolve({})).toBeUndefined()

      const firstWrapper = vi.fn<AiProviderWrapper>(() => ({ modelId: 'v1' } as never))
      const secondWrapper = vi.fn<AiProviderWrapper>(() => ({ modelId: 'v2' } as never))

      AiProviders.add('custom', firstWrapper)
      expect(await AiProviders.resolve({ provider: 'custom' })).toEqual({ modelId: 'v1' })

      // Re-adding clears previous cached entries for that provider
      AiProviders.add('custom', secondWrapper)
      expect(await AiProviders.resolve({ provider: 'custom' })).toEqual({ modelId: 'v2' })

      const circular: Record<string, unknown> = { list: [] }
      circular.self = circular
      ;(circular.list as unknown[]).push(circular)

      expect(
        await AiProviders.resolve({
          provider: 'custom',
          options: { providerOptions: circular as never }
        })
      ).toEqual({ modelId: 'v2' })
    })

    it('distinguishes shared non-circular DAG sub-objects without false [Circular] collisions and guards prototype keys', async () => {
      let calls = 0
      const wrapper = vi.fn<AiProviderWrapper>(() => {
        calls += 1
        return { modelId: `instance-${calls}` } as never
      })
      AiProviders.add('dag', wrapper)

      const sharedA = { threshold: 'BLOCK_NONE' }
      const sharedB = { threshold: 'BLOCK_ONLY_HIGH' }

      const first = await AiProviders.resolve({
        provider: 'dag',
        options: {
          providerOptions: {
            google: { primary: sharedA, secondary: sharedA }
          }
        }
      })
      const second = await AiProviders.resolve({
        provider: 'dag',
        options: {
          providerOptions: {
            google: { primary: sharedA, secondary: sharedB }
          }
        }
      })

      expect(first).not.toBe(second)
      expect(wrapper).toHaveBeenCalledTimes(2)

      // Prototype-pollution keys in headers/providerOptions must not pollute Object.prototype
      const maliciousHeaders = JSON.parse('{"__proto__":{"polluted":"yes"},"x-key":"1"}') as Record<string, string>
      await AiProviders.resolve({
        provider: 'dag',
        headers: maliciousHeaders
      })
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })

    it('enforces bounded LRU cache eviction when exceeding 128 distinct provider configurations', async () => {
      const wrapper = vi.fn<AiProviderWrapper>(config => ({ modelId: config?.id ?? 'default' } as never))
      AiProviders.add('lru', wrapper)

      // Populate 128 entries: id-0 .. id-127
      for (let index = 0; index < 128; index++) {
        await AiProviders.resolve({ provider: 'lru', id: `id-${index}` })
      }
      expect(wrapper).toHaveBeenCalledTimes(128)

      // Touch id-0 so it moves to MRU; id-1 becomes LRU
      await AiProviders.resolve({ provider: 'lru', id: 'id-0' })
      expect(wrapper).toHaveBeenCalledTimes(128)

      // Insert 129th entry -> evicts id-1 (oldest), retains id-0
      await AiProviders.resolve({ provider: 'lru', id: 'id-128' })
      expect(wrapper).toHaveBeenCalledTimes(129)

      // id-0 is still cached (no new wrapper call)
      await AiProviders.resolve({ provider: 'lru', id: 'id-0' })
      expect(wrapper).toHaveBeenCalledTimes(129)

      // id-1 was evicted -> triggers wrapper re-invocation
      await AiProviders.resolve({ provider: 'lru', id: 'id-1' })
      expect(wrapper).toHaveBeenCalledTimes(130)
    })
  })
})
