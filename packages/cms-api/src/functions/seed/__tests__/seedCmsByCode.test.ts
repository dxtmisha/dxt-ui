import { inArray } from 'drizzle-orm'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { createdOrigins } from '../../../media/schema/createdOrigins'
import { permissions } from '../../../media/schema/permissions'
import { seedCmsByCode } from '../seedCmsByCode'
import {
  type CmsCreatedOrigin,
  type CmsDbExecutor,
  type CmsNewPermission,
  type CmsPermission,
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

describe('seedCmsByCode', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Upsert, type inference & executor compatibility)', () => {
    it('accepts CmsDbExecutor (DB instance or transaction) and infers table row types', async () => {
      const persistedOrigins: CmsCreatedOrigin[] = [{
        id: 1,
        code: 'system',
        name: 'System',
        description: null,
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-11-18T00:00:00.000Z'),
        updatedAt: new Date('2026-11-18T00:00:00.000Z')
      }]
      const onConflictTargets: unknown[] = []
      const insertValues: unknown[] = []

      const db = {
        insert: vi.fn(() => {
          const chain = makeQueryChain(() => undefined)
          chain.values = vi.fn((rows: unknown) => {
            insertValues.push(rows)
            return chain
          })
          chain.onConflictDoNothing = vi.fn((arg: unknown) => {
            onConflictTargets.push(arg)
            return chain
          })
          return chain
        }),
        select: vi.fn(() => makeQueryChain(() => persistedOrigins))
      } as unknown as CmsDbExecutor

      const items = [{ code: 'system', name: 'System' }] as const
      const result = await seedCmsByCode(db, createdOrigins, items)

      expectTypeOf(result).toEqualTypeOf<CmsCreatedOrigin[]>()
      expect(result).toEqual(persistedOrigins)
      expect(insertValues[0]).toEqual([{ code: 'system', name: 'System' }])
      expect(onConflictTargets[0]).toEqual({ target: createdOrigins.code })
    })

    it('supports permissions table and returns CmsPermission[]', async () => {
      const persistedPermissions: CmsPermission[] = [{
        id: 10,
        code: 'users:read',
        name: 'Read Users',
        description: null,
        createdOrigin: 'system',
        systemStatus: CmsSystemStatus.active,
        createdAt: new Date('2026-11-18T00:00:00.000Z'),
        updatedAt: new Date('2026-11-18T00:00:00.000Z')
      }]
      const db = {
        insert: vi.fn(() => makeQueryChain(() => undefined)),
        select: vi.fn(() => makeQueryChain(() => persistedPermissions))
      } as unknown as CmsDbExecutor

      const items: readonly CmsNewPermission[] = [
        { code: 'users:read', name: 'Read Users', createdOrigin: 'system' }
      ]
      const result = await seedCmsByCode(db, permissions, items)

      expectTypeOf(result).toEqualTypeOf<CmsPermission[]>()
      expect(result).toEqual(persistedPermissions)
    })
  })

  describe('Empty lists, deduplication & caller immutability', () => {
    it('returns an empty array without querying DB when items list is empty', async () => {
      const db = {
        insert: vi.fn(),
        select: vi.fn()
      } as unknown as CmsDbExecutor

      expect(await seedCmsByCode(db, createdOrigins, [])).toEqual([])
      expect((db as unknown as { insert: ReturnType<typeof vi.fn> }).insert).not.toHaveBeenCalled()
      expect((db as unknown as { select: ReturnType<typeof vi.fn> }).select).not.toHaveBeenCalled()
    })

    it('deduplicates codes for the follow-up SELECT query without mutating readonly caller arrays', async () => {
      const whereArgs: unknown[] = []
      const items = Object.freeze([
        { code: 'system', name: 'System' },
        { code: 'system', name: 'System Duplicate' },
        { code: 'admin', name: 'Admin' }
      ])

      const db = {
        insert: vi.fn(() => makeQueryChain(() => undefined)),
        select: vi.fn(() => {
          const chain = makeQueryChain(() => [])
          chain.where = vi.fn((expr: { queryChunks?: unknown[] }) => {
            whereArgs.push(expr)
            return chain
          })
          return chain
        })
      } as unknown as CmsDbExecutor

      await seedCmsByCode(db, createdOrigins, items)

      expect(whereArgs[0]).toEqual(inArray(createdOrigins.code, ['system', 'admin']))
      expect(items).toHaveLength(3)
    })
  })
})
