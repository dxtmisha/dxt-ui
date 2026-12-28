// @vitest-environment jsdom
import { createApp, defineComponent, h } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

vi.mock('../../components/CmsAuthorization/CmsAuthorization.vue', () => ({
  default: defineComponent({
    name: 'CmsAuthorizationStub',
    props: ['mode'],
    setup(props) {
      return () => h('div', {
        'class': 'test-cms-authorization',
        'data-mode': props.mode ?? 'default'
      }, 'Authorization stub')
    }
  })
}))

import {
  CMS_DEFAULT_AUTHORIZATION_BACKGROUND,
  CMS_DEFAULT_FOOTER,
  CMS_DEFAULT_TITLE
} from '../../functions/initCms/initCmsGlobal'

import { CmsGlobalKey } from '../../types/cmsInitTypes'
import CmsAuthorizationPage from '../CmsAuthorizationPage.vue'

const cleanups: Array<() => void> = []

function registerStubs(): void {
  ComponentStorage.addList([
    {
      name: 'image-cover',
      component: defineComponent({
        props: ['value'],
        setup(props) {
          return () => h('div', {
            'class': 'test-image-cover',
            'data-value': props.value
          })
        }
      })
    },
    {
      name: 'header',
      component: defineComponent({
        props: ['label'],
        setup(props) {
          return () => h('h1', { class: 'test-header' }, props.label)
        }
      })
    },
    {
      name: 'surface-card',
      component: defineComponent({
        setup(_props, { slots }) {
          return () => h('div', { class: 'test-surface-card' }, slots.default?.())
        }
      })
    }
  ])
}

function mountPage(): HTMLDivElement {
  const host = document.createElement('div')
  document.body.appendChild(host)

  const app = createApp({
    render() {
      return h(CmsAuthorizationPage)
    }
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return host
}

describe('CmsAuthorizationPage', () => {
  beforeEach(() => {
    registerStubs()
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    vi.restoreAllMocks()
  })

  it('renders default title, footer, background image, and centered CmsAuthorization card', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((_name: string, defaultValue?: unknown) => defaultValue as never)

    const host = mountPage()

    expect(host.querySelector('.test-image-cover')?.getAttribute('data-value')).toBe(CMS_DEFAULT_AUTHORIZATION_BACKGROUND)
    expect(host.querySelector('.test-header')?.textContent).toBe(CMS_DEFAULT_TITLE)
    expect(host.querySelector('.test-surface-card .test-cms-authorization')).not.toBeNull()
    expect(host.querySelector('.cms-authorization-page__footer')?.textContent?.trim()).toBe(CMS_DEFAULT_FOOTER)
  })

  it('applies custom title, footer, and background image from GlobalServer and hides empty ones', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.title) {
        return 'My Admin Panel'
      }
      if (name === CmsGlobalKey.footer) {
        return '© 2026 Acme Corp · v2.0.0'
      }
      if (name === CmsGlobalKey.authorizationBackground) {
        return ''
      }

      return defaultValue as never
    })

    const host = mountPage()

    expect(host.querySelector('.test-image-cover')).toBeNull()
    expect(host.querySelector('.test-header')?.textContent).toBe('My Admin Panel')
    expect(host.querySelector('.cms-authorization-page__footer')?.textContent?.trim()).toBe('© 2026 Acme Corp · v2.0.0')
  })
})
