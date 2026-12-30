import { describe, expect, it } from 'vitest'

import { CmsRoleList } from '../CmsRoleList'
import type { CmsRole } from '../../types/user/cmsRoleTypes'

const sharedPermission = {
  id: 1,
  systemStatus: 'active',
  createdAt: '2026-12-16T12:56:42.479Z',
  updatedAt: '2026-12-16T12:56:42.479Z',
  code: 'admin:access',
  name: 'cms-permission-admin_access',
  description: 'cms-permission-admin_access_description',
  createdOrigin: 'system'
}

const sampleRoles: CmsRole[] = [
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
      sharedPermission,
      {
        ...sharedPermission,
        id: 2,
        code: 'admin:all',
        name: 'cms-permission-admin_all',
        description: 'cms-permission-admin_all_description'
      }
    ]
  },
  {
    id: 2,
    systemStatus: 'active',
    createdAt: '2026-12-16T12:56:42.484Z',
    updatedAt: '2026-12-16T12:56:42.484Z',
    code: 'editor',
    name: 'cms-role-editor',
    description: 'cms-role-editor_description',
    createdOrigin: 'admin',
    permissions: ['admin:access', 'content:edit'],
    permissionsData: [
      sharedPermission,
      {
        ...sharedPermission,
        id: 3,
        code: 'content:edit',
        name: 'cms-permission-content_edit',
        description: 'cms-permission-content_edit_description'
      }
    ]
  }
]

describe('CmsRoleList', () => {
  it('handles empty and null initialization', () => {
    const emptyList = new CmsRoleList()
    const nullList = new CmsRoleList(null)

    expect(emptyList.hasData()).toBe(false)
    expect(emptyList.getLength()).toBe(0)
    expect(emptyList.getCodes()).toEqual([])
    expect(emptyList.getData()).toEqual([])
    expect(emptyList.getList()).toEqual([])
    expect(emptyList.has('super_admin')).toBe(false)
    expect(emptyList.hasPermission('admin:access')).toBe(false)
    expect(emptyList.getPermissions().hasData()).toBe(false)
    expect(emptyList.getByCode('super_admin')).toBeUndefined()
    expect(emptyList.getById(1)).toBeUndefined()

    expect(nullList.hasData()).toBe(false)
  })

  it('supports membership checks, lookups, and aggregated unique permissions', () => {
    const list = new CmsRoleList(sampleRoles)

    expect(list.hasData()).toBe(true)
    expect(list.getLength()).toBe(2)
    expect(list.getCodes()).toEqual(['super_admin', 'editor'])
    expect(list.has('super_admin')).toBe(true)
    expect(list.has('viewer')).toBe(false)
    expect(list.hasAll(['super_admin', 'editor'])).toBe(true)
    expect(list.hasAll(['super_admin', 'viewer'])).toBe(false)
    expect(list.hasAny(['viewer', 'editor'])).toBe(true)
    expect(list.hasAny(['viewer', 'guest'])).toBe(false)
    expect(list.hasPermission('content:edit')).toBe(true)
    expect(list.hasPermission('users:delete')).toBe(false)
    expect(list.getByCode('editor')?.getId()).toBe(2)
    expect(list.getById(1)?.getCode()).toBe('super_admin')
    expect(list.getPermissions().getCodes()).toEqual(['admin:access', 'admin:all', 'content:edit'])
    expect(list.getData()).toEqual(sampleRoles)
    expect(list.getList()).toHaveLength(2)
  })
})
