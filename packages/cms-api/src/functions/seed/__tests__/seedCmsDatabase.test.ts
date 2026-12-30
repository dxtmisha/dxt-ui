import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { seedCmsDatabase } from '../seedCmsDatabase'
import type {
  CmsDbExecutor,
  CmsSeedOptions,
  CmsSeedResult
} from '../../../types/cmsDbTypes'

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

describe('seedCmsDatabase', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('accepts CmsDbExecutor and returns Promise<CmsSeedResult>', () => {
    expectTypeOf<Parameters<typeof seedCmsDatabase>>().toEqualTypeOf<[
      database: CmsDbExecutor,
      options?: CmsSeedOptions
    ]>()
    expectTypeOf<ReturnType<typeof seedCmsDatabase>>().toEqualTypeOf<Promise<CmsSeedResult>>()
  })

  it('seeds createdOrigins, permissions, roles, and adminUser in strict dependency order', async () => {
    const callOrder: string[] = []
    const selectResults = [
      [{ id: 1, code: 'system' }],
      [{ id: 1, code: 'admin:access' }],
      [{ id: 1, code: 'admin' }],
      [{ id: 1, code: 'admin:access' }],
      [{ id: 10, email: 'admin@example.com' }],
      [{ id: 2, code: 'super_admin' }]
    ]

    const db = {
      insert: vi.fn((table: unknown) => {
        callOrder.push(`insert:${String((table as Record<symbol, unknown>)[Symbol.for('drizzle:Name')] ?? 'unknown')}`)
        return createSeedChain(() => undefined)
      }),
      select: vi.fn(() => createSeedChain(() => selectResults.shift() ?? []))
    } as unknown as CmsDbExecutor

    const result = await seedCmsDatabase(db)

    expect(callOrder).toEqual([
      'insert:created_origins',
      'insert:permissions',
      'insert:roles',
      'insert:role_permissions',
      'insert:users',
      'insert:user_roles'
    ])
    expect(result.createdOrigins).toHaveLength(1)
    expect(result.permissions).toHaveLength(1)
    expect(result.roles).toHaveLength(1)
    expect(result.adminUser?.id).toBe(10)
  })

  it('returns undefined adminUser cleanly when the persisted user row is absent', async () => {
    const db = {
      insert: vi.fn(() => createSeedChain(() => undefined)),
      select: vi.fn(() => createSeedChain(() => []))
    } as unknown as CmsDbExecutor

    const result = await seedCmsDatabase(db)

    expect(result).toEqual({
      createdOrigins: [],
      permissions: [],
      roles: [],
      adminUser: undefined
    })
  })
})
