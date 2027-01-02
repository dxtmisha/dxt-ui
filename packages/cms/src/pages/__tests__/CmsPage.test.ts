// @vitest-environment jsdom
import { computed, createApp, defineComponent, h, nextTick, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

import { CmsUserItem } from '../../classes/CmsUserItem'
import { useCmsNavigation } from '../../composables/useCmsNavigation'
import { CMS_DEFAULT_TITLE } from '../../functions/initCms/initCmsGlobal'

import { CmsGlobalKey } from '../../types/cmsInitTypes'
import { CmsUserStatus, type CmsUser } from '../../types/user/cmsUserTypes'

const currentUser = ref<CmsUser | undefined>(undefined)

vi.mock('../../composables/useCmsUser', () => ({
  useCmsUser: () => ({
    userItem: computed(() => new CmsUserItem(currentUser.value))
  })
}))

vi.mock('../../components/CmsThemeSwitch/CmsThemeSwitch.vue', () => ({
  default: defineComponent({
    name: 'CmsThemeSwitchStub',
    setup() {
      return () => h('div', { class: 'test-theme-switch' })
    }
  })
}))

import CmsPage from '../CmsPage.vue'

const cleanups: Array<() => void> = []

function registerStubs(): void {
  ComponentStorage.addList([
    {
      name: 'button-text',
      component: defineComponent({
        setup() {
          return () => h('button', { type: 'button' })
        }
      })
    },
    {
      name: 'navigation',
      component: defineComponent({
        setup() {
          return () => h('nav', { class: 'test-navigation' })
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
    },
    {
      name: 'alert-success',
      component: defineComponent({
        props: ['label', 'description'],
        setup(props) {
          return () => h('div', {
            'class': 'test-alert-success',
            'data-label': props.label,
            'data-description': props.description
          })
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
      return h(CmsPage)
    }
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return host
}

describe('CmsPage', () => {
  beforeEach(() => {
    currentUser.value = undefined
    useCmsNavigation().toggleNavigationOpen(false)
    registerStubs()
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    vi.restoreAllMocks()
  })

  it('renders default layout with navigation, page title, theme switch, and authenticated user name', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((_name: string, defaultValue?: unknown) => defaultValue as never)
    currentUser.value = {
      id: 1,
      systemStatus: 'active',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
      username: 'admin',
      email: 'admin@example.com',
      phone: null,
      firstName: 'Ada',
      lastName: 'Lovelace',
      middleName: null,
      avatar: null,
      bio: null,
      status: CmsUserStatus.active,
      emailVerifiedAt: null,
      phoneVerifiedAt: null,
      twoFactorEnabled: false,
      lastLoginAt: null,
      metadata: null,
      createdOrigin: null,
      roles: [],
      rolesData: []
    }

    const host = mountPage()

    expect(host.querySelector('.cms-layout-default')).not.toBeNull()
    expect(host.querySelector('.test-navigation')).not.toBeNull()
    expect(host.querySelector('.test-header')?.textContent).toBe(CMS_DEFAULT_TITLE)
    expect(host.querySelector('.test-theme-switch')).not.toBeNull()
    expect(host.querySelector('.test-alert-success')?.getAttribute('data-description')).toBe('Ada Lovelace')
  })

  it('uses custom GlobalServer title and falls back to empty description when user is missing', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.title) {
        return 'Custom CMS'
      }

      return defaultValue as never
    })

    const host = mountPage()

    expect(host.querySelector('.test-header')?.textContent).toBe('Custom CMS')
    expect(host.querySelector('.test-alert-success')?.getAttribute('data-description')).toBe('')
  })

  it('opens the navigation by the menu button and reports the state to assistive technologies', async () => {
    const button = mountPage().querySelector<HTMLButtonElement>('.cms-page__menu')!

    expect(button.getAttribute('aria-expanded')).toBe('false')

    button.click()
    await nextTick()

    expect(useCmsNavigation().navigationOpen.value).toBe(true)
    expect(button.getAttribute('aria-expanded')).toBe('true')
  })
})
