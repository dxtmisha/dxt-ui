import { defineComponent, h } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'
import { GlobalServer, Translate } from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../classes/CmsApiPath'
import { CmsIcon } from '../../../classes/CmsIcon'
import { initCms } from '../initCms'
import { CMS_GLOBAL_DEFAULTS } from '../initCmsGlobal'

import { CmsGlobalKey } from '../../../types/cmsInitTypes'

describe('initCms', () => {
  beforeEach(() => {
    CmsApiPath.reset()
    CmsIcon.reset()
  })

  afterEach(() => {
    CmsApiPath.reset()
    CmsIcon.reset()
    vi.restoreAllMocks()
  })

  it('registers default components, translations, and default global settings', () => {
    const addListSpy = vi.spyOn(ComponentStorage, 'addList')
    const addSyncByFileSpy = vi.spyOn(Translate, 'addSyncByFile')
    const addSyncByLocationSpy = vi.spyOn(Translate, 'addSyncByLocation')
    const globalAddSpy = vi.spyOn(GlobalServer, 'add').mockImplementation(() => undefined)

    initCms()

    expect(addListSpy).toHaveBeenCalledTimes(1)
    expect(addSyncByFileSpy).toHaveBeenCalledTimes(1)
    expect(addSyncByLocationSpy).toHaveBeenCalledTimes(1)
    expect(globalAddSpy).toHaveBeenCalledWith({
      ...CMS_GLOBAL_DEFAULTS
    })
  })

  it('applies custom components, translations, API path overrides, and global options', () => {
    const addListSpy = vi.spyOn(ComponentStorage, 'addList')
    const addSyncByFileSpy = vi.spyOn(Translate, 'addSyncByFile')
    const addSyncByLocationSpy = vi.spyOn(Translate, 'addSyncByLocation')
    const globalAddSpy = vi.spyOn(GlobalServer, 'add').mockImplementation(() => undefined)
    const CustomButton = defineComponent({
      name: 'CustomButton',
      setup() {
        return () => h('button')
      }
    })
    const customTranslateFiles = {
      en: async () => ({ 'custom-key': 'Custom value' })
    }
    const customTranslateLocations = {
      en: { 'custom-sync-key': 'Custom sync value' }
    }

    initCms({
      apiBasePath: '/custom/cms',
      apiPathList: {
        'auth:login': 'sign-in'
      },
      components: [
        {
          name: 'button',
          component: CustomButton
        }
      ],
      icons: {
        'theme-light': 'wb_sunny'
      },
      translateFiles: customTranslateFiles,
      translateLocations: customTranslateLocations,
      global: {
        [CmsGlobalKey.passwordResetSms]: true
      }
    })

    expect(addListSpy).toHaveBeenCalledTimes(2)
    expect(addSyncByFileSpy).toHaveBeenCalledTimes(2)
    expect(addSyncByFileSpy).toHaveBeenLastCalledWith(customTranslateFiles)
    expect(addSyncByLocationSpy).toHaveBeenCalledTimes(2)
    expect(addSyncByLocationSpy).toHaveBeenLastCalledWith(customTranslateLocations)
    expect(CmsApiPath.getBasePath()).toBe('/custom/cms')
    expect(CmsApiPath.getUrl('auth:login')).toBe('/custom/cms/sign-in')
    expect(CmsIcon.get('theme-light')).toBe('wb_sunny')
    expect(globalAddSpy).toHaveBeenCalledWith({
      ...CMS_GLOBAL_DEFAULTS,
      [CmsGlobalKey.passwordResetSms]: true
    })
  })
})
