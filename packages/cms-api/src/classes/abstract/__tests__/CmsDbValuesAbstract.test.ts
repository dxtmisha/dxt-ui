import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { boolean, integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { CMS_PERMISSION_ERROR_GROUP } from '../../../media/errors/cmsPermissionErrorCauseList'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbValuesAbstract } from '../CmsDbValuesAbstract'
import type { CmsDbUpdateValidator } from '../../../types/cmsDbTypes'

const valuesTestTable = pgTable('cms_db_values_test', {
  id: serial('id').primaryKey(),
  code: text('code').notNull(),
  name: text('name').notNull(),
  description: text('description'),
  sortOrder: integer('sort_order').notNull().default(0),
  isEnabled: boolean('is_enabled').notNull().default(true),
  systemStatus: text('system_status').$type<'active' | 'blocked' | 'deleted'>().notNull().default('active'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow()
})

class DefaultCmsDbValues extends CmsDbValuesAbstract<typeof valuesTestTable> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  resolveCustom(
    input: Record<string, unknown> | undefined,
    tableColumns: Record<string, unknown>,
    forbiddenColumns: readonly string[],
    validators: Record<string, CmsDbUpdateValidator>
  ): Record<string, unknown> {
    return this.resolveValues(input, tableColumns, forbiddenColumns, validators)
  }
}

class CustomCmsDbValues extends CmsDbValuesAbstract<typeof valuesTestTable> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      code: (value) => {
        if (value === 'THROW') {
          throw new Error('Invalid code value')
        }

        return typeof value === 'string' ? value.trim().toLowerCase() : value
      },
      name: value => (typeof value === 'string' ? value.trim() : value),
      description: value => (typeof value === 'string' && value.trim() === '' ? undefined : value),
      sortOrder: value => (typeof value === 'number' ? Math.max(0, value) : 0),
      isEnabled: value => Boolean(value)
    }
  }

  protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getUpdateValidators(),
      name: value => (typeof value === 'string' ? value.trim().toUpperCase() : value),
      description: value => (value === '' ? null : value)
    }
  }

  protected override getForbiddenCreateColumns(): readonly string[] {
    return [
      ...super.getForbiddenCreateColumns(),
      'createdAt'
    ]
  }

  protected override getForbiddenUpdateColumns(): readonly string[] {
    return [
      ...super.getForbiddenUpdateColumns(),
      'code'
    ]
  }

  protected override processCreateValues(
    values: Partial<typeof valuesTestTable.$inferInsert>
  ): Partial<typeof valuesTestTable.$inferInsert> {
    return {
      ...values,
      systemStatus: values.systemStatus ?? 'active'
    }
  }

  protected override processUpdateValues(
    values: Partial<typeof valuesTestTable.$inferInsert>
  ): Partial<typeof valuesTestTable.$inferInsert> {
    return {
      ...values,
      updatedAt: new Date('2026-11-26T12:00:00.000Z')
    }
  }
}

class RequiredCmsDbValues extends CmsDbValuesAbstract<typeof valuesTestTable> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      code: (value) => {
        if (typeof value !== 'string' || value.trim().length === 0) {
          throw new Error('Code is required')
        }

        return value.trim()
      },
      sortOrder: value => (typeof value === 'number' ? value : 0)
    }
  }

  protected override getRequiredCreateColumns(): readonly string[] {
    return ['__proto__', 'id', 'unknownColumn', 'code', 'name', 'sortOrder']
  }
}

class RequiredUndefinedValidatorCmsDbValues extends CmsDbValuesAbstract<typeof valuesTestTable> {
  protected readonly errorGroup = CMS_PERMISSION_ERROR_GROUP

  protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      description: () => undefined
    }
  }

  protected override getRequiredCreateColumns(): readonly string[] {
    return ['description']
  }
}

