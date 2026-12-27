import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { CmsApiPath } from '../../../classes/CmsApiPath'
import { DEFAULT_CMS_BASE_PATH } from '../../../types/cmsApiPathTypes'
import { initCmsApiPath } from '../initCmsApiPath'

describe('initCmsApiPath', () => {
  beforeEach(() => {
    CmsApiPath.reset()
  })

  afterEach(() => {
    CmsApiPath.reset()
  })

  it('keeps default base path and endpoints when called with no arguments', () => {
    initCmsApiPath()

    expect(CmsApiPath.getBasePath()).toBe(DEFAULT_CMS_BASE_PATH)
  })

  it('applies custom base path and endpoint overrides', () => {
    initCmsApiPath('/custom/cms', {
      'auth:login': 'sign-in'
    })

    expect(CmsApiPath.getBasePath()).toBe('/custom/cms')
    expect(CmsApiPath.getUrl('auth:login')).toBe('/custom/cms/sign-in')
  })
})
