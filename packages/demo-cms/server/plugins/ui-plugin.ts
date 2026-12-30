import { definePlugin } from 'nitro'
import { initPluginBasic } from '@dxtmisha/nitro-basic/plugin'

export default definePlugin((nitroApp) => {
  initPluginBasic(nitroApp as Parameters<typeof initPluginBasic>[0])

  console.log('UI plugin initialized')
})
