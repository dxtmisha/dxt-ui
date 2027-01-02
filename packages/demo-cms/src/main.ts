import { uiCreateApp } from '@dxtmisha/nitro-basic/client'
import { d1MakeIcons } from '@dxtmisha/d1/media'
import { CmsGlobalKey, dxtCmsPlugin } from '@dxtmisha/cms'

import '@dxtmisha/d1/style.css'
import '@dxtmisha/cms/style.css'

import App from './App.vue'
import { initNavigation } from './navigation'
import { routes } from './router'

import './style.scss'

d1MakeIcons()
initNavigation()

export function createApp() {
  return uiCreateApp(App, {
    appRouter: {
      routes
    },
    init: (app, router) => {
      app.use(dxtCmsPlugin, {
        router,
        global: {
          [CmsGlobalKey.baseUrl]: '/',
          [CmsGlobalKey.title]: 'Demo CMS',
          [CmsGlobalKey.passwordResetSms]: true
        }
      })
    }
  })
}
