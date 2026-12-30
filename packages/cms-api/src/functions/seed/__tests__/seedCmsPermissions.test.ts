import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { CMS_DEFAULT_PERMISSIONS } from '../../../media/defaults/cmsDefaultPermissions'
import { permissions } from '../../../media/schema/permissions'
import { seedCmsPermissions } from '../seedCmsPermissions'
import {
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

describe('seedCmsPermissions', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('accepts CmsDbExecutor and returns Promise<CmsPermission[]>', () => {
    expectTypeOf<Parameters<typeof seedCmsPermissions>>().toEqualTypeOf<[
      database: CmsDbExecutor,
      customPermissions?: readonly CmsNewPermission[]
    ]>()
    expectTypeOf<ReturnType<typeof seedCmsPermissions>>().toEqualTypeOf<Promise<CmsPermission[]>>()
  })

  it('seeds default permissions idempotently using onConflictDoNothing on permissions.code', async () => {
    const persistedPermissions: CmsPermission[] = CMS_DEFAULT_PERMISSIONS.map((item, index) => ({
      id: index + 10,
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
      select: vi.fn(() => makeQueryChain(() => persistedPermissions))
    } as unknown as CmsDbExecutor

    const result = await seedCmsPermissions(db)

    expect(result).toEqual(persistedPermissions)
    expect(insertValues[0]).toEqual([...CMS_DEFAULT_PERMISSIONS])
    expect(onConflictTargets[0]).toEqual({ target: permissions.code })
  })
})
