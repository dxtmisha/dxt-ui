import { desc, eq, type SQL } from 'drizzle-orm'
import { pgTable, serial, text } from 'drizzle-orm/pg-core'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbListWhereAbstract } from '../CmsDbListWhereAbstract'
import type { CmsDbInstance } from '../../CmsDbInstance'
import type { CmsSystemStatus } from '../../../types/cmsDbTypes'

const whereTestTable = pgTable('test_where_items', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull()
})

class TestWhereList extends CmsDbListWhereAbstract<typeof whereTestTable> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor(databaseInstance?: CmsDbInstance) {
    super(whereTestTable, databaseInstance)
  }

  exposeCombineWhereConditions(baseCondition?: SQL, nextCondition?: SQL): SQL | undefined {
    return this.combineWhereConditions(baseCondition, nextCondition)
  }
}

describe('CmsDbListWhereAbstract', () => {
  it('composes SQL WHERE conditions, ignores undefined entries, resets cleanly, and isolates instances', () => {
    const first = new TestWhereList()
    const second = new TestWhereList()
    const condOne = eq(whereTestTable.id, 1)
    const condTwo = eq(whereTestTable.name, 'Alpha')
    const frozenInput = Object.freeze([condOne, undefined])

    expect(first.getWhereCondition()).toBeUndefined()
    expectTypeOf(first.getWhereCondition()).toEqualTypeOf<SQL | undefined>()

    expect(first.setWhereCondition(frozenInput)).toBe(first)
    expect(frozenInput).toHaveLength(2)
    expect(first.getWhereCondition()).toBe(condOne)
    expect(second.getWhereCondition()).toBeUndefined()

    expect(first.addWhereCondition(undefined)).toBe(first)
    expect(first.getWhereCondition()).toBe(condOne)

    expect(first.addWhereCondition(condTwo)).toBe(first)
    expect(first.getWhereCondition()).toBeDefined()
    expect(first.getWhereCondition()).not.toBe(condOne)

    expect(first.setWhereCondition([undefined]).getWhereCondition()).toBeUndefined()
    expect(first.setWhereCondition(condTwo).getWhereCondition()).toBe(condTwo)
    expect(first.setWhereCondition(undefined).getWhereCondition()).toBeUndefined()

    first
      .setWhereCondition([condOne, condTwo])
      .setOrderBy([desc(whereTestTable.id)])
      .setPage(3, 15)
    expect(first.reset()).toBe(first)
    expect(first.getWhereCondition()).toBeUndefined()
    expect(first.getOrderBy()).toBeUndefined()
    expect(first.getLimit()).toBe(20)
    expect(first.getOffset()).toBe(0)

    // Protected combineWhereConditions() merges only defined predicates cleanly
    expect(first.exposeCombineWhereConditions(undefined, undefined)).toBeUndefined()
    expect(first.exposeCombineWhereConditions(condOne, undefined)).toBe(condOne)
    expect(first.exposeCombineWhereConditions(undefined, condTwo)).toBe(condTwo)
    const combined = first.exposeCombineWhereConditions(condOne, condTwo)
    expect(combined).toBeDefined()
    expect(combined).not.toBe(condOne)
    expect(combined).not.toBe(condTwo)
  })
})
