import { asc, desc, type SQL } from 'drizzle-orm'
import { pgTable, serial, text } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbListOrderAbstract } from '../CmsDbListOrderAbstract'
import type { CmsDbInstance } from '../../CmsDbInstance'
import type { CmsSystemStatus } from '../../../types/cmsDbTypes'

const orderTestTable = pgTable('test_order_items', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull()
})

class TestOrderList extends CmsDbListOrderAbstract<typeof orderTestTable> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(databaseInstance?: CmsDbInstance) {
    super(orderTestTable, databaseInstance)
  }
}

describe('CmsDbListOrderAbstract', () => {
  it('manages chainable orderBy expressions, filters undefined entries, protects internal state, and isolates instances', () => {
    const first = new TestOrderList()
    const second = new TestOrderList()
    const byNameDesc = desc(orderTestTable.name)
    const byIdAsc = asc(orderTestTable.id)
    const frozenInput = Object.freeze([byNameDesc, undefined])

    expect(first.getOrderBy()).toBeUndefined()
    expectTypeOf(first.getOrderBy()).toEqualTypeOf<readonly SQL[] | undefined>()
    expect(first.setOrderBy(frozenInput)).toBe(first)
    expect(first.addOrderBy(undefined)).toBe(first)
    expect(first.addOrderBy(byIdAsc)).toBe(first)
    expect(frozenInput).toHaveLength(2)

    const resolved = first.getOrderBy()
    expect(resolved).toEqual([byNameDesc, byIdAsc])
    expect(second.getOrderBy()).toBeUndefined()

    // Mutating returned array does not mutate internal state
    ;(resolved as SQL[]).push(byNameDesc)
    expect(first.getOrderBy()).toEqual([byNameDesc, byIdAsc])

    // Single expression & reset behavior
    expect(first.setOrderBy(byIdAsc).getOrderBy()).toEqual([byIdAsc])
    expect(first.setOrderBy([undefined]).getOrderBy()).toBeUndefined()
    expect(first.setOrderBy(undefined).getOrderBy()).toBeUndefined()

    first.setOrderBy([byNameDesc, byIdAsc]).setPage(2, 10)
    expect(first.reset()).toBe(first)
    expect(first.getOrderBy()).toBeUndefined()
    expect(first.getLimit()).toBe(20)
    expect(first.getOffset()).toBe(0)
  })
})
