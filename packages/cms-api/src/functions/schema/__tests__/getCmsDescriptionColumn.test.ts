import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { getCmsDescriptionColumn } from '../getCmsDescriptionColumn'

describe('getCmsDescriptionColumn', () => {
  it('creates a nullable text "description" column with fresh instances per call', () => {
    const tableA = pgTable('test_desc_a', { ...getCmsDescriptionColumn() })
    const tableB = pgTable('test_desc_b', { ...getCmsDescriptionColumn() })

    expect(tableA.description.name).toBe('description')
    expect(tableA.description.dataType).toBe('string')
    expect(tableA.description.notNull).toBe(false)
    expect(tableA.description).not.toBe(tableB.description)

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{ description: string | null }>()
  })
})
