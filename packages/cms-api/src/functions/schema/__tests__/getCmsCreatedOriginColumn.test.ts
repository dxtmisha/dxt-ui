import { getTableConfig, pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { createdOrigins } from '../../../media/schema/createdOrigins'
import { getCmsCreatedOriginColumn } from '../getCmsCreatedOriginColumn'

describe('getCmsCreatedOriginColumn', () => {
  it('creates a nullable "created_origin" column referencing created_origins.code with cascade update and set null delete', () => {
    const tableA = pgTable('test_origin_a', { ...getCmsCreatedOriginColumn() })
    const tableB = pgTable('test_origin_b', { ...getCmsCreatedOriginColumn() })
    const config = getTableConfig(tableA)

    expect(tableA.createdOrigin.name).toBe('created_origin')
    expect(tableA.createdOrigin.dataType).toBe('string')
    expect(tableA.createdOrigin.notNull).toBe(false)
    expect(tableA.createdOrigin).not.toBe(tableB.createdOrigin)

    expect(config.foreignKeys).toHaveLength(1)
    const fk = config.foreignKeys[0]!
    expect(fk.onUpdate).toBe('cascade')
    expect(fk.onDelete).toBe('set null')
    expect(fk.reference().foreignTable).toBe(createdOrigins)
    expect(fk.reference().foreignColumns).toEqual([createdOrigins.code])

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{ createdOrigin: string | null }>()
  })
})
