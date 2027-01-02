// @vitest-environment jsdom
import { createApp, defineComponent, h, nextTick } from 'vue'
import { createMemoryHistory, createRouter, type Router } from 'vue-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'
import { Registry } from '@dxtmisha/functional-basic'

import { CmsIcon } from '../../../classes/CmsIcon'
import { useCmsNavigation } from '../../../composables/useCmsNavigation'
import { useCmsSections } from '../../../composables/useCmsSections'

import {
  CmsNavigationGroup,
  type CmsNavigationItemRecord
} from '../../../types/cmsNavigationTypes'
import CmsNavigation from '../CmsNavigation.vue'

const cleanups: Array<() => void> = []

function registerNavigationStubs(): void {
  ComponentStorage.addList([
    {
      name: 'sidebar-navigation',
      component: defineComponent({
        props: ['open'],
        emits: ['update:open'],
        setup(sidebarProps, { emit, slots }) {
          return () => h('div', {
            'class': 'test-sidebar',
            'data-open': String(Boolean(sidebarProps.open))
          }, [
            slots.default?.(),
            h('button', {
              type: 'button',
              class: 'test-emit-open',
              onClick: () => emit('update:open', !sidebarProps.open)
            }, 'toggle-open')
          ])
        }
      })
    },
    {
      name: 'navigation-panel',
      component: defineComponent({
        props: ['listTop', 'listBottom', 'selected', 'compact', 'adaptive', 'tag'],
        emits: ['click', 'clickTo', 'update:compact'],
        setup(panelProps, { emit, slots }) {
          const renderItems = (items: CmsNavigationItemRecord[] | undefined, section: string) => {
            return (items ?? []).map(item => h('button', {
              'type': 'button',
              'data-section': section,
              'data-value': String(item.value),
              'data-icon': item.icon ?? '',
              'data-icon-trailing': item.iconTrailing ?? '',
              'onClick': (event: MouseEvent) => {
                const payload = {
                  type: 'click',
                  value: item.value,
                  detail: item.detail
                }
                item.onClick?.(event, payload)
                emit('click', event, payload)
              }
            }, item.label))
          }

          return () => h(panelProps.tag || 'nav', {
            'class': 'test-navigation-panel',
            'data-selected': String(panelProps.selected ?? ''),
            'data-compact': String(Boolean(panelProps.compact)),
            'data-adaptive': String(panelProps.adaptive ?? '')
          }, [
            h('div', { class: 'test-header' }, slots.header?.({ compact: Boolean(panelProps.compact) })),
            h('div', { class: 'test-top' }, renderItems(panelProps.listTop, 'top')),
            h('div', { class: 'test-bottom' }, renderItems(panelProps.listBottom, 'bottom')),
            h('div', { class: 'test-footer' }, slots.footer?.({ compact: Boolean(panelProps.compact) })),
            h('button', {
              type: 'button',
              class: 'test-emit-compact',
              onClick: () => emit('update:compact', !panelProps.compact)
            }, 'toggle-compact'),
            h('button', {
              type: 'button',
              class: 'test-emit-click-to',
              onClick: () => emit('clickTo', { type: 'click', value: 'users', detail: undefined })
            }, 'route-item')
          ])
        }
      })
    }
  ])
}

function mountNavigation(router?: Router) {
  const host = document.createElement('div')
  document.body.appendChild(host)

  const app = createApp({
    render: () => h(CmsNavigation)
  })

  if (router) {
    app.use(router)
  }

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return { host }
}

