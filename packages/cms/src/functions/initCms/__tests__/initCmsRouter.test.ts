// @vitest-environment jsdom
import { defineComponent, h, nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { RouterItemRef } from '@dxtmisha/functional'
import { Registry } from '@dxtmisha/functional-basic'

import { useCmsNavigation } from '../../../composables/useCmsNavigation'
import { useCmsSections } from '../../../composables/useCmsSections'
import { initCmsRouter } from '../initCmsRouter'

import { CmsNavigationGroup } from '../../../types/cmsNavigationTypes'

const DummyPage = defineComponent({
  name: 'DummyPage',
  setup() {
    return () => h('div')
  }
})

describe('initCmsRouter', () => {
  beforeEach(() => {
    Registry.reset()
    useCmsNavigation().destroyExecute?.()
    useCmsSections().destroyExecute?.()
  })

  afterEach(() => {
    useCmsNavigation().destroyExecute?.()
    useCmsSections().destroyExecute?.()
    Registry.reset()
    vi.restoreAllMocks()
  })

  it('creates a new router with active CMS routes when no router is passed', () => {
    Registry.addList([
      {
        id: 'dashboard',
        group: CmsNavigationGroup.top,
        priority: 100,
        data: { path: '/dashboard', component: DummyPage }
      },
      {
        id: 'external',
        group: CmsNavigationGroup.top,
        data: { href: 'https://example.com' }
      },
      {
        id: 'logout',
        group: CmsNavigationGroup.bottom,
        data: { label: 'Logout' },
        execute: () => {}
      },
      {
        id: 'settings',
        group: CmsNavigationGroup.bottom,
        data: { path: '/settings', component: DummyPage }
      }
    ])

    const router = initCmsRouter()

    expect(router.hasRoute('dashboard')).toBe(true)
    expect(router.hasRoute('settings')).toBe(true)
    expect(router.hasRoute('external')).toBe(false)
    expect(router.hasRoute('logout')).toBe(false)
    expect(RouterItemRef.get()).toBe(router)
  })

  it('adds CMS routes to an existing router without overwriting existing routes by name', () => {
    const existingRouter = createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/custom-home',
          name: 'dashboard',
          component: DummyPage
        }
      ]
    })

    Registry.addList([
      {
        id: 'dashboard',
        group: CmsNavigationGroup.top,
        data: { path: '/dashboard', component: DummyPage }
      },
      {
        id: 'users',
        group: CmsNavigationGroup.top,
        data: { path: '/users', component: DummyPage }
      }
    ])

    const returnedRouter = initCmsRouter(existingRouter)

    expect(returnedRouter).toBe(existingRouter)
    expect(existingRouter.hasRoute('users')).toBe(true)
    expect(existingRouter.getRoutes().find(route => route.name === 'dashboard')?.path).toBe('/custom-home')
    expect(RouterItemRef.get()).toBe(existingRouter)
  })

  it('dynamically adds and removes CMS routes when Registry changes without removing pre-existing routes', async () => {
    const existingRouter = createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/app-home',
          name: 'app-home',
          component: DummyPage
        }
      ]
    })

    Registry.add({
      id: 'dashboard',
      group: CmsNavigationGroup.top,
      data: { path: '/dashboard', component: DummyPage }
    })

    initCmsRouter(existingRouter)
    expect(existingRouter.hasRoute('dashboard')).toBe(true)
    expect(existingRouter.hasRoute('app-home')).toBe(true)

    Registry.add({
      id: 'reports',
      group: CmsNavigationGroup.top,
      data: { path: '/reports', component: DummyPage }
    })
    await nextTick()

    expect(existingRouter.hasRoute('reports')).toBe(true)

    Registry.remove('dashboard')
    await nextTick()

    expect(existingRouter.hasRoute('dashboard')).toBe(false)
    expect(existingRouter.hasRoute('reports')).toBe(true)
    expect(existingRouter.hasRoute('app-home')).toBe(true)
  })

  it('synchronizes useCmsNavigation().navigationSelected on route changes', async () => {
    const existingRouter = createRouter({
      history: createMemoryHistory(),
      routes: []
    })

    Registry.addList([
      {
        id: 'dashboard',
        group: CmsNavigationGroup.top,
        data: { path: '/dashboard', component: DummyPage }
      },
      {
        id: 'settings',
        group: CmsNavigationGroup.bottom,
        data: { path: '/settings', component: DummyPage }
      }
    ])

    initCmsRouter(existingRouter)

    await existingRouter.push('/dashboard')
    expect(useCmsNavigation().navigationSelected.value).toBe('dashboard')

    await existingRouter.push('/settings')
    expect(useCmsNavigation().navigationSelected.value).toBe('settings')
  })
})
