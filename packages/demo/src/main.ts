import { uiCreateApp } from '@dxtmisha/nitro-basic/client'
import { Geo, Icons } from '@dxtmisha/functional'
import { ServerStorage } from '@dxtmisha/functional-basic'
import { d1MakeIcons } from '@dxtmisha/d1/media'
import { initMaps, MapProvider } from '@dxtmisha/maps'
import { registerFileIcons } from '@dxtmisha/media/files'
import { UsSvg, VnSvg } from '@dxtmisha/media/flags'
import { registerSocialIcons } from '@dxtmisha/media/socials'

import { dxtCmsPlugin } from '../../cms/src/functions/dxtCmsPlugin'
import { CmsGlobalKey } from '../../cms/src/types/cmsInitTypes'

import App from './App.vue'
import { registerEmulators } from './media/emulators/emulators'
import { routes } from './router'

import '@dxtmisha/d1/style.css'
import './style.scss'

d1MakeIcons()
registerFileIcons()
registerSocialIcons()
Icons.add('flag-us', UsSvg)
Icons.add('flag-vn', VnSvg)
const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
initMaps({
  provider: googleMapsApiKey ? MapProvider.google : MapProvider.openStreetMap,
  providers: {
    openStreetMap: {
      email: 'demo@dxt-ui.dev'
    },
    ...(googleMapsApiKey
      ? {
          google: {
            apiKey: googleMapsApiKey
          }
        }
      : {})
  }
})
// Emulators are registered at import time, before any request context exists / Эмуляторы регистрируются при импорте, когда контекста запроса ещё нет
ServerStorage.setErrorStatus(true)
registerEmulators()
ServerStorage.setErrorStatus(false)

export function createApp() {
  return uiCreateApp(App, {
    api: {
      preparation: async () => {
        console.log(Geo.getLanguage())
      }
    },
    appRouter: {
      routes,
      options: {
        scrollBehavior: () => ({ top: 0, left: 0 })
      }
    },
    plugins: [
      {
        plugin: dxtCmsPlugin,
        options: {
          global: {
            [CmsGlobalKey.passwordResetSms]: true
          }
        }
      }
    ]
  })
}