describe('CmsDbValuesAbstract', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('filters unknown, Drizzle internal, and default forbidden columns (id) on create and update', () => {
      const helper = new DefaultCmsDbValues(valuesTestTable, new CmsDbInstance())

      const createPayload = helper.buildCreateValues({
        id: 10,
        code: 'users:read',
        name: 'Users Read',
        description: 'Allows reading users',
        enableRLS: 'ignored-drizzle-method',
        unknownField: 'ignored'
      })

      expect(createPayload).toEqual({
        code: 'users:read',
        name: 'Users Read',
        description: 'Allows reading users'
      })
      expectTypeOf(createPayload).toEqualTypeOf<Partial<typeof valuesTestTable.$inferInsert>>()

      const updatePayload = helper.buildUpdateValues({
        id: 10,
        code: 'users:write',
        name: 'Users Write',
        extraField: 123
      })

      expect(updatePayload).toEqual({
        code: 'users:write',
        name: 'Users Write'
      })
      expectTypeOf(updatePayload).toEqualTypeOf<Partial<typeof valuesTestTable.$inferInsert>>()
    })

    it('applies inherited and overridden forbidden columns, validators, and post-processors symmetrically', () => {
      const helper = new CustomCmsDbValues(valuesTestTable, new CmsDbInstance())

      const created = helper.buildCreateValues({
        id: 1,
        createdAt: new Date('2020-01-01T00:00:00.000Z'),
        code: '  USERS:READ  ',
        name: '  Users Read  ',
        unknownField: 'ignored'
      })

      expect(created).toEqual({
        code: 'users:read',
        name: 'Users Read',
        systemStatus: 'active'
      })

      const updated = helper.buildUpdateValues({
        id: 1,
        createdAt: new Date('2020-01-01T00:00:00.000Z'),
        code: 'users:write',
        name: '  Users Write  '
      })

      expect(updated).toEqual({
        name: 'USERS WRITE',
        updatedAt: new Date('2026-11-26T12:00:00.000Z')
      })
    })
  })

  describe('Boundary values, falsy traps, and empty/undefined inputs', () => {
    it('preserves valid falsy values (0, false, empty string, null) and skips undefined entries', () => {
      const helper = new DefaultCmsDbValues(valuesTestTable, new CmsDbInstance())

      const payload = helper.buildUpdateValues({
        sortOrder: 0,
        isEnabled: false,
        name: '',
        description: null,
        code: undefined
      })

      expect(payload).toStrictEqual({
        sortOrder: 0,
        isEnabled: false,
        name: '',
        description: null
      })
      expect('code' in payload).toBe(false)
    })

    it('preserves valid falsy values (0, false, empty string, null) returned by validators', () => {
      const helper = new CustomCmsDbValues(valuesTestTable, new CmsDbInstance())

      const createPayload = helper.buildCreateValues({
        sortOrder: -5,
        isEnabled: false,
        name: '   '
      })

      expect(createPayload).toStrictEqual({
        sortOrder: 0,
        isEnabled: false,
        name: '',
        systemStatus: 'active'
      })

      const updatePayload = helper.buildUpdateValues({
        description: ''
      })

      expect(updatePayload).toStrictEqual({
        description: null,
        updatedAt: new Date('2026-11-26T12:00:00.000Z')
      })
    })

    it('handles omitted, undefined, and empty input objects while still running post-processors', () => {
      const defaultHelper = new DefaultCmsDbValues(valuesTestTable, new CmsDbInstance())
      const customHelper = new CustomCmsDbValues(valuesTestTable, new CmsDbInstance())

      expect(defaultHelper.buildCreateValues()).toStrictEqual({})
      expect(defaultHelper.buildCreateValues(undefined)).toStrictEqual({})
      expect(defaultHelper.buildCreateValues({})).toStrictEqual({})

      expect(defaultHelper.buildUpdateValues()).toStrictEqual({})
      expect(defaultHelper.buildUpdateValues(undefined)).toStrictEqual({})
      expect(defaultHelper.buildUpdateValues({})).toStrictEqual({})

      expect(customHelper.buildCreateValues()).toStrictEqual({
        systemStatus: 'active'
      })
      expect(customHelper.buildUpdateValues()).toStrictEqual({
        updatedAt: new Date('2026-11-26T12:00:00.000Z')
      })

      const payload = customHelper.buildCreateValues({
        code: '  AUTH  ',
        name: '  Auth  ',
        description: '   '
      })

      expect(payload).toStrictEqual({
        code: 'auth',
        name: 'Auth',
        systemStatus: 'active'
      })
      expect('description' in payload).toBe(false)
    })

    it('propagates errors thrown by column validators without swallowing them', () => {
      const helper = new CustomCmsDbValues(valuesTestTable, new CmsDbInstance())

      expect(() => helper.buildCreateValues({ code: 'THROW' })).toThrow('Invalid code value')
    })

    it('safely falls back to original value when validator entry is not a function', () => {
      const helper = new DefaultCmsDbValues(valuesTestTable, new CmsDbInstance())
      const validators = {
        name: undefined as unknown as CmsDbUpdateValidator
      }

      const resolved = helper.resolveCustom(
        { name: 'Raw Name' },
        { name: true },
        [],
        validators
      )

      expect(resolved).toStrictEqual({ name: 'Raw Name' })
    })

    it('validates getRequiredCreateColumns() on create while skipping forbidden/unknown columns and not enforcing on update', () => {
      const helper = new RequiredCmsDbValues(valuesTestTable, new CmsDbInstance())
      const undefinedValidatorHelper = new RequiredUndefinedValidatorCmsDbValues(valuesTestTable, new CmsDbInstance())

      // Missing required column with default-producing validator populates valid falsy default (0)
      expect(helper.buildCreateValues({ code: '  users:read  ', name: 'Users Read' })).toStrictEqual({
        code: 'users:read',
        name: 'Users Read',
        sortOrder: 0
      })

      // Missing required column with throwing validator calls validator(undefined)
      expect(() => helper.buildCreateValues({ name: 'Users Read' })).toThrow('Code is required')
      expect(() => helper.buildCreateValues()).toThrow('Code is required')
      expect(() => helper.buildCreateValues(['ignored'] as unknown as Record<string, unknown>)).toThrow('Code is required')

      // Missing required column without validator throws ErrorCenterError
      expect(() => helper.buildCreateValues({ code: 'users:read' })).toThrow(ErrorCenterError)

      // Missing required column whose validator returns undefined throws ErrorCenterError
      expect(() => undefinedValidatorHelper.buildCreateValues({})).toThrow(ErrorCenterError)

      // Update does not require create-only required columns
      expect(helper.buildUpdateValues({ description: 'Updated' })).toStrictEqual({
        description: 'Updated'
      })
    })
  })

  describe('Immutability, security boundaries, and multilingual values', () => {
    it('does not mutate caller-passed input objects', () => {
      const helper = new CustomCmsDbValues(valuesTestTable, new CmsDbInstance())
      const input = Object.freeze({
        id: 99,
        code: '  ADMIN  ',
        name: '  Admin  '
      })

      expect(helper.buildCreateValues(input)).toEqual({
        code: 'admin',
        name: 'Admin',
        systemStatus: 'active'
      })
      expect(input).toEqual({
        id: 99,
        code: '  ADMIN  ',
        name: '  Admin  '
      })
    })

    it('ignores prototype pollution keys and inherited Object.prototype property names even with custom tableColumns', () => {
      const helper = new DefaultCmsDbValues(valuesTestTable, new CmsDbInstance())
      const maliciousInput = JSON.parse(
        '{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},"prototype":{"polluted":true},"toString":"evil","name":"Safe"}'
      ) as Record<string, unknown>

      const payload = helper.buildCreateValues(maliciousInput)

      expect(payload).toStrictEqual({ name: 'Safe' })
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()

      const customColumns = JSON.parse(
        '{"__proto__":true,"constructor":true,"prototype":true,"name":true}'
      ) as Record<string, unknown>
      const resolved = helper.resolveCustom(maliciousInput, customColumns, [], {})

      expect(resolved).toStrictEqual({ name: 'Safe' })
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })

    it('preserves Cyrillic, Vietnamese diacritics, CJK, and Emoji values accurately', () => {
      const helper = new CustomCmsDbValues(valuesTestTable, new CmsDbInstance())

      const payload = helper.buildCreateValues({
        code: '  ROLE_VN  ',
        name: '  Nguyễn Привет 你好 🚀  ',
        description: 'Học tiếng Việt 👨‍👩‍👧‍👦'
      })

      expect(payload).toEqual({
        code: 'role_vn',
        name: 'Nguyễn Привет 你好 🚀',
        description: 'Học tiếng Việt 👨‍👩‍👧‍👦',
        systemStatus: 'active'
      })
    })
  })
})
