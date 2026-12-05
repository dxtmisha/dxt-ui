import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { getCmsNameColumn } from '../getCmsNameColumn'

describe('getCmsNameColumn', () => {
  it('creates a non-null text "name" column with fresh instances per call', () => {
    const tableA = pgTable('test_name_a', { ...getCmsNameColumn() })
    const tableB = pgTable('test_name_b', { ...getCmsNameColumn() })

    expect(tableA.name.name).toBe('name')
    expect(tableA.name.dataType).toBe('string')
    expect(tableA.name.notNull).toBe(true)
    expect(tableA.name).not.toBe(tableB.name)

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{ name: string }>()
  })
})
