import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CmsAuthToken } from '../../auth/CmsAuthToken'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsSessionItem } from '../CmsSessionItem'
import type { CmsSessionPublic } from '../../../types/cmsAuthTypes'
import {
  type CmsDb,
  type CmsSession,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

function makeSession(overrides: Partial<CmsSession> = {}): CmsSession {
  const now = new Date('2026-12-06T10:00:00.000Z')
  return {
    id: 42,
    userId: 10,
    tokenHash: 'a'.repeat(64),
    expiresAt: new Date('2026-12-13T10:00:00.000Z'),
    lastUsedAt: now,
    revokedAt: null,
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0',
    metadata: { device: 'MacBook Pro' },
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('CmsSessionItem', () => {
  let mockDb: CmsDb
  let databaseInstance: CmsDbInstance

  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    registerCmsErrorCauses()
    mockDb = {} as CmsDb
    databaseInstance = new CmsDbInstance('postgres://test')
    vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)
  })

  afterEach(() => {
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('exposes expected getter return types and public snapshot without tokenHash', () => {
      const item = new CmsSessionItem(makeSession(), databaseInstance)
      const publicData = item.getData()

      expectTypeOf(item.getData()).toEqualTypeOf<CmsSessionPublic | undefined>()
      expectTypeOf(item.isActive()).toEqualTypeOf<boolean>()
      expectTypeOf(item.isExpired()).toEqualTypeOf<boolean>()
      expectTypeOf(item.isRevoked()).toEqualTypeOf<boolean>()
      expectTypeOf(item.shouldExtend(1000)).toEqualTypeOf<boolean>()

      expect(publicData).toBeDefined()
      expect('tokenHash' in (publicData as Record<string, unknown>)).toBe(false)
      expect(item.getUserId()).toBe(10)
      expect(item.getIpAddress()).toBe('127.0.0.1')
      expect(item.getUserAgent()).toBe('Mozilla/5.0')
      expect(item.getRevokedAt()).toBeNull()
      expect(item.getExpiresAt()).toBeInstanceOf(Date)
      expect(item.getLastUsedAt()).toBeInstanceOf(Date)
      expect(publicData?.metadata).toEqual({ device: 'MacBook Pro' })

      if (publicData?.metadata) {
        publicData.metadata.device = 'Mutated'
      }
      expect(item.getMetadata()?.device).toBe('MacBook Pro')
    })

    it('preserves draft tokenHash during create(), loads by token/hash, touches, and revokes', async () => {
      const rawToken = 'my-secret-opaque-token'
      const tokenHash = await CmsAuthToken.hash(rawToken)
      const expiresAt = new Date('2026-12-13T10:00:00.000Z')
      const createdRecord = makeSession({ tokenHash, expiresAt })

      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValue(createdRecord)
      const draftItem = new CmsSessionItem(undefined, databaseInstance)

      await draftItem
        .setData({
          userId: 10,
          tokenHash,
          expiresAt,
          ipAddress: '10.0.0.1'
        })
        .create()

      expect(insertSpy).toHaveBeenCalledTimes(1)
      expect(insertSpy.mock.calls[0]?.[2]).toMatchObject({
        userId: 10,
        tokenHash,
        expiresAt,
        ipAddress: '10.0.0.1'
      })
      expect(draftItem.getId()).toBe(42)
      expect('tokenHash' in (draftItem.getData() as Record<string, unknown>)).toBe(false)

      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValue(createdRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockImplementation(async (_db, _table, _where, values) => ({
        ...createdRecord,
        ...(values as Partial<CmsSession>)
      }))

      const loadedItem = new CmsSessionItem(undefined, databaseInstance)
      await loadedItem.loadByToken(`  ${rawToken}  `)

      expect(findOneSpy).toHaveBeenCalledTimes(1)
      expect(loadedItem.getId()).toBe(42)

      const nextExpiry = new Date('2026-12-20T10:00:00.000Z')
      const touchNow = new Date('2026-12-08T10:00:00.000Z')
      await loadedItem.touch(nextExpiry, touchNow)

      expect(updateSpy).toHaveBeenCalledTimes(1)
      expect(loadedItem.getExpiresAt()?.getTime()).toBe(nextExpiry.getTime())
      expect(loadedItem.getLastUsedAt()?.getTime()).toBe(touchNow.getTime())

      const revokeNow = new Date('2026-12-09T10:00:00.000Z')
      await loadedItem.revoke(revokeNow)

      expect(loadedItem.isRevoked()).toBe(true)
      expect(loadedItem.getSystemStatus()).toBe(CmsSystemStatus.deleted)
      expect(loadedItem.getRevokedAt()?.getTime()).toBe(revokeNow.getTime())
    })
  })

  describe('Boundary values, expiration thresholds, and sliding refresh checks', () => {
    it('evaluates isActive, isExpired, isRevoked, and shouldExtend accurately across boundaries', () => {
      const baseTime = new Date('2026-12-06T10:00:00.000Z')
      const exactExpiry = new Date('2026-12-13T10:00:00.000Z')
      const item = new CmsSessionItem(makeSession({ expiresAt: exactExpiry }), databaseInstance)

      expect(item.isActive(baseTime)).toBe(true)
      expect(item.isExpired(baseTime)).toBe(false)
      expect(item.isRevoked()).toBe(false)

      // Exact boundary: expiresAt === now -> expired (<=)
      expect(item.isExpired(exactExpiry)).toBe(true)
      expect(item.isActive(exactExpiry)).toBe(false)

      // Invalid Date fails closed as expired
      const invalidExpiryItem = new CmsSessionItem(makeSession({ expiresAt: new Date('invalid') }), databaseInstance)
      expect(invalidExpiryItem.isExpired(baseTime)).toBe(true)
      expect(invalidExpiryItem.isActive(baseTime)).toBe(false)
      expect(item.isExpired(new Date('invalid'))).toBe(true)

      // Sliding extension thresholds (0, threshold - 1, exact threshold, NaN)
      expect(item.shouldExtend(24 * 60 * 60 * 1000, new Date('2026-12-07T09:59:59.999Z'))).toBe(false)
      expect(item.shouldExtend(24 * 60 * 60 * 1000, new Date('2026-12-07T10:00:00.000Z'))).toBe(true)
      expect(item.shouldExtend(0, baseTime)).toBe(true)
      expect(item.shouldExtend(Number.NaN, baseTime)).toBe(true)

      // Falls back to createdAt when lastUsedAt is null; returns true when neither is a valid Date
      const noLastUsed = new CmsSessionItem(makeSession({ lastUsedAt: null, createdAt: baseTime }), databaseInstance)
      expect(noLastUsed.shouldExtend(60_000, new Date(baseTime.getTime() + 60_000))).toBe(true)
      const noRefDate = new CmsSessionItem(makeSession({ lastUsedAt: null, createdAt: undefined }), databaseInstance)
      expect(noRefDate.shouldExtend(60_000, baseTime)).toBe(true)

      // Revoked or non-active systemStatus is never active or extendable
      const revokedItem = new CmsSessionItem(makeSession({ revokedAt: baseTime }), databaseInstance)
      expect(revokedItem.isRevoked()).toBe(true)
      expect(revokedItem.isActive(baseTime)).toBe(false)
      expect(revokedItem.shouldExtend(0, baseTime)).toBe(false)

      const deletedItem = new CmsSessionItem(makeSession({ systemStatus: CmsSystemStatus.deleted }), databaseInstance)
      expect(deletedItem.isRevoked()).toBe(true)
      expect(deletedItem.isActive(baseTime)).toBe(false)
    })
  })

  describe('Empty, nullish, non-string, and validation boundaries', () => {
    it('resets snapshot without querying DB when loadByToken or loadByTokenHash receives blank or non-string values', async () => {
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
      const item = new CmsSessionItem(makeSession(), databaseInstance)

      expect(item.hasId()).toBe(true)

      await item.loadByToken('')
      expect(item.hasId()).toBe(false)

      item.setData(makeSession())
      await item.loadByToken('   \t ')
      expect(item.hasId()).toBe(false)

      item.setData(makeSession())
      await item.loadByToken(null)
      expect(item.hasId()).toBe(false)

      item.setData(makeSession())
      await item.loadByToken(123)
      expect(item.hasId()).toBe(false)

      item.setData(makeSession())
      await item.loadByTokenHash('   ')
      expect(item.hasId()).toBe(false)

      item.setData(makeSession())
      await item.loadByTokenHash(undefined)
      expect(item.hasId()).toBe(false)

      expect(findOneSpy).not.toHaveBeenCalled()
    })

    it('returns undefined from getData() when empty and handles unsaved revoke/touch safely', async () => {
      const updateSpy = vi.spyOn(CmsDbQuery, 'update')
      const item = new CmsSessionItem(undefined, databaseInstance)

      expect(item.getData()).toBeUndefined()
      expect(item.getMetadata()).toBeUndefined()
      expect(item.isActive()).toBe(false)
      expect(item.isExpired()).toBe(true)

      await expect(item.revoke()).resolves.toBe(item)
      await expect(item.touch()).resolves.toBe(item)
      expect(updateSpy).not.toHaveBeenCalled()
    })

    it('strips forbidden userId/tokenHash on update and validates required create timestamps', () => {
      const item = new CmsSessionItem(makeSession(), databaseInstance)
      const updateValues = item.buildUpdateValues({
        userId: 999,
        tokenHash: 'evil-hash',
        ipAddress: '198.51.100.5',
        expiresAt: new Date('invalid')
      })

      expect('userId' in updateValues).toBe(false)
      expect('tokenHash' in updateValues).toBe(false)
      expect(updateValues.ipAddress).toBe('198.51.100.5')
      expect(updateValues.expiresAt).toBeUndefined()

      const draft = new CmsSessionItem(undefined, databaseInstance)
      expect(() => draft.buildCreateValues({
        userId: 10,
        tokenHash: 'a'.repeat(64),
        expiresAt: new Date('invalid')
      })).toThrow()
    })
  })

  describe('Security, instance isolation, and SSR isomorphism', () => {
    it('isolates snapshots between instances and runs without browser globals', async () => {
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)

      const itemA = new CmsSessionItem(makeSession({ id: 1, userId: 10 }), databaseInstance)
      const itemB = new CmsSessionItem(makeSession({ id: 2, userId: 20 }), databaseInstance)

      itemA.setData({ ipAddress: '10.0.0.10' })
      expect(itemB.getIpAddress()).toBe('127.0.0.1')
      expect(itemA.getId()).toBe(1)
      expect(itemB.getId()).toBe(2)
    })
  })
})
