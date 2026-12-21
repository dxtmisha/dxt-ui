import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { CookieStorage, ErrorCenter } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsAuthToken } from '../../../../classes/auth/CmsAuthToken'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsSessionItem } from '../../../../classes/tables/CmsSessionItem'
import { CmsSessionManager } from '../../../../classes/tables/CmsSessionManager'
import { CmsUserItem } from '../../../../classes/tables/CmsUserItem'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsAuthLogoutAll, type ApiCmsAuthLogoutAllData } from '../apiCmsAuthLogoutAll'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import {
  type CmsDb,
  type CmsSession,
  CmsSystemStatus,
  type CmsUser
} from '../../../../types/cmsDbTypes'
import { CmsUserStatus } from '../../../../types/cmsUserTypes'

function makeUser(): CmsUser {
  const now = new Date('2026-12-06T10:00:00.000Z')
  return {
    id: 10,
    username: 'admin',
    email: 'admin@example.com',
    phone: null,
    firstName: 'Admin',
    lastName: null,
    middleName: null,
    avatar: null,
    bio: null,
    passwordHash: null,
    status: CmsUserStatus.active,
    emailVerifiedAt: now,
    phoneVerifiedAt: null,
    twoFactorEnabled: false,
    lastLoginAt: now,
    metadata: {},
    createdOrigin: null,
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now
  }
}

function makeSession(): CmsSession {
  const now = new Date('2026-12-06T10:00:00.000Z')
  return {
    id: 55,
    userId: 10,
    tokenHash: 'a'.repeat(64),
    expiresAt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
    lastUsedAt: now,
    revokedAt: null,
    ipAddress: '127.0.0.1',
    userAgent: 'Vitest',
    metadata: {},
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now
  }
}

describe('apiCmsAuthLogoutAll', () => {
  let databaseInstance: CmsDbInstance
  let incomingCookieHeader: string
  let writtenCookies: Array<{ key: string, cookie: string }>

  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-06T10:00:00.000Z'))
    ErrorCenter.setIsConsole(false)
    registerCmsErrorCauses()
    CmsAuth.reset()
    CookieStorage.reset()
    incomingCookieHeader = ''
    writtenCookies = []

    CookieStorage.init(
      undefined,
      () => incomingCookieHeader,
      (key, _value, cookie) => {
        writtenCookies.push({ key, cookie })
      }
    )

    databaseInstance = new CmsDbInstance('postgres://test')
    vi.spyOn(databaseInstance, 'get').mockReturnValue({} as CmsDb)
  })

  afterEach(() => {
    vi.useRealTimers()
    CmsAuth.reset()
    CookieStorage.reset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('revokes all sessions except current when keepCurrent is true and skips touch()', async () => {
    const rawToken = CmsAuthToken.generate()
    incomingCookieHeader = `cms_session=${rawToken}`

    const userRecord = makeUser()
    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession())
      .mockResolvedValueOnce(userRecord)
    vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
      ...userRecord,
      roles: []
    } as never)
    const touchSpy = vi.spyOn(CmsSessionItem.prototype, 'touch')
    const revokeByUserSpy = vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValueOnce(3)

    const response = await apiCmsAuthLogoutAll({ keepCurrent: true }, databaseInstance)

    expectTypeOf(response).toEqualTypeOf<CmsApiResponse<ApiCmsAuthLogoutAllData>>()
    expect(response).toEqual({
      status: 'success',
      data: { revokedCount: 3 }
    })
    expect(touchSpy).not.toHaveBeenCalled()
    expect(revokeByUserSpy).toHaveBeenCalledWith(10, 55)
    expect(writtenCookies).toHaveLength(0)
  })

  it('revokes all sessions including current and clears cookie when keepCurrent is omitted or false', async () => {
    const rawToken = CmsAuthToken.generate()
    incomingCookieHeader = `cms_session=${rawToken}`

    const userRecord = makeUser()
    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession())
      .mockResolvedValueOnce(userRecord)
    vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
      ...userRecord,
      roles: []
    } as never)
    const revokeByUserSpy = vi.spyOn(CmsSessionManager.prototype, 'revokeByUserId').mockResolvedValueOnce(4)

    const response = await apiCmsAuthLogoutAll({ keepCurrent: false }, databaseInstance)

    expect(response).toEqual({
      status: 'success',
      data: { revokedCount: 4 }
    })
    expect(revokeByUserSpy).toHaveBeenCalledWith(10, undefined)
    expect(writtenCookies).toHaveLength(1)
    expect(writtenCookies[0]?.cookie).toContain('Max-Age=-1')
  })

  it('returns unauthorized envelope when caller is not authenticated', async () => {
    const response = await apiCmsAuthLogoutAll(undefined, databaseInstance)
    expect(response).toMatchObject({ status: 'error', code: 'unauthorized' })
  })
})
