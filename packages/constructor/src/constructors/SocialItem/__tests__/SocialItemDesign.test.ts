// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { createApp, h, ref } from 'vue'

import './testWarnings'
import { TestSocialItem } from './socialTestComponents'

describe('SocialItemDesign', () => {
  it('exposes the root element', () => {
    const instance = ref<{ elementHtml?: HTMLElement }>()
    const root = document.createElement('div')
    const app = createApp({
      setup: () => () => h(TestSocialItem, { ref: instance, type: 'github', value: 'dxtmisha' })
    })

    app.mount(root)
    expect(instance.value?.elementHtml).toBe(root.querySelector('a'))
    app.unmount()
  })

  it('keeps the accessible name and rel set by the caller', () => {
    const root = document.createElement('div')
    const app = createApp({
      setup: () => () => h(TestSocialItem, {
        'type': 'github',
        'value': 'dxtmisha',
        'icon': 'code',
        'aria-label': 'Source code',
        'rel': 'me'
      })
    })

    app.mount(root)
    const link = root.querySelector('a')

    expect(link?.getAttribute('aria-label')).toBe('Source code')
    expect(link?.getAttribute('rel')).toBe('me')
    expect(link?.getAttribute('href')).toBe('https://github.com/dxtmisha')
    app.unmount()
  })

  it('keeps the slot text in the accessible name', () => {
    const root = document.createElement('div')
    const app = createApp({
      setup: () => () => h(TestSocialItem, { type: 'github', value: 'dxtmisha', icon: 'code' }, { default: () => '1.2k' })
    })

    app.mount(root)
    const link = root.querySelector('a')

    expect(link?.hasAttribute('aria-label')).toBe(false)
    expect(link?.textContent).toContain('GitHub1.2k')
    app.unmount()
  })
})
