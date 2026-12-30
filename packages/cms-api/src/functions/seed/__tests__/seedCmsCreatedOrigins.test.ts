import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { CMS_DEFAULT_CREATED_ORIGINS } from '../../../media/defaults/cmsDefaultCreatedOrigins'
import { createdOrigins } from '../../../media/schema/createdOrigins'
import { seedCmsCreatedOrigins } from '../seedCmsCreatedOrigins'
import {
  type CmsCreatedOrigin,
  type CmsDbExecutor,
  type CmsNewCreatedOrigin,
  CmsSystemStatus
} from '../../../types/cmsDbTypes'

interface MockSeedChain {
  from: ReturnType<typeof vi.fn>
  where: ReturnType<typeof vi.fn>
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

describe('seedCmsCreatedOrigins', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('accepts CmsDbExecutor and returns Promise<CmsCreatedOrigin[]>', () => {
    expectTypeOf<Parameters<typeof seedCmsCreatedOrigins>>().toEqualTypeOf<[
      database: CmsDbExecutor,
      customOrigins?: readonly CmsNewCreatedOrigin[]
    ]>()
    expectTypeOf<ReturnType<typeof seedCmsCreatedOrigins>>().toEqualTypeOf<Promise<CmsCreatedOrigin[]>>()
  })

  it('seeds default created origins idempotently using onConflictDoNothing on createdOrigins.code', async () => {
    const persisted: CmsCreatedOrigin[] = CMS_DEFAULT_CREATED_ORIGINS.map((item, index) => ({
      id: index + 1,
      code: item.code,
      name: item.name,
      description: item.description ?? null,
      systemStatus: CmsSystemStatus.active,
      createdAt: new Date('2026-11-18T00:00:00.000Z'),
      updatedAt: new Date('2026-11-18T00:00:00.000Z')
    }))

    const insertValuesCalls: unknown[] = []
    const onConflictTargets: unknown[] = []
    const db = {
      insert: vi.fn(() => {
        const chain = createSeedChain(() => undefined)
        chain.values = vi.fn((arg: unknown) => {
          insertValuesCalls.push(arg)
          return chain
        })
        chain.onConflictDoNothing = vi.fn((arg: unknown) => {
          onConflictTargets.push(arg)
          return chain
        })
        return chain
      }),
      select: vi.fn(() => createSeedChain(() => persisted))
    } as unknown as CmsDbExecutor

    const result = await seedCmsCreatedOrigins(db)

    expect(result).toEqual(persisted)
    expect(insertValuesCalls[0]).toEqual([...CMS_DEFAULT_CREATED_ORIGINS])
    expect(onConflictTargets[0]).toEqual({ target: createdOrigins.code })
  })
})
