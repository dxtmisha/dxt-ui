import { afterEach, describe, expect, it, vi } from 'vitest'
import { GlobalServer } from '@dxtmisha/functional-basic'

import { CMS_DEFAULT_DESIGN } from '../initCms/initCmsGlobal'
import { getCmsThemeDarkClass } from '../getCmsThemeDarkClass'

import { CmsGlobalKey } from '../../types/cmsInitTypes'

describe('getCmsThemeDarkClass', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('falls back to `${CMS_DEFAULT_DESIGN}-dark` when no global overrides are set', () => {
    vi.spyOn(GlobalServer, 'get').mockReturnValue(undefined)

    expect(getCmsThemeDarkClass()).toBe(`${CMS_DEFAULT_DESIGN}-dark`)
  })

  it('builds `${design}-dark` from CmsGlobalKey.design when explicit dark class is not set', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string) => {
      if (name === CmsGlobalKey.design) {
        return ' m3 '
      }

      return undefined
    })

    expect(getCmsThemeDarkClass()).toBe('m3-dark')
  })

  it('prefers explicit CmsGlobalKey.themeDarkClass over CmsGlobalKey.design', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string) => {
      if (name === CmsGlobalKey.themeDarkClass) {
        return ' app-dark-mode '
      }
      if (name === CmsGlobalKey.design) {
        return 'm3'
      }

      return undefined
    })

    expect(getCmsThemeDarkClass()).toBe('app-dark-mode')
  })
})
