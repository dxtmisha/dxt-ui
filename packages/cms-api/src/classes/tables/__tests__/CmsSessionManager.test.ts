import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { sessions } from '../../../media/schema/sessions'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsSessionItem } from '../CmsSessionItem'
import { CmsSessionManager } from '../CmsSessionManager'
import type { CmsSessionPublic } from '../../../types/cmsAuthTypes'
import {
  type CmsDb,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

function makePublicSession(overrides: Partial<CmsSessionPublic> = {}): CmsSessionPublic {
  const now = new Date('2026-12-06T10:00:00.000Z')
  return {
    id: 1,
    userId: 10,
    expiresAt: new Date('2026-12-13T10:00:00.000Z'),
    lastUsedAt: now,
    revokedAt: null,
    ipAddress: '127.0.0.1',
    userAgent: 'Safari',
    metadata: {},
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('CmsSessionManager', () => {
  let databaseInstance: CmsDbInstance

  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    registerCmsErrorCauses()
    databaseInstance = new CmsDbInstance('postgres://test')
  })

  afterEach(() => {
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('exposes expected method return types and defaults select columns without tokenHash', async () => {
      const mockDb = {} as CmsDb
      vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)

      const findSpy = vi.spyOn(CmsDbQuery, 'find').mockResolvedValue([makePublicSession()])
      const manager = new CmsSessionManager(databaseInstance)

      expectTypeOf(manager.isOnlyActive()).toEqualTypeOf<boolean>()
      expectTypeOf(manager.getUserId()).toEqualTypeOf<number | undefined>()
      expectTypeOf(manager.getList).returns.toEqualTypeOf<Promise<CmsSessionItem[]>>()
      expectTypeOf(manager.deleteExpired).returns.toEqualTypeOf<Promise<number>>()
      expectTypeOf(manager.revokeByUserId).returns.toEqualTypeOf<Promise<number>>()

      manager.setUserId(10).setOnlyActive(true)
      expect(manager.getUserId()).toBe(10)
      expect(manager.isOnlyActive()).toBe(true)
      expect(manager.getWhereCondition()).toBeDefined()

      const items = await manager.getList()
      expect(items).toHaveLength(1)
      expect(items[0]).toBeInstanceOf(CmsSessionItem)
      expect(items[0]?.getId()).toBe(1)

      const selectArg = findSpy.mock.calls[0]?.[3]?.select
      expect(selectArg).toBeDefined()
      expect('tokenHash' in (selectArg as Record<string, unknown>)).toBe(false)

      // Custom select and restoring default public columns
      manager.setSelect({ id: sessions.id })
      expect(manager.getSelect()).toEqual({ id: sessions.id })
      manager.setSelect(undefined)
      expect('tokenHash' in (manager.getSelect() as Record<string, unknown>)).toBe(false)

      manager.reset()
      expect(manager.getUserId()).toBeUndefined()
      expect(manager.isOnlyActive()).toBe(false)
      expect(manager.getWhereCondition()).toBeUndefined()
    })

    it('bulk-revokes sessions by userId (with/without excludeSessionId) and deletes expired sessions', async () => {
      const returningUpdate = vi.fn().mockResolvedValue([{ id: 1 }, { id: 2 }])
      const whereUpdate = vi.fn().mockReturnValue({ returning: returningUpdate })
      const setUpdate = vi.fn().mockReturnValue({ where: whereUpdate })
      const updateMock = vi.fn().mockReturnValue({ set: setUpdate })

      const returningDelete = vi.fn().mockResolvedValue([{ id: 9 }])
      const whereDelete = vi.fn().mockReturnValue({ returning: returningDelete })
      const deleteMock = vi.fn().mockReturnValue({ where: whereDelete })

      const mockDb = {
        update: updateMock,
        delete: deleteMock
      } as unknown as CmsDb

      vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)

      const manager = new CmsSessionManager(databaseInstance)
      const revokeTime = new Date('2026-12-06T12:00:00.000Z')
      const revokedCount = await manager.revokeByUserId(10, 5, revokeTime)

      expect(revokedCount).toBe(2)
      expect(updateMock).toHaveBeenCalledTimes(1)
      expect(setUpdate).toHaveBeenCalledWith({
        revokedAt: revokeTime,
        systemStatus: CmsSystemStatus.deleted,
        updatedAt: revokeTime
      })

      const deletedCount = await manager.deleteExpired(new Date('2026-12-10T00:00:00.000Z'))
      expect(deletedCount).toBe(1)
      expect(deleteMock).toHaveBeenCalledTimes(1)
    })
  })

  describe('Boundary values, invalid parameters, and search filters', () => {
    it.each([0, -1, 1.5, Number.NaN, null, undefined, '10'])(
      'clears userId filter when setUserId receives invalid value %o',
      (invalidId) => {
        const manager = new CmsSessionManager(databaseInstance)
          .setUserId(10)
          .setUserId(invalidId)

        expect(manager.getUserId()).toBeUndefined()
      }
    )

    it('validates userId in revokeByUserId and falls back to current Date on Invalid Date', async () => {
      const returningUpdate = vi.fn().mockResolvedValue([])
      const whereUpdate = vi.fn().mockReturnValue({ returning: returningUpdate })
      const setUpdate = vi.fn().mockReturnValue({ where: whereUpdate })
      const updateMock = vi.fn().mockReturnValue({ set: setUpdate })

      const returningDelete = vi.fn().mockResolvedValue([])
      const whereDelete = vi.fn().mockReturnValue({ returning: returningDelete })
      const deleteMock = vi.fn().mockReturnValue({ where: whereDelete })

      const mockDb = {
        update: updateMock,
        delete: deleteMock
      } as unknown as CmsDb

      vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)

      const manager = new CmsSessionManager(databaseInstance)

      await expect(manager.revokeByUserId(0))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidId')
      await expect(manager.revokeByUserId(-3))
        .rejects.toSatisfy(error => error instanceof ErrorCenterError && error.getCode() === 'invalidId')

      vi.useFakeTimers()
      const fixedNow = new Date('2026-12-06T15:00:00.000Z')
      vi.setSystemTime(fixedNow)

      await manager.revokeByUserId(10, null, new Date('invalid'))
      expect(setUpdate).toHaveBeenCalledWith({
        revokedAt: fixedNow,
        systemStatus: CmsSystemStatus.deleted,
        updatedAt: fixedNow
      })

      await expect(manager.deleteExpired(new Date('invalid'))).resolves.toBe(0)
      expect(deleteMock).toHaveBeenCalledTimes(1)

      vi.useRealTimers()
    })

    it('builds search conditions over ipAddress and userAgent without throwing', () => {
      const manager = new CmsSessionManager(databaseInstance)
        .setSearch('Chrome')

      expect(manager.getWhereCondition()).toBeDefined()
    })
  })

  describe('Instance isolation and SSR isomorphism', () => {
    it('isolates filter state between manager instances and operates without browser globals', () => {
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)

      const managerA = new CmsSessionManager(databaseInstance)
        .setUserId(10)
        .setOnlyActive(true)
      const managerB = new CmsSessionManager(databaseInstance)

      expect(managerA.getUserId()).toBe(10)
      expect(managerA.isOnlyActive()).toBe(true)
      expect(managerB.getUserId()).toBeUndefined()
      expect(managerB.isOnlyActive()).toBe(false)
    })
  })
})
