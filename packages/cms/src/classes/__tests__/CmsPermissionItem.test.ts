import { describe, expect, it, vi } from 'vitest'
import { Translate } from '@dxtmisha/functional'

import { CmsPermissionItem } from '../CmsPermissionItem'
import type { CmsPermission } from '../../types/user/cmsPermissionTypes'

const samplePermission: CmsPermission = {
  id: 1,
  systemStatus: 'active',
  createdAt: '2026-12-16T12:56:42.479Z',
  updatedAt: '2026-12-16T12:56:42.479Z',
  code: 'admin:access',
  name: 'cms-permission-admin_access',
  description: 'cms-permission-admin_access_description',
  createdOrigin: 'system'
}

describe('CmsPermissionItem', () => {
  it('handles empty and null initialization', () => {
    const emptyItem = new CmsPermissionItem()
    const nullItem = new CmsPermissionItem(null)

    expect(emptyItem.hasData()).toBe(false)
    expect(emptyItem.isActive()).toBe(false)
    expect(emptyItem.isCode('admin:access')).toBe(false)
    expect(emptyItem.isSystem()).toBe(false)
    expect(emptyItem.getData()).toBeUndefined()
    expect(emptyItem.getId()).toBeUndefined()
    expect(emptyItem.getCode()).toBeUndefined()
    expect(emptyItem.getName()).toBeUndefined()
    expect(emptyItem.getNameTranslate()).toBeUndefined()
    expect(emptyItem.getDescription()).toBeUndefined()
    expect(emptyItem.getDescriptionTranslate()).toBeUndefined()
    expect(emptyItem.getSystemStatus()).toBeUndefined()
    expect(emptyItem.getCreatedOrigin()).toBeUndefined()
    expect(emptyItem.getCreatedAt()).toBeUndefined()
    expect(emptyItem.getUpdatedAt()).toBeUndefined()

    expect(nullItem.hasData()).toBe(false)
  })

  it('exposes permission getters, status flags, and raw timestamps', () => {
    const item = new CmsPermissionItem(samplePermission)

    expect(item.hasData()).toBe(true)
    expect(item.isActive()).toBe(true)
    expect(item.isCode('admin:access')).toBe(true)
    expect(item.isCode('admin:all')).toBe(false)
    expect(item.isSystem()).toBe(true)
    expect(item.getId()).toBe(1)
    expect(item.getCode()).toBe('admin:access')
    expect(item.getName()).toBe('cms-permission-admin_access')
    expect(item.getDescription()).toBe('cms-permission-admin_access_description')
    expect(item.getSystemStatus()).toBe('active')
    expect(item.getCreatedOrigin()).toBe('system')
    expect(item.getCreatedAt()).toBe('2026-12-16T12:56:42.479Z')
    expect(item.getUpdatedAt()).toBe('2026-12-16T12:56:42.479Z')
    expect(item.getData()).toEqual(samplePermission)
  })

  it('detects non-system origin permissions', () => {
    const item = new CmsPermissionItem({
      ...samplePermission,
      createdOrigin: 'admin',
      description: null
    })

    expect(item.isSystem()).toBe(false)
    expect(item.getCreatedOrigin()).toBe('admin')
    expect(item.getDescription()).toBeNull()
    expect(item.getDescriptionTranslate()).toBeUndefined()
  })

  it('translates name and description via Translate.getSync()', () => {
    const translateSpy = vi.spyOn(Translate, 'getSync').mockImplementation((code) => {
      if (code === 'cms-permission-admin_access') {
        return 'Admin access'
      }

      if (code === 'cms-permission-admin_access_description') {
        return 'Allows access to the admin panel'
      }

      return code
    })

    const item = new CmsPermissionItem(samplePermission)

    expect(item.getNameTranslate()).toBe('Admin access')
    expect(item.getDescriptionTranslate()).toBe('Allows access to the admin panel')
    expect(translateSpy).toHaveBeenCalledWith('cms-permission-admin_access')
    expect(translateSpy).toHaveBeenCalledWith('cms-permission-admin_access_description')

    translateSpy.mockRestore()
  })
})