describe('CmsNavigation', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    Registry.reset()
    CmsIcon.reset()
    useCmsNavigation().destroyExecute?.()
    useCmsSections().destroyExecute?.()
    registerNavigationStubs()
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    useCmsNavigation().destroyExecute?.()
    useCmsSections().destroyExecute?.()
    Registry.reset()
    CmsIcon.reset()
    vi.restoreAllMocks()
  })

  it('builds top and bottom lists from Registry groups ordered by descending priority', () => {
    const navigation = useCmsNavigation()
    navigation.navigationSelected.value = 'dashboard'
    navigation.navigationCompact.value = true
    navigation.navigationOpen.value = true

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
        data: { label: 'Dashboard', icon: 'dashboard' }
      },
      {
        id: 'settings',
        group: CmsNavigationGroup.bottom,
        priority: 50,
        data: { label: 'Settings', icon: 'settings' }
      },
      {
        id: 'other-group-item',
        group: 'unrelated-group',
        priority: 200,
        data: { label: 'Ignored' }
      }
    ])

    const { host } = mountNavigation()

    const topButtons = Array.from(host.querySelectorAll<HTMLButtonElement>('[data-section="top"]'))
    const bottomButtons = Array.from(host.querySelectorAll<HTMLButtonElement>('[data-section="bottom"]'))

    expect(topButtons.map(button => button.textContent)).toEqual(['Dashboard', 'Users'])
    expect(topButtons.map(button => button.getAttribute('data-value'))).toEqual(['dashboard', 'users'])
    expect(bottomButtons.map(button => button.textContent)).toEqual(['Settings'])

    const sidebar = host.querySelector('.test-sidebar')
    const panel = host.querySelector('.test-navigation-panel')
    expect(sidebar?.getAttribute('data-open')).toBe('true')
    expect(panel?.getAttribute('data-selected')).toBe('dashboard')
    expect(panel?.getAttribute('data-compact')).toBe('true')
  })

  it('reactively updates items when Registry entries are added or removed', async () => {
    const { host } = mountNavigation()
    expect(host.querySelectorAll('[data-section="top"]')).toHaveLength(0)

    Registry.add({
      id: 'articles',
      group: CmsNavigationGroup.top,
      data: { label: 'Articles' }
    })
    await nextTick()

    expect(host.querySelectorAll('[data-section="top"]')).toHaveLength(1)
    expect(host.querySelector('[data-section="top"]')?.textContent).toBe('Articles')

    Registry.remove('articles')
    await nextTick()

    expect(host.querySelectorAll('[data-section="top"]')).toHaveLength(0)
  })

  it('filters out inactive Registry entries', () => {
    Registry.addList([
      {
        id: 'active-item',
        group: CmsNavigationGroup.top,
        isActive: () => true,
        data: { label: 'Active' }
      },
      {
        id: 'hidden-item',
        group: CmsNavigationGroup.top,
        isActive: () => false,
        data: { label: 'Hidden' }
      }
    ])

    const { host } = mountNavigation()
    expect(Array.from(host.querySelectorAll('[data-section="top"]')).map(item => item.textContent)).toEqual(['Active'])
  })

  it('executes matching Registry entry on click and closes mobile drawer', async () => {
    const executeSpy = vi.fn()

    Registry.add({
      id: 'nav-reports',
      group: CmsNavigationGroup.top,
      data: {
        label: 'Reports',
        value: 'reports-route'
      },
      execute: executeSpy
    })

    useCmsNavigation().navigationOpen.value = true

    const { host } = mountNavigation()
    const button = host.querySelector<HTMLButtonElement>('button[data-value="reports-route"]')!

    expect(useCmsNavigation().navigationOpen.value).toBe(true)

    button.click()
    await nextTick()

    expect(executeSpy).toHaveBeenCalledTimes(1)
    expect(useCmsNavigation().navigationOpen.value).toBe(false)
  })

  it('closes mobile drawer when a route item reports clickTo instead of click', async () => {
    const { host } = mountNavigation()
    const navigation = useCmsNavigation()

    navigation.navigationOpen.value = true
    await nextTick()

    host.querySelector<HTMLButtonElement>('.test-emit-click-to')!.click()
    await nextTick()

    expect(navigation.navigationOpen.value).toBe(false)
  })

  it.each([
    ['the section page', '/users'],
    ['a nested page of the section', '/users/5']
  ])('highlights the section after a direct visit of %s', async (_title, path) => {
    const page = defineComponent({ render: () => null })
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/users',
          name: 'users',
          component: page,
          children: [{ path: ':id', name: 'user-card', component: page }]
        }
      ]
    })

    Registry.add({
      id: 'users',
      group: CmsNavigationGroup.top,
      data: { label: 'Users' }
    })

    await router.push(path)
    const { host } = mountNavigation(router)
    await nextTick()

    expect(host.querySelector('.test-navigation-panel')?.getAttribute('data-selected')).toBe('users')
  })

  it('resolves logical icons via CmsIcon and falls back to entry id when label is omitted', () => {
    CmsIcon.set('custom-nav-icon', 'rocket_launch')
    Registry.addList([
      {
        id: 'custom-top',
        group: CmsNavigationGroup.top,
        data: { icon: 'custom-nav-icon' }
      },
      {
        id: 'custom-bottom',
        group: CmsNavigationGroup.bottom,
        data: { label: 'Logout', iconTrailing: 'logout' }
      }
    ])

    const { host } = mountNavigation()

    const topButton = host.querySelector<HTMLButtonElement>('[data-section="top"]')!
    const bottomButton = host.querySelector<HTMLButtonElement>('[data-section="bottom"]')!

    expect(topButton.textContent).toBe('custom-top')
    expect(topButton.getAttribute('data-icon')).toBe('rocket_launch')
    expect(bottomButton.textContent).toBe('Logout')
    expect(bottomButton.getAttribute('data-icon-trailing')).toBe('logout')
  })

  it('reflects external ref mutations for compact and mobile open and syncs panel updates', async () => {
    const { host } = mountNavigation()

    const sidebar = host.querySelector('.test-sidebar')!
    const panel = host.querySelector('.test-navigation-panel')!
    const navigation = useCmsNavigation()

    navigation.navigationCompact.value = true
    navigation.navigationOpen.value = true
    await nextTick()
    expect(panel.getAttribute('data-compact')).toBe('true')
    expect(sidebar.getAttribute('data-open')).toBe('true')

    host.querySelector<HTMLButtonElement>('.test-emit-compact')!.click()
    host.querySelector<HTMLButtonElement>('.test-emit-open')!.click()
    await nextTick()

    expect(navigation.navigationCompact.value).toBe(false)
    expect(navigation.navigationOpen.value).toBe(false)
  })
})
