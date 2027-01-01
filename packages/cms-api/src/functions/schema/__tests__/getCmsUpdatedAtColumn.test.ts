import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { getCmsUpdatedAtColumn } from '../getCmsUpdatedAtColumn'

describe('getCmsUpdatedAtColumn', () => {
  it('creates a non-null defaultNow timestamp "updated_at" column with fresh instances per call', () => {
    const tableA = pgTable('test_updated_at_a', { ...getCmsUpdatedAtColumn() })
    const tableB = pgTable('test_updated_at_b', { ...getCmsUpdatedAtColumn() })

    expect(tableA.updatedAt.name).toBe('updated_at')
    expect(tableA.updatedAt.dataType).toBe('object date')
    expect(tableA.updatedAt.notNull).toBe(true)
    expect(tableA.updatedAt.hasDefault).toBe(true)
    expect(tableA.updatedAt).not.toBe(tableB.updatedAt)

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{ updatedAt: Date }>()
    expectTypeOf<typeof tableA.$inferInsert>().toEqualTypeOf<{ updatedAt?: Date | undefined }>()
  })
})
