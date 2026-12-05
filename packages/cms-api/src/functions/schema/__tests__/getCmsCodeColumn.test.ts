import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { getCmsCodeColumn } from '../getCmsCodeColumn'

describe('getCmsCodeColumn', () => {
  it('creates a non-null unique text "code" column mapped into Drizzle tables with fresh instances per call', () => {
    const tableA = pgTable('test_code_a', { ...getCmsCodeColumn() })
    const tableB = pgTable('test_code_b', { ...getCmsCodeColumn() })

    expect(tableA.code.name).toBe('code')
    expect(tableA.code.dataType).toBe('string')
    expect(tableA.code.notNull).toBe(true)
    expect(tableA.code.isUnique).toBe(true)
    expect(tableA.code).not.toBe(tableB.code)

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{ code: string }>()
    expectTypeOf<typeof tableA.$inferInsert>().toEqualTypeOf<{ code: string }>()
  })
})
