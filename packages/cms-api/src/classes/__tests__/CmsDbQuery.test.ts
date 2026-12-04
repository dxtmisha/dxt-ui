import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { asc, desc, eq } from 'drizzle-orm'
import { boolean, integer, pgTable, serial, text } from 'drizzle-orm/pg-core'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../functions/registerCmsErrorCauses'
import { CMS_DB_ERROR_GROUP } from '../../media/errors/cmsDbErrorCauseList'
import { CMS_PERMISSION_ERROR_GROUP } from '../../media/errors/cmsPermissionErrorCauseList'
import { cmsSchema } from '../../media/schema/cmsSchema'
import { permissions } from '../../media/schema/permissions'
import { rolePermissions } from '../../media/schema/rolePermissions'
import type { CmsDbExecutor, CmsPermission } from '../../types/cmsDbTypes'

const { drizzleMock, postgresMock } = vi.hoisted(() => ({
  drizzleMock: vi.fn(),
  postgresMock: vi.fn()
}))

vi.mock('postgres', () => ({
  default: postgresMock
}))

vi.mock('drizzle-orm/postgres-js', () => ({
  drizzle: drizzleMock
}))

import { CmsDbQuery } from '../CmsDbQuery'

const testTable = pgTable('test_cms_db_query', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  sortOrder: integer('sort_order').notNull().default(0),
  isEnabled: boolean('is_enabled').notNull().default(true),
  systemStatus: text('system_status').$type<'active' | 'blocked' | 'deleted'>().notNull().default('active')
})

interface TestRecord {
  id: number
  name: string
  description: string | null
  sortOrder: number
  isEnabled: boolean
  systemStatus: 'active' | 'blocked' | 'deleted'
}

