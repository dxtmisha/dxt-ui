import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { permissions } from '../../../media/schema/permissions'
import { rolePermissions } from '../../../media/schema/rolePermissions'
import { roles } from '../../../media/schema/roles'
import { userRoles } from '../../../media/schema/userRoles'
import { seedCmsRelationByCode } from '../seedCmsRelationByCode'
import { seedCmsRoles } from '../seedCmsRoles'
import {
  CmsSystemStatus,
  type CmsDb,
  type CmsDbExecutor,
  type CmsRole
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

describe('seedCmsRelationByCode', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Linking & executor compatibility)', () => {
    it('accepts CmsDbExecutor (DB instance or transaction) and returns Promise<void>', () => {
      expectTypeOf<Parameters<typeof seedCmsRelationByCode>[0]>().toEqualTypeOf<CmsDbExecutor>()
      expectTypeOf<ReturnType<typeof seedCmsRelationByCode>>().toEqualTypeOf<Promise<void>>()
    })

    it('links userRoles idempotently with composite conflict targets and skips missing target codes', async () => {
      const insertPayloads: unknown[] = []
      const onConflictTargets: unknown[] = []
      const selectFieldsArgs: unknown[] = []

      const db = {
        select: vi.fn((fields?: unknown) => {
          selectFieldsArgs.push(fields)
          return makeQueryChain(() => [
            { id: 10, code: 'admin' },
            { id: 11, code: 'editor' }
          ])
        }),
        insert: vi.fn(() => {
          const chain = makeQueryChain(() => undefined)
          chain.values = vi.fn((rows: unknown) => {
            insertPayloads.push(rows)
            return chain
          })
          chain.onConflictDoNothing = vi.fn((conflict: unknown) => {
            onConflictTargets.push(conflict)
            return chain
          })
          return chain
        })
      } as unknown as CmsDbExecutor

      await seedCmsRelationByCode(db, {
        relationTable: userRoles,
        sourceColumn: userRoles.userId,
        targetColumn: userRoles.roleId,
        targetTable: roles,
        links: [
          { sourceId: 5, targetCodes: ['admin', 'missing', 'editor'] },
          { sourceId: 6, targetCodes: ['admin'] }
        ]
      })

      expect(selectFieldsArgs[0]).toEqual({ id: roles.id, code: roles.code })
      expect(insertPayloads[0]).toEqual([
        { userId: 5, roleId: 10 },
        { userId: 5, roleId: 11 },
        { userId: 6, roleId: 10 }
      ])
      expect(onConflictTargets[0]).toEqual({
        target: [userRoles.userId, userRoles.roleId]
      })
    })

    it('delegates role-permission linking from seedCmsRoles cleanly', async () => {
      const persistedRoles: CmsRole[] = [{
        id: 2,
        code: 'admin',
        name: 'Administrator',
        description: null,
        createdOrigin: 'system',
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-11-18T00:00:00.000Z'),
        updatedAt: new Date('2026-11-18T00:00:00.000Z')
      }]
      const insertValues: unknown[] = []
      let selectCall = 0

      const db = {
        insert: vi.fn(() => {
          const chain = makeQueryChain(() => undefined)
          chain.values = vi.fn((rows: unknown) => {
            insertValues.push(rows)
            return chain
          })
          return chain
        }),
        select: vi.fn(() => makeQueryChain(() => (
          selectCall++ === 0
            ? persistedRoles
            : [{ id: 100, code: 'admin:all' }]
        )))
      } as unknown as CmsDb

      const result = await seedCmsRoles(db)

      expectTypeOf(result).toEqualTypeOf<CmsRole[]>()
      expect(result).toEqual(persistedRoles)
      expect(insertValues[1]).toEqual([
        { roleId: 2, permissionId: 100 }
      ])
    })
  })

  describe('Empty, mismatched columns & missing targets (Edge cases)', () => {
    it('skips querying and inserting when links, targetCodes, resolved target rows, or column keys are empty/mismatched', async () => {
      const db = {
        select: vi.fn(() => makeQueryChain(() => [])),
        insert: vi.fn(() => makeQueryChain(() => undefined))
      } as unknown as CmsDbExecutor

      expect(await seedCmsRelationByCode(db, {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        links: []
      })).toBeUndefined()

      await seedCmsRelationByCode(db, {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        links: [{ sourceId: 1, targetCodes: [] }]
      })

      // Mismatched sourceColumn on junction table skips DB operations cleanly
      await seedCmsRelationByCode(db, {
        relationTable: rolePermissions,
        sourceColumn: userRoles.userId,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        links: [{ sourceId: 1, targetCodes: ['users:read'] }]
      })

      // Mismatched targetColumn on junction table skips DB operations cleanly
      await seedCmsRelationByCode(db, {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        targetColumn: userRoles.userId,
        targetTable: permissions,
        links: [{ sourceId: 1, targetCodes: ['users:read'] }]
      })

      expect((db as unknown as { select: ReturnType<typeof vi.fn> }).select).not.toHaveBeenCalled()

      // Non-matching target codes in DB skip insert cleanly
      await seedCmsRelationByCode(db, {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        links: [{ sourceId: 1, targetCodes: ['missing:code'] }]
      })
      expect((db as unknown as { select: ReturnType<typeof vi.fn> }).select).toHaveBeenCalledTimes(1)
      expect((db as unknown as { insert: ReturnType<typeof vi.fn> }).insert).not.toHaveBeenCalled()
    })
  })

  describe('Deduplication & immutability', () => {
    it('deduplicates repeated codes within and across link entries without mutating readonly caller arrays', async () => {
      const insertPayloads: unknown[] = []
      const links = [
        { sourceId: 1, targetCodes: ['users:read', 'users:read', 'users:write'] as const },
        { sourceId: 1, targetCodes: ['users:read'] as const },
        { sourceId: 2, targetCodes: ['users:read'] as const }
      ] as const

      const db = {
        select: vi.fn(() => makeQueryChain(() => [
          { id: 10, code: 'users:read' },
          { id: 20, code: 'users:write' }
        ])),
        insert: vi.fn(() => {
          const chain = makeQueryChain(() => undefined)
          chain.values = vi.fn((rows: unknown) => {
            insertPayloads.push(rows)
            return chain
          })
          return chain
        })
      } as unknown as CmsDbExecutor

      await seedCmsRelationByCode(db, {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        links
      })

      expect(insertPayloads[0]).toEqual([
        { roleId: 1, permissionId: 10 },
        { roleId: 1, permissionId: 20 },
        { roleId: 2, permissionId: 10 }
      ])
      expect(links[0].targetCodes).toEqual(['users:read', 'users:read', 'users:write'])
    })
  })
})
