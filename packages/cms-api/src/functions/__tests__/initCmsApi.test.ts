import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  ErrorCenter,
  type ErrorCenterCauseList,
  ErrorCenterInstance,
  GlobalServer,
  Translate
} from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../classes/auth/CmsAuth'
import { CmsAuthPasswordReset } from '../../classes/auth/CmsAuthPasswordReset'
import { CmsFile } from '../../classes/CmsFile'
import { CmsPassword } from '../../classes/CmsPassword'
import { CmsStorage } from '../../classes/CmsStorage'
import { useCmsDb } from '../../composables/useCmsDb'
import { CMS_USER_ERROR_GROUP } from '../../media/errors/cmsUserErrorCauseList'
import { initCmsApi } from '../initCmsApi'
import type {
  CmsDb,
  CmsDbExecutor,
  CmsApiInitOptions,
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

describe('initCmsApi', () => {
  afterEach(() => {
    CmsAuth.reset()
    CmsAuthPasswordReset.reset()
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

      const result = await initCmsApi({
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

      expectTypeOf<Parameters<typeof initCmsApi>>().toEqualTypeOf<[options?: CmsApiInitOptions]>()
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

      const result = await initCmsApi()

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

      await initCmsApi({})
      expect(ErrorCenter.getItem().get('notFound', CMS_USER_ERROR_GROUP)?.message).toBe('Custom override')
      expect(await CmsPassword.hash('abc')).toBe('keep:abc')

      const frozenCauses = Object.freeze([
        { group: 'cms-init', code: 'frozen', message: 'Frozen' }
      ]) as unknown as ErrorCenterCauseList
      await initCmsApi({ database: db, causes: frozenCauses })

      expect(ErrorCenter.getItem().has('frozen', 'cms-init')).toBe(true)
      expect(frozenCauses).toHaveLength(1)
    })

    it('registers causes even if database resolution rejects', async () => {
      const { cmsDbInstance } = useCmsDb()
      vi.spyOn(cmsDbInstance, 'get').mockImplementation(() => {
        throw new Error('Connection missing')
      })

      await expect(initCmsApi()).rejects.toThrow('Connection missing')
      expect(ErrorCenter.getItem().has('notFound', CMS_USER_ERROR_GROUP)).toBe(true)
    })

    it('skips database resolution and seeding when seed is false', async () => {
      const { cmsDbInstance } = useCmsDb()
      const getSpy = vi.spyOn(cmsDbInstance, 'get')

      const result = await initCmsApi({ seed: false })

      expect(getSpy).not.toHaveBeenCalled()
      expect(result).toEqual({
        createdOrigins: [],
        permissions: [],
        roles: [],
        adminUser: undefined
      })
    })

    it('supports custom CmsSeedOptions including skipping adminUser with false', async () => {
      const db = createMockDb([
        [{ id: 1, code: 'system' }, { id: 2, code: 'partner' }],
        [{ id: 1, code: 'admin:access' }, { id: 2, code: 'articles:write' }],
        [{ id: 1, code: 'admin' }, { id: 2, code: 'editor' }],
        [{ id: 1, code: 'admin:access' }, { id: 2, code: 'articles:write' }]
      ])

      const result = await initCmsApi({
        database: db,
        seed: {
          createdOrigins: [{ code: 'partner', name: 'Partner', description: null }],
          permissions: [{ code: 'articles:write', name: 'Write articles', description: null }],
          roles: [{ code: 'editor', name: 'Editor', description: null, permissions: ['articles:write'] }],
          adminUser: false
        }
      })

      expect(result.createdOrigins).toHaveLength(2)
      expect(result.permissions).toHaveLength(2)
      expect(result.roles).toHaveLength(2)
      expect(result.adminUser).toBeUndefined()
    })

    it('registers default cms-api translations and custom translateFiles / translateLocations', async () => {
      const addSyncByFileSpy = vi.spyOn(Translate, 'addSyncByFile')
      const addSyncByLocationSpy = vi.spyOn(Translate, 'addSyncByLocation')
      const customTranslateFiles = {
        en: async () => ({ 'cms-custom-key': 'Custom value' })
      }
      const customTranslateLocations = {
        en: { 'cms-custom-sync': 'Custom sync value' }
      }

      await initCmsApi({
        seed: false,
        translateFiles: customTranslateFiles,
        translateLocations: customTranslateLocations
      })

      expect(addSyncByFileSpy).toHaveBeenCalledTimes(2)
      expect(addSyncByFileSpy).toHaveBeenLastCalledWith(customTranslateFiles)
      expect(addSyncByLocationSpy).toHaveBeenCalledTimes(2)
      expect(addSyncByLocationSpy).toHaveBeenLastCalledWith(customTranslateLocations)
    })

    it('stores baseUrl in GlobalServer and uses it as fallback passwordReset.resetUrl', async () => {
      const globalAddSpy = vi.spyOn(GlobalServer, 'add').mockImplementation(() => undefined)
      const resetInitSpy = vi.spyOn(CmsAuthPasswordReset, 'init')

      await initCmsApi({
        seed: false,
        baseUrl: 'https://admin.example.com/cms'
      })

      expect(globalAddSpy).toHaveBeenCalledWith({
        'cms:base-url': 'https://admin.example.com/cms'
      })
      expect(resetInitSpy).toHaveBeenCalledWith({
        resetUrl: 'https://admin.example.com/cms'
      })
    })
  })
})
