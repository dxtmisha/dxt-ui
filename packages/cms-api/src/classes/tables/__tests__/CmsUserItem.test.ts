import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { useCmsDb } from '../../../composables/useCmsDb'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_CREATED_ORIGIN_ERROR_GROUP } from '../../../media/errors/cmsCreatedOriginErrorCauseList'
import { CMS_USER_ERROR_GROUP } from '../../../media/errors/cmsUserErrorCauseList'
import { CMS_VERIFICATION_ERROR_GROUP } from '../../../media/errors/cmsVerificationErrorCauseList'
import { createdOrigins } from '../../../media/schema/createdOrigins'
import { permissions } from '../../../media/schema/permissions'
import { rolePermissions } from '../../../media/schema/rolePermissions'
import { roles } from '../../../media/schema/roles'
import { userRoles } from '../../../media/schema/userRoles'
import { users } from '../../../media/schema/users'
import { CmsCreatedOriginItem } from '../CmsCreatedOriginItem'
import { CmsDbInstance } from '../../CmsDbInstance'
import { CmsDbQuery } from '../../CmsDbQuery'
import { CmsFile } from '../../CmsFile'
import { CmsPassword } from '../../CmsPassword'
import { CmsPermissionItem } from '../CmsPermissionItem'
import { CmsRoleItem } from '../CmsRoleItem'
import { CmsUserItem } from '../CmsUserItem'
import {
  type CmsCreatedOrigin,
  type CmsDb,
  type CmsPermission,
  type CmsRole,
  CmsSystemStatus,
  type CmsUser,
  type CmsUserMetadata
} from '../../../types/cmsDbTypes'
import {
  type CmsUserJson,
  type CmsUserPublic,
  CmsUserStatus
} from '../../../types/cmsUserTypes'

