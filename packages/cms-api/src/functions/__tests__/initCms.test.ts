import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  ErrorCenter,
  type ErrorCenterCauseList,
  ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../classes/auth/CmsAuth'
import { CmsFile } from '../../classes/CmsFile'
import { CmsPassword } from '../../classes/CmsPassword'
import { CmsStorage } from '../../classes/CmsStorage'
import { useCmsDb } from '../../composables/useCmsDb'
import { CMS_USER_ERROR_GROUP } from '../../media/errors/cmsUserErrorCauseList'
import { initCms } from '../initCms'
import type {
  CmsDb,
  CmsDbExecutor,
  CmsInitOptions,
  CmsSeedResult
} from '../../types/cmsDbTypes'

interface MockSeedChain {
  from: ReturnType<typeof vi.fn>
  where: ReturnType<typeof vi.fn>
  limit: ReturnType<typeof vi.fn>
  values: ReturnType<typeof vi.fn>
  onConflictDoNothing: ReturnType<typeof vi.fn>
  then: (onFulfilled: (value: unknown) => unknown, onRejected?: (reason: unknown) => unknown) => Promise<unknown>
}

function createSeedChain(resolveNext: () => unknown): MockSeedChain {
  let resolved = false
  let cachedValue: unknown

  const chain: MockSeedChain = {
    from: vi.fn(() => chain),
    where: vi.fn(() => chain),
    limit: vi.fn(() => chain),
    values: vi.fn(() => chain),
    onConflictDoNothing: vi.fn(() => chain),
    then: (onFulfilled, onRejected) => {
      if (!resolved) {
        resolved = true
        cachedValue = resolveNext()
      }

      return Promise.resolve(cachedValue).then(onFulfilled, onRejected)
    }
  }

  return chain
}

function createMockDb(selectResults: unknown[]): CmsDbExecutor {
  return {
    insert: vi.fn(() => createSeedChain(() => undefined)),
    select: vi.fn(() => createSeedChain(() => selectResults.shift() ?? []))
  } as unknown as CmsDbExecutor
}

describe('initCms', () => {
  afterEach(() => {
    CmsAuth.reset()
    CmsFile.reset()
    CmsPassword.reset()
    CmsStorage.reset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Error causes, custom settings & seeding)', () => {
    it('registers error causes, applies custom password settings & connectionString, and seeds database', async () => {
      const errorCenter = new ErrorCenterInstance()
      const db = createMockDb([
        [{ id: 1, code: 'system' }],
        [{ id: 1, code: 'admin:access' }],
        [{ id: 1, code: 'admin' }],
        [{ id: 1, code: 'admin:access' }],
        [{ id: 10, email: 'admin@example.com' }],
        [{ id: 2, code: 'super_admin' }]
      ])
      const { cmsDbInstance } = useCmsDb()
      const setConnectionSpy = vi.spyOn(cmsDbInstance, 'setConnectionString').mockReturnValue(cmsDbInstance)

      const result = await initCms({
        connectionString: 'postgres://user:pass@localhost:5432/cms',
        database: db,
        errorCenter,
        causes: [
          {
            group: 'cms-init',
            code: 'boot',
            message: 'Boot error.'
          }
        ],
        password: {
          hash: password => `custom-hash:${password}`,
          verify: (password, hash) => hash === `custom-hash:${password}`
        },
        file: {
          add: (_file, group) => `uploaded:${group ?? 'default'}`,
          remove: () => true,
          get: file => `cdn://${String(file)}`
        },
        storage: {
          get: key => (key === 'probe' ? 'ok' : undefined),
          set: vi.fn(),
          remove: vi.fn(),
          clear: vi.fn()
        },
        auth: {
          cookieName: 'cms_custom_sid'
        }
      })

      expectTypeOf<Parameters<typeof initCms>>().toEqualTypeOf<[options?: CmsInitOptions]>()
      expectTypeOf(result).toEqualTypeOf<CmsSeedResult>()
      expect(setConnectionSpy).toHaveBeenCalledWith('postgres://user:pass@localhost:5432/cms')
      expect(errorCenter.has('boot', 'cms-init')).toBe(true)
      expect(await CmsPassword.hash('test')).toBe('custom-hash:test')
      expect(await CmsPassword.verify('test', 'custom-hash:test')).toBe(true)
      expect(await CmsFile.add('avatar.png', 'user:avatar')).toBe('uploaded:user:avatar')
      expect(await CmsFile.get('avatar.png')).toBe('cdn://avatar.png')
      expect(await CmsFile.remove('avatar.png')).toBe(true)
      expect(await CmsStorage.get('probe')).toBe('ok')
      expect(CmsAuth.getDefaultConfig().cookieName).toBe('cms_custom_sid')
      expect(result.createdOrigins).toHaveLength(1)
      expect(result.permissions).toHaveLength(1)
      expect(result.roles).toHaveLength(1)
      expect(result.adminUser?.id).toBe(10)
    })

    it('registers default error causes before resolving useCmsDb().getCmsDb() when options.database is omitted', async () => {
      const db = createMockDb([
        [{ id: 1, code: 'system' }],
        [{ id: 1, code: 'admin:access' }],
        [{ id: 1, code: 'admin' }],
        [{ id: 1, code: 'admin:access' }],
        [{ id: 15, email: 'admin@example.com' }],
        [{ id: 2, code: 'super_admin' }]
      ])
      const { cmsDbInstance } = useCmsDb()
      let hasCausesDuringGetDb = false

      const getSpy = vi.spyOn(cmsDbInstance, 'get').mockImplementation(() => {
        hasCausesDuringGetDb = ErrorCenter.getItem().has('notFound', CMS_USER_ERROR_GROUP)
        return db as CmsDb
      })

      const result = await initCms()

      expect(getSpy).toHaveBeenCalledTimes(1)
      expect(hasCausesDuringGetDb).toBe(true)
      expect(result.adminUser?.id).toBe(15)
    })
  })

  describe('Defaults, immutability & error propagation (Edge cases)', () => {
    it('preserves existing ErrorCenter entries and CmsPassword listeners when password option is omitted, without mutating frozen causes', async () => {
      ErrorCenter.getItem().add({
        group: CMS_USER_ERROR_GROUP,
        code: 'notFound',
        message: 'Custom override'
      })
      CmsPassword.init(password => `keep:${password}`, (password, hash) => hash === `keep:${password}`)
      const db = createMockDb([])
      const { cmsDbInstance } = useCmsDb()
      vi.spyOn(cmsDbInstance, 'get').mockReturnValue(db as CmsDb)

      await initCms({})
      expect(ErrorCenter.getItem().get('notFound', CMS_USER_ERROR_GROUP)?.message).toBe('Custom override')
      expect(await CmsPassword.hash('abc')).toBe('keep:abc')

      const frozenCauses = Object.freeze([
        { group: 'cms-init', code: 'frozen', message: 'Frozen' }
      ]) as unknown as ErrorCenterCauseList
      await initCms({ database: db, causes: frozenCauses })

      expect(ErrorCenter.getItem().has('frozen', 'cms-init')).toBe(true)
      expect(frozenCauses).toHaveLength(1)
    })

    it('registers causes even if database resolution rejects', async () => {
      const { cmsDbInstance } = useCmsDb()
      vi.spyOn(cmsDbInstance, 'get').mockImplementation(() => {
        throw new Error('Connection missing')
      })

      await expect(initCms()).rejects.toThrow('Connection missing')
      expect(ErrorCenter.getItem().has('notFound', CMS_USER_ERROR_GROUP)).toBe(true)
    })
  })
})
