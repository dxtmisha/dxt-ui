import { describe, expect, it, vi } from 'vitest'
import { Translate } from '@dxtmisha/functional'

import { CmsRoleItem } from '../CmsRoleItem'
import type { CmsRole } from '../../types/user/cmsRoleTypes'

const sampleRole: CmsRole = {
  id: 1,
  systemStatus: 'active',
  createdAt: '2026-12-16T12:56:42.484Z',
  updatedAt: '2026-12-16T12:56:42.484Z',
  code: 'super_admin',
  name: 'cms-role-super_admin',
  description: 'cms-role-super_admin_description',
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
}

describe('CmsRoleItem', () => {
  it('handles empty and null initialization', () => {
    const emptyItem = new CmsRoleItem()
    const nullItem = new CmsRoleItem(null)

    expect(emptyItem.hasData()).toBe(false)
    expect(emptyItem.isActive()).toBe(false)
    expect(emptyItem.isCode('super_admin')).toBe(false)
    expect(emptyItem.isSystem()).toBe(false)
    expect(emptyItem.hasPermission('admin:access')).toBe(false)
    expect(emptyItem.getData()).toBeUndefined()
    expect(emptyItem.getCreatedOriginData()).toBeUndefined()
    expect(emptyItem.getPermissionCodes()).toEqual([])
    expect(emptyItem.getPermissions().hasData()).toBe(false)
    expect(emptyItem.getNameTranslate()).toBeUndefined()
    expect(emptyItem.getDescriptionTranslate()).toBeUndefined()

    expect(nullItem.hasData()).toBe(false)
  })

  it('exposes role getters, wrapped createdOriginData, and permissions', () => {
    const item = new CmsRoleItem(sampleRole)

    expect(item.hasData()).toBe(true)
    expect(item.isActive()).toBe(true)
    expect(item.isCode('super_admin')).toBe(true)
    expect(item.isSystem()).toBe(true)
    expect(item.hasPermission('admin:access')).toBe(true)
    expect(item.hasPermission('admin:super')).toBe(false)
    expect(item.getId()).toBe(1)
    expect(item.getCode()).toBe('super_admin')
    expect(item.getName()).toBe('cms-role-super_admin')
    expect(item.getDescription()).toBe('cms-role-super_admin_description')
    expect(item.getSystemStatus()).toBe('active')
    expect(item.getCreatedOrigin()).toBe('system')
    expect(item.getCreatedOriginData()?.isSystem()).toBe(true)
    expect(item.getCreatedAt()).toBe('2026-12-16T12:56:42.484Z')
    expect(item.getUpdatedAt()).toBe('2026-12-16T12:56:42.484Z')
    expect(item.getPermissionCodes()).toEqual(['admin:access', 'admin:all'])
    expect(item.getPermissions().getLength()).toBe(2)
    expect(item.getData()).toEqual(sampleRole)
  })

  it('checks code-only permissions and lazily caches wrapped relations', () => {
    const item = new CmsRoleItem({
      ...sampleRole,
      createdOrigin: 'admin',
      createdOriginData: undefined,
      permissions: ['users:read'],
      permissionsData: []
    })

    expect(item.isSystem()).toBe(false)
    expect(item.getCreatedOriginData()).toBeUndefined()
    expect(item.hasPermission('users:read')).toBe(true)
    expect(item.getPermissions()).toBe(item.getPermissions())

    const fullItem = new CmsRoleItem(sampleRole)
    expect(fullItem.getCreatedOriginData()).toBe(fullItem.getCreatedOriginData())
    expect(fullItem.getPermissions()).toBe(fullItem.getPermissions())
  })

  it('translates name and description via Translate.getSync()', () => {
    const translateSpy = vi.spyOn(Translate, 'getSync').mockImplementation((code) => {
      if (code === 'cms-role-super_admin') {
        return 'Super Admin'
      }

      if (code === 'cms-role-super_admin_description') {
        return 'Full system access'
      }

      return code
    })

    const item = new CmsRoleItem(sampleRole)

    expect(item.getNameTranslate()).toBe('Super Admin')
    expect(item.getDescriptionTranslate()).toBe('Full system access')
    expect(translateSpy).toHaveBeenCalledWith('cms-role-super_admin')
    expect(translateSpy).toHaveBeenCalledWith('cms-role-super_admin_description')

    translateSpy.mockRestore()
  })
})