function makeUser(overrides: Partial<CmsUser> = {}): CmsUser {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 10,
    username: 'tung',
    email: 'tung@example.com',
    phone: '84901234567',
    firstName: 'Tung',
    lastName: 'Nguyen',
    middleName: null,
    avatar: 'https://cdn.example.com/avatar.png',
    bio: 'CMS Author',
    passwordHash: 'secret-argon2-hash',
    status: CmsUserStatus.active,
    emailVerifiedAt: now,
    phoneVerifiedAt: null,
    twoFactorEnabled: false,
    lastLoginAt: now,
    metadata: { locale: 'vi', timezone: 'Asia/Ho_Chi_Minh' },
    createdOrigin: null,
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makePublicUser(overrides: Partial<CmsUserPublic> = {}): CmsUserPublic {
  const { passwordHash: _passwordHash, ...publicFields } = makeUser()
  return {
    ...publicFields,
    ...overrides
  }
}

function makeCreatedOrigin(overrides: Partial<CmsCreatedOrigin> = {}): CmsCreatedOrigin {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 3,
    code: 'admin',
    name: 'Admin',
    description: 'Admin panel',
    systemStatus: CmsSystemStatus.active,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makeRole(overrides: Partial<CmsRole> = {}): CmsRole {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 2,
    code: 'admin',
    name: 'Administrator',
    description: 'Admin role',
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

function makePermission(overrides: Partial<CmsPermission> = {}): CmsPermission {
  const now = new Date('2026-11-16T10:00:00.000Z')
  return {
    id: 10,
    code: 'users:read',
    name: 'View users',
    description: null,
    systemStatus: CmsSystemStatus.active,
    createdOrigin: null,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
}

describe('CmsUserItem', () => {
  let mockDb: CmsDb
  let databaseInstance: CmsDbInstance
  let capturedErrors: Array<{ group?: string, code: string, message?: string }>

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-02T12:00:00.000Z'))

    mockDb = {} as CmsDb
    databaseInstance = new CmsDbInstance()
    vi.spyOn(databaseInstance, 'get').mockReturnValue(mockDb)

    capturedErrors = []
    ErrorCenter.addCallback((cause) => {
      capturedErrors.push({
        group: cause.group,
        code: cause.code,
        message: cause.message
      })
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    CmsFile.reset()
    CmsPassword.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Getters, passwordHash redaction, type narrowing & immutability', () => {
    it('supports empty drafts, redacts passwordHash from getData()/toJSON(), and narrows getters via hasId()', async () => {
      const emptyItem = new CmsUserItem(undefined, databaseInstance)
      expect(emptyItem.hasId()).toBe(false)
      expect(emptyItem.isActive()).toBe(false)
      expect(emptyItem.getId()).toBeUndefined()
      expect(emptyItem.getEmail()).toBeUndefined()
      expect(emptyItem.getUsername()).toBeUndefined()
      expect(emptyItem.getPhone()).toBeUndefined()
      expect(emptyItem.getFirstName()).toBeUndefined()
      expect(emptyItem.getLastName()).toBeUndefined()
      expect(emptyItem.getMiddleName()).toBeUndefined()
      expect(emptyItem.getAvatar()).toBeUndefined()
      expect(emptyItem.getBio()).toBeUndefined()
      expect(emptyItem.getStatus()).toBeUndefined()
      expect(emptyItem.getEmailVerifiedAt()).toBeUndefined()
      expect(emptyItem.getPhoneVerifiedAt()).toBeUndefined()
      expect(emptyItem.getTwoFactorEnabled()).toBeUndefined()
      expect(emptyItem.getLastLoginAt()).toBeUndefined()
      expect(emptyItem.getMetadata()).toBeUndefined()
      expect(emptyItem.getCreatedOrigin()).toBeUndefined()
      expect(emptyItem.getSystemStatus()).toBeUndefined()
      expect(emptyItem.getData()).toBeUndefined()
      expect(await emptyItem.toJSON()).toBeUndefined()
      expect(await emptyItem.toJSONString()).toBe('{}')

      const originRecord = makeCreatedOrigin({ id: 2, code: 'admin', name: 'Admin' })
      const adminRole = makeRole({ id: 2, code: 'admin' })
      const readPermission = makePermission({ id: 10, code: 'users:read' })
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(originRecord)
      vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockImplementation(async (_executor, options) => {
          if (options.relationTable === userRoles) {
            return [adminRole]
          }

          if (options.relationTable === rolePermissions) {
            return [readPermission]
          }

          return []
        })

      const rawUser = makeUser({ createdOrigin: 'admin' })
      const expectedPublic = makePublicUser({ createdOrigin: 'admin' })
      const item = new CmsUserItem(rawUser, databaseInstance)

      expect(item.hasId()).toBe(true)
      expect(item.isActive()).toBe(true)
      expect(item.getId()).toBe(10)
      expect(item.getEmail()).toBe('tung@example.com')
      expect(item.getUsername()).toBe('tung')
      expect(item.getPhone()).toBe('84901234567')
      expect(item.getFirstName()).toBe('Tung')
      expect(item.getLastName()).toBe('Nguyen')
      expect(item.getMiddleName()).toBeNull()
      expect(item.getAvatar()).toBe('https://cdn.example.com/avatar.png')
      expect(item.getBio()).toBe('CMS Author')
      expect(item.getStatus()).toBe('active')
      expect(item.getEmailVerifiedAt()).toEqual(rawUser.emailVerifiedAt)
      expect(item.getPhoneVerifiedAt()).toBeNull()
      expect(item.getTwoFactorEnabled()).toBe(false)
      expect(item.getLastLoginAt()).toEqual(rawUser.lastLoginAt)
      expect(item.getMetadata()).toEqual({ locale: 'vi', timezone: 'Asia/Ho_Chi_Minh' })
      expect(item.getCreatedOrigin()).toBe('admin')
      expect(item.getSystemStatus()).toBe(CmsSystemStatus.active)

      // passwordHash is stripped from getData(), toJSON(), and toJSONString()
      const dataSnapshot = item.getData()
      expect(dataSnapshot).toEqual(expectedPublic)
      expect(dataSnapshot && 'passwordHash' in dataSnapshot).toBe(false)

      const json = await item.toJSON()
      expectTypeOf(json).toEqualTypeOf<CmsUserJson | undefined>()
      expect(json).toEqual({
        ...expectedPublic,
        createdOriginData: originRecord,
        roles: [adminRole.code],
        rolesData: [
          {
            ...adminRole,
            permissions: [readPermission.code],
            permissionsData: [readPermission]
          }
        ]
      })
      expect(json && 'passwordHash' in json).toBe(false)
      expect(await item.toJSONString()).not.toContain('secret-argon2-hash')

      // Mutating getData() / getMetadata() does not corrupt internal state
      const metadataCopy = item.getMetadata()
      if (metadataCopy) {
        metadataCopy.locale = 'mutated'
      }
      expect(item.getMetadata()?.locale).toBe('vi')

      if (item.hasId()) {
        expectTypeOf(item.getId()).toEqualTypeOf<number>()
        expectTypeOf(item.getData()).toEqualTypeOf<CmsUserPublic>()
        expectTypeOf(item.getEmail()).toEqualTypeOf<string>()
        expectTypeOf(item.getUsername()).toEqualTypeOf<string | null>()
        expectTypeOf(item.getPhone()).toEqualTypeOf<string | null>()
        expectTypeOf(item.getFirstName()).toEqualTypeOf<string>()
        expectTypeOf(item.getLastName()).toEqualTypeOf<string | null>()
        expectTypeOf(item.getMiddleName()).toEqualTypeOf<string | null>()
        expectTypeOf(item.getAvatar()).toEqualTypeOf<string | null>()
        expectTypeOf(item.getBio()).toEqualTypeOf<string | null>()
        expectTypeOf(item.getStatus()).toEqualTypeOf<CmsUserStatus>()
        expectTypeOf(item.getEmailVerifiedAt()).toEqualTypeOf<Date | null>()
        expectTypeOf(item.getPhoneVerifiedAt()).toEqualTypeOf<Date | null>()
        expectTypeOf(item.getTwoFactorEnabled()).toEqualTypeOf<boolean>()
        expectTypeOf(item.getLastLoginAt()).toEqualTypeOf<Date | null>()
        expectTypeOf(item.getMetadata()).toEqualTypeOf<CmsUserMetadata>()
        expectTypeOf(item.getCreatedOrigin()).toEqualTypeOf<string | null>()
        expectTypeOf(item.getSystemStatus()).toEqualTypeOf<CmsSystemStatus>()
      }

      // isActive() returns false when account status is non-active or systemStatus is blocked/deleted
      const blockedAccount = new CmsUserItem(makeUser({ status: CmsUserStatus.blocked }), databaseInstance)
      expect(blockedAccount.isActive()).toBe(false)
      expect(item.softDelete().isActive()).toBe(false)
      expect(item.block().isActive()).toBe(false)
      expect(item.activate().isActive()).toBe(true)
    })
  })

  describe('CRUD lifecycle, passwordHash persistence & lookups', () => {
    it('creates and updates user records with normalized fields, persisted passwordHash, and sanitized metadata', async () => {
      const createdRecord = makeUser({
        id: 12,
        email: 'author@example.com',
        firstName: 'Nguyễn',
        username: 'author',
        lastName: null,
        phone: '84901234567',
        passwordHash: 'argon2-initial',
        status: CmsUserStatus.active,
        metadata: { locale: 'vi' },
        createdOrigin: 'admin',
        createdAt: new Date('2026-12-02T12:00:00.000Z'),
        updatedAt: new Date('2026-12-02T12:00:00.000Z')
      })
      const updatedRecord = makeUser({
        id: 12,
        email: 'editor@example.com',
        firstName: 'Редактор',
        username: null,
        phone: null,
        passwordHash: 'argon2-updated',
        status: CmsUserStatus.suspended,
        systemStatus: CmsSystemStatus.blocked,
        createdOrigin: null,
        createdAt: createdRecord.createdAt,
        updatedAt: new Date('2026-12-02T13:00:00.000Z')
      })
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockResolvedValue(createdRecord)
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValue(updatedRecord)

      const maliciousMetadata = JSON.parse(
        '{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},"locale":"vi"}'
      ) as CmsUserMetadata

      const item = new CmsUserItem(undefined, databaseInstance)
      await item.setData({
        email: '  AUTHOR@Example.com  ',
        firstName: '  Nguyễn  ',
        username: '  author  ',
        lastName: '   ',
        phone: '+84 (90) 123-45-67',
        passwordHash: 'argon2-initial',
        status: 'invalid-status' as CmsUserStatus,
        metadata: maliciousMetadata,
        createdOrigin: '  admin  '
      }).save()

      expect(insertSpy).toHaveBeenCalledWith(
        mockDb,
        users,
        {
          email: 'author@example.com',
          firstName: 'Nguyễn',
          username: 'author',
          lastName: null,
          phone: '84901234567',
          passwordHash: 'argon2-initial',
          status: CmsUserStatus.active,
          metadata: { locale: 'vi' },
          createdOrigin: 'admin',
          createdAt: new Date('2026-12-02T12:00:00.000Z'),
          updatedAt: new Date('2026-12-02T12:00:00.000Z')
        },
        CMS_USER_ERROR_GROUP
      )
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
      expect(item.getId()).toBe(12)
      expect(item.getEmail()).toBe('author@example.com')
      expect(item.getData() && 'passwordHash' in item.getData()!).toBe(false)

      vi.setSystemTime(new Date('2026-12-02T13:00:00.000Z'))
      const result = await item.setData({
        email: '  EDITOR@example.com  ',
        firstName: '  Редактор  ',
        username: '   ',
        phone: null,
        passwordHash: 'argon2-updated',
        status: CmsUserStatus.suspended,
        createdOrigin: '   '
      }).block().save()

      expect(result).toBe(item)
      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        users,
        expect.anything(),
        {
          email: 'editor@example.com',
          firstName: 'Редактор',
          username: null,
          phone: null,
          passwordHash: 'argon2-updated',
          status: CmsUserStatus.suspended,
          createdOrigin: null,
          systemStatus: CmsSystemStatus.blocked,
          updatedAt: new Date('2026-12-02T13:00:00.000Z')
        },
        CMS_USER_ERROR_GROUP
      )
      expect(item.getStatus()).toBe(CmsUserStatus.suspended)
      expect(item.getSystemStatus()).toBe(CmsSystemStatus.blocked)
      expect(item.getData() && 'passwordHash' in item.getData()!).toBe(false)

      // Creating an OAuth user preserves explicit null passwordHash, and updating ignores invalid status
      const oauthRecord = makeUser({
        id: 14,
        email: 'oauth@example.com',
        firstName: 'OAuth User',
        passwordHash: null,
        status: CmsUserStatus.active
      })
      insertSpy.mockResolvedValueOnce(oauthRecord)
      updateSpy.mockResolvedValueOnce(oauthRecord)

      const oauthItem = new CmsUserItem({
        email: 'oauth@example.com',
        firstName: 'OAuth User',
        passwordHash: null
      }, databaseInstance)
      await oauthItem.create()
      expect(insertSpy).toHaveBeenLastCalledWith(
        mockDb,
        users,
        expect.objectContaining({
          email: 'oauth@example.com',
          firstName: 'OAuth User',
          passwordHash: null
        }),
        CMS_USER_ERROR_GROUP
      )

      await oauthItem.setData({
        firstName: 'OAuth Updated',
        status: 'invalid-status' as CmsUserStatus
      }).update()
      expect(updateSpy).toHaveBeenLastCalledWith(
        mockDb,
        users,
        expect.anything(),
        {
          firstName: 'OAuth Updated',
          updatedAt: new Date('2026-12-02T13:00:00.000Z')
        },
        CMS_USER_ERROR_GROUP
      )

      const nonObjectMetaUser = new CmsUserItem(
        makeUser({ metadata: null as unknown as CmsUserMetadata }),
        databaseInstance
      )
      expect(nonObjectMetaUser.getMetadata()).toBeUndefined()
      expect(nonObjectMetaUser.getData()?.metadata).toBeNull()
    })

    it('validates email, firstName, and phone via ErrorCenter before hitting the database', async () => {
      const unconfiguredDb = new CmsDbInstance()
      const getDbSpy = vi.spyOn(unconfiguredDb, 'get')
      const item = new CmsUserItem(makeUser(), unconfiguredDb)

      item.setData({ email: 'not-an-email' })
      await expect(item.update()).rejects.toThrow('Valid email address is required.')

      item.setData({ email: 'valid@example.com', firstName: '   ' })
      await expect(item.update()).rejects.toThrow('Valid name is required.')

      item.setData({ firstName: 'Tung', phone: 'not-a-phone' })
      await expect(item.update()).rejects.toThrow('Valid phone number digits are required.')

      const missingEmailUser = new CmsUserItem(undefined, unconfiguredDb)
      missingEmailUser.setData({ firstName: 'Tung' })
      await expect(missingEmailUser.create()).rejects.toThrow('Valid email address is required.')

      const missingNameUser = new CmsUserItem(undefined, unconfiguredDb)
      missingNameUser.setData({ email: 'tung@example.com' })
      await expect(missingNameUser.create()).rejects.toThrow('Valid name is required.')

      expect(getDbSpy).not.toHaveBeenCalled()
      expect(capturedErrors.map(error => `${error.group}:${error.code}`)).toEqual([
        `${CMS_VERIFICATION_ERROR_GROUP}:invalidEmail`,
        `${CMS_VERIFICATION_ERROR_GROUP}:invalidName`,
        `${CMS_VERIFICATION_ERROR_GROUP}:invalidPhone`,
        `${CMS_VERIFICATION_ERROR_GROUP}:invalidEmail`,
        `${CMS_VERIFICATION_ERROR_GROUP}:invalidName`
      ])
    })

    it('loads by ID, email, and username, resolves createdOrigin, reloads, and deletes', async () => {
      const loadedByEmail = makePublicUser({ id: 5, email: 'alice@example.com', username: 'alice', createdOrigin: 'admin' })
      const originRecord = makeCreatedOrigin({ id: 3, code: 'admin', name: 'Admin Panel' })
      const loadedByUsername = makePublicUser({ id: 6, email: 'bob@example.com', username: 'bob', createdOrigin: null })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne')
        .mockResolvedValueOnce(loadedByEmail)
        .mockResolvedValueOnce(originRecord)
        .mockResolvedValueOnce(loadedByUsername)
      const deleteSpy = vi.spyOn(CmsDbQuery, 'delete').mockResolvedValueOnce(true)

      const item = new CmsUserItem(undefined, databaseInstance)
      await item.loadByEmail('  ALICE@Example.com  ')
      expect(item.getId()).toBe(5)
      expect(item.getEmail()).toBe('alice@example.com')

      const originItem = await item.getCreatedOriginItem()
      expect(originItem).toBeInstanceOf(CmsCreatedOriginItem)
      expect(await item.getCreatedOriginData()).toEqual(originRecord)
      expect(findOneSpy).toHaveBeenNthCalledWith(
        2,
        mockDb,
        createdOrigins,
        expect.anything(),
        undefined,
        CMS_CREATED_ORIGIN_ERROR_GROUP
      )

      await item.loadByUsername('  bob  ')
      expect(item.getId()).toBe(6)
      expect(item.getUsername()).toBe('bob')

      // Invalid email or blank username resets snapshot without querying DB
      expect(await item.loadByEmail('invalid')).toBe(item)
      expect(item.hasId()).toBe(false)
      expect(findOneSpy).toHaveBeenCalledTimes(3)

      item.setData({ firstName: 'Draft' })
      expect(await item.loadByUsername('   ')).toBe(item)
      expect(item.getData()).toBeUndefined()
      expect(findOneSpy).toHaveBeenCalledTimes(3)

      const loadedByPhone = makePublicUser({ id: 7, email: 'carol@example.com', phone: '84901112233' })
      findOneSpy.mockResolvedValueOnce(loadedByPhone)
      await item.loadByPhone('+84 (90) 111-22-33')
      expect(item.getId()).toBe(7)
      expect(item.getPhone()).toBe('84901112233')
      expect(findOneSpy).toHaveBeenCalledTimes(4)

      expect(await item.loadByPhone('not-a-phone')).toBe(item)
      expect(item.hasId()).toBe(false)
      expect(findOneSpy).toHaveBeenCalledTimes(4)

      const persisted = new CmsUserItem(loadedByUsername, databaseInstance)
      await persisted.delete()
      expect(deleteSpy).toHaveBeenCalledTimes(1)
      expect(persisted.hasId()).toBe(false)
    })

    it('defaults to useCmsDb().cmsDbInstance when databaseInstance is omitted', async () => {
      const defaultDb = {} as CmsDb
      const defaultGetSpy = vi.spyOn(useCmsDb().cmsDbInstance, 'get').mockReturnValue(defaultDb)
      const userRecord = makePublicUser({ id: 9, email: 'default@example.com' })
      const findOneSpy = vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(userRecord)

      const item = new CmsUserItem()
      await item.load(9)

      expect(defaultGetSpy).toHaveBeenCalledTimes(1)
      expect(findOneSpy).toHaveBeenCalledWith(
        defaultDb,
        users,
        expect.anything(),
        undefined,
        CMS_USER_ERROR_GROUP
      )
      expect(item.getId()).toBe(9)
    })
  })

  describe('Roles, deduplicated permissions & permission checks', () => {
    it('returns empty arrays and safe booleans without querying DB when user ID is missing or codes are invalid', async () => {
      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')
      const emptyItem = new CmsUserItem(undefined, databaseInstance)
      const persistedItem = new CmsUserItem(makePublicUser({ id: 10 }), databaseInstance)

      expect(await emptyItem.getRoleItems()).toEqual([])
      expect(await emptyItem.getRoleData()).toEqual([])
      expect(await emptyItem.getPermissionItems()).toEqual([])
      expect(await emptyItem.getPermissionData()).toEqual([])
      expect(await emptyItem.hasRole('admin')).toBe(false)
      expect(await emptyItem.hasPermission('users:read')).toBe(false)
      expect(await persistedItem.hasRole('   ')).toBe(false)
      expect(await persistedItem.hasPermission('bad code')).toBe(false)
      expect(await persistedItem.hasAnyPermission([])).toBe(false)
      expect(await persistedItem.hasAnyPermission(['   '])).toBe(false)
      expect(await persistedItem.hasAllPermissions([])).toBe(true)
      expect(await persistedItem.hasAllPermissions(['users:read', '   '])).toBe(false)
      expect(findByRelationSpy).not.toHaveBeenCalled()
    })

    it('loads cached roles, deduplicates and sorts permissions across roles, checks hasRole/hasPermission/hasAny/hasAll, and invalidates on reload/reset', async () => {
      const adminRole = makeRole({ id: 2, code: 'admin' })
      const editorRole = makeRole({ id: 3, code: 'editor' })
      const permRead = makePermission({ id: 10, code: 'users:read' })
      const permWrite = makePermission({ id: 12, code: 'posts:write' })
      const permShared = makePermission({ id: 11, code: 'media:upload' })

      const findByRelationSpy = vi.spyOn(CmsDbQuery, 'findByRelation')
        .mockImplementation(async (_executor, options) => {
          if (options.relationTable === userRoles && options.sourceId === 10) {
            return [adminRole, editorRole]
          }

          if (options.relationTable === rolePermissions && options.sourceId === 2) {
            return [permWrite, permShared]
          }

          if (options.relationTable === rolePermissions && options.sourceId === 3) {
            return [permShared, permRead]
          }

          return []
        })

      const item = new CmsUserItem(makePublicUser({ id: 10 }), databaseInstance)
      const roleItems = await item.getRoleItems()
      expect(roleItems).toHaveLength(2)
      expect(roleItems[0]).toBeInstanceOf(CmsRoleItem)
      expect(await item.getRoleData()).toEqual([adminRole, editorRole])
      expect(await item.hasRole('  admin  ')).toBe(true)
      expect(await item.hasRole('guest')).toBe(false)

      // Permissions are deduplicated by ID and sorted ascending: [10, 11, 12]
      const permissionItems = await item.getPermissionItems()
      expect(permissionItems).toHaveLength(3)
      expect(permissionItems[0]).toBeInstanceOf(CmsPermissionItem)
      expect(permissionItems.map(permission => permission.getId())).toEqual([10, 11, 12])
      expect((await item.getPermissionData()).map(permission => permission.code)).toEqual([
        'users:read',
        'media:upload',
        'posts:write'
      ])

      // Subsequent checks reuse cached roles and cached permissions on each CmsRoleItem (only 3 queries total: 1 userRoles + 2 rolePermissions)
      expect(await item.hasPermission('  media:upload  ')).toBe(true)
      expect(await item.hasPermission('users:delete')).toBe(false)
      expect(await item.hasAnyPermission(['users:delete', '  posts:write  '])).toBe(true)
      expect(await item.hasAnyPermission(['users:delete', 'roles:delete'])).toBe(false)
      expect(await item.hasAllPermissions(['users:read', 'posts:write'])).toBe(true)
      expect(await item.hasAllPermissions(['users:read', 'users:delete'])).toBe(false)
      expect(findByRelationSpy).toHaveBeenCalledTimes(3)
      expect(findByRelationSpy).toHaveBeenCalledWith(
        mockDb,
        {
          relationTable: userRoles,
          sourceColumn: userRoles.userId,
          sourceId: 10,
          targetColumn: userRoles.roleId,
          targetTable: roles,
          orderBy: undefined
        },
        CMS_USER_ERROR_GROUP
      )
      expect(findByRelationSpy).toHaveBeenCalledWith(
        mockDb,
        {
          relationTable: rolePermissions,
          sourceColumn: rolePermissions.roleId,
          sourceId: 2,
          targetColumn: rolePermissions.permissionId,
          targetTable: permissions,
          orderBy: undefined
        },
        'cms-role'
      )

      // loadByUsername() / reload() invalidates role relation cache
      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makePublicUser({ id: 15, username: 'nextuser' }))
      await item.loadByUsername('nextuser')
      await item.getRoleItems()
      expect(findByRelationSpy).toHaveBeenCalledTimes(4)

      vi.spyOn(CmsDbQuery, 'findOne').mockResolvedValueOnce(makePublicUser({ id: 15, username: 'nextuser' }))
      await item.reload()
      await item.getRoleItems()
      expect(findByRelationSpy).toHaveBeenCalledTimes(5)

      // reset() clears cache without hitting DB
      item.reset()
      expect(await item.getRoleItems()).toEqual([])
      expect(findByRelationSpy).toHaveBeenCalledTimes(5)
    })

    it('propagates DB errors from getRoleItems() through ErrorCenterError and preserves instance isolation', async () => {
      const orderBy = vi.fn().mockRejectedValueOnce(new Error('role link failed'))
      const where = vi.fn(() => ({ orderBy }))
      const innerJoin = vi.fn(() => ({ where }))
      const from = vi.fn(() => ({ innerJoin }))
      const select = vi.fn(() => ({ from }))
      vi.spyOn(databaseInstance, 'get').mockReturnValue({ select } as unknown as CmsDb)

      const first = new CmsUserItem(makePublicUser({ id: 10, firstName: 'First' }), databaseInstance)
      const second = new CmsUserItem(makePublicUser({ id: 20, firstName: 'Second' }), databaseInstance)

      await expect(first.getRoleItems()).rejects.toThrow(ErrorCenterError)
      expect(capturedErrors).toEqual([
        expect.objectContaining({
          group: CMS_USER_ERROR_GROUP,
          code: 'read'
        })
      ])

      first.setData({ firstName: 'Edited' })
      expect(second.getFirstName()).toBe('Second')
    })
  })

  describe('Password management via CmsPassword', () => {
    it('hashes, stores, persists, and verifies passwords while keeping passwordHash redacted from public snapshots', async () => {
      const item = new CmsUserItem(undefined, databaseInstance)
      expect(item.hasPassword()).toBe(false)
      expect(await item.verifyPassword('Secret123!')).toBe(false)

      await item.setData({
        email: 'secure@example.com',
        firstName: 'Secure'
      }).setPassword('Secret123!')

      expect(item.hasPassword()).toBe(true)
      expect(await item.verifyPassword('Secret123!')).toBe(true)
      expect(await item.verifyPassword('Wrong123!')).toBe(false)
      expect(await item.verifyPassword(null)).toBe(false)
      expect(item.getData() && 'passwordHash' in item.getData()!).toBe(false)

      let persistedHash = ''
      vi.spyOn(CmsDbQuery, 'findByRelation').mockResolvedValue([])
      const insertSpy = vi.spyOn(CmsDbQuery, 'insert').mockImplementation(async (_db, _table, values) => {
        persistedHash = (values as { passwordHash: string }).passwordHash
        return makeUser({
          id: 30,
          email: 'secure@example.com',
          firstName: 'Secure',
          passwordHash: persistedHash
        })
      })

      await item.save()
      expect(insertSpy).toHaveBeenCalledTimes(1)
      expect(persistedHash.startsWith('pbkdf2$sha256$')).toBe(true)
      expect(await item.verifyPassword('Secret123!')).toBe(true)
      expect(await item.toJSONString()).not.toContain(persistedHash)

      await expect(item.setPassword('')).rejects.toThrow()
    })

    it('delegates setPassword and verifyPassword through custom CmsPassword listeners', async () => {
      CmsPassword.init(
        password => `custom:${password}`,
        (password, hash) => hash === `custom:${password}`
      )

      const user = new CmsUserItem(undefined, databaseInstance)
      await user.setPassword('ExternalPass!')

      expect(user.hasPassword()).toBe(true)
      expect(await user.verifyPassword('ExternalPass!')).toBe(true)
      expect(await user.verifyPassword('OtherPass!')).toBe(false)
    })
  })

  describe('Avatar file storage via CmsFile', () => {
    it('uploads, replaces, clears, and persists user avatars via CmsFile listeners', async () => {
      const addListener = vi.fn()
        .mockResolvedValueOnce('/uploads/user:avatar/first.png')
        .mockResolvedValueOnce('/uploads/user:avatar/second.png')
        .mockResolvedValueOnce('/uploads/user:avatar/second.png')
        .mockResolvedValueOnce('/uploads/custom/third.png')
      const removeListener = vi.fn().mockResolvedValue(true)

      CmsFile.init(addListener, removeListener)

      const user = new CmsUserItem(makeUser({ id: 40, avatar: null }), databaseInstance)
      const blob = new Blob(['avatar-bytes'], { type: 'image/png' })

      // Initial upload (no previous avatar to remove)
      expect(await user.setAvatar(blob)).toBe(user)
      expect(addListener).toHaveBeenNthCalledWith(1, blob, 'user:avatar')
      expect(removeListener).not.toHaveBeenCalled()
      expect(user.getAvatar()).toBe('/uploads/user:avatar/first.png')

      // Persist uploaded avatar via save()
      const updateSpy = vi.spyOn(CmsDbQuery, 'update').mockResolvedValueOnce(
        makeUser({ id: 40, avatar: '/uploads/user:avatar/first.png' })
      )
      await user.save()
      expect(updateSpy).toHaveBeenCalledWith(
        mockDb,
        users,
        expect.anything(),
        expect.objectContaining({
          avatar: '/uploads/user:avatar/first.png'
        }),
        CMS_USER_ERROR_GROUP
      )

      // Replace avatar removes previous stored file
      await user.setAvatar(new Uint8Array([1, 2, 3]))
      expect(removeListener).toHaveBeenCalledTimes(1)
      expect(removeListener).toHaveBeenCalledWith('/uploads/user:avatar/first.png', 'user:avatar')
      expect(user.getAvatar()).toBe('/uploads/user:avatar/second.png')

      // Overwriting with identical returned path must NOT delete the newly written file
      await user.setAvatar(new Uint8Array([4, 5, 6]))
      expect(removeListener).toHaveBeenCalledTimes(1)
      expect(user.getAvatar()).toBe('/uploads/user:avatar/second.png')

      // Custom group override
      await user.setAvatar('base64-image', 'custom:avatars')
      expect(addListener).toHaveBeenNthCalledWith(4, 'base64-image', 'custom:avatars')
      expect(removeListener).toHaveBeenNthCalledWith(2, '/uploads/user:avatar/second.png', 'custom:avatars')
      expect(user.getAvatar()).toBe('/uploads/custom/third.png')

      // Clearing avatar via null removes stored file and sets avatar to null
      await user.setAvatar(null, 'custom:avatars')
      expect(removeListener).toHaveBeenNthCalledWith(3, '/uploads/custom/third.png', 'custom:avatars')
      expect(user.getAvatar()).toBeNull()

      // Clearing when already null does not invoke removeListener
      await user.setAvatar(null)
      expect(removeListener).toHaveBeenCalledTimes(3)
      expect(user.getAvatar()).toBeNull()
    })

    it('handles undefined, empty inputs, unconfigured CmsFile, and upload errors without losing previous avatar', async () => {
      const user = new CmsUserItem(makeUser({ avatar: '/uploads/existing.png' }), databaseInstance)

      // Unconfigured CmsFile leaves existing avatar untouched
      await user.setAvatar(new Blob(['img']))
      expect(user.getAvatar()).toBe('/uploads/existing.png')

      // undefined and empty string are safe no-ops
      const addListener = vi.fn().mockRejectedValueOnce(new Error('Upload failed'))
      const removeListener = vi.fn().mockResolvedValue(true)
      CmsFile.init(addListener, removeListener)

      await user.setAvatar(undefined)
      await user.setAvatar('')
      expect(addListener).not.toHaveBeenCalled()
      expect(removeListener).not.toHaveBeenCalled()
      expect(user.getAvatar()).toBe('/uploads/existing.png')

      // Failed upload preserves previous avatar and never invokes removeListener
      await expect(user.setAvatar(new Blob(['img']))).rejects.toThrow('Upload failed')
      expect(removeListener).not.toHaveBeenCalled()
      expect(user.getAvatar()).toBe('/uploads/existing.png')
    })
  })
})
