import { uiCreateApp } from '@dxtmisha/nitro-basic/client'
import { ComponentStorage, Geo, Icons } from '@dxtmisha/functional'
import { ServerStorage, Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'
import { d1MakeIcons } from '@dxtmisha/d1/media'
import { registerFileIcons } from '@dxtmisha/media/files'
import { UsSvg, VnSvg } from '@dxtmisha/media/flags'
import { registerSocialIcons } from '@dxtmisha/media/socials'

import { cmsComponentList } from '../../cms/src/media/components/cmsComponentList'
import translateEn from '../../cms/src/media/translate/translate-en'
import '../../cms/src/media/translate/translate'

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
ComponentStorage.addList(cmsComponentList)
Translate.addSyncByLocation({
  [TRANSLATE_GLOBAL_PREFIX]: translateEn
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
    }
  })
}
