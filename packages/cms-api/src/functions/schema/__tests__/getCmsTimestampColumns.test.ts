import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { getCmsTimestampColumns } from '../getCmsTimestampColumns'

describe('getCmsTimestampColumns', () => {
  it('combines created_at and updated_at timestamp columns with defaults and fresh instances per call', () => {
    const tableA = pgTable('test_timestamps_a', { ...getCmsTimestampColumns() })
    const tableB = pgTable('test_timestamps_b', { ...getCmsTimestampColumns() })

    expect(tableA.createdAt.name).toBe('created_at')
    expect(tableA.createdAt.notNull).toBe(true)
    expect(tableA.createdAt.hasDefault).toBe(true)
    expect(tableA.updatedAt.name).toBe('updated_at')
    expect(tableA.updatedAt.notNull).toBe(true)
    expect(tableA.updatedAt.hasDefault).toBe(true)
    expect(tableA.createdAt).not.toBe(tableB.createdAt)
    expect(tableA.updatedAt).not.toBe(tableB.updatedAt)

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{
      createdAt: Date
      updatedAt: Date
    }>()
  })
})
