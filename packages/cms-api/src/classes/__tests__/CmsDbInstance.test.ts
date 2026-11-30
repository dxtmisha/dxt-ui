import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'
import { registerCmsErrorCauses } from '../../functions/registerCmsErrorCauses'
import { CMS_DB_ERROR_GROUP } from '../../media/errors/cmsDbErrorCauseList'
import { CmsDbQuery } from '../CmsDbQuery'
import { CmsDbInstance } from '../CmsDbInstance'
import type { CmsDb } from '../../types/cmsDbTypes'

describe('CmsDbInstance', () => {
  let capturedErrors: Array<{ group?: string, code: string, details?: unknown }>

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    capturedErrors = []
    ErrorCenter.addCallback((cause) => {
      capturedErrors.push({
        group: cause.group,
        code: cause.code,
        details: cause.details
      })
    })
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('lazily creates and caches the database instance on first get()', () => {
      const mockDb = { $client: { end: vi.fn().mockResolvedValue(undefined) } } as unknown as CmsDb
      const createSpy = vi.spyOn(CmsDbQuery, 'create').mockReturnValue(mockDb)

      const instance = new CmsDbInstance('postgres://localhost:5432/cms')

      expect(instance.has()).toBe(false)
      expect(createSpy).not.toHaveBeenCalled()

      expect(instance.get()).toBe(mockDb)
      expect(instance.has()).toBe(true)
      expect(instance.get()).toBe(mockDb)
      expect(createSpy).toHaveBeenCalledTimes(1)
      expect(createSpy).toHaveBeenCalledWith('postgres://localhost:5432/cms')
    })

    it('supports deferred configuration via setConnectionString() and method chaining', () => {
      const mockDb = { $client: { end: vi.fn().mockResolvedValue(undefined) } } as unknown as CmsDb
      const createSpy = vi.spyOn(CmsDbQuery, 'create').mockReturnValue(mockDb)

      const instance = new CmsDbInstance()
      const returned = instance.setConnectionString('postgres://localhost:5432/deferred')

      expect(returned).toBe(instance)
      expect(instance.has()).toBe(false)
      expect(instance.get()).toBe(mockDb)
      expect(createSpy).toHaveBeenCalledWith('postgres://localhost:5432/deferred')
    })

    it('preserves strict method return types', () => {
      const instance = new CmsDbInstance()

      expectTypeOf(instance.has()).toEqualTypeOf<boolean>()
      expectTypeOf(instance.get).returns.toEqualTypeOf<CmsDb>()
      expectTypeOf(instance.setConnectionString('postgres://localhost:5432/cms')).toEqualTypeOf<CmsDbInstance>()
      expectTypeOf(instance.close()).toEqualTypeOf<Promise<void>>()
    })
  })

  describe('Boundary values, empty/whitespace strings, and error routing', () => {
    it.each([
      ['undefined', undefined],
      ['empty string', ''],
      ['spaces only', '   '],
      ['tabs and newlines', '\t \n\r']
    ])('throws cms-db:connection via ErrorCenterThrow when connectionString is %s', (_, connectionString) => {
      const createSpy = vi.spyOn(CmsDbQuery, 'create')
      const instance = new CmsDbInstance(connectionString)

      expect(instance.has()).toBe(false)
      expect(() => instance.get()).toThrow(ErrorCenterError)
      expect(createSpy).not.toHaveBeenCalled()
      expect(capturedErrors).toEqual([
        { group: CMS_DB_ERROR_GROUP, code: 'connection', details: undefined }
      ])
      expect(instance.has()).toBe(false)
    })

    it('does not cache broken state when CmsDbQuery.create() throws and recovers on valid URI', () => {
      const mockDb = { $client: { end: vi.fn().mockResolvedValue(undefined) } } as unknown as CmsDb
      const createSpy = vi.spyOn(CmsDbQuery, 'create')
        .mockImplementationOnce(() => {
          throw new Error('Invalid URI')
        })
        .mockReturnValueOnce(mockDb)

      const instance = new CmsDbInstance('postgres://invalid')

      expect(() => instance.get()).toThrow('Invalid URI')
      expect(instance.has()).toBe(false)

      instance.setConnectionString('postgres://localhost:5432/valid')
      expect(instance.get()).toBe(mockDb)
      expect(instance.has()).toBe(true)
      expect(createSpy).toHaveBeenCalledTimes(2)
    })

    it('never leaks connectionString credentials into ErrorCenter payloads', () => {
      const secretUri = 'postgres://admin:super_secret_password@localhost:5432/cms'
      const instance = new CmsDbInstance(secretUri)

      instance.setConnectionString(undefined)
      expect(() => instance.get()).toThrow(ErrorCenterError)
      expect(JSON.stringify(capturedErrors)).not.toContain('super_secret_password')
    })
  })

  describe('Lifecycle transitions, reconnection, isolation, and resource cleanup', () => {
    it('keeps cached instance when setConnectionString() receives the same URI', () => {
      const endMock = vi.fn().mockResolvedValue(undefined)
      const mockDb = { $client: { end: endMock } } as unknown as CmsDb
      vi.spyOn(CmsDbQuery, 'create').mockReturnValue(mockDb)

      const instance = new CmsDbInstance('postgres://localhost:5432/same')
      expect(instance.get()).toBe(mockDb)

      expect(instance.setConnectionString('postgres://localhost:5432/same')).toBe(instance)
      expect(instance.has()).toBe(true)
      expect(endMock).not.toHaveBeenCalled()
    })

    it('closes previous client on URI change and lazily recreates instance on next get()', async () => {
      const firstEnd = vi.fn().mockResolvedValue(undefined)
      const secondEnd = vi.fn().mockResolvedValue(undefined)
      const firstDb = { $client: { end: firstEnd } } as unknown as CmsDb
      const secondDb = { $client: { end: secondEnd } } as unknown as CmsDb

      const createSpy = vi.spyOn(CmsDbQuery, 'create')
        .mockReturnValueOnce(firstDb)
        .mockReturnValueOnce(secondDb)

      const instance = new CmsDbInstance('postgres://localhost:5432/one')
      expect(instance.get()).toBe(firstDb)

      instance.setConnectionString('postgres://localhost:5432/two')
      expect(instance.has()).toBe(false)
      expect(firstEnd).toHaveBeenCalledTimes(1)

      expect(instance.get()).toBe(secondDb)
      expect(createSpy).toHaveBeenCalledTimes(2)

      await instance.close()
      expect(instance.has()).toBe(false)
      expect(secondEnd).toHaveBeenCalledTimes(1)

      // Closing an already closed instance is a safe no-op
      await instance.close()
      expect(secondEnd).toHaveBeenCalledTimes(1)
    })

    it('allows recreating a fresh database instance with the same URI after close()', async () => {
      const firstEnd = vi.fn().mockResolvedValue(undefined)
      const secondEnd = vi.fn().mockResolvedValue(undefined)
      const firstDb = { $client: { end: firstEnd } } as unknown as CmsDb
      const secondDb = { $client: { end: secondEnd } } as unknown as CmsDb

      vi.spyOn(CmsDbQuery, 'create')
        .mockReturnValueOnce(firstDb)
        .mockReturnValueOnce(secondDb)

      const instance = new CmsDbInstance('postgres://localhost:5432/reconnect')
      expect(instance.get()).toBe(firstDb)

      await instance.close()
      expect(instance.has()).toBe(false)

      expect(instance.get()).toBe(secondDb)
      expect(instance.has()).toBe(true)
    })

    it('clears cached instance before awaiting client.end() and waits for in-flight close on concurrent calls', async () => {
      let resolveEnd!: () => void
      const events: string[] = []
      const endMock = vi.fn(() => new Promise<void>((resolve) => {
        resolveEnd = () => {
          events.push('end-resolved')
          resolve()
        }
      }))
      const mockDb = { $client: { end: endMock } } as unknown as CmsDb
      vi.spyOn(CmsDbQuery, 'create').mockReturnValue(mockDb)

      const instance = new CmsDbInstance('postgres://localhost:5432/concurrent')
      instance.get()

      const firstClose = instance.close().then(() => {
        events.push('first-close')
      })
      expect(instance.has()).toBe(false)

      const secondClose = instance.close().then(() => {
        events.push('second-close')
      })
      expect(endMock).toHaveBeenCalledTimes(1)

      resolveEnd()
      await Promise.all([firstClose, secondClose])
      expect(endMock).toHaveBeenCalledTimes(1)
      expect(events[0]).toBe('end-resolved')
      expect(events).toHaveLength(3)
    })

    it('awaits in-flight background close triggered by setConnectionString() when close() is called', async () => {
      let resolveFirstEnd!: () => void
      const events: string[] = []
      const firstEnd = vi.fn(() => new Promise<void>((resolve) => {
        resolveFirstEnd = () => {
          events.push('first-end-done')
          resolve()
        }
      }))
      const firstDb = { $client: { end: firstEnd } } as unknown as CmsDb

      vi.spyOn(CmsDbQuery, 'create').mockReturnValue(firstDb)

      const instance = new CmsDbInstance('postgres://localhost:5432/one')
      instance.get()

      instance.setConnectionString(undefined)
      expect(instance.has()).toBe(false)

      const closePromise = instance.close().then(() => {
        events.push('close-done')
      })

      resolveFirstEnd()
      await closePromise

      expect(events).toEqual(['first-end-done', 'close-done'])
    })

    it.each([
      ['missing $client property', {}],
      ['null $client property', { $client: null }],
      ['$client without end method', { $client: {} }],
      ['$client with non-function end property', { $client: { end: 'invalid' } }]
    ])('safely handles close() when database instance has %s', async (_, mockDb) => {
      vi.spyOn(CmsDbQuery, 'create').mockReturnValue(mockDb as unknown as CmsDb)

      const instance = new CmsDbInstance('postgres://localhost:5432/no-client')
      instance.get()
      expect(instance.has()).toBe(true)

      await expect(instance.close()).resolves.toBeUndefined()
      expect(instance.has()).toBe(false)
    })

    it('isolates state completely between independent CmsDbInstance instances', async () => {
      const firstEnd = vi.fn().mockResolvedValue(undefined)
      const secondEnd = vi.fn().mockResolvedValue(undefined)
      const firstDb = { $client: { end: firstEnd } } as unknown as CmsDb
      const secondDb = { $client: { end: secondEnd } } as unknown as CmsDb

      vi.spyOn(CmsDbQuery, 'create')
        .mockReturnValueOnce(firstDb)
        .mockReturnValueOnce(secondDb)

      const firstInstance = new CmsDbInstance('postgres://localhost:5432/first')
      const secondInstance = new CmsDbInstance('postgres://localhost:5432/second')

      expect(firstInstance.get()).toBe(firstDb)
      expect(secondInstance.has()).toBe(false)
      expect(secondInstance.get()).toBe(secondDb)

      await firstInstance.close()
      expect(firstInstance.has()).toBe(false)
      expect(secondInstance.has()).toBe(true)
      expect(firstEnd).toHaveBeenCalledTimes(1)
      expect(secondEnd).not.toHaveBeenCalled()
    })

    it('routes client.end() errors via ErrorCenterThrow in close() and avoids unhandled rejection in setConnectionString()', async () => {
      const closeError = new Error('Socket already closed')
      const failingEnd = vi.fn().mockRejectedValue(closeError)
      const failingDb = { $client: { end: failingEnd } } as unknown as CmsDb

      vi.spyOn(CmsDbQuery, 'create').mockReturnValue(failingDb)

      // Direct close() routes error through ErrorCenterThrow with close-specific message and original cause
      const directInstance = new CmsDbInstance('postgres://localhost:5432/direct-fail')
      directInstance.get()

      let thrownError: unknown
      try {
        await directInstance.close()
      } catch (error) {
        thrownError = error
      }

      expect(thrownError).toBeInstanceOf(ErrorCenterError)
      expect((thrownError as ErrorCenterError).message).toBe('Failed to close the database connection.')
      expect((thrownError as ErrorCenterError).cause).toBe(closeError)
      expect(directInstance.has()).toBe(false)
      expect(capturedErrors).toHaveLength(1)
      expect(capturedErrors[0]).toMatchObject({ group: CMS_DB_ERROR_GROUP, code: 'connection' })

      // Background close from setConnectionString() reports once without unhandled rejection
      capturedErrors = []
      const backgroundInstance = new CmsDbInstance('postgres://localhost:5432/bg-fail')
      backgroundInstance.get()
      backgroundInstance.setConnectionString('postgres://localhost:5432/next')

      await expect(backgroundInstance.close()).resolves.toBeUndefined()
      expect(capturedErrors).toHaveLength(1)
      expect(capturedErrors[0]).toMatchObject({ group: CMS_DB_ERROR_GROUP, code: 'connection' })
    })

    it('closes a newly created client in parallel with a slow previous close and preserves the close barrier on failure', async () => {
      let resolveFirstEnd!: () => void
      const events: string[] = []
      const firstEnd = vi.fn(() => new Promise<void>((resolve) => {
        resolveFirstEnd = () => {
          events.push('first-end-done')
          resolve()
        }
      }))
      const secondEnd = vi.fn(() => {
        events.push('second-end-started')
        return Promise.reject(new Error('Second client shutdown failed'))
      })

      const firstDb = { $client: { end: firstEnd } } as unknown as CmsDb
      const secondDb = { $client: { end: secondEnd } } as unknown as CmsDb

      vi.spyOn(CmsDbQuery, 'create')
        .mockReturnValueOnce(firstDb)
        .mockReturnValueOnce(secondDb)

      const instance = new CmsDbInstance('postgres://localhost:5432/one')
      instance.get()

      // Start slow background close of firstDb, then immediately connect to secondDb
      instance.setConnectionString('postgres://localhost:5432/two')
      instance.get()

      // Closing secondDb starts immediately in parallel without waiting for slow firstDb
      await expect(instance.close()).rejects.toThrow(ErrorCenterError)
      expect(events).toEqual(['second-end-started'])

      // Barrier remains active until firstDb finishes closing
      const drainPromise = instance.close().then(() => {
        events.push('drain-done')
      })

      resolveFirstEnd()
      await drainPromise

      expect(events).toEqual(['second-end-started', 'first-end-done', 'drain-done'])
    })
  })
})
