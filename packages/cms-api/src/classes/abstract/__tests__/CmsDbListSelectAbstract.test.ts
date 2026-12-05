import { pgTable, serial, text } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbListSelectAbstract } from '../CmsDbListSelectAbstract'
import type { CmsDbInstance } from '../../CmsDbInstance'
import type { CmsSystemStatus } from '../../../types/cmsDbTypes'

const selectTestTable = pgTable('test_select_items', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull()
})

class TestSelectList extends CmsDbListSelectAbstract<typeof selectTestTable> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(databaseInstance?: CmsDbInstance) {
    super(selectTestTable, databaseInstance)
  }
}

describe('CmsDbListSelectAbstract', () => {
  it('defaults select to undefined, supports chainable setSelect(), resets on undefined, and isolates instances', () => {
    const first = new TestSelectList()
    const second = new TestSelectList()
    const fields = { id: selectTestTable.id, name: selectTestTable.name }

    expect(first.getSelect()).toBeUndefined()
    expect(first.setSelect(fields)).toBe(first)
    expectTypeOf(first.setSelect(fields)).toEqualTypeOf<TestSelectList>()
    expect(first.getSelect()).toBe(fields)
    expect(second.getSelect()).toBeUndefined()

    expect(first.setSelect(undefined).getSelect()).toBeUndefined()

    first.setSelect(fields)
    expect(first.reset()).toBe(first)
    expect(first.getSelect()).toBeUndefined()
  })
})
