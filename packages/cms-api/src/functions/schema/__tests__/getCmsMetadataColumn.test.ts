import { pgTable } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { getCmsMetadataColumn } from '../getCmsMetadataColumn'

interface CustomMetadata extends Record<string, unknown> {
  locale: string
  theme?: 'light' | 'dark'
}

describe('getCmsMetadataColumn', () => {
  it('creates a non-null jsonb "metadata" column with empty object default and preserves generic typing', () => {
    const tableDefault = pgTable('test_meta_default', { ...getCmsMetadataColumn() })
    const tableTyped = pgTable('test_meta_typed', { ...getCmsMetadataColumn<CustomMetadata>() })

    expect(tableDefault.metadata.name).toBe('metadata')
    expect(tableDefault.metadata.dataType).toBe('object json')
    expect(tableDefault.metadata.notNull).toBe(true)
    expect(tableDefault.metadata.hasDefault).toBe(true)
    expect(tableDefault.metadata.default).toEqual({})
    expect(tableDefault.metadata).not.toBe(tableTyped.metadata)

    expectTypeOf<typeof tableDefault.$inferSelect>().toEqualTypeOf<{ metadata: Record<string, unknown> }>()
    expectTypeOf<typeof tableTyped.$inferSelect>().toEqualTypeOf<{ metadata: CustomMetadata }>()
  })
})
