import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { CookieStorage, ErrorCenter } from '@dxtmisha/functional-basic'

import { CmsAuth } from '../../../../classes/auth/CmsAuth'
import { CmsAuthToken } from '../../../../classes/auth/CmsAuthToken'
import { CmsDbInstance } from '../../../../classes/CmsDbInstance'
import { CmsDbQuery } from '../../../../classes/CmsDbQuery'
import { CmsUserItem } from '../../../../classes/tables/CmsUserItem'
import { registerCmsErrorCauses } from '../../../registerCmsErrorCauses'
import { apiCmsAuthSessionList } from '../apiCmsAuthSessionList'
import type { CmsApiResponse } from '../../../../types/cmsApiTypes'
import type { CmsSessionPublicItem } from '../../../../types/cmsAuthTypes'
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

function makeSession(id: number): CmsSession {
  const now = new Date('2026-12-06T10:00:00.000Z')
  return {
    id,
    userId: 10,
    tokenHash: 'a'.repeat(64),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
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

describe('apiCmsAuthSessionList', () => {
  let databaseInstance: CmsDbInstance
  let incomingCookieHeader: string

  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-06T10:00:00.000Z'))
    ErrorCenter.setIsConsole(false)
    registerCmsErrorCauses()
    CmsAuth.reset()
    CookieStorage.reset()
    incomingCookieHeader = ''

    CookieStorage.init(
      undefined,
      () => incomingCookieHeader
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

  it('returns active sessions for the authenticated user flagging the current session', async () => {
    const rawToken = CmsAuthToken.generate()
    incomingCookieHeader = `cms_session=${rawToken}`

    const userRecord = makeUser()
    vi.spyOn(CmsDbQuery, 'findOne')
      .mockResolvedValueOnce(makeSession(55))
      .mockResolvedValueOnce(userRecord)
    vi.spyOn(CmsUserItem.prototype, 'toJSON').mockResolvedValue({
      ...userRecord,
      roles: []
    } as never)
    vi.spyOn(CmsDbQuery, 'find').mockResolvedValueOnce([
      makeSession(55),
      makeSession(56)
    ])

    const response = await apiCmsAuthSessionList(undefined, databaseInstance)

    expectTypeOf(response).toEqualTypeOf<CmsApiResponse<CmsSessionPublicItem[]>>()
    expect(response.status).toBe('success')

    if (response.status === 'success') {
      expect(response.data).toHaveLength(2)
      expect(response.data[0]?.id).toBe(55)
      expect(response.data[0]?.isCurrent).toBe(true)
      expect(response.data[1]?.id).toBe(56)
      expect(response.data[1]?.isCurrent).toBe(false)
      expect(Object.hasOwn(response.data[0]!, 'tokenHash')).toBe(false)
    }
  })

  it('returns unauthorized envelope when caller has no active session', async () => {
    const findSpy = vi.spyOn(CmsDbQuery, 'find')
    const response = await apiCmsAuthSessionList(undefined, databaseInstance)

    expect(response).toMatchObject({ status: 'error', code: 'unauthorized' })
    expect(findSpy).not.toHaveBeenCalled()
  })
})
