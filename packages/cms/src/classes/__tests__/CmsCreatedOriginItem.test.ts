import { describe, expect, it, vi } from 'vitest'
import { Translate } from '@dxtmisha/functional'

import { CmsCreatedOriginItem } from '../CmsCreatedOriginItem'
import type { CmsCreatedOrigin } from '../../types/cmsCreatedOriginTypes'

const sampleAdminOrigin: CmsCreatedOrigin = {
  id: 2,
  systemStatus: 'active',
  createdAt: '2026-12-16T12:56:42.470Z',
  updatedAt: '2026-12-16T12:56:42.470Z',
  code: 'admin',
  name: 'cms-created_origin-admin',
  description: 'cms-created_origin-admin_description'
}

describe('CmsCreatedOriginItem', () => {
  it('handles empty and null initialization', () => {
    const emptyItem = new CmsCreatedOriginItem()
    const nullItem = new CmsCreatedOriginItem(null)

    expect(emptyItem.hasData()).toBe(false)
    expect(emptyItem.isActive()).toBe(false)
    expect(emptyItem.isCode('admin')).toBe(false)
    expect(emptyItem.isSystem()).toBe(false)
    expect(emptyItem.getData()).toBeUndefined()
    expect(emptyItem.getId()).toBeUndefined()
    expect(emptyItem.getCode()).toBeUndefined()
    expect(emptyItem.getName()).toBeUndefined()
    expect(emptyItem.getNameTranslate()).toBeUndefined()
    expect(emptyItem.getDescription()).toBeUndefined()
    expect(emptyItem.getDescriptionTranslate()).toBeUndefined()
    expect(emptyItem.getSystemStatus()).toBeUndefined()
    expect(emptyItem.getCreatedAt()).toBeUndefined()
    expect(emptyItem.getUpdatedAt()).toBeUndefined()

    expect(nullItem.hasData()).toBe(false)
  })

  it('exposes createdOriginData getters, status flags, and raw timestamps', () => {
    const item = new CmsCreatedOriginItem(sampleAdminOrigin)

    expect(item.hasData()).toBe(true)
    expect(item.isActive()).toBe(true)
    expect(item.isCode('admin')).toBe(true)
    expect(item.isCode('system')).toBe(false)
    expect(item.isSystem()).toBe(false)
    expect(item.getId()).toBe(2)
    expect(item.getCode()).toBe('admin')
    expect(item.getName()).toBe('cms-created_origin-admin')
    expect(item.getDescription()).toBe('cms-created_origin-admin_description')
    expect(item.getSystemStatus()).toBe('active')
    expect(item.getCreatedAt()).toBe('2026-12-16T12:56:42.470Z')
    expect(item.getUpdatedAt()).toBe('2026-12-16T12:56:42.470Z')
  })

  it('detects system origin and preserves null description and raw timestamps', () => {
    const item = new CmsCreatedOriginItem({
      ...sampleAdminOrigin,
      code: 'system',
      systemStatus: 'archived',
      description: null,
      createdAt: '2026-12-16',
      updatedAt: '2026-12-16T12:56:42.470Z'
    })

    expect(item.isCode('system')).toBe(true)
    expect(item.isSystem()).toBe(true)
    expect(item.isActive()).toBe(false)
    expect(item.getDescription()).toBeNull()
    expect(item.getDescriptionTranslate()).toBeUndefined()
    expect(item.getCreatedAt()).toBe('2026-12-16')
    expect(item.getUpdatedAt()).toBe('2026-12-16T12:56:42.470Z')
    expect(item.getData()).toBeDefined()
  })

  it('translates name and description via Translate.getSync()', () => {
    const translateSpy = vi.spyOn(Translate, 'getSync').mockImplementation((code) => {
      if (code === 'cms-created_origin-admin') {
        return 'Administrator'
      }

      if (code === 'cms-created_origin-admin_description') {
        return 'Created by administrator'
      }

      return code
    })

    const item = new CmsCreatedOriginItem(sampleAdminOrigin)

    expect(item.getNameTranslate()).toBe('Administrator')
    expect(item.getDescriptionTranslate()).toBe('Created by administrator')
    expect(translateSpy).toHaveBeenCalledWith('cms-created_origin-admin')
    expect(translateSpy).toHaveBeenCalledWith('cms-created_origin-admin_description')

    translateSpy.mockRestore()
  })
})
