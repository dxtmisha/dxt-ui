import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { getCmsBasicInfoColumns } from '../getCmsBasicInfoColumns'

describe('getCmsBasicInfoColumns', () => {
  it('combines name (notNull) and description (nullable) columns with fresh instances per call', () => {
    const tableA = pgTable('test_basic_info_a', { ...getCmsBasicInfoColumns() })
    const tableB = pgTable('test_basic_info_b', { ...getCmsBasicInfoColumns() })

    expect(tableA.name.name).toBe('name')
    expect(tableA.name.notNull).toBe(true)
    expect(tableA.description.name).toBe('description')
    expect(tableA.description.notNull).toBe(false)
    expect(tableA.name).not.toBe(tableB.name)
    expect(tableA.description).not.toBe(tableB.description)

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{
      name: string
      description: string | null
    }>()
  })
})
