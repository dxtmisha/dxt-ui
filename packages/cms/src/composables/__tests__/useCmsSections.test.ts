// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Registry, Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'

import { CmsIcon } from '../../classes/CmsIcon'
import { useCmsSections } from '../useCmsSections'

import { CmsNavigationGroup } from '../../types/cmsNavigationTypes'

describe('useCmsSections', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    Registry.reset()
    CmsIcon.reset()
    useCmsSections().destroyExecute?.()
  })

  afterEach(() => {
    useCmsSections().destroyExecute?.()
    Registry.reset()
    CmsIcon.reset()
    vi.restoreAllMocks()
  })

  it('reactively maps top and bottom Registry groups with priority ordering and icon resolution', () => {
    CmsIcon.set('nav-dashboard', 'space_dashboard')

    Registry.addList([
      {
        id: 'users',
        group: CmsNavigationGroup.top,
        priority: 10,
        data: { label: 'Users', icon: 'group' }
      },
      {
        id: 'dashboard',
        group: CmsNavigationGroup.top,
        priority: 100,
        data: { label: 'Dashboard', icon: 'nav-dashboard' }
      },
      {
        id: 'settings',
        group: CmsNavigationGroup.bottom,
        data: { label: 'Settings' }
      }
    ])

    const sections = useCmsSections()

    expect(sections.sectionsListTop.value.map(item => item.value)).toEqual(['dashboard', 'users'])
    expect(sections.sectionsListTop.value[0]?.icon).toBe('space_dashboard')
    expect(sections.sectionsListBottom.value.map(item => item.value)).toEqual(['settings'])

    Registry.add({
      id: 'analytics',
      group: CmsNavigationGroup.top,
      priority: 200,
      data: { label: 'Analytics' }
    })

    expect(sections.sectionsListTop.value.map(item => item.value)).toEqual([
      'analytics',
      'dashboard',
      'users'
    ])
  })

  it('binds item onClick to execute Registry entry and optional data.onClick', () => {
    const executeSpy = vi.fn()
    const itemClickSpy = vi.fn()

    Registry.add({
      id: 'nav-orders',
      group: CmsNavigationGroup.top,
      data: {
        label: 'Orders',
        value: 'orders-route',
        onClick: itemClickSpy
      },
      execute: executeSpy
    })

    const sections = useCmsSections()
    const item = sections.sectionsListTop.value[0]
    const event = new MouseEvent('click')

    item?.onClick?.(event, { type: 'click', value: 'orders-route' })

    expect(executeSpy).toHaveBeenCalledTimes(1)
    expect(itemClickSpy).toHaveBeenCalledWith(event, { type: 'click', value: 'orders-route' })
  })

  it('excludes inactive Registry entries', () => {
    Registry.addList([
      {
        id: 'visible-admin',
        group: CmsNavigationGroup.top,
        isActive: () => true,
        data: { label: 'Visible Admin' }
      },
      {
        id: 'hidden-admin',
        group: CmsNavigationGroup.top,
        isActive: () => false,
        data: { label: 'Hidden Admin' }
      }
    ])

    const sections = useCmsSections()
    expect(sections.sectionsListTop.value.map(item => item.label)).toEqual(['Visible Admin'])
  })

  it('builds a single sectionsRoutes array for vue-router excluding entries with href or execute', () => {
    const DashboardView = { name: 'DashboardView' }
    const SettingsView = { name: 'SettingsView' }

    Registry.addList([
      {
        id: 'dashboard',
        group: CmsNavigationGroup.top,
        priority: 100,
        data: {
          label: 'Dashboard',
          path: '/dashboard',
          component: DashboardView,
          meta: { requiresAuth: true }
        }
      },
      {
        id: 'users',
        group: CmsNavigationGroup.top,
        priority: 80,
        data: {
          label: 'Users',
          to: '/users'
        }
      },
      {
        id: 'docs',
        group: CmsNavigationGroup.top,
        priority: 60,
        data: {
          label: 'Docs',
          href: 'https://example.com/docs'
        }
      },
      {
        id: 'logout',
        group: CmsNavigationGroup.bottom,
        priority: 50,
        data: { label: 'Logout' },
        execute: () => {}
      },
      {
        id: 'settings',
        group: CmsNavigationGroup.bottom,
        priority: 10,
        data: {
          label: 'Settings',
          component: SettingsView
        }
      }
    ])

    const sections = useCmsSections()

    expect(sections.sectionsRoutes.value).toEqual([
      {
        path: '/dashboard',
        name: 'dashboard',
        component: DashboardView,
        meta: { requiresAuth: true }
      },
      {
        path: '/users',
        name: 'users'
      },
      {
        path: '/settings',
        name: 'settings',
        component: SettingsView
      }
    ])
  })

  it('translates item label via Translate while keeping route name as a technical key', () => {
    Translate.addSyncByLocation({
      [TRANSLATE_GLOBAL_PREFIX]: {
        'cms-nav-dashboard-label': 'Панель управления',
        'cms-nav-dashboard-route': 'Главная панель'
      }
    })

    Registry.add({
      id: 'dashboard',
      group: CmsNavigationGroup.top,
      data: {
        label: 'cms-nav-dashboard-label',
        name: 'cms-nav-dashboard-route'
      }
    })

    const sections = useCmsSections()

    expect(sections.sectionsListTop.value[0]?.label).toBe('Панель управления')
    expect(sections.sectionsRoutes.value[0]?.name).toBe('cms-nav-dashboard-route')
  })

  it('strips router-only fields from navigation items and avoids double slashes in generated route paths', () => {
    const DummyView = { name: 'DummyView' }

    Registry.add({
      id: '/reports',
      group: CmsNavigationGroup.top,
      data: {
        label: 'Reports',
        component: DummyView,
        meta: { requiresAuth: true },
        redirect: '/reports/main',
        children: []
      }
    })

    const sections = useCmsSections()
    const item = sections.sectionsListTop.value[0]

    expect(item?.component).toBeUndefined()
    expect(item?.meta).toBeUndefined()
    expect(item?.redirect).toBeUndefined()
    expect(item?.children).toBeUndefined()
    expect(sections.sectionsRoutes.value[0]?.path).toBe('/reports')
  })
})
