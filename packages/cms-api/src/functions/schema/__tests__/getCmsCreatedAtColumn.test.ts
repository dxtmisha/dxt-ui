import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { getCmsCreatedAtColumn } from '../getCmsCreatedAtColumn'

describe('getCmsCreatedAtColumn', () => {
  it('creates a non-null defaultNow timestamp "created_at" column with fresh instances per call', () => {
    const tableA = pgTable('test_created_at_a', { ...getCmsCreatedAtColumn() })
    const tableB = pgTable('test_created_at_b', { ...getCmsCreatedAtColumn() })

    expect(tableA.createdAt.name).toBe('created_at')
    expect(tableA.createdAt.dataType).toBe('object date')
    expect(tableA.createdAt.notNull).toBe(true)
    expect(tableA.createdAt.hasDefault).toBe(true)
    expect(tableA.createdAt).not.toBe(tableB.createdAt)

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{ createdAt: Date }>()
    expectTypeOf<typeof tableA.$inferInsert>().toEqualTypeOf<{ createdAt?: Date | undefined }>()
  })
})
