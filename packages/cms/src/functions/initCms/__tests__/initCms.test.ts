// @vitest-environment jsdom
import { defineComponent, h } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'
import { GlobalServer, Registry, Translate } from '@dxtmisha/functional-basic'

import { CmsApiPath } from '../../../classes/CmsApiPath'
import { CmsIcon } from '../../../classes/CmsIcon'
import { useCmsSections } from '../../../composables/useCmsSections'
import { initCms } from '../initCms'
import { CMS_GLOBAL_DEFAULTS } from '../initCmsGlobal'

import { CmsGlobalKey } from '../../../types/cmsInitTypes'
import { CmsNavigationGroup } from '../../../types/cmsNavigationTypes'

describe('initCms', () => {
  beforeEach(() => {
    CmsApiPath.reset()
    CmsIcon.reset()
    Registry.reset()
    useCmsSections().destroyExecute?.()
  })

  afterEach(() => {
    CmsApiPath.reset()
    CmsIcon.reset()
    useCmsSections().destroyExecute?.()
    Registry.reset()
    vi.restoreAllMocks()
  })

  it('registers default components, translations, global settings, and returns a created router', () => {
    const addListSpy = vi.spyOn(ComponentStorage, 'addList')
    const addSyncByFileSpy = vi.spyOn(Translate, 'addSyncByFile')
    const addSyncByLocationSpy = vi.spyOn(Translate, 'addSyncByLocation')
    const globalAddSpy = vi.spyOn(GlobalServer, 'add').mockImplementation(() => undefined)

    const result = initCms()

    expect(addListSpy).toHaveBeenCalledTimes(1)
    expect(addSyncByFileSpy).toHaveBeenCalledTimes(1)
    expect(addSyncByLocationSpy).toHaveBeenCalledTimes(1)
    expect(globalAddSpy).toHaveBeenCalledWith({
      ...CMS_GLOBAL_DEFAULTS
    })
    expect(result.router).toBeDefined()
    expect(typeof result.router.addRoute).toBe('function')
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

    const existingRouter = createRouter({
      history: createMemoryHistory(),
      routes: []
    })

    Registry.add({
      id: 'users',
      group: CmsNavigationGroup.top,
      data: {
        path: '/users',
        component: CustomButton
      }
    })

    const result = initCms({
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
      },
      router: existingRouter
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
    expect(result.router).toBe(existingRouter)
    expect(existingRouter.hasRoute('users')).toBe(true)
  })
})
