import { desc, eq } from 'drizzle-orm'
import { PgDialect, type PgColumn, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { describe, expect, it } from 'vitest'

import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbListSearchAbstract } from '../CmsDbListSearchAbstract'
import { CmsSystemStatus } from '../../../types/cmsDbTypes'

const searchListTable = pgTable('test_search_list_items', {
  id: serial('id').primaryKey(),
  code: text('code').notNull(),
  name: text('name').notNull(),
  systemStatus: text('system_status').$type<CmsSystemStatus>().notNull().default(CmsSystemStatus.active),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

class TestSearchList extends CmsDbListSearchAbstract<typeof searchListTable> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor() {
    super(searchListTable)
  }

  exposeSearchColumns(): readonly PgColumn[] {
    return this.getSearchColumns()
  }

  exposeSearchCondition() {
    return this.getSearchCondition()
  }

  protected override getSearchColumns(): readonly PgColumn[] {
    return [searchListTable.name, searchListTable.code]
  }
}

class TestDefaultColumnsSearchList extends CmsDbListSearchAbstract<typeof searchListTable> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  constructor() {
    super(searchListTable)
  }

  exposeSearchColumns(): readonly PgColumn[] {
    return this.getSearchColumns()
  }

  exposeSearchCondition() {
    return this.getSearchCondition()
  }
}

describe('CmsDbListSearchAbstract', () => {
  const dialect = new PgDialect()

  describe('Standard functional requirements (Text search & WHERE composition)', () => {
    it('defaults to undefined search and empty base search columns', () => {
      const list = new TestSearchList()
      const defaultList = new TestDefaultColumnsSearchList()

      expect(list.getSearch()).toBeUndefined()
      expect(list.exposeSearchColumns()).toEqual([searchListTable.name, searchListTable.code])
      expect(list.exposeSearchCondition()).toBeUndefined()
      expect(list.getWhereCondition()).toBeUndefined()

      expect(defaultList.exposeSearchColumns()).toEqual([])
      defaultList.setSearch('admin')
      expect(defaultList.getSearch()).toBe('admin')
      expect(defaultList.exposeSearchCondition()).toBeUndefined()
      expect(defaultList.getWhereCondition()).toBeUndefined()
    })

    it('trims search terms, escapes LIKE wildcards, and builds OR ILIKE conditions', () => {
      const list = new TestSearchList()

      expect(list.setSearch('  100%_admin\\user  ')).toBe(list)
      expect(list.getSearch()).toBe('100%_admin\\user')

      const searchCondition = list.exposeSearchCondition()
      expect(searchCondition).toBeDefined()
      if (!searchCondition) {
        throw new Error('Expected search SQL condition')
      }

      const compiled = dialect.sqlToQuery(searchCondition)
      expect(compiled.sql).toContain('ilike')
      expect(compiled.sql).toContain(' or ')
      expect(compiled.params).toEqual(['%100\\%\\_admin\\\\user%', '%100\\%\\_admin\\\\user%'])
    })

    it('composes search condition independently with explicit whereConditions', () => {
      const baseCondition = eq(searchListTable.code, 'users')
      const list = new TestSearchList()
        .setWhereCondition(baseCondition)
        .setSearch('operator')

      const combined = list.getWhereCondition()
      expect(combined).toBeDefined()
      expect(combined).not.toBe(baseCondition)

      list.setWhereCondition(undefined)
      expect(list.getSearch()).toBe('operator')
      expect(list.getWhereCondition()).toBeDefined()

      list.setWhereCondition(baseCondition).setSearch(undefined)
      expect(list.getWhereCondition()).toBe(baseCondition)
    })
  })

  describe('Validation, boundary values, reset, and instance isolation', () => {
    it('clears search on empty, whitespace-only, undefined, or non-string values', () => {
      const list = new TestSearchList()

      const invalidValues: unknown[] = ['', '   ', '\t\n', undefined, null, 123, {}]
      for (const invalidValue of invalidValues) {
        list.setSearch('admin')
        list.setSearch(invalidValue as string | undefined)
        expect(list.getSearch()).toBeUndefined()
        expect(list.exposeSearchCondition()).toBeUndefined()
        expect(list.getWhereCondition()).toBeUndefined()
      }
    })

    it('reset() clears search alongside inherited query state', () => {
      const list = new TestSearchList()
        .setSelect({ id: searchListTable.id })
        .setLimit(5)
        .setOffset(15)
        .setOrderBy([desc(searchListTable.name)])
        .setWhereCondition(eq(searchListTable.code, 'admin'))
        .setSearch('admin')

      expect(list.reset()).toBe(list)
      expect(list.getSearch()).toBeUndefined()
      expect(list.getWhereCondition()).toBeUndefined()
      expect(list.getSelect()).toBeUndefined()
      expect(list.getLimit()).toBe(20)
      expect(list.getOffset()).toBe(0)
      expect(list.getOrderBy()).toBeUndefined()
    })

    it('isolates search state across independent instances', () => {
      const first = new TestSearchList()
      const second = new TestSearchList()

      first.setSearch('alpha')
      expect(first.getSearch()).toBe('alpha')
      expect(second.getSearch()).toBeUndefined()
      expect(second.getWhereCondition()).toBeUndefined()
    })
  })
})
