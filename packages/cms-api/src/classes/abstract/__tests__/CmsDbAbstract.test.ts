import { pgTable, serial, text } from 'drizzle-orm/pg-core'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_VERIFICATION_ERROR_GROUP } from '../../../media/errors/cmsVerificationErrorCauseList'
import { permissions } from '../../../media/schema/permissions'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbAbstract } from '../CmsDbAbstract'
import type { CmsIdTable } from '../../../types/cmsDbTypes'

const minimalTable = pgTable('minimal_cms_entities', {
  id: serial('id').primaryKey(),
  systemStatus: text('system_status').notNull()
})

class TestCmsDb<TTable extends CmsIdTable = typeof permissions> extends CmsDbAbstract<TTable> {
  protected readonly errorGroup: string

  constructor(
    table: TTable,
    databaseInstance?: CmsDbInstance,
    errorGroup: string = CMS_VERIFICATION_ERROR_GROUP
  ) {
    super(table, databaseInstance)
    this.errorGroup = errorGroup
  }

  checkColumn(name: string): boolean {
    return this.hasColumn(name)
  }

  getTable(): TTable {
    return this.getBaseTable()
  }

  getColumns(): TTable['_']['columns'] {
    return this.getTableColumns()
  }

  getDatabaseInstance(): CmsDbInstance {
    return this.databaseInstance
  }

  rethrowError(code: string, error: unknown): never {
    return this.handleError(code, error)
  }
}

