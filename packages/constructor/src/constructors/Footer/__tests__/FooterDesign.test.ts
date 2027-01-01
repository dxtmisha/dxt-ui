// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { createApp, h, ref } from 'vue'

import './testWarnings'
import { TestFooter } from './footerTestComponent'

describe('FooterDesign', () => {
  it('exposes the root element', () => {
    const instance = ref<{ elementHtml?: HTMLElement }>()
    const root = document.createElement('div')
    const app = createApp({ setup: () => () => h(TestFooter, { ref: instance }) })

    app.mount(root)
    expect(instance.value?.elementHtml).toBe(root.querySelector('footer'))
    app.unmount()
  })
})
