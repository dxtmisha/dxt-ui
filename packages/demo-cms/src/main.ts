import { uiCreateApp } from '@dxtmisha/nitro-basic'
import { d1MakeIcons } from '@dxtmisha/d1/media'
import { CmsGlobalKey, dxtCmsPlugin } from '@dxtmisha/cms'

import '@dxtmisha/d1/style.css'
import '@dxtmisha/cms/style.css'

import App from './App.vue'
import { routes } from './router'

import './style.scss'

d1MakeIcons()

export function createApp() {
  return uiCreateApp(App, {
    appRouter: {
      routes
    },
    plugins: [
      {
        plugin: dxtCmsPlugin,
        options: {
          global: {
            [CmsGlobalKey.baseUrl]: '/',
            [CmsGlobalKey.title]: 'Demo CMS',
            [CmsGlobalKey.passwordResetSms]: true
          }
        }
      }
    ]
  })
}
