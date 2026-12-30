import { describe, expect, it } from 'vitest'

import { CmsPermissionList } from '../CmsPermissionList'
import type { CmsPermission } from '../../types/user/cmsPermissionTypes'

const samplePermissions: CmsPermission[] = [
  {
    id: 1,
    systemStatus: 'active',
    createdAt: '2026-12-16T12:56:42.479Z',
    updatedAt: '2026-12-16T12:56:42.479Z',
    code: 'admin:access',
    name: 'cms-permission-admin_access',
    description: 'cms-permission-admin_access_description',
    createdOrigin: 'system'
  },
  {
    id: 2,
    systemStatus: 'active',
    createdAt: '2026-12-16T12:56:42.479Z',
    updatedAt: '2026-12-16T12:56:42.479Z',
    code: 'admin:all',
    name: 'cms-permission-admin_all',
    description: 'cms-permission-admin_all_description',
    createdOrigin: 'system'
  }
]

describe('CmsPermissionList', () => {
  it('handles empty and null initialization', () => {
    const emptyList = new CmsPermissionList()
    const nullList = new CmsPermissionList(null)

    expect(emptyList.hasData()).toBe(false)
    expect(emptyList.getLength()).toBe(0)
    expect(emptyList.getCodes()).toEqual([])
    expect(emptyList.getData()).toEqual([])
    expect(emptyList.getList()).toEqual([])
    expect(emptyList.has('admin:access')).toBe(false)
    expect(emptyList.getByCode('admin:access')).toBeUndefined()
    expect(emptyList.getById(1)).toBeUndefined()

    expect(nullList.hasData()).toBe(false)
  })

  it('supports membership checks and lookups by code and id', () => {
    const list = new CmsPermissionList(samplePermissions)

    expect(list.hasData()).toBe(true)
    expect(list.getLength()).toBe(2)
    expect(list.getCodes()).toEqual(['admin:access', 'admin:all'])
    expect(list.has('admin:access')).toBe(true)
    expect(list.has('admin:super')).toBe(false)
    expect(list.hasAll([])).toBe(true)
    expect(list.hasAll(['admin:access'])).toBe(true)
    expect(list.hasAll(['admin:access', 'admin:all'])).toBe(true)
    expect(list.hasAll(['admin:access', 'admin:super'])).toBe(false)
    expect(list.hasAny([])).toBe(false)
    expect(list.hasAny(['admin:access'])).toBe(true)
    expect(list.hasAny(['admin:super', 'admin:all'])).toBe(true)
    expect(list.hasAny(['admin:super', 'users:read'])).toBe(false)
    expect(list.getByCode('admin:all')?.getId()).toBe(2)
    expect(list.getById(1)?.getCode()).toBe('admin:access')
    expect(list.getByCode('missing')).toBeUndefined()
    expect(list.getById(999)).toBeUndefined()
    expect(list.getData()).toEqual(samplePermissions)
    expect(list.getList()).toHaveLength(2)
  })
})
