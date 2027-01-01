import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { getCmsIdColumn } from '../getCmsIdColumn'

describe('getCmsIdColumn', () => {
  it('creates a serial primary key "id" column with fresh instances per call', () => {
    const tableA = pgTable('test_id_a', { ...getCmsIdColumn() })
    const tableB = pgTable('test_id_b', { ...getCmsIdColumn() })

    expect(tableA.id.name).toBe('id')
    expect(tableA.id.dataType).toBe('number int32')
    expect(tableA.id.primary).toBe(true)
    expect(tableA.id.notNull).toBe(true)
    expect(tableA.id.hasDefault).toBe(true)
    expect(tableA.id).not.toBe(tableB.id)

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{ id: number }>()
    expectTypeOf<typeof tableA.$inferInsert>().toEqualTypeOf<{ id?: number | undefined }>()
  })
})
