import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { CmsStorage } from '../CmsStorage'

describe('CmsStorage', () => {
  afterEach(() => {
    CmsStorage.reset()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Built-in TTL & group storage)', () => {
    it('stores, reads, checks existence, clears by group or globally, and removes entries safely', async () => {
      await CmsStorage.set('login:admin', { attempts: 2 }, 60_000, 'auth:rate-limit')
      await CmsStorage.set('login:admin', { attempts: 9 }, 60_000, 'other:group')
      await CmsStorage.set('global-key', 'root-value')

      expect(await CmsStorage.has('login:admin', 'auth:rate-limit')).toBe(true)
      expect(await CmsStorage.has('missing-key', 'auth:rate-limit')).toBe(false)
      expect(await CmsStorage.has('global-key')).toBe(true)

      const loaded = await CmsStorage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
      expectTypeOf(loaded).toEqualTypeOf<{ attempts: number } | undefined>()
      expect(loaded).toEqual({ attempts: 2 })
      expect(await CmsStorage.get<{ attempts: number }>('login:admin', 'other:group')).toEqual({ attempts: 9 })
      expect(await CmsStorage.get<string>('global-key')).toBe('root-value')

      // Group-scoped clear removes only matching group
      await CmsStorage.clear('auth:rate-limit')
      expect(await CmsStorage.get('login:admin', 'auth:rate-limit')).toBeUndefined()
      expect(await CmsStorage.get<{ attempts: number }>('login:admin', 'other:group')).toEqual({ attempts: 9 })
      expect(await CmsStorage.get<string>('global-key')).toBe('root-value')

      await CmsStorage.remove('login:admin', 'other:group')
      expect(await CmsStorage.get('login:admin', 'other:group')).toBeUndefined()

      // Global clear removes remaining entries across all groups
      await CmsStorage.clear()
      expect(await CmsStorage.get('global-key')).toBeUndefined()
    })

    it('atomically consumes entries once (including falsy values and expired TTL)', async () => {
      await CmsStorage.set('token', { userId: 1 }, 60_000, 'auth:reset')
      await CmsStorage.set('zero', 0)

      const results = await Promise.all([
        CmsStorage.consume<{ userId: number }>('token', 'auth:reset'),
        CmsStorage.consume<{ userId: number }>('token', 'auth:reset')
      ])
      expect(results.filter(item => item !== undefined)).toEqual([{ userId: 1 }])
      expect(await CmsStorage.get('token', 'auth:reset')).toBeUndefined()

      expect(await CmsStorage.consume<number>('zero')).toBe(0)
      expect(await CmsStorage.consume<number>('zero')).toBeUndefined()
      expect(await CmsStorage.consume('   ')).toBeUndefined()
      expect(await CmsStorage.consume('missing')).toBeUndefined()

      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-06T10:00:00.000Z'))
      await CmsStorage.set('short', 'secret', 1_000)
      vi.advanceTimersByTime(1_000)
      expect(await CmsStorage.consume('short')).toBeUndefined()
    })

    it('isolates composite keys so group + key cannot collide with raw separator strings', async () => {
      await CmsStorage.set('b', 'grouped', undefined, 'a')
      await CmsStorage.set('a:b', 'ungrouped')
      await CmsStorage.set('a\0b', 'null-byte-ungrouped')

      expect(await CmsStorage.get('b', 'a')).toBe('grouped')
      expect(await CmsStorage.get('a:b')).toBe('ungrouped')
      expect(await CmsStorage.get('a\0b')).toBe('null-byte-ungrouped')
    })
  })

  describe('Boundary values, falsy traps, TTL expiration & threshold pruning', () => {
    it('treats falsy values (0, false, empty string, null) as valid stored entries in has() and get()', async () => {
      await CmsStorage.set('zero', 0)
      await CmsStorage.set('flag', false)
      await CmsStorage.set('empty', '')
      await CmsStorage.set('nullable', null)

      expect(await CmsStorage.has('zero')).toBe(true)
      expect(await CmsStorage.get<number>('zero')).toBe(0)

      expect(await CmsStorage.has('flag')).toBe(true)
      expect(await CmsStorage.get<boolean>('flag')).toBe(false)

      expect(await CmsStorage.has('empty')).toBe(true)
      expect(await CmsStorage.get<string>('empty')).toBe('')

      expect(await CmsStorage.has('nullable')).toBe(true)
      expect(await CmsStorage.get<null>('nullable')).toBeNull()
    })

    it('expires entries once TTL elapses, treats invalid/non-positive TTL as persistent, and prunes expired entries at threshold', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-06T10:00:00.000Z'))

      await CmsStorage.set('otp:1', '123456', 5_000, 'auth:otp')
      await CmsStorage.set('persistent:zero', 'keep', 0)
      await CmsStorage.set('persistent:neg', 'keep', -100)
      await CmsStorage.set('persistent:null', 'keep', null)

      // Fill up to prune threshold (1000) with short-lived entries
      for (let index = 0; index < 1000; index++) {
        await CmsStorage.set(`bulk:${index}`, index, 1_000, 'bulk')
      }

      vi.advanceTimersByTime(1_000)

      // Trigger threshold prune on next insert
      await CmsStorage.set('after-prune', 'fresh', 10_000)
      expect(await CmsStorage.get('bulk:0', 'bulk')).toBeUndefined()
      expect(await CmsStorage.get('after-prune')).toBe('fresh')
      expect(await CmsStorage.get('otp:1', 'auth:otp')).toBe('123456')

      vi.advanceTimersByTime(4_000)
      expect(await CmsStorage.get('otp:1', 'auth:otp')).toBeUndefined()
      expect(await CmsStorage.has('otp:1', 'auth:otp')).toBe(false)

      // Persistent entries remain unaffected
      expect(await CmsStorage.get('persistent:zero')).toBe('keep')
      expect(await CmsStorage.get('persistent:neg')).toBe('keep')
      expect(await CmsStorage.get('persistent:null')).toBe('keep')
    })
  })

  describe('Empty, whitespace-only, and non-string inputs', () => {
    it('safely ignores empty, whitespace, nullish, and non-string keys across all methods without allocating', async () => {
      expect(await CmsStorage.has()).toBe(false)
      expect(await CmsStorage.has('')).toBe(false)
      expect(await CmsStorage.has('   ')).toBe(false)
      expect(await CmsStorage.has(null)).toBe(false)
      expect(await CmsStorage.has(123)).toBe(false)

      expect(await CmsStorage.get()).toBeUndefined()
      expect(await CmsStorage.get('   ')).toBeUndefined()
      expect(await CmsStorage.get(null)).toBeUndefined()
      expect(await CmsStorage.get(123)).toBeUndefined()

      await CmsStorage.set('   ', 'ignored')
      await CmsStorage.set(null, 'ignored')
      await CmsStorage.set(123, 'ignored')
      await CmsStorage.remove('   ')
      await CmsStorage.remove(null)
      await CmsStorage.clear('   ')
      await CmsStorage.clear()

      expect(await CmsStorage.has('   ')).toBe(false)
    })
  })

  describe('Deep immutability, built-in types & Unicode', () => {
    it('deep-clones nested objects, arrays, and Date instances without mutating stored entries', async () => {
      const originalDate = new Date('2026-12-06T10:00:00.000Z')
      const originalPayload = {
        attempts: 2,
        nested: { tags: ['admin', 'editor'] },
        createdAt: originalDate
      }

      await CmsStorage.set('nested-key', originalPayload, 60_000, 'auth')

      // Mutating caller's input after set() does not mutate stored entry
      originalPayload.attempts = 100
      originalPayload.nested.tags.push('mutated')
      originalDate.setUTCFullYear(2030)

      const loaded = await CmsStorage.get<typeof originalPayload>('nested-key', 'auth')
      expect(loaded).toBeDefined()
      expect(loaded?.attempts).toBe(2)
      expect(loaded?.nested.tags).toEqual(['admin', 'editor'])
      expect(loaded?.createdAt).toBeInstanceOf(Date)
      expect(loaded?.createdAt.toISOString()).toBe('2026-12-06T10:00:00.000Z')

      // Mutating loaded output does not mutate stored entry
      if (loaded) {
        loaded.nested.tags.push('client-mutated')
        loaded.createdAt.setUTCFullYear(2040)
      }

      const reloaded = await CmsStorage.get<typeof originalPayload>('nested-key', 'auth')
      expect(reloaded?.nested.tags).toEqual(['admin', 'editor'])
      expect(reloaded?.createdAt.toISOString()).toBe('2026-12-06T10:00:00.000Z')
    })

    it('handles Unicode, Cyrillic, Vietnamese diacritics, and Emoji keys, groups, and values', async () => {
      await CmsStorage.set('  ключ:Nguyễn🚀  ', { text: 'tiếng Việt / Привет' }, undefined, '  группа:тест  ')

      expect(await CmsStorage.has('ключ:Nguyễn🚀', 'группа:тест')).toBe(true)
      expect(await CmsStorage.get('ключ:Nguyễn🚀', 'группа:тест')).toEqual({ text: 'tiếng Việt / Привет' })
    })
  })

  describe('Pluggable external listeners (init & reset)', () => {
    it('delegates get/set/remove/clear to custom external backend and restores defaults on reset', async () => {
      const externalMap = new Map<string, unknown>()
      const getListener = vi.fn(async (key: string, group?: string) => externalMap.get(`${group ?? ''}:${key}`))
      const setListener = vi.fn(async (key: string, value: unknown, _ttlMs?: number, group?: string) => {
        externalMap.set(`${group ?? ''}:${key}`, value)
      })
      const removeListener = vi.fn(async (key: string, group?: string) => {
        externalMap.delete(`${group ?? ''}:${key}`)
      })
      const clearListener = vi.fn(async () => {
        externalMap.clear()
      })

      const initReturn = CmsStorage.init(getListener, setListener, removeListener, clearListener)
      expect(initReturn).toBe(CmsStorage)

      await CmsStorage.set('  k1  ', { count: 1 }, 30_000.9, '  auth:rate-limit  ')
      expect(setListener).toHaveBeenCalledWith('k1', { count: 1 }, 30_000, 'auth:rate-limit')

      expect(await CmsStorage.get('k1', 'auth:rate-limit')).toEqual({ count: 1 })
      expect(getListener).toHaveBeenCalledWith('k1', 'auth:rate-limit')

      await CmsStorage.remove('k1', 'auth:rate-limit')
      expect(removeListener).toHaveBeenCalledWith('k1', 'auth:rate-limit')
      expect(await CmsStorage.get('k1', 'auth:rate-limit')).toBeUndefined()

      await CmsStorage.clear('  auth:rate-limit  ')
      expect(clearListener).toHaveBeenCalledWith('auth:rate-limit')

      CmsStorage.reset()

      // Falls back to built-in in-memory store after reset
      await CmsStorage.set('local', 'ok')
      expect(await CmsStorage.get('local')).toBe('ok')
      expect(setListener).toHaveBeenCalledTimes(1)
    })

    it('falls back independently when only partial listeners are registered via init()', async () => {
      const getSpy = vi.fn(() => 'from-custom-get')
      CmsStorage.init(getSpy)

      // set goes to in-memory, get goes to custom listener
      await CmsStorage.set('k', 'from-memory')
      expect(await CmsStorage.get('k')).toBe('from-custom-get')
      expect(getSpy).toHaveBeenCalledWith('k', undefined)
    })

    it('delegates directly to a CmsStorageProvider instance passed to init() and clears on reset()', async () => {
      const provider = {
        get: vi.fn(async () => 'provider-value'),
        set: vi.fn(async () => undefined),
        remove: vi.fn(async () => undefined),
        clear: vi.fn(async () => undefined),
        toInitOptions: () => ({
          get: provider.get,
          set: provider.set,
          remove: provider.remove,
          clear: provider.clear
        })
      }

      CmsStorage.init(provider)
      await CmsStorage.set('  rawKey  ', { ok: true }, 5_000, '  rawGroup  ')
      expect(await CmsStorage.get('  rawKey  ', '  rawGroup  ')).toBe('provider-value')
      await CmsStorage.remove('  rawKey  ', '  rawGroup  ')
      await CmsStorage.clear('  rawGroup  ')

      expect(provider.set).toHaveBeenCalledWith('  rawKey  ', { ok: true }, 5_000, '  rawGroup  ')
      expect(provider.get).toHaveBeenCalledWith('  rawKey  ', '  rawGroup  ')
      expect(provider.remove).toHaveBeenCalledWith('  rawKey  ', '  rawGroup  ')
      expect(provider.clear).toHaveBeenCalledWith('  rawGroup  ')

      CmsStorage.reset()
      expect(await CmsStorage.get('  rawKey  ', '  rawGroup  ')).toBeUndefined()
    })

    it('delegates consume() to custom consumeListener, provider.consume, or falls back to get() + remove()', async () => {
      const consumeListener = vi.fn(async () => 'atomic-value')
      CmsStorage.init(undefined, undefined, undefined, undefined, consumeListener)
      expect(await CmsStorage.consume('  key1  ', '  grp  ')).toBe('atomic-value')
      expect(consumeListener).toHaveBeenCalledWith('key1', 'grp')

      const external = new Map<string, unknown>([['grp:k', 'fallback-value']])
      const removeListener = vi.fn(async (key: string, group?: string) => {
        external.delete(`${group ?? ''}:${key}`)
      })
      CmsStorage.init(
        async (key, group) => external.get(`${group ?? ''}:${key}`),
        undefined,
        removeListener
      )
      expect(await CmsStorage.consume('k', 'grp')).toBe('fallback-value')
      expect(removeListener).toHaveBeenCalledWith('k', 'grp')
      expect(await CmsStorage.consume('k', 'grp')).toBeUndefined()
      expect(removeListener).toHaveBeenCalledTimes(1)

      const providerConsume = vi.fn(async () => 'provider-consumed')
      CmsStorage.init({
        get: vi.fn(async () => undefined),
        set: vi.fn(async () => undefined),
        remove: vi.fn(async () => undefined),
        clear: vi.fn(async () => undefined),
        consume: providerConsume,
        toInitOptions: () => ({
          get: vi.fn(async () => undefined),
          set: vi.fn(async () => undefined),
          remove: vi.fn(async () => undefined),
          clear: vi.fn(async () => undefined),
          consume: providerConsume
        })
      })
      expect(await CmsStorage.consume('rawKey', 'rawGroup')).toBe('provider-consumed')
      expect(providerConsume).toHaveBeenCalledWith('rawKey', 'rawGroup')
    })
  })
})