describe('CmsDbAbstract', () => {
  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('binds table schema and custom CmsDbInstance via constructor', () => {
      const dbInstance = new CmsDbInstance()
      const entity = new TestCmsDb(permissions, dbInstance)

      expect(entity.getTable()).toBe(permissions)
      expect(entity.getDatabaseInstance()).toBe(dbInstance)
      expect(Object.keys(entity.getColumns())).toContain('id')
      expect(Object.keys(entity.getColumns())).toContain('code')
      expectTypeOf(entity.getTable()).toEqualTypeOf<typeof permissions>()
      expectTypeOf(entity.checkColumn('id')).toEqualTypeOf<boolean>()
    })

    it('falls back to default useCmsDb().cmsDbInstance when databaseInstance is omitted', () => {
      const entity = new TestCmsDb(permissions)

      expect(entity.getDatabaseInstance()).toBe(useCmsDb().cmsDbInstance)
    })

    it('isolates databaseInstance references across separate instances', () => {
      const firstDbInstance = new CmsDbInstance()
      const secondDbInstance = new CmsDbInstance()
      const firstEntity = new TestCmsDb(permissions, firstDbInstance)
      const secondEntity = new TestCmsDb(permissions, secondDbInstance)

      expect(firstEntity.getDatabaseInstance()).toBe(firstDbInstance)
      expect(secondEntity.getDatabaseInstance()).toBe(secondDbInstance)
      expect(firstEntity.getDatabaseInstance()).not.toBe(secondEntity.getDatabaseInstance())
    })

    it('detects defined columns on the bound table via hasColumn', () => {
      const fullEntity = new TestCmsDb(permissions, new CmsDbInstance())
      const minimalEntity = new TestCmsDb(minimalTable, new CmsDbInstance())

      expect(fullEntity.checkColumn('id')).toBe(true)
      expect(fullEntity.checkColumn('systemStatus')).toBe(true)
      expect(fullEntity.checkColumn('code')).toBe(true)
      expect(fullEntity.checkColumn('createdAt')).toBe(true)
      expect(fullEntity.checkColumn('updatedAt')).toBe(true)
      expect(fullEntity.checkColumn('createdOrigin')).toBe(true)

      expect(minimalEntity.checkColumn('id')).toBe(true)
      expect(minimalEntity.checkColumn('systemStatus')).toBe(true)
      expect(minimalEntity.checkColumn('createdAt')).toBe(false)
      expect(minimalEntity.checkColumn('updatedAt')).toBe(false)
      expect(minimalEntity.checkColumn('code')).toBe(false)
    })
  })

  describe('Boundary values, Drizzle internals, and prototype integrity', () => {
    it('returns false for non-column Drizzle table methods and metadata properties', () => {
      const entity = new TestCmsDb(permissions, new CmsDbInstance())

      expect(entity.checkColumn('enableRLS')).toBe(false)
      expect(entity.checkColumn('getSQL')).toBe(false)
      expect(entity.checkColumn('$inferSelect')).toBe(false)
      expect(entity.checkColumn('$inferInsert')).toBe(false)
    })

    it('returns false for empty, whitespace-only, unknown, and case-mismatched column names', () => {
      const entity = new TestCmsDb(permissions, new CmsDbInstance())

      expect(entity.checkColumn('')).toBe(false)
      expect(entity.checkColumn('   ')).toBe(false)
      expect(entity.checkColumn('ID')).toBe(false)
      expect(entity.checkColumn('system_status')).toBe(false)
      expect(entity.checkColumn('nonExistentColumn')).toBe(false)
    })

    it('safely returns false for Object.prototype and prototype-pollution keys', () => {
      const entity = new TestCmsDb(permissions, new CmsDbInstance())

      expect(entity.checkColumn('__proto__')).toBe(false)
      expect(entity.checkColumn('constructor')).toBe(false)
      expect(entity.checkColumn('prototype')).toBe(false)
      expect(entity.checkColumn('toString')).toBe(false)
      expect(entity.checkColumn('valueOf')).toBe(false)
      expect(entity.checkColumn('hasOwnProperty')).toBe(false)
    })
  })

  describe('Error handling via ErrorCenterThrow', () => {
    it('wraps raw Error instances and non-Error values through ErrorCenter using errorGroup', () => {
      ErrorCenter.setIsConsole(false)
      registerCmsErrorCauses()
      const capturedErrors: Array<{ group?: string, code: string }> = []
      ErrorCenter.addCallback((cause) => {
        capturedErrors.push({
          group: cause.group,
          code: cause.code
        })
      })

      const entity = new TestCmsDb(permissions, new CmsDbInstance())
      const rawError = new Error('raw failure')

      let thrownFromError: unknown
      try {
        entity.rethrowError('invalidId', rawError)
      } catch (error) {
        thrownFromError = error
      }

      expect(thrownFromError).toBeInstanceOf(ErrorCenterError)
      expect((thrownFromError as ErrorCenterError).cause).toBe(rawError)

      expect(() => entity.rethrowError('invalidId', 'string failure')).toThrow('Valid positive integer record ID is required.')
      expect(() => entity.rethrowError('invalidId', null)).toThrow(ErrorCenterError)
      expect(() => entity.rethrowError('invalidId', undefined)).toThrow(ErrorCenterError)

      expect(capturedErrors).toEqual([
        { group: CMS_VERIFICATION_ERROR_GROUP, code: 'invalidId' },
        { group: CMS_VERIFICATION_ERROR_GROUP, code: 'invalidId' },
        { group: CMS_VERIFICATION_ERROR_GROUP, code: 'invalidId' },
        { group: CMS_VERIFICATION_ERROR_GROUP, code: 'invalidId' }
      ])
    })

    it('rethrows existing ErrorCenterError without double-wrapping or duplicate reporting', () => {
      ErrorCenter.setIsConsole(false)
      registerCmsErrorCauses()
      const callback = vi.fn()
      ErrorCenter.addCallback(callback)

      const originalError = new ErrorCenterError({
        group: CMS_VERIFICATION_ERROR_GROUP,
        code: 'invalidCode',
        message: 'Existing domain error'
      })

      const entity = new TestCmsDb(permissions, new CmsDbInstance())

      expect(() => entity.rethrowError('invalidId', originalError)).toThrow(originalError)
      expect(callback).not.toHaveBeenCalled()
    })

    it('isolates custom errorGroup values across different subclass instances', () => {
      ErrorCenter.setIsConsole(false)
      const capturedGroups: Array<string | undefined> = []
      ErrorCenter.addCallback((cause) => {
        capturedGroups.push(cause.group)
      })

      const firstEntity = new TestCmsDb(permissions, new CmsDbInstance(), 'cms-custom-a')
      const secondEntity = new TestCmsDb(permissions, new CmsDbInstance(), 'cms-custom-b')

      expect(() => firstEntity.rethrowError('create', new Error('a'))).toThrow(ErrorCenterError)
      expect(() => secondEntity.rethrowError('update', new Error('b'))).toThrow(ErrorCenterError)

      expect(capturedGroups).toEqual(['cms-custom-a', 'cms-custom-b'])
    })
  })
})
