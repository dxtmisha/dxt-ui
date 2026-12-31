// @vitest-environment jsdom
import { createApp, h } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, describe, expect, it, vi } from 'vitest'

import * as initCmsModule from '../initCms/initCms'
import { dxtCmsPlugin } from '../dxtCmsPlugin'

import { CmsGlobalKey, type CmsInitOptions } from '../../types/cmsInitTypes'

describe('dxtCmsPlugin', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('calls initCms with empty options when installed without arguments', () => {
    const router = createRouter({ history: createMemoryHistory(), routes: [] })
    const initCmsSpy = vi.spyOn(initCmsModule, 'initCms').mockReturnValue({ router })
    const app = createApp({ render: () => h('div') })

    app.use(dxtCmsPlugin)

    expect(initCmsSpy).toHaveBeenCalledTimes(1)
    expect(initCmsSpy).toHaveBeenCalledWith({})
  })

  it('forwards custom CmsInitOptions to initCms on app.use', () => {
    const router = createRouter({ history: createMemoryHistory(), routes: [] })
    const initCmsSpy = vi.spyOn(initCmsModule, 'initCms').mockReturnValue({ router })
    const app = createApp({ render: () => h('div') })
    const options: CmsInitOptions = {
      apiBasePath: '/custom/cms',
      global: {
        [CmsGlobalKey.title]: 'Custom CMS'
      }
    }

    app.use(dxtCmsPlugin, options)

    expect(initCmsSpy).toHaveBeenCalledTimes(1)
    expect(initCmsSpy).toHaveBeenCalledWith(options)
  })
})