describe('CmsDbQuery', () => {
  let capturedErrors: Array<{ group?: string, code: string }>

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    capturedErrors = []
    ErrorCenter.addCallback((cause) => {
      capturedErrors.push({
        group: cause.group,
        code: cause.code
      })
    })
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('execute', () => {
    it('returns callback result for async callbacks, PromiseLike thenables, and falsy values', async () => {
      const result = await CmsDbQuery.execute(async () => ({ id: 1, name: 'OK' }))

      expect(result).toEqual({ id: 1, name: 'OK' })
      expectTypeOf(result).toEqualTypeOf<{ id: number, name: string }>()

      const thenable: PromiseLike<number> = {
        then: onfulfilled => Promise.resolve(0).then(onfulfilled)
      }
      const thenableResult = await CmsDbQuery.execute(() => thenable)

      expect(thenableResult).toBe(0)
      expectTypeOf(thenableResult).toEqualTypeOf<number>()

      expect(await CmsDbQuery.execute(async () => false)).toBe(false)
      expect(await CmsDbQuery.execute(async () => '')).toBe('')
      expect(await CmsDbQuery.execute(async () => null)).toBeNull()
      expect(await CmsDbQuery.execute(async () => undefined)).toBeUndefined()
      expect(capturedErrors).toEqual([])
    })

    it('wraps raw errors and non-Error rejections through ErrorCenterThrow with original cause', async () => {
      const dbError = new Error('connection timeout')

      let thrownError: unknown
      try {
        await CmsDbQuery.execute(async () => {
          throw dbError
        })
      } catch (error) {
        thrownError = error
      }

      expect(thrownError).toBeInstanceOf(ErrorCenterError)
      expect((thrownError as ErrorCenterError).cause).toBe(dbError)
      expect(capturedErrors).toEqual([
        { group: CMS_DB_ERROR_GROUP, code: 'query' }
      ])

      await expect(
        CmsDbQuery.execute(
          async () => {
            throw new Error('custom failure')
          },
          'read',
          CMS_PERMISSION_ERROR_GROUP
        )
      ).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors[1]).toEqual({
        group: CMS_PERMISSION_ERROR_GROUP,
        code: 'read'
      })

      let stringCauseError: unknown
      try {
        await CmsDbQuery.execute(async () => Promise.reject('raw string error'))
      } catch (error) {
        stringCauseError = error
      }

      expect(stringCauseError).toBeInstanceOf(ErrorCenterError)
      expect((stringCauseError as ErrorCenterError).cause).toBe('raw string error')
      expect(capturedErrors[2]).toEqual({
        group: CMS_DB_ERROR_GROUP,
        code: 'query'
      })
    })

    it('rethrows existing ErrorCenterError without double-wrapping or duplicate reporting', async () => {
      const domainError = new ErrorCenterError({
        group: CMS_PERMISSION_ERROR_GROUP,
        code: 'update',
        message: 'Already reported'
      })

      await expect(
        CmsDbQuery.execute(
          async () => {
            throw domainError
          },
          'update',
          CMS_PERMISSION_ERROR_GROUP
        )
      ).rejects.toBe(domainError)
      expect(capturedErrors).toEqual([])
    })
  })

  describe('create', () => {
    it('creates a postgres client and wraps it with Drizzle cmsSchema', () => {
      const mockClient = { end: vi.fn() }
      const mockDb = { query: {} }
      postgresMock.mockReturnValue(mockClient)
      drizzleMock.mockReturnValue(mockDb)

      const uri = 'postgres://user:pass@localhost:5432/cms_test'
      const db = CmsDbQuery.create(uri)

      expect(postgresMock).toHaveBeenCalledWith(uri)
      expect(drizzleMock).toHaveBeenCalledWith(mockClient, { schema: cmsSchema })
      expect(db).toBe(mockDb)
    })

    it('routes synchronous client and drizzle initialization errors through ErrorCenterThrow', () => {
      const initError = new Error('invalid connection URI')
      postgresMock.mockImplementationOnce(() => {
        throw initError
      })

      let caughtClientError: unknown
      try {
        CmsDbQuery.create('invalid-uri')
      } catch (error) {
        caughtClientError = error
      }

      expect(caughtClientError).toBeInstanceOf(ErrorCenterError)
      expect((caughtClientError as ErrorCenterError).cause).toBe(initError)

      const drizzleError = new Error('drizzle init failed')
      postgresMock.mockReturnValueOnce({ end: vi.fn() })
      drizzleMock.mockImplementationOnce(() => {
        throw drizzleError
      })

      let caughtDrizzleError: unknown
      try {
        CmsDbQuery.create('postgres://user:pass@localhost:5432/cms_test')
      } catch (error) {
        caughtDrizzleError = error
      }

      expect(caughtDrizzleError).toBeInstanceOf(ErrorCenterError)
      expect((caughtDrizzleError as ErrorCenterError).cause).toBe(drizzleError)
      expect(capturedErrors).toEqual([
        { group: CMS_DB_ERROR_GROUP, code: 'connection' },
        { group: CMS_DB_ERROR_GROUP, code: 'connection' }
      ])
    })

    it('rethrows existing ErrorCenterError in create without duplicate reporting', () => {
      const domainError = new ErrorCenterError({
        group: CMS_DB_ERROR_GROUP,
        code: 'connection',
        message: 'Existing connection error'
      })
      postgresMock.mockImplementationOnce(() => {
        throw domainError
      })

      expect(() => CmsDbQuery.create('postgres://localhost:5432/cms')).toThrow(domainError)
      expect(capturedErrors).toEqual([])
    })
  })

  describe('has and findOne', () => {
    it('returns false/undefined without querying when whereCondition is undefined', async () => {
      const select = vi.fn()
      const executor = { select } as unknown as CmsDbExecutor

      expect(await CmsDbQuery.has(executor, testTable, undefined)).toBe(false)
      expect(await CmsDbQuery.findOne(executor, testTable, undefined)).toBeUndefined()
      expect(select).not.toHaveBeenCalled()
    })

    it('finds a single record with or without custom select and checks existence via has()', async () => {
      const row = { id: 1, name: 'Admin' }
      const limit = vi.fn()
        .mockResolvedValueOnce([row])
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([{ id: 1 }])
        .mockResolvedValueOnce([])
      const where = vi.fn(() => ({ limit }))
      const from = vi.fn(() => ({ where }))
      const select = vi.fn(() => ({ from }))
      const executor = { select } as unknown as CmsDbExecutor
      const condition = eq(testTable.id, 1)

      const found = await CmsDbQuery.findOne<typeof row>(executor, testTable, condition)
      expect(found).toEqual(row)
      expectTypeOf(found).toEqualTypeOf<typeof row | undefined>()

      expect(await CmsDbQuery.findOne<typeof row>(executor, testTable, condition, { id: testTable.id })).toBeUndefined()
      expect(await CmsDbQuery.has(executor, testTable, condition)).toBe(true)
      expect(await CmsDbQuery.has(executor, testTable, condition)).toBe(false)

      expect(select).toHaveBeenNthCalledWith(1)
      expect(select).toHaveBeenNthCalledWith(2, { id: testTable.id })
      expect(select).toHaveBeenNthCalledWith(3, { id: testTable.id })
      expect(limit).toHaveBeenCalledWith(1)
    })

    it('routes read query failures through ErrorCenterThrow', async () => {
      const dbError = new Error('read failed')
      const limit = vi.fn().mockRejectedValue(dbError)
      const where = vi.fn(() => ({ limit }))
      const from = vi.fn(() => ({ where }))
      const select = vi.fn(() => ({ from }))
      const executor = { select } as unknown as CmsDbExecutor
      const condition = eq(testTable.id, 1)

      await expect(
        CmsDbQuery.findOne(executor, testTable, condition, undefined, CMS_PERMISSION_ERROR_GROUP)
      ).rejects.toThrow(ErrorCenterError)
      await expect(
        CmsDbQuery.has(executor, testTable, condition)
      ).rejects.toThrow(ErrorCenterError)
      await expect(
        CmsDbQuery.has(executor, testTable, condition, CMS_PERMISSION_ERROR_GROUP)
      ).rejects.toThrow(ErrorCenterError)

      expect(capturedErrors).toEqual([
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'read' },
        { group: CMS_DB_ERROR_GROUP, code: 'read' },
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'read' }
      ])
    })
  })

  describe('count', () => {
    it('counts matching records with optional predicate, preserves 0, and defaults to 0 on empty rows', async () => {
      const where = vi.fn()
        .mockResolvedValueOnce([{ count: 5 }])
        .mockResolvedValueOnce([{ count: 0 }])
        .mockResolvedValueOnce([{ count: 3_000_000_000 }])
        .mockResolvedValueOnce([])
      const from = vi.fn(() => ({ where }))
      const select = vi.fn(() => ({ from }))
      const executor = { select } as unknown as CmsDbExecutor
      const condition = eq(testTable.id, 1)

      const total = await CmsDbQuery.count(executor, testTable)
      expect(total).toBe(5)
      expectTypeOf(total).toEqualTypeOf<number>()

      expect(await CmsDbQuery.count(executor, testTable)).toBe(0)
      expect(await CmsDbQuery.count(executor, testTable, condition)).toBe(3_000_000_000)
      expect(await CmsDbQuery.count(executor, testTable, condition)).toBe(0)

      const selectArg = (select.mock.calls[0] as unknown as [{ count: { decoder: { mapFromDriverValue(value: unknown): number } } }])[0]
      expect(selectArg.count.decoder.mapFromDriverValue('3000000000')).toBe(3_000_000_000)
      expect(selectArg.count.decoder.mapFromDriverValue('0')).toBe(0)
    })

    it('routes count query failures through ErrorCenterThrow with default and custom error groups', async () => {
      const dbError = new Error('count failed')
      const where = vi.fn().mockRejectedValue(dbError)
      const from = vi.fn(() => ({ where }))
      const select = vi.fn(() => ({ from }))
      const executor = { select } as unknown as CmsDbExecutor

      await expect(
        CmsDbQuery.count(executor, testTable)
      ).rejects.toThrow(ErrorCenterError)
      await expect(
        CmsDbQuery.count(executor, testTable, undefined, CMS_PERMISSION_ERROR_GROUP)
      ).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_DB_ERROR_GROUP, code: 'count' },
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'count' }
      ])
    })
  })

  describe('find', () => {
    it('queries multiple records with defaults and full pagination/sorting options (including 0 limit/offset)', async () => {
      const rows = [{ id: 1 }, { id: 2 }]
      const offsetMock = vi.fn().mockResolvedValue(rows)
      const limitMock = vi.fn(() => ({ offset: offsetMock }))
      const orderByMock = vi.fn()
        .mockResolvedValueOnce(rows)
        .mockReturnValueOnce({ limit: limitMock })
      const whereMock = vi.fn(() => ({ orderBy: orderByMock }))
      const fromMock = vi.fn(() => ({ where: whereMock }))
      const selectMock = vi.fn(() => ({ from: fromMock }))
      const executor = { select: selectMock } as unknown as CmsDbExecutor

      const defaultRows = await CmsDbQuery.find<{ id: number }>(executor, permissions)
      expect(defaultRows).toEqual(rows)
      expectTypeOf(defaultRows).toEqualTypeOf<Array<{ id: number }>>()

      const customOrder = desc(permissions.code)
      const selectFields = { id: permissions.id }
      const paged = await CmsDbQuery.find<{ id: number }>(
        executor,
        permissions,
        eq(permissions.id, 1),
        {
          select: selectFields,
          orderBy: customOrder,
          limit: 0,
          offset: 0
        }
      )

      expect(paged).toEqual(rows)
      expect(selectMock).toHaveBeenNthCalledWith(2, selectFields)
      expect(orderByMock).toHaveBeenNthCalledWith(2, customOrder)
      expect(limitMock).toHaveBeenCalledWith(0)
      expect(offsetMock).toHaveBeenCalledWith(0)
    })

    it('applies limit-only, offset-only, multi-column orderBy, and empty orderBy fallback independently', async () => {
      const rows = [{ id: 3 }]
      const limitOnlyMock = vi.fn().mockResolvedValue(rows)
      const offsetOnlyMock = vi.fn().mockResolvedValue(rows)
      const orderByMock = vi.fn()
        .mockReturnValueOnce({ limit: limitOnlyMock, offset: offsetOnlyMock })
        .mockReturnValueOnce({ limit: limitOnlyMock, offset: offsetOnlyMock })
        .mockResolvedValueOnce(rows)
      const whereMock = vi.fn(() => ({ orderBy: orderByMock }))
      const fromMock = vi.fn(() => ({ where: whereMock }))
      const selectMock = vi.fn(() => ({ from: fromMock }))
      const executor = { select: selectMock } as unknown as CmsDbExecutor

      const multiOrder = [desc(permissions.code), asc(permissions.id)] as const

      expect(await CmsDbQuery.find<{ id: number }>(
        executor,
        permissions,
        undefined,
        { orderBy: multiOrder, limit: 10 }
      )).toEqual(rows)
      expect(orderByMock).toHaveBeenNthCalledWith(1, multiOrder[0], multiOrder[1])
      expect(limitOnlyMock).toHaveBeenCalledTimes(1)
      expect(limitOnlyMock).toHaveBeenCalledWith(10)
      expect(offsetOnlyMock).not.toHaveBeenCalled()

      expect(await CmsDbQuery.find<{ id: number }>(
        executor,
        permissions,
        undefined,
        { offset: 5 }
      )).toEqual(rows)
      expect(limitOnlyMock).toHaveBeenCalledTimes(1)
      expect(offsetOnlyMock).toHaveBeenCalledTimes(1)
      expect(offsetOnlyMock).toHaveBeenCalledWith(5)

      expect(await CmsDbQuery.find<{ id: number }>(
        executor,
        permissions,
        undefined,
        { orderBy: [] }
      )).toEqual(rows)
      expect(orderByMock).toHaveBeenNthCalledWith(3, asc(permissions.id))
    })

    it('routes find query failures through ErrorCenterThrow with default and custom error groups', async () => {
      const dbError = new Error('select list failed')
      const offsetMock = vi.fn().mockRejectedValue(dbError)
      const limitMock = vi.fn(() => ({ offset: offsetMock }))
      const orderByMock = vi.fn()
        .mockRejectedValueOnce(dbError)
        .mockReturnValueOnce({ limit: limitMock })
      const whereMock = vi.fn(() => ({ orderBy: orderByMock }))
      const fromMock = vi.fn(() => ({ where: whereMock }))
      const selectMock = vi.fn(() => ({ from: fromMock }))
      const executor = { select: selectMock } as unknown as CmsDbExecutor

      await expect(CmsDbQuery.find(executor, permissions)).rejects.toThrow(ErrorCenterError)
      await expect(
        CmsDbQuery.find(executor, permissions, undefined, { limit: 10, offset: 20 }, CMS_PERMISSION_ERROR_GROUP)
      ).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_DB_ERROR_GROUP, code: 'read' },
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'read' }
      ])
    })
  })

  describe('insert', () => {
    it('inserts typed values including falsy fields, empty defaults, and Unicode without mutating input', async () => {
      const insertedRow: TestRecord = {
        id: 1,
        name: 'Привет Việt 🚀',
        description: null,
        sortOrder: 0,
        isEnabled: false,
        systemStatus: 'active'
      }
      const returning = vi.fn()
        .mockResolvedValueOnce([insertedRow])
        .mockResolvedValueOnce([])
      const valuesMock = vi.fn(() => ({ returning }))
      const insertMock = vi.fn(() => ({ values: valuesMock }))
      const executor = { insert: insertMock } as unknown as CmsDbExecutor
      const payload = Object.freeze({
        name: 'Привет Việt 🚀',
        description: null,
        sortOrder: 0,
        isEnabled: false
      })

      const created = await CmsDbQuery.insert<TestRecord, typeof testTable>(executor, testTable, payload)
      expect(created).toEqual(insertedRow)
      expectTypeOf(created).toEqualTypeOf<TestRecord | undefined>()
      expect(insertMock).toHaveBeenCalledWith(testTable)
      expect(valuesMock).toHaveBeenCalledWith(payload)

      expect(await CmsDbQuery.insert<TestRecord, typeof testTable>(executor, testTable, {})).toBeUndefined()
    })

    it('routes insert query failures through ErrorCenterThrow with default and custom error groups', async () => {
      const dbError = new Error('duplicate key value violates unique constraint')
      const returning = vi.fn().mockRejectedValue(dbError)
      const valuesMock = vi.fn(() => ({ returning }))
      const insertMock = vi.fn(() => ({ values: valuesMock }))
      const executor = { insert: insertMock } as unknown as CmsDbExecutor

      await expect(
        CmsDbQuery.insert<TestRecord, typeof testTable>(
          executor,
          testTable,
          { name: 'Dup' }
        )
      ).rejects.toThrow(ErrorCenterError)
      await expect(
        CmsDbQuery.insert<TestRecord, typeof testTable>(
          executor,
          testTable,
          { name: 'Dup' },
          CMS_PERMISSION_ERROR_GROUP
        )
      ).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_DB_ERROR_GROUP, code: 'create' },
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'create' }
      ])
    })
  })

  describe('update', () => {
    it('returns undefined without querying when whereCondition is undefined or values is invalid/empty/inherited-only', async () => {
      const updateMock = vi.fn()
      const executor = { update: updateMock } as unknown as CmsDbExecutor
      const condition = eq(testTable.id, 1)
      const inheritedOnly = Object.create({ name: 'Inherited' }) as Partial<typeof testTable.$inferInsert>

      expect(await CmsDbQuery.update(executor, testTable, undefined, { name: 'Ignored' })).toBeUndefined()
      expect(await CmsDbQuery.update(executor, testTable, condition, {})).toBeUndefined()
      expect(await CmsDbQuery.update(executor, testTable, condition, { name: undefined, description: undefined })).toBeUndefined()
      expect(await CmsDbQuery.update(executor, testTable, condition, inheritedOnly)).toBeUndefined()
      expect(await CmsDbQuery.update(
        executor,
        testTable,
        condition,
        ['array-payload'] as unknown as Partial<typeof testTable.$inferInsert>
      )).toBeUndefined()
      expect(await CmsDbQuery.update(
        executor,
        testTable,
        condition,
        null as unknown as Partial<typeof testTable.$inferInsert>
      )).toBeUndefined()
      expect(updateMock).not.toHaveBeenCalled()
    })

    it('updates records preserving valid falsy values, mixed undefined fields, and input immutability', async () => {
      const updatedRow: TestRecord = {
        id: 1,
        name: '',
        description: null,
        sortOrder: 0,
        isEnabled: false,
        systemStatus: 'blocked'
      }
      const returning = vi.fn()
        .mockResolvedValueOnce([updatedRow])
        .mockResolvedValueOnce([updatedRow])
        .mockResolvedValueOnce([])
      const whereMock = vi.fn(() => ({ returning }))
      const setMock = vi.fn(() => ({ where: whereMock }))
      const updateMock = vi.fn(() => ({ set: setMock }))
      const executor = { update: updateMock } as unknown as CmsDbExecutor
      const condition = eq(testTable.id, 1)
      const values = Object.freeze({
        name: '',
        description: null,
        sortOrder: 0,
        isEnabled: false,
        systemStatus: 'blocked' as const
      })
      const mixedValues = Object.freeze({
        name: undefined,
        description: 'Привет Việt 🚀'
      })

      const first = await CmsDbQuery.update<TestRecord, typeof testTable>(executor, testTable, condition, values)
      expect(first).toEqual(updatedRow)
      expectTypeOf(first).toEqualTypeOf<TestRecord | undefined>()

      const second = await CmsDbQuery.update<TestRecord, typeof testTable>(executor, testTable, condition, mixedValues)
      expect(second).toEqual(updatedRow)

      expect(await CmsDbQuery.update<TestRecord, typeof testTable>(executor, testTable, condition, values)).toBeUndefined()
      expect(setMock).toHaveBeenNthCalledWith(1, values)
      expect(setMock).toHaveBeenNthCalledWith(2, mixedValues)
    })

    it('routes update query failures through ErrorCenterThrow with default and custom error groups', async () => {
      const dbError = new Error('update constraint failure')
      const returning = vi.fn().mockRejectedValue(dbError)
      const whereMock = vi.fn(() => ({ returning }))
      const setMock = vi.fn(() => ({ where: whereMock }))
      const updateMock = vi.fn(() => ({ set: setMock }))
      const executor = { update: updateMock } as unknown as CmsDbExecutor

      await expect(
        CmsDbQuery.update<TestRecord, typeof testTable>(
          executor,
          testTable,
          eq(testTable.id, 1),
          { name: 'Fail' }
        )
      ).rejects.toThrow(ErrorCenterError)
      await expect(
        CmsDbQuery.update<TestRecord, typeof testTable>(
          executor,
          testTable,
          eq(testTable.id, 1),
          { name: 'Fail' },
          CMS_PERMISSION_ERROR_GROUP
        )
      ).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_DB_ERROR_GROUP, code: 'update' },
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'update' }
      ])
    })
  })

  describe('delete', () => {
    it('returns false without querying when whereCondition is undefined', async () => {
      const deleteMock = vi.fn()
      const executor = { delete: deleteMock } as unknown as CmsDbExecutor

      expect(await CmsDbQuery.delete(executor, testTable, undefined)).toBe(false)
      expect(deleteMock).not.toHaveBeenCalled()
    })

    it('deletes single or multiple matching records and returns whether any rows were removed', async () => {
      const returning = vi.fn()
        .mockResolvedValueOnce([{ id: 1 }])
        .mockResolvedValueOnce([{ id: 2 }, { id: 3 }])
        .mockResolvedValueOnce([])
      const whereMock = vi.fn(() => ({ returning }))
      const deleteMock = vi.fn(() => ({ where: whereMock }))
      const executor = { delete: deleteMock } as unknown as CmsDbExecutor
      const condition = eq(testTable.id, 1)

      expect(await CmsDbQuery.delete(executor, testTable, condition)).toBe(true)
      expect(await CmsDbQuery.delete(executor, testTable, condition)).toBe(true)
      expect(await CmsDbQuery.delete(executor, testTable, condition)).toBe(false)
      expect(returning).toHaveBeenCalledWith({ id: testTable.id })
    })

    it('routes delete query failures through ErrorCenterThrow with default and custom error groups', async () => {
      const dbError = new Error('foreign key constraint violation')
      const returning = vi.fn().mockRejectedValue(dbError)
      const whereMock = vi.fn(() => ({ returning }))
      const deleteMock = vi.fn(() => ({ where: whereMock }))
      const executor = { delete: deleteMock } as unknown as CmsDbExecutor

      await expect(
        CmsDbQuery.delete(executor, testTable, eq(testTable.id, 1))
      ).rejects.toThrow(ErrorCenterError)
      await expect(
        CmsDbQuery.delete(executor, testTable, eq(testTable.id, 1), CMS_PERMISSION_ERROR_GROUP)
      ).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        { group: CMS_DB_ERROR_GROUP, code: 'delete' },
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'delete' }
      ])
    })
  })

  describe('findByRelation', () => {
    it('returns empty array without querying DB when sourceId is not a positive integer', async () => {
      const selectMock = vi.fn()
      const executor = { select: selectMock } as unknown as CmsDbExecutor

      for (const invalidSourceId of [0, -5, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1]) {
        expect(await CmsDbQuery.findByRelation(executor, {
          relationTable: rolePermissions,
          sourceColumn: rolePermissions.roleId,
          sourceId: invalidSourceId,
          targetColumn: rolePermissions.permissionId,
          targetTable: permissions
        })).toEqual([])
      }

      expect(selectMock).not.toHaveBeenCalled()
    })

    it('joins relationTable with targetTable, supports default/custom/multi-column/empty orderBy, infers record type, and unwraps records', async () => {
      const firstRecord = { id: 10, code: 'users:read' }
      const secondRecord = { id: 11, code: 'users:create' }
      const orderByMock = vi.fn()
        .mockResolvedValueOnce([{ record: firstRecord }, { record: secondRecord }])
        .mockResolvedValueOnce([{ record: secondRecord }])
        .mockResolvedValueOnce([{ record: firstRecord }])
        .mockResolvedValueOnce([])
      const whereMock = vi.fn(() => ({ orderBy: orderByMock }))
      const innerJoinMock = vi.fn(() => ({ where: whereMock }))
      const fromMock = vi.fn(() => ({ innerJoin: innerJoinMock }))
      const selectMock = vi.fn(() => ({ from: fromMock }))
      const executor = { select: selectMock } as unknown as CmsDbExecutor

      const defaultList = await CmsDbQuery.findByRelation(executor, {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        sourceId: 2,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions
      })

      expectTypeOf(defaultList).toEqualTypeOf<CmsPermission[]>()
      expect(defaultList).toEqual([firstRecord, secondRecord])
      expect(selectMock).toHaveBeenCalledWith({ record: permissions })
      expect(fromMock).toHaveBeenCalledWith(rolePermissions)
      expect(innerJoinMock).toHaveBeenCalledWith(permissions, expect.anything())
      expect(whereMock).toHaveBeenCalledWith(expect.anything())
      expect(orderByMock).toHaveBeenCalledTimes(1)

      const customOrder = desc(permissions.code)
      const orderedList = await CmsDbQuery.findByRelation(executor, {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        sourceId: 2,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        orderBy: customOrder
      })

      expect(orderedList).toEqual([secondRecord])
      expect(orderByMock).toHaveBeenNthCalledWith(2, customOrder)

      const multiOrder = [desc(permissions.code), asc(permissions.id)] as const
      const multiOrderedList = await CmsDbQuery.findByRelation(executor, {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        sourceId: 2,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        orderBy: multiOrder
      })

      expect(multiOrderedList).toEqual([firstRecord])
      expect(orderByMock).toHaveBeenNthCalledWith(3, multiOrder[0], multiOrder[1])

      const emptyList = await CmsDbQuery.findByRelation(executor, {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        sourceId: 2,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions,
        orderBy: []
      })

      expect(emptyList).toEqual([])
      expect(orderByMock).toHaveBeenNthCalledWith(4, asc(permissions.id))
    })

    it('routes findByRelation query failures through ErrorCenterThrow with default and custom error groups', async () => {
      const orderByMock = vi.fn().mockRejectedValue(new Error('relation read failed'))
      const whereMock = vi.fn(() => ({ orderBy: orderByMock }))
      const innerJoinMock = vi.fn(() => ({ where: whereMock }))
      const fromMock = vi.fn(() => ({ innerJoin: innerJoinMock }))
      const selectMock = vi.fn(() => ({ from: fromMock }))
      const executor = { select: selectMock } as unknown as CmsDbExecutor

      const options = {
        relationTable: rolePermissions,
        sourceColumn: rolePermissions.roleId,
        sourceId: 2,
        targetColumn: rolePermissions.permissionId,
        targetTable: permissions
      }

      await expect(CmsDbQuery.findByRelation(executor, options)).rejects.toThrow(ErrorCenterError)
      await expect(
        CmsDbQuery.findByRelation(executor, options, CMS_PERMISSION_ERROR_GROUP)
      ).rejects.toThrow(ErrorCenterError)

      expect(capturedErrors).toEqual([
        { group: CMS_DB_ERROR_GROUP, code: 'read' },
        { group: CMS_PERMISSION_ERROR_GROUP, code: 'read' }
      ])
    })
  })
})
