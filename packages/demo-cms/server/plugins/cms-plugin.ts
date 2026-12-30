import { definePlugin } from 'nitro'
import { initPluginCmsNitro } from '@dxtmisha/cms-nitro'

import { createCmsOptions } from '../utils/createCmsOptions'

export default definePlugin(async (nitroApp) => {
  await initPluginCmsNitro(nitroApp, createCmsOptions())

  console.log('CMS plugin initialized')
})
