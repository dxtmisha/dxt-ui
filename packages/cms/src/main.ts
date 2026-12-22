import { createApp } from 'vue'
import { ComponentStorage } from '@dxtmisha/functional'
import { Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'
import { d1MakeIcons } from '@dxtmisha/d1/media'
import '@dxtmisha/d1/style.css'
import '@dxtmisha/test/style.css'

import App from './App.vue'
import { cmsComponentList } from './media/components/cmsComponentList'
import translateEn from './media/translate/translate-en'

import './media/translate/translate'
import './style.scss'

d1MakeIcons()
ComponentStorage.addList(cmsComponentList)
Translate.addSyncByLocation({
  [TRANSLATE_GLOBAL_PREFIX]: translateEn
})

createApp(App).mount('#app')
