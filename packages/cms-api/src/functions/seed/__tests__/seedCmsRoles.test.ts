import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { CMS_DEFAULT_ROLES } from '../../../media/defaults/cmsDefaultRoles'
import { rolePermissions } from '../../../media/schema/rolePermissions'
import { roles } from '../../../media/schema/roles'
import { seedCmsRoles } from '../seedCmsRoles'
import {
  type CmsDbExecutor,
  type CmsRole,
  type CmsRoleSeed,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

interface MockSeedChain {
  from: ReturnType<typeof vi.fn>
  where: ReturnType<typeof vi.fn>
  values: ReturnType<typeof vi.fn>
  onConflictDoNothing: ReturnType<typeof vi.fn>
  then: (onFulfilled: (value: unknown) => unknown, onRejected?: (reason: unknown) => unknown) => Promise<unknown>
}

function makeQueryChain(resolveValue: () => unknown): MockSeedChain {
  const chain: MockSeedChain = {
    from: vi.fn(() => chain),
    where: vi.fn(() => chain),
    values: vi.fn(() => chain),
    onConflictDoNothing: vi.fn(() => chain),
    then: (onFulfilled, onRejected) => Promise.resolve(resolveValue()).then(onFulfilled, onRejected)
  }

  return chain
}

describe('seedCmsRoles', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('accepts CmsDbExecutor and returns Promise<CmsRole[]>', () => {
    expectTypeOf<Parameters<typeof seedCmsRoles>>().toEqualTypeOf<[
      database: CmsDbExecutor,
      customRoles?: readonly CmsRoleSeed[]
    ]>()
    expectTypeOf<ReturnType<typeof seedCmsRoles>>().toEqualTypeOf<Promise<CmsRole[]>>()
  })

  it('seeds default roles without leaking permissions property and links matching permission records idempotently', async () => {
    const persistedRoles: CmsRole[] = CMS_DEFAULT_ROLES.map((item, index) => ({
      id: index + 1,
      code: item.code,
      name: item.name,
      description: item.description ?? null,
      createdOrigin: item.createdOrigin ?? 'system',
      systemStatus: CmsSystemStatus.active,
      createdAt: new Date('2026-11-18T00:00:00.000Z'),
      updatedAt: new Date('2026-11-18T00:00:00.000Z')
    }))
    const insertValues: unknown[] = []
    const onConflictTargets: unknown[] = []
    let selectCall = 0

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
      select: vi.fn(() => makeQueryChain(() => (
        selectCall++ === 0
          ? persistedRoles
          : [
              { id: 100, code: 'admin:super' },
              { id: 101, code: 'admin:all' },
              { id: 102, code: 'admin:access' }
            ]
      )))
    } as unknown as CmsDbExecutor

    const result = await seedCmsRoles(db)

    expect(result).toEqual(persistedRoles)
    expect(onConflictTargets[0]).toEqual({ target: roles.code })
    expect(insertValues[0]).toEqual(
      CMS_DEFAULT_ROLES.map(item => ({
        code: item.code,
        name: item.name,
        description: item.description,
        createdOrigin: item.createdOrigin
      }))
    )
    expect(onConflictTargets[1]).toEqual({
      target: [rolePermissions.roleId, rolePermissions.permissionId]
    })
    expect(insertValues[1] as Array<{ roleId: number, permissionId: number }>).toContainEqual({
      roleId: 1,
      permissionId: 100
    })
  })
})
