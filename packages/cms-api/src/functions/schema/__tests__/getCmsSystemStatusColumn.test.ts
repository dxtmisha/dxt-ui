import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { CmsSystemStatus } from '../../../types/cmsDbTypes'
import { getCmsSystemStatusColumn } from '../getCmsSystemStatusColumn'

describe('getCmsSystemStatusColumn', () => {
  it('creates a non-null "system_status" column defaulting to CmsSystemStatus.active with fresh instances per call', () => {
    const tableA = pgTable('test_status_a', { ...getCmsSystemStatusColumn() })
    const tableB = pgTable('test_status_b', { ...getCmsSystemStatusColumn() })

    expect(tableA.systemStatus.name).toBe('system_status')
    expect(tableA.systemStatus.dataType).toBe('string')
    expect(tableA.systemStatus.notNull).toBe(true)
    expect(tableA.systemStatus.hasDefault).toBe(true)
    expect(tableA.systemStatus.default).toBe(CmsSystemStatus.active)
    expect(tableA.systemStatus).not.toBe(tableB.systemStatus)

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{ systemStatus: CmsSystemStatus }>()
  })
})
