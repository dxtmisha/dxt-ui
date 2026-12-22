import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { CmsStorage } from '../../CmsStorage'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_STORAGE_ERROR_GROUP } from '../../../media/errors/cmsStorageErrorCauseList'
import type { CmsStorageInitOptions, CmsStorageProvider } from '../../../types/cmsStorageTypes'
import { CmsProviderAbstract } from '../CmsProviderAbstract'
import { CmsStorageAbstract } from '../CmsStorageAbstract'

class InMemoryTestStorage extends CmsStorageAbstract {
  readonly store = new Map<string, string>()
  failOn?: 'read' | 'write' | 'remove' | 'clear' | 'remove-sync'
  customError?: Error
  readonly lastTtlMsCalls: Array<{ key: string, ttlMs?: number }> = []
  readonly readCalls: string[] = []
  readonly writeCalls: string[] = []
  readonly deleteCalls: string[] = []
  readonly clearPrefixes: string[] = []

  protected async readRaw(storageKey: string): Promise<string | undefined> {
    this.readCalls.push(storageKey)

    if (this.failOn === 'read') {
      throw this.customError ?? new Error('Read failed')
    }

    return this.store.get(storageKey)
  }

  protected async writeRaw(
    storageKey: string,
    payload: string,
    ttlMs?: number
  ): Promise<void> {
    this.writeCalls.push(storageKey)

    if (this.failOn === 'write') {
      throw this.customError ?? new Error('Write failed')
    }

    this.lastTtlMsCalls.push({ key: storageKey, ttlMs })
    this.store.set(storageKey, payload)
  }

  protected deleteRaw(storageKey: string): Promise<void> {
    this.deleteCalls.push(storageKey)

    if (this.failOn === 'remove-sync') {
      throw this.customError ?? new Error('Sync remove failed')
    }

    if (this.failOn === 'remove') {
      return Promise.reject(this.customError ?? new Error('Remove failed'))
    }

    this.store.delete(storageKey)
    return Promise.resolve()
  }

  protected async clearByPrefix(prefix: string): Promise<void> {
    this.clearPrefixes.push(prefix)

    if (this.failOn === 'clear') {
      throw this.customError ?? new Error('Clear failed')
    }

    for (const key of this.store.keys()) {
      if (prefix.length === 0 || key.startsWith(prefix)) {
        this.store.delete(key)
      }
    }
  }

  exposeIsNotFoundError(error: unknown): boolean {
    return this.isNotFoundError(error)
  }

  exposeGetRequiredConfigValue(value: unknown, message: string): string {
    return this.getRequiredConfigValue(value, message)
  }

  exposeLoadSdk<TModule>(importer: () => Promise<TModule>, packageName: string): Promise<TModule> {
    return this.loadSdk(importer, packageName)
  }

  exposeToGroupPrefix(group?: string | null): string {
    return this.toGroupPrefix(group)
  }

  exposeToStorageKey(key: string, group?: string | null): string {
    return this.toStorageKey(key, group)
  }

  exposeNormalizePrefix(prefix?: unknown): string {
    return this.normalizePrefix(prefix)
  }
}

