// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { createApp, h, ref } from 'vue'

import './testWarnings'
import { TestSocialList } from './socialListTestComponent'

describe('SocialListDesign', () => {
  it('exposes the root element', () => {
    const instance = ref<{ elementHtml?: HTMLElement }>()
    const root = document.createElement('div')
    const app = createApp({ setup: () => () => h(TestSocialList, { ref: instance }) })

    app.mount(root)
    expect(instance.value?.elementHtml).toBe(root.firstElementChild)
    app.unmount()
  })
})
