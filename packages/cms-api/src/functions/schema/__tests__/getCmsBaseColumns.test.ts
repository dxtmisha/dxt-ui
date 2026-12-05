import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { CmsSystemStatus } from '../../../types/cmsDbTypes'
import { getCmsBaseColumns } from '../getCmsBaseColumns'

describe('getCmsBaseColumns', () => {
  it('combines id, systemStatus, createdAt, and updatedAt base columns with fresh instances per call', () => {
    const tableA = pgTable('test_base_a', { ...getCmsBaseColumns() })
    const tableB = pgTable('test_base_b', { ...getCmsBaseColumns() })

    expect(tableA.id.primary).toBe(true)
    expect(tableA.systemStatus.name).toBe('system_status')
    expect(tableA.systemStatus.default).toBe(CmsSystemStatus.active)
    expect(tableA.createdAt.name).toBe('created_at')
    expect(tableA.updatedAt.name).toBe('updated_at')
    expect(tableA.id).not.toBe(tableB.id)
    expect(tableA.systemStatus).not.toBe(tableB.systemStatus)

    expectTypeOf<typeof tableA.$inferSelect>().toEqualTypeOf<{
      id: number
      systemStatus: CmsSystemStatus
      createdAt: Date
      updatedAt: Date
    }>()
  })
})