describe('CmsStorageAbstract', () => {
  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    CmsStorage.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('implements CmsStorageProvider, isolates prefixes/groups/root keys, and integrates with CmsStorage.init()', async () => {
      const provider = new InMemoryTestStorage({ prefix: ' /cms//cache/ ' })

      expect(provider).toBeInstanceOf(CmsProviderAbstract)
      expectTypeOf(provider).toExtend<CmsStorageProvider>()
      const initOptions = provider.toInitOptions()
      expectTypeOf(initOptions).toEqualTypeOf<Required<CmsStorageInitOptions>>()

      CmsStorage.init(
        initOptions.get,
        initOptions.set,
        initOptions.remove,
        initOptions.clear
      )

      await CmsStorage.set('login:admin', { attempts: 3 }, 60_000, 'auth:rate-limit')
      await CmsStorage.set('root-entry', 'global-value')
      await CmsStorage.set('literal-root-group', 0, undefined, 'root')

      expect(provider.store.has('cms/cache/g/auth%3Arate-limit/login%3Aadmin.json')).toBe(true)
      expect(provider.store.has('cms/cache/root/root-entry.json')).toBe(true)
      expect(provider.store.has('cms/cache/g/root/literal-root-group.json')).toBe(true)

      expect(await CmsStorage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')).toEqual({ attempts: 3 })
      expect(await CmsStorage.get<string>('root-entry')).toBe('global-value')
      expect(await CmsStorage.get<number>('literal-root-group', 'root')).toBe(0)

      // Clearing group 'root' must NOT touch ungrouped keys under root/
      await CmsStorage.clear('root')
      expect(await CmsStorage.get('literal-root-group', 'root')).toBeUndefined()
      expect(await CmsStorage.get('root-entry')).toBe('global-value')
      expect(await CmsStorage.get('login:admin', 'auth:rate-limit')).toEqual({ attempts: 3 })

      await CmsStorage.remove('login:admin', 'auth:rate-limit')
      expect(await CmsStorage.get('login:admin', 'auth:rate-limit')).toBeUndefined()

      await CmsStorage.clear()
      expect(provider.store.size).toBe(0)

      await provider.set('otp', '42', 60_000, 'auth')
      expect(await initOptions.consume('otp', 'auth')).toBe('42')
      expect(await provider.get('otp', 'auth')).toBeUndefined()
      expect(await provider.consume('otp', 'auth')).toBeUndefined()
      expect(await provider.consume('   ')).toBeUndefined()
    })

    it('supports passing destructured provider methods without losing this context', async () => {
      const provider = new InMemoryTestStorage({ prefix: 'app' })
      const { get, set, remove, clear } = provider

      await set('k1', 'v1', undefined, 'grp')
      expect(await get<string>('k1', 'grp')).toBe('v1')
      expect(provider.store.has('app/g/grp/k1.json')).toBe(true)

      await remove('k1', 'grp')
      expect(await get('k1', 'grp')).toBeUndefined()

      await set('k2', 'v2')
      await clear()
      expect(provider.store.size).toBe(0)
    })

    it('isolates state across independent instances with different prefixes', async () => {
      const storageA = new InMemoryTestStorage({ prefix: 'tenant-a' })
      const storageB = new InMemoryTestStorage({ prefix: 'tenant-b' })

      await storageA.set('config', { theme: 'light' })
      await storageB.set('config', { theme: 'dark' })

      expect(await storageA.get('config')).toEqual({ theme: 'light' })
      expect(await storageB.get('config')).toEqual({ theme: 'dark' })
      expect(storageA.exposeToStorageKey('config')).toBe('tenant-a/root/config.json')
      expect(storageB.exposeToStorageKey('config')).toBe('tenant-b/root/config.json')
    })

    it('resolves optional SDK modules successfully via loadSdk()', async () => {
      const provider = new InMemoryTestStorage()
      const fakeModule = { Client: class FakeClient {} }

      const loaded = await provider.exposeLoadSdk(
        () => Promise.resolve(fakeModule),
        '@example/sdk'
      )

      expect(loaded).toBe(fakeModule)
    })
  })

  describe('Boundary values, zero/falsy traps, and TTL expiration thresholds', () => {
    it('preserves falsy values (0, false, empty string, null, empty array/object)', async () => {
      const provider = new InMemoryTestStorage()

      await provider.set('zero', 0)
      await provider.set('false-flag', false)
      await provider.set('empty-text', '')
      await provider.set('nullable', null)
      await provider.set('empty-array', [])
      await provider.set('empty-object', {})

      expect(await provider.get<number>('zero')).toBe(0)
      expect(await provider.get<boolean>('false-flag')).toBe(false)
      expect(await provider.get<string>('empty-text')).toBe('')
      expect(await provider.get<null>('nullable')).toBeNull()
      expect(await provider.get<unknown[]>('empty-array')).toEqual([])
      expect(await provider.get<Record<string, unknown>>('empty-object')).toEqual({})
    })

    it('enforces exact TTL boundary (ttlMs - 1 valid, ttlMs expired) and lazily deletes expired entries', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-08T12:00:00.000Z'))

      const provider = new InMemoryTestStorage()

      await provider.set('otp', '9999', 5_000, 'auth')

      vi.advanceTimersByTime(4_999)
      expect(await provider.get<string>('otp', 'auth')).toBe('9999')
      expect(provider.store.size).toBe(1)

      vi.advanceTimersByTime(1)
      expect(await provider.get<string>('otp', 'auth')).toBeUndefined()
      expect(provider.store.size).toBe(0)
      expect(provider.deleteCalls).toEqual(['g/auth/otp.json'])
    })

    it('returns undefined on expired entries even when lazy deleteRaw fails asynchronously or synchronously', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-08T12:00:00.000Z'))

      const provider = new InMemoryTestStorage()
      await provider.set('temp-async', 'a', 1_000)
      await provider.set('temp-sync', 'b', 1_000)

      vi.advanceTimersByTime(1_000)

      provider.failOn = 'remove'
      await expect(provider.get('temp-async')).resolves.toBeUndefined()

      provider.failOn = 'remove-sync'
      await expect(provider.get('temp-sync')).resolves.toBeUndefined()
    })

    it('normalizes non-positive, non-finite, nullish, and fractional TTL values consistently', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-08T12:00:00.000Z'))

      const provider = new InMemoryTestStorage()

      await provider.set('ttl-zero', 'v', 0)
      await provider.set('ttl-neg', 'v', -500)
      await provider.set('ttl-nan', 'v', Number.NaN)
      await provider.set('ttl-inf', 'v', Number.POSITIVE_INFINITY)
      await provider.set('ttl-null', 'v', null)
      await provider.set('ttl-subms', 'v', 0.4)
      await provider.set('ttl-frac', 'v', 1500.9)

      expect(provider.lastTtlMsCalls).toEqual([
        { key: 'root/ttl-zero.json', ttlMs: undefined },
        { key: 'root/ttl-neg.json', ttlMs: undefined },
        { key: 'root/ttl-nan.json', ttlMs: undefined },
        { key: 'root/ttl-inf.json', ttlMs: undefined },
        { key: 'root/ttl-null.json', ttlMs: undefined },
        { key: 'root/ttl-subms.json', ttlMs: 1 },
        { key: 'root/ttl-frac.json', ttlMs: 1500 }
      ])

      // Persistent entries remain readable after long clock advancement
      vi.advanceTimersByTime(3_600_000)
      expect(await provider.get('ttl-zero')).toBe('v')
      expect(await provider.get('ttl-null')).toBe('v')
    })

    it('returns undefined for corrupted, empty, non-object, or missing-value JSON payloads', async () => {
      const provider = new InMemoryTestStorage()

      provider.store.set('root/empty.json', '')
      provider.store.set('root/broken.json', '{not-json')
      provider.store.set('root/array.json', '[1,2,3]')
      provider.store.set('root/null.json', 'null')
      provider.store.set('root/string.json', '"hello"')
      provider.store.set('root/number.json', '123')
      provider.store.set('root/missing-value.json', '{}')

      expect(await provider.get('empty')).toBeUndefined()
      expect(await provider.get('broken')).toBeUndefined()
      expect(await provider.get('array')).toBeUndefined()
      expect(await provider.get('null')).toBeUndefined()
      expect(await provider.get('string')).toBeUndefined()
      expect(await provider.get('number')).toBeUndefined()
      expect(await provider.get('missing-value')).toBeUndefined()
    })
  })

  describe('Empty, whitespace-only, nullish, and permissive inputs', () => {
    it('ignores empty, whitespace-only, nullish, and non-string keys without calling backend methods', async () => {
      const provider = new InMemoryTestStorage()

      for (const invalidKey of ['', '   ', '\t\n', null, undefined, 123, {}]) {
        await provider.set(invalidKey, 'ignored')
        expect(await provider.get(invalidKey)).toBeUndefined()
        await provider.remove(invalidKey)
      }

      expect(provider.readCalls).toEqual([])
      expect(provider.writeCalls).toEqual([])
      expect(provider.deleteCalls).toEqual([])
    })

    it('normalizes trimmed keys, null/blank groups, and edge prefix configurations', async () => {
      const provider = new InMemoryTestStorage({ prefix: '///' })

      expect(provider.exposeNormalizePrefix(undefined)).toBe('')
      expect(provider.exposeNormalizePrefix('')).toBe('')
      expect(provider.exposeNormalizePrefix('  /  /  ')).toBe('')
      expect(provider.exposeToGroupPrefix(undefined)).toBe('')
      expect(provider.exposeToGroupPrefix(null)).toBe('')
      expect(provider.exposeToGroupPrefix('')).toBe('')
      expect(provider.exposeToStorageKey('k', null)).toBe('root/k.json')
      expect(provider.exposeToStorageKey('k', '')).toBe('root/k.json')

      await provider.set('  trimmed-key  ', 'ok', null, null)
      expect(provider.store.has('root/trimmed-key.json')).toBe(true)
      expect(await provider.get('trimmed-key', '')).toBe('ok')
      expect(await provider.get('trimmed-key', '   ')).toBe('ok')
      expect(await provider.get('trimmed-key', null)).toBe('ok')

      await provider.clear(null)
      expect(provider.clearPrefixes).toEqual([''])
      expect(provider.store.size).toBe(0)
    })
  })

  describe('Security boundaries, path traversal protection, and ErrorCenter routing', () => {
    it('prevents path traversal across prefix, group, and key segments without key collisions', async () => {
      const provider = new InMemoryTestStorage({ prefix: '/cms/../cache/./v1/' })

      expect(provider.exposeNormalizePrefix('/cms/../cache/./v1/')).toBe('cms/cache/v1')
      expect(provider.exposeToGroupPrefix('..')).toBe('cms/cache/v1/g/%2E%2E/')
      expect(provider.exposeToGroupPrefix('.')).toBe('cms/cache/v1/g/%2E/')
      expect(provider.exposeToStorageKey('..', '..')).toBe('cms/cache/v1/g/%2E%2E/%2E%2E.json')
      expect(provider.exposeToStorageKey('../secret')).toBe('cms/cache/v1/root/..%2Fsecret.json')

      // Ensure literal '%2E%2E' does not collide with '..'
      expect(provider.exposeToStorageKey('%2E%2E', '%2E%2E')).toBe('cms/cache/v1/g/%252E%252E/%252E%252E.json')

      await provider.set('secret', 'root-secret')
      await provider.set('secret', 'dotdot-secret', undefined, '..')
      await provider.clear('..')

      expect(await provider.get('secret', '..')).toBeUndefined()
      expect(await provider.get('secret')).toBe('root-secret')
    })

    it('routes backend operation failures and JSON serialization failures through ErrorCenterThrow', async () => {
      const provider = new InMemoryTestStorage()
      const captured: Array<{ group?: string, code: string }> = []

      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      provider.failOn = 'write'
      await expect(provider.set('a', 1)).rejects.toThrow(ErrorCenterError)

      provider.failOn = 'read'
      await expect(provider.get('a')).rejects.toThrow(ErrorCenterError)

      provider.failOn = 'remove'
      await expect(provider.remove('a')).rejects.toThrow(ErrorCenterError)

      provider.failOn = 'clear'
      await expect(provider.clear()).rejects.toThrow(ErrorCenterError)

      // Non-JSON-serializable payloads (circular reference & BigInt) must route through ErrorCenterThrow('write')
      provider.failOn = undefined
      const circular: Record<string, unknown> = {}
      circular.self = circular

      await expect(provider.set('circular', circular)).rejects.toThrow(ErrorCenterError)
      await expect(provider.set('bigint', { id: 1n })).rejects.toThrow(ErrorCenterError)

      expect(captured).toEqual([
        { group: CMS_STORAGE_ERROR_GROUP, code: 'write' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'read' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'remove' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'clear' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'write' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'write' }
      ])
    })

    it('detects all standard cloud SDK 404 / NotFound error shapes and rejects non-404 values', () => {
      const provider = new InMemoryTestStorage()
      const s3Error = Object.assign(new Error('Missing'), { name: 'NoSuchKey' })
      const minioError = Object.assign(new Error('Missing'), { name: 'NotFound' })

      expect(provider.exposeIsNotFoundError({ status: 404 })).toBe(true)
      expect(provider.exposeIsNotFoundError({ statusCode: 404 })).toBe(true)
      expect(provider.exposeIsNotFoundError({ code: 404 })).toBe(true)
      expect(provider.exposeIsNotFoundError({ code: 'NoSuchKey' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ code: 'NotFound' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ name: 'NoSuchKey' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ name: 'NotFound' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ name: 'NotFoundError' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ $metadata: { httpStatusCode: 404 } })).toBe(true)
      expect(provider.exposeIsNotFoundError(s3Error)).toBe(true)
      expect(provider.exposeIsNotFoundError(minioError)).toBe(true)

      expect(provider.exposeIsNotFoundError(null)).toBe(false)
      expect(provider.exposeIsNotFoundError(undefined)).toBe(false)
      expect(provider.exposeIsNotFoundError('not-an-object')).toBe(false)
      expect(provider.exposeIsNotFoundError([404])).toBe(false)
      expect(provider.exposeIsNotFoundError({ status: 500 })).toBe(false)
      expect(provider.exposeIsNotFoundError({ $metadata: { httpStatusCode: 403 } })).toBe(false)
      expect(provider.exposeIsNotFoundError(new Error('AccessDenied'))).toBe(false)
    })

    it('validates required config values and routes missing optional SDK packages through ErrorCenterThrow', async () => {
      const provider = new InMemoryTestStorage()
      const captured: Array<{ group?: string, code: string, message?: string }> = []

      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code, message: cause.message })
      })

      expect(provider.exposeGetRequiredConfigValue('  bucket-name  ', 'Bucket required')).toBe('bucket-name')
      expect(() => provider.exposeGetRequiredConfigValue('  ', 'Bucket required')).toThrow(ErrorCenterError)
      expect(() => provider.exposeGetRequiredConfigValue(undefined, 'Bucket required')).toThrow(ErrorCenterError)
      expect(() => provider.exposeGetRequiredConfigValue(123, 'Bucket required')).toThrow(ErrorCenterError)

      await expect(
        provider.exposeLoadSdk(() => Promise.reject(new Error('Cannot find package')), '@aws-sdk/client-s3')
      ).rejects.toThrow(ErrorCenterError)

      expect(captured).toHaveLength(4)
      expect(captured.every(item => item.group === CMS_STORAGE_ERROR_GROUP && item.code === 'config')).toBe(true)
      expect(captured[3]?.message).toContain('@aws-sdk/client-s3')
    })
  })

  describe('Multilingual and Unicode inputs', () => {
    it('handles Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji in keys, groups, and values', async () => {
      const provider = new InMemoryTestStorage({ prefix: 'данные' })

      const payload = {
        ru: 'Привет Мир',
        vi: 'Học tiếng Việt — Nguyễn',
        cjk: '你好 世界 こんにちは',
        emoji: '🚀 🔥 👨‍👩‍👧‍👦'
      }

      await provider.set('ключ:tiếng-Việt:🚀', payload, undefined, 'группа:日本語')

      expect(await provider.get('ключ:tiếng-Việt:🚀', 'группа:日本語')).toEqual(payload)

      await provider.clear('группа:日本語')
      expect(await provider.get('ключ:tiếng-Việt:🚀', 'группа:日本語')).toBeUndefined()
    })
  })
})
