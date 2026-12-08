import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import Cloudflare from 'cloudflare'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { CmsStorage } from '../../CmsStorage'
import { CmsStorageAbstract } from '../../abstract/CmsStorageAbstract'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_STORAGE_ERROR_GROUP } from '../../../media/errors/cmsStorageErrorCauseList'
import type {
  CmsStorageCloudflareKvNamespace,
  CmsStorageProvider
} from '../../../types/cmsStorageTypes'
import { CmsStorageCloudflareKv } from '../CmsStorageCloudflareKv'

class InspectableCloudflareKv extends CmsStorageCloudflareKv {
  exposeGetClient(): Promise<Cloudflare> {
    return this.getClient()
  }

  exposeResolveNativeTtlSeconds(ttlMs?: number): number | undefined {
    return this.resolveNativeTtlSeconds(ttlMs)
  }
}

describe('CmsStorageCloudflareKv', () => {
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
    it('supports Cloudflare SDK REST API mode with native TTL >= 60s, pagination, bulkDelete, and CmsStorage.init()', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-08T12:00:00.000Z'))

      const valuesGetMock = vi.fn()
      const valuesUpdateMock = vi.fn().mockResolvedValue({})
      const valuesDeleteMock = vi.fn().mockResolvedValue({})
      const bulkDeleteMock = vi.fn().mockResolvedValue({ successful_key_count: 2 })
      const keysListMock = vi.fn(() => (async function* () {
        yield { name: 'cms/g/auth/a.json' }
        yield { name: 'cms/g/auth/b.json' }
      })())

      const client = {
        kv: {
          namespaces: {
            bulkDelete: bulkDeleteMock,
            keys: { list: keysListMock },
            values: {
              get: valuesGetMock,
              update: valuesUpdateMock,
              delete: valuesDeleteMock
            }
          }
        }
      } as unknown as Cloudflare

      const storage = new CmsStorageCloudflareKv({
        accountId: '  acc-123  ',
        namespaceId: '  ns-456  ',
        prefix: 'cms',
        client
      })

      expect(storage).toBeInstanceOf(CmsStorageAbstract)
      expectTypeOf(storage).toExtend<CmsStorageProvider>()

      const initOptions = storage.toInitOptions()
      CmsStorage.init(
        initOptions.get,
        initOptions.set,
        initOptions.remove,
        initOptions.clear
      )

      // Write with TTL >= 60s sets expiration_ttl
      await CmsStorage.set('long', 'val', 120_000, 'auth')
      expect(valuesUpdateMock).toHaveBeenNthCalledWith(1, 'cms/g/auth/long.json', {
        account_id: 'acc-123',
        namespace_id: 'ns-456',
        value: JSON.stringify({
          value: 'val',
          expiresAt: new Date('2026-12-08T12:02:00.000Z').getTime()
        }),
        expiration_ttl: 120
      })

      // Write with TTL < 60s omits expiration_ttl (relies on JSON expiresAt)
      await CmsStorage.set('short', 'val2', 10_000, 'auth')
      expect(valuesUpdateMock).toHaveBeenNthCalledWith(2, 'cms/g/auth/short.json', {
        account_id: 'acc-123',
        namespace_id: 'ns-456',
        value: JSON.stringify({
          value: 'val2',
          expiresAt: new Date('2026-12-08T12:00:10.000Z').getTime()
        })
      })

      // Read existing
      valuesGetMock.mockResolvedValueOnce({
        text: vi.fn().mockResolvedValue(JSON.stringify({ value: 'val' }))
      })
      expect(await CmsStorage.get('long', 'auth')).toBe('val')

      // Read expired entry lazily deletes via values.delete
      valuesGetMock.mockResolvedValueOnce({
        text: vi.fn().mockResolvedValue(JSON.stringify({
          value: 'expired-val',
          expiresAt: new Date('2026-12-08T12:00:00.000Z').getTime()
        }))
      })
      expect(await CmsStorage.get('expired', 'auth')).toBeUndefined()
      expect(valuesDeleteMock).toHaveBeenCalledWith('cms/g/auth/expired.json', {
        account_id: 'acc-123',
        namespace_id: 'ns-456'
      })

      // Read 404 -> undefined
      valuesGetMock.mockRejectedValueOnce({ status: 404, name: 'NotFoundError' })
      expect(await CmsStorage.get('missing', 'auth')).toBeUndefined()

      // Remove ignores 404
      valuesDeleteMock.mockRejectedValueOnce({ status: 404 })
      await expect(CmsStorage.remove('missing', 'auth')).resolves.toBeUndefined()

      // Clear via keys.list + bulkDelete
      await CmsStorage.clear('auth')
      expect(keysListMock).toHaveBeenCalledWith('ns-456', {
        account_id: 'acc-123',
        prefix: 'cms/g/auth/'
      })
      expect(bulkDeleteMock).toHaveBeenCalledWith('ns-456', {
        account_id: 'acc-123',
        body: ['cms/g/auth/a.json', 'cms/g/auth/b.json']
      })
    })

    it('supports Cloudflare Workers KVNamespace binding mode without requiring accountId/namespaceId', async () => {
      const getMock = vi.fn()
      const putMock = vi.fn().mockResolvedValue(undefined)
      const deleteMock = vi.fn().mockResolvedValue(undefined)
      const listMock = vi.fn()

      const namespace: CmsStorageCloudflareKvNamespace = {
        get: getMock,
        put: putMock,
        delete: deleteMock,
        list: listMock
      }

      const storage = new CmsStorageCloudflareKv({
        prefix: 'worker',
        namespace
      })

      await storage.set('token', 'abc', 90_000)
      expect(putMock).toHaveBeenNthCalledWith(
        1,
        'worker/root/token.json',
        expect.any(String),
        { expirationTtl: 90 }
      )

      // Sub-60s TTL passes undefined options in binding mode
      await storage.set('short-token', 'xyz', 15_000)
      expect(putMock).toHaveBeenNthCalledWith(
        2,
        'worker/root/short-token.json',
        expect.any(String),
        undefined
      )

      getMock.mockResolvedValueOnce(JSON.stringify({ value: 'abc' }))
      expect(await storage.get('token')).toBe('abc')

      getMock.mockResolvedValueOnce(null)
      expect(await storage.get('missing')).toBeUndefined()

      await storage.remove('token')
      expect(deleteMock).toHaveBeenCalledWith('worker/root/token.json')

      listMock
        .mockResolvedValueOnce({
          keys: [{ name: 'worker/g/otp/1.json' }],
          list_complete: false,
          cursor: 'next-cursor'
        })
        .mockResolvedValueOnce({
          keys: [{ name: 'worker/g/otp/2.json' }],
          list_complete: true
        })

      await storage.clear('otp')
      expect(listMock).toHaveBeenNthCalledWith(1, { prefix: 'worker/g/otp/', cursor: undefined })
      expect(listMock).toHaveBeenNthCalledWith(2, { prefix: 'worker/g/otp/', cursor: 'next-cursor' })
      expect(deleteMock).toHaveBeenCalledWith('worker/g/otp/1.json')
      expect(deleteMock).toHaveBeenCalledWith('worker/g/otp/2.json')
    })

    it('lazily creates a single shared Cloudflare SDK client across concurrent getClient() calls', async () => {
      const storage = new InspectableCloudflareKv({
        accountId: 'acc-1',
        namespaceId: 'ns-1',
        apiToken: '  secret-token  '
      })

      const [clientA, clientB] = await Promise.all([
        storage.exposeGetClient(),
        storage.exposeGetClient()
      ])

      expect(clientA).toBeInstanceOf(Cloudflare)
      expect(clientA).toBe(clientB)
    })
  })

  describe('Boundary values, TTL thresholds, batching, and pagination guards', () => {
    it('evaluates resolveNativeTtlSeconds boundaries accurately', () => {
      const storage = new InspectableCloudflareKv({
        accountId: 'acc-1',
        namespaceId: 'ns-1'
      })

      expect(storage.exposeResolveNativeTtlSeconds(undefined)).toBeUndefined()
      expect(storage.exposeResolveNativeTtlSeconds(0)).toBeUndefined()
      expect(storage.exposeResolveNativeTtlSeconds(-100)).toBeUndefined()
      expect(storage.exposeResolveNativeTtlSeconds(Number.NaN)).toBeUndefined()
      expect(storage.exposeResolveNativeTtlSeconds(Number.POSITIVE_INFINITY)).toBeUndefined()
      expect(storage.exposeResolveNativeTtlSeconds(59_000)).toBeUndefined()
      expect(storage.exposeResolveNativeTtlSeconds(59_001)).toBe(60)
      expect(storage.exposeResolveNativeTtlSeconds(60_000)).toBe(60)
      expect(storage.exposeResolveNativeTtlSeconds(60_001)).toBe(61)
    })

    it('batches REST API bulkDelete at 10,000 keys, skips blank key names, and handles empty lists', async () => {
      const bulkDeleteMock = vi.fn().mockResolvedValue({ successful_key_count: 1 })
      const keysListMock = vi.fn()
        .mockImplementationOnce(() => (async function* () {
          yield { name: '' }
          for (let index = 0; index < 10_001; index++) {
            yield { name: `root/k-${index}.json` }
          }
        })())
        .mockImplementationOnce(() => (async function* () {
          // empty page
        })())

      const client = {
        kv: {
          namespaces: {
            bulkDelete: bulkDeleteMock,
            keys: { list: keysListMock },
            values: {
              get: vi.fn(),
              update: vi.fn(),
              delete: vi.fn()
            }
          }
        }
      } as unknown as Cloudflare

      const storage = new CmsStorageCloudflareKv({
        accountId: 'acc-1',
        namespaceId: 'ns-1',
        client
      })

      await storage.clear()
      expect(keysListMock).toHaveBeenNthCalledWith(1, 'ns-1', {
        account_id: 'acc-1',
        prefix: undefined
      })
      expect(bulkDeleteMock).toHaveBeenCalledTimes(2)
      expect(bulkDeleteMock.mock.calls[0]?.[1].body).toHaveLength(10_000)
      expect(bulkDeleteMock.mock.calls[1]?.[1].body).toHaveLength(1)

      // Empty listing must not invoke bulkDelete
      await storage.clear()
      expect(bulkDeleteMock).toHaveBeenCalledTimes(2)
    })

    it('deletes large Workers KVNamespace pages in bounded chunks and stops on repeated cursor', async () => {
      const deleteMock = vi.fn().mockResolvedValue(undefined)
      const listMock = vi.fn()
        .mockResolvedValueOnce({
          keys: Array.from({ length: 75 }, (_, index) => ({ name: `root/k-${index}.json` })),
          list_complete: false,
          cursor: 'same-cursor'
        })
        .mockResolvedValueOnce({
          keys: [],
          list_complete: false,
          cursor: 'same-cursor'
        })

      const namespace: CmsStorageCloudflareKvNamespace = {
        get: vi.fn(),
        put: vi.fn(),
        delete: deleteMock,
        list: listMock
      }

      const storage = new CmsStorageCloudflareKv({ namespace })

      await storage.clear()

      expect(listMock).toHaveBeenCalledTimes(2)
      expect(listMock).toHaveBeenNthCalledWith(1, { prefix: undefined, cursor: undefined })
      expect(listMock).toHaveBeenNthCalledWith(2, { prefix: undefined, cursor: 'same-cursor' })
      expect(deleteMock).toHaveBeenCalledTimes(75)
    })
  })

  describe('Configuration validation, partial bulkDelete failures, and ErrorCenter routing', () => {
    it('validates accountId and namespaceId when Workers KVNamespace binding is not provided', () => {
      const captured: Array<{ group?: string, code: string }> = []
      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      expect(() => new CmsStorageCloudflareKv({})).toThrow(ErrorCenterError)
      expect(() => new CmsStorageCloudflareKv({ accountId: 'acc-1' })).toThrow(ErrorCenterError)
      expect(() => new CmsStorageCloudflareKv({ namespaceId: 'ns-1' })).toThrow(ErrorCenterError)
      expect(() => new CmsStorageCloudflareKv({ accountId: '   ', namespaceId: 'ns-1' })).toThrow(ErrorCenterError)

      expect(captured).toHaveLength(4)
      expect(captured.every(item => item.group === CMS_STORAGE_ERROR_GROUP && item.code === 'config')).toBe(true)
    })

    it('routes non-404 REST API failures and bulkDelete unsuccessful_keys through ErrorCenterThrow', async () => {
      const valuesGetMock = vi.fn().mockRejectedValueOnce(new Error('Network error'))
      const valuesUpdateMock = vi.fn().mockRejectedValueOnce(new Error('Write error'))
      const valuesDeleteMock = vi.fn().mockRejectedValueOnce(new Error('Delete error'))
      const bulkDeleteMock = vi.fn().mockResolvedValueOnce({
        successful_key_count: 1,
        unsuccessful_keys: ['root/locked.json']
      })
      const keysListMock = vi.fn(() => (async function* () {
        yield { name: 'root/ok.json' }
        yield { name: 'root/locked.json' }
      })())

      const client = {
        kv: {
          namespaces: {
            bulkDelete: bulkDeleteMock,
            keys: { list: keysListMock },
            values: {
              get: valuesGetMock,
              update: valuesUpdateMock,
              delete: valuesDeleteMock
            }
          }
        }
      } as unknown as Cloudflare

      const storage = new CmsStorageCloudflareKv({
        accountId: 'acc-1',
        namespaceId: 'ns-1',
        client
      })

      const captured: Array<{ group?: string, code: string }> = []
      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      await expect(storage.get('k')).rejects.toThrow(ErrorCenterError)
      await expect(storage.set('k', 'v')).rejects.toThrow(ErrorCenterError)
      await expect(storage.remove('k')).rejects.toThrow(ErrorCenterError)
      await expect(storage.clear()).rejects.toThrow(ErrorCenterError)

      expect(captured).toEqual([
        { group: CMS_STORAGE_ERROR_GROUP, code: 'read' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'write' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'remove' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'clear' }
      ])
    })
  })

  describe('Multilingual and Unicode inputs', () => {
    it('handles Cyrillic, Vietnamese, CJK, and Emoji keys, groups, and payloads in binding mode', async () => {
      const store = new Map<string, string>()
      const namespace: CmsStorageCloudflareKvNamespace = {
        get: vi.fn(async key => store.get(key) ?? null),
        put: vi.fn(async (key, value) => {
          store.set(key, value)
        }),
        delete: vi.fn(async (key) => {
          store.delete(key)
        }),
        list: vi.fn(async ({ prefix }) => ({
          keys: [...store.keys()]
            .filter(key => !prefix || key.startsWith(prefix))
            .map(name => ({ name })),
          list_complete: true
        }))
      }

      const storage = new CmsStorageCloudflareKv({
        prefix: 'кэш',
        namespace
      })

      const payload = { vi: 'Học tiếng Việt', ru: 'Привет', cjk: '你好', emoji: '🚀' }
      await storage.set('ключ:tiếng-Việt:🚀', payload, undefined, 'группа')
      expect(await storage.get('ключ:tiếng-Việt:🚀', 'группа')).toEqual(payload)

      await storage.clear('группа')
      expect(await storage.get('ключ:tiếng-Việt:🚀', 'группа')).toBeUndefined()
    })
  })
})
