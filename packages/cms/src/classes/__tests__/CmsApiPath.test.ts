import { afterEach, describe, expect, it } from 'vitest'

import { CmsApiPath } from '../CmsApiPath'
import { DEFAULT_CMS_BASE_PATH } from '../../types/cmsUserTypes'

describe('CmsApiPath', () => {
  afterEach(() => {
    CmsApiPath.reset()
  })

  it('returns default base path, updates it via set(), and restores via reset()', () => {
    expect(CmsApiPath.get()).toBe(DEFAULT_CMS_BASE_PATH)
    expect(CmsApiPath.getUrl('/auth/me')).toBe('/api/cms/auth/me')

    expect(CmsApiPath.set('/custom/cms')).toBe(CmsApiPath)
    expect(CmsApiPath.get()).toBe('/custom/cms')
    expect(CmsApiPath.getUrl('/auth/me')).toBe('/custom/cms/auth/me')

    expect(CmsApiPath.reset()).toBe(CmsApiPath)
    expect(CmsApiPath.get()).toBe(DEFAULT_CMS_BASE_PATH)
  })
})
