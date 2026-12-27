import { createApp } from 'vue'
import { d1MakeIcons } from '@dxtmisha/d1/media'
import '@dxtmisha/d1/style.css'
import '@dxtmisha/test/style.css'

import { initCms } from './functions/initCms/initCms'

import App from './App.vue'

import { CmsGlobalKey } from './types/cmsInitTypes'

import './style.scss'

d1MakeIcons()
initCms({
  global: {
    [CmsGlobalKey.passwordResetSms]: true
  }
})

createApp(App).mount('#app')
