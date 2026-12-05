import { pgTable, serial, text } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbListLimitAbstract } from '../CmsDbListLimitAbstract'
import type { CmsDbInstance } from '../../CmsDbInstance'
import type { CmsSystemStatus } from '../../../types/cmsDbTypes'

const limitTestTable = pgTable('test_limit_items', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull()
})

class TestLimitList extends CmsDbListLimitAbstract<typeof limitTestTable> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(databaseInstance?: CmsDbInstance) {
    super(limitTestTable, databaseInstance)
  }
}

describe('CmsDbListLimitAbstract', () => {
  it('initializes default pagination, clamps/normalizes boundary limits and offsets, and chains setters', () => {
    const first = new TestLimitList()
    const second = new TestLimitList()

    expect(first.getLimit()).toBe(20)
    expect(first.getOffset()).toBe(0)

    expectTypeOf(first.setLimit(10)).toEqualTypeOf<TestLimitList>()
    expect(first.setLimit(50).setOffset(15)).toBe(first)
    expect(first.getLimit()).toBe(50)
    expect(first.getOffset()).toBe(15)
    expect(second.getLimit()).toBe(20)
    expect(second.getOffset()).toBe(0)

    // Clamping and edge inputs
    expect(first.setLimit(0).getLimit()).toBe(1)
    expect(first.setLimit(-5).getLimit()).toBe(1)
    expect(first.setLimit(500).getLimit()).toBe(200)
    expect(first.setLimit(Number.NaN).getLimit()).toBe(20)
    expect(first.setLimit(undefined).getLimit()).toBe(20)

    expect(first.setOffset(-1).getOffset()).toBe(0)
    expect(first.setOffset(Number.POSITIVE_INFINITY).getOffset()).toBe(0)
    expect(first.setOffset(9.8).getOffset()).toBe(9)
    expect(first.setOffset(undefined).getOffset()).toBe(0)
  })

  it('calculates getPage(), applies setPage() with optional limit, and resets state via reset()', () => {
    const list = new TestLimitList()

    expect(list.getPage()).toBe(1)

    expect(list.setPage(3, 10)).toBe(list)
    expect(list.getLimit()).toBe(10)
    expect(list.getOffset()).toBe(20)
    expect(list.getPage()).toBe(3)

    // Clamps non-positive / fractional / invalid pages to page 1 (offset 0)
    expect(list.setPage(0).getOffset()).toBe(0)
    expect(list.getPage()).toBe(1)
    expect(list.setPage(-4, 25).getOffset()).toBe(0)
    expect(list.getLimit()).toBe(25)
    expect(list.setPage(2.9).getOffset()).toBe(25)
    expect(list.getPage()).toBe(2)

    expect(list.nextPage()).toBe(list)
    expect(list.getPage()).toBe(3)
    expect(list.getOffset()).toBe(50)

    expect(list.nextPage(2).getPage()).toBe(5)
    expect(list.getOffset()).toBe(100)

    expect(list.prevPage()).toBe(list)
    expect(list.getPage()).toBe(4)
    expect(list.getOffset()).toBe(75)

    expect(list.prevPage(10).getPage()).toBe(1)
    expect(list.getOffset()).toBe(0)
    expect(list.prevPage().getPage()).toBe(1)

    // Invalid step values default to 1 page
    expect(list.nextPage(0).getPage()).toBe(2)
    expect(list.nextPage(-3).getPage()).toBe(3)
    expect(list.prevPage(Number.NaN).getPage()).toBe(2)

    expect(list.reset()).toBe(list)
    expect(list.getLimit()).toBe(20)
    expect(list.getOffset()).toBe(0)
    expect(list.getPage()).toBe(1)
  })
})
