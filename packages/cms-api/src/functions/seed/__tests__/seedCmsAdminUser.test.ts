import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { CMS_DEFAULT_ADMIN_USER } from '../../../media/defaults/cmsDefaultAdminUser'
import { roles } from '../../../media/schema/roles'
import { userRoles } from '../../../media/schema/userRoles'
import { users } from '../../../media/schema/users'
import { seedCmsAdminUser } from '../seedCmsAdminUser'
import {
  CmsSystemStatus,
  type CmsAdminUserSeed,
  type CmsDbExecutor
} from '../../../types/cmsDbTypes'
import {
  CmsUserStatus,
  type CmsUserPublic
} from '../../../types/cmsUserTypes'

interface MockSeedChain {
  from: ReturnType<typeof vi.fn>
  where: ReturnType<typeof vi.fn>
  limit: ReturnType<typeof vi.fn>
  values: ReturnType<typeof vi.fn>
  onConflictDoNothing: ReturnType<typeof vi.fn>
  then: (onFulfilled: (value: unknown) => unknown, onRejected?: (reason: unknown) => unknown) => Promise<unknown>
}

function makeQueryChain(resolveValue: () => unknown): MockSeedChain {
  const chain: MockSeedChain = {
    from: vi.fn(() => chain),
    where: vi.fn(() => chain),
    limit: vi.fn(() => chain),
    values: vi.fn(() => chain),
    onConflictDoNothing: vi.fn(() => chain),
    then: (onFulfilled, onRejected) => Promise.resolve(resolveValue()).then(onFulfilled, onRejected)
  }

  return chain
}

function makePublicUser(overrides: Partial<CmsUserPublic> = {}): CmsUserPublic {
  return {
    id: 1,
    systemStatus: CmsSystemStatus.active,
    createdAt: new Date('2026-12-05T00:00:00.000Z'),
    updatedAt: new Date('2026-12-05T00:00:00.000Z'),
    username: 'admin',
    email: 'admin@example.com',
    phone: null,
    firstName: 'Administrator',
    lastName: null,
    middleName: null,
    avatar: null,
    bio: null,
    status: CmsUserStatus.active,
    emailVerifiedAt: null,
    phoneVerifiedAt: null,
    twoFactorEnabled: false,
    lastLoginAt: null,
    metadata: {},
    createdOrigin: 'system',
    ...overrides
  }
}

describe('seedCmsAdminUser', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Defaults, executor compatibility & role linking)', () => {
    it('accepts CmsDbExecutor and returns Promise<CmsUserPublic | undefined>', () => {
      expectTypeOf<Parameters<typeof seedCmsAdminUser>>().toEqualTypeOf<[
        database: CmsDbExecutor,
        customAdminUser?: CmsAdminUserSeed | false
      ]>()
      expectTypeOf<ReturnType<typeof seedCmsAdminUser>>().toEqualTypeOf<Promise<CmsUserPublic | undefined>>()
    })

    it('seeds the default administrator idempotently without passwordHash in selection and links super_admin role', async () => {
      const insertValues: unknown[] = []
      const onConflictTargets: unknown[] = []
      const selectArgs: unknown[] = []
      let selectCall = 0
      const publicAdmin = makePublicUser()
      const { roles: defaultRoles, ...expectedUserPayload } = CMS_DEFAULT_ADMIN_USER

      const db = {
        insert: vi.fn(() => {
          const chain = makeQueryChain(() => undefined)
          chain.values = vi.fn((rows: unknown) => {
            insertValues.push(rows)
            return chain
          })
          chain.onConflictDoNothing = vi.fn((conflict: unknown) => {
            onConflictTargets.push(conflict)
            return chain
          })
          return chain
        }),
        select: vi.fn((fields?: unknown) => {
          selectArgs.push(fields)
          return makeQueryChain(() => (
            selectCall++ === 0
              ? [publicAdmin]
              : [{ id: 10, code: 'super_admin' }]
          ))
        })
      } as unknown as CmsDbExecutor

      const result = await seedCmsAdminUser(db)

      expect(result).toEqual(publicAdmin)
      expect(selectArgs[0] && 'passwordHash' in (selectArgs[0] as Record<string, unknown>)).toBe(false)
      expect(insertValues[0]).toEqual(expectedUserPayload)
      expect(onConflictTargets[0]).toEqual({ target: users.email })
      expect(selectArgs[1]).toEqual({ id: roles.id, code: roles.code })
      expect(insertValues[1]).toEqual(
        defaultRoles.map(() => ({ userId: 1, roleId: 10 }))
      )
      expect(onConflictTargets[1]).toEqual({ target: [userRoles.userId, userRoles.roleId] })
    })
  })

  describe('Boundary values & fallback paths', () => {
    it('returns undefined and skips userRoles linking cleanly when persisted user is not found', async () => {
      const db = {
        insert: vi.fn(() => makeQueryChain(() => undefined)),
        select: vi.fn(() => makeQueryChain(() => []))
      } as unknown as CmsDbExecutor

      expect(await seedCmsAdminUser(db)).toBeUndefined()
      expect((db as unknown as { insert: ReturnType<typeof vi.fn> }).insert).toHaveBeenCalledTimes(1)
      expect((db as unknown as { select: ReturnType<typeof vi.fn> }).select).toHaveBeenCalledTimes(1)
    })
  })
})
