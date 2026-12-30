import { describe, expect, it } from 'vitest'

import { CmsUserItem } from '../CmsUserItem'
import {
  type CmsUser,
  CmsUserStatus
} from '../../types/user/cmsUserTypes'

const sampleUser: CmsUser = {
  id: 1,
  systemStatus: 'active',
  createdAt: '2026-12-16T12:56:42.494Z',
  updatedAt: '2026-12-19T15:39:45.293Z',
  username: 'admin',
  email: 'admin@example.com',
  phone: '+84123456789',
  firstName: 'Administrator',
  lastName: 'User',
  middleName: null,
  avatar: '/avatars/admin.png',
  bio: 'System administrator',
  status: CmsUserStatus.active,
  emailVerifiedAt: '2026-12-16T13:00:00.000Z',
  phoneVerifiedAt: null,
  twoFactorEnabled: true,
  lastLoginAt: '2026-12-19T15:39:45.290Z',
  metadata: { theme: 'dark' },
  createdOrigin: 'system',
  createdOriginData: {
    id: 1,
    systemStatus: 'active',
    createdAt: '2026-12-16T12:56:42.470Z',
    updatedAt: '2026-12-16T12:56:42.470Z',
    code: 'system',
    name: 'cms-created_origin-system',
    description: 'cms-created_origin-system_description'
  },
  roles: ['super_admin'],
  rolesData: [
    {
      id: 1,
      systemStatus: 'active',
      createdAt: '2026-12-16T12:56:42.484Z',
      updatedAt: '2026-12-16T12:56:42.484Z',
      code: 'super_admin',
      name: 'cms-role-super_admin',
      description: 'cms-role-super_admin_description',
      createdOrigin: 'system',
      permissions: ['admin:access', 'admin:all'],
      permissionsData: [
        {
          id: 1,
          systemStatus: 'active',
          createdAt: '2026-12-16T12:56:42.479Z',
          updatedAt: '2026-12-16T12:56:42.479Z',
          code: 'admin:access',
          name: 'cms-permission-admin_access',
          description: 'cms-permission-admin_access_description',
          createdOrigin: 'system'
        }
      ]
    }
  ]
}

describe('CmsUserItem', () => {
  it('handles empty and null initialization', () => {
    const emptyItem = new CmsUserItem()
    const nullItem = new CmsUserItem(null)

    expect(emptyItem.hasData()).toBe(false)
    expect(emptyItem.isActive()).toBe(false)
    expect(emptyItem.isEmailVerified()).toBe(false)
    expect(emptyItem.isPhoneVerified()).toBe(false)
    expect(emptyItem.isSystem()).toBe(false)
    expect(emptyItem.isTwoFactorEnabled()).toBe(false)
    expect(emptyItem.hasRole('super_admin')).toBe(false)
    expect(emptyItem.hasPermission('admin:access')).toBe(false)
    expect(emptyItem.getData()).toBeUndefined()
    expect(emptyItem.getCreatedOriginData()).toBeUndefined()
    expect(emptyItem.getFullName()).toBeUndefined()
    expect(emptyItem.getRoleCodes()).toEqual([])
    expect(emptyItem.getRoles().hasData()).toBe(false)
    expect(emptyItem.getPermissions().hasData()).toBe(false)

    expect(nullItem.hasData()).toBe(false)
  })

  it('exposes user getters, flags, and lazy relations', () => {
    const item = new CmsUserItem(sampleUser)

    expect(item.hasData()).toBe(true)
    expect(item.isActive()).toBe(true)
    expect(item.isEmailVerified()).toBe(true)
    expect(item.isPhoneVerified()).toBe(false)
    expect(item.isSystem()).toBe(true)
    expect(item.isTwoFactorEnabled()).toBe(true)
    expect(item.hasRole('super_admin')).toBe(true)
    expect(item.hasRole('editor')).toBe(false)
    expect(item.hasPermission('admin:access')).toBe(true)
    expect(item.hasPermission('admin:all')).toBe(true)
    expect(item.hasPermission('users:delete')).toBe(false)
    expect(item.getId()).toBe(1)
    expect(item.getUsername()).toBe('admin')
    expect(item.getEmail()).toBe('admin@example.com')
    expect(item.getPhone()).toBe('+84123456789')
    expect(item.getFirstName()).toBe('Administrator')
    expect(item.getMiddleName()).toBeNull()
    expect(item.getLastName()).toBe('User')
    expect(item.getFullName()).toBe('Administrator User')
    expect(item.getAvatar()).toBe('/avatars/admin.png')
    expect(item.getBio()).toBe('System administrator')
    expect(item.getStatus()).toBe(CmsUserStatus.active)
    expect(item.getSystemStatus()).toBe('active')
    expect(item.getCreatedAt()).toBe('2026-12-16T12:56:42.494Z')
    expect(item.getUpdatedAt()).toBe('2026-12-19T15:39:45.293Z')
    expect(item.getEmailVerifiedAt()).toBe('2026-12-16T13:00:00.000Z')
    expect(item.getPhoneVerifiedAt()).toBeNull()
    expect(item.getLastLoginAt()).toBe('2026-12-19T15:39:45.290Z')
    expect(item.getMetadata()).toEqual({ theme: 'dark' })
    expect(item.getCreatedOrigin()).toBe('system')
    expect(item.getCreatedOriginData()).toBe(item.getCreatedOriginData())
    expect(item.getCreatedOriginData()?.isSystem()).toBe(true)
    expect(item.getRoleCodes()).toEqual(['super_admin'])
    expect(item.getRoles()).toBe(item.getRoles())
    expect(item.getRoles().getCodes()).toEqual(['super_admin'])
    expect(item.getPermissions()).toBe(item.getPermissions())
    expect(item.getPermissions().getCodes()).toEqual(['admin:access'])
    expect(item.getData()).toEqual(sampleUser)
  })

  it('detects inactive or blocked users and missing relations', () => {
    const item = new CmsUserItem({
      ...sampleUser,
      status: CmsUserStatus.blocked,
      createdOrigin: 'admin',
      createdOriginData: undefined,
      firstName: '   ',
      lastName: null,
      middleName: null
    })

    expect(item.isActive()).toBe(false)
    expect(item.isSystem()).toBe(false)
    expect(item.getCreatedOriginData()).toBeUndefined()
    expect(item.getFullName()).toBeUndefined()
  })
})
