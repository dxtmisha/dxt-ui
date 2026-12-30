// @vitest-environment jsdom
import { createApp, defineComponent, h, nextTick, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const isUserAuthenticated = ref(false)
const userLoading = ref(false)
const initUser = vi.fn()

vi.mock('../../../composables/useCmsUser', () => ({
  useCmsUser: () => ({
    isUserAuthenticated,
    userLoading,
    initUser
  })
}))

vi.mock('../../../pages/CmsAuthorizationPage.vue', () => ({
  default: defineComponent({
    name: 'CmsAuthorizationPageStub',
    setup() {
      return () => h('div', { class: 'test-authorization-page' }, 'Auth page')
    }
  })
}))

vi.mock('../../../pages/CmsMainPage.vue', () => ({
  default: defineComponent({
    name: 'CmsMainPageStub',
    setup() {
      return () => h('div', { class: 'test-main-page' }, 'Main page')
    }
  })
}))

import CmsApp from '../CmsApp.vue'

const cleanups: Array<() => void> = []

function mountApp(slot?: () => unknown): HTMLDivElement {
  const host = document.createElement('div')
  document.body.appendChild(host)

  const app = createApp({
    render() {
      return h(CmsApp, null, slot ? { default: slot } : undefined)
    }
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return host
}

describe('CmsApp', () => {
  beforeEach(() => {
    isUserAuthenticated.value = false
    userLoading.value = false
    initUser.mockClear()
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    vi.restoreAllMocks()
  })

  it('calls initUser() and renders CmsAuthorizationPage when unauthenticated and not loading', () => {
    const host = mountApp()

    expect(initUser).toHaveBeenCalledTimes(1)
    expect(host.querySelector('.test-authorization-page')).not.toBeNull()
    expect(host.querySelector('.test-main-page')).toBeNull()
  })

  it('waits while initial auth check is loading without flashing CmsAuthorizationPage', async () => {
    userLoading.value = true
    const host = mountApp()

    expect(host.querySelector('.test-authorization-page')).toBeNull()
    expect(host.querySelector('.test-main-page')).toBeNull()

    isUserAuthenticated.value = true
    userLoading.value = false
    await nextTick()

    expect(host.querySelector('.test-main-page')).not.toBeNull()
    expect(host.querySelector('.test-authorization-page')).toBeNull()
  })

  it('renders custom default slot when authenticated and slot is provided', () => {
    isUserAuthenticated.value = true
    const host = mountApp(() => h('div', { class: 'test-custom-slot' }, 'Custom workspace'))

    expect(host.querySelector('.test-custom-slot')?.textContent).toBe('Custom workspace')
    expect(host.querySelector('.test-main-page')).toBeNull()
  })
})
