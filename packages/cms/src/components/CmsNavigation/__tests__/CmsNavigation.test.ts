// @vitest-environment jsdom
import { createApp, defineComponent, h, nextTick, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'
import { Registry } from '@dxtmisha/functional-basic'

import { CmsIcon } from '../../../classes/CmsIcon'
import { useCmsNavigation } from '../../../composables/useCmsNavigation'
import { useCmsSections } from '../../../composables/useCmsSections'

import {
  type CmsNavigationClickValue,
  CmsNavigationGroup,
  type CmsNavigationItemRecord
} from '../../../types/cmsNavigationTypes'
import CmsNavigation from '../CmsNavigation.vue'
import type { CmsNavigationExpose, CmsNavigationProps } from '../types'

const cleanups: Array<() => void> = []

function registerNavigationPanelStub(): void {
  ComponentStorage.addList([
    {
      name: 'navigation-panel',
      component: defineComponent({
        props: ['listTop', 'listBottom', 'selected', 'compact', 'adaptive', 'menu', 'disabled', 'tag'],
        emits: ['click', 'update:compact', 'update:menu'],
        setup(panelProps, { emit, slots }) {
          const renderItems = (items: CmsNavigationItemRecord[] | undefined, section: string) => {
            return (items ?? []).map(item => h('button', {
              'type': 'button',
              'data-section': section,
              'data-value': String(item.value),
              'data-icon': item.icon ?? '',
              'data-icon-trailing': item.iconTrailing ?? '',
              'disabled': Boolean(panelProps.disabled || item.disabled),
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
            'data-adaptive': String(panelProps.adaptive ?? ''),
            'data-menu': String(panelProps.menu ?? '')
          }, [
            h('div', { class: 'test-header' }, slots.header?.({ compact: Boolean(panelProps.compact), menu: panelProps.menu })),
            h('div', { class: 'test-top' }, renderItems(panelProps.listTop, 'top')),
            h('div', { class: 'test-bottom' }, renderItems(panelProps.listBottom, 'bottom')),
            h('div', { class: 'test-footer' }, slots.footer?.({ compact: Boolean(panelProps.compact), menu: panelProps.menu })),
            panelProps.menu && slots[panelProps.menu]
              ? h('div', { class: 'test-extra-menu' }, slots[panelProps.menu]?.({ compact: Boolean(panelProps.compact), menu: panelProps.menu }))
              : null,
            h('button', {
              type: 'button',
              class: 'test-emit-compact',
              onClick: () => emit('update:compact', !panelProps.compact)
            }, 'toggle-compact'),
            h('button', {
              type: 'button',
              class: 'test-emit-menu',
              onClick: () => emit('update:menu', 'settings')
            }, 'open-settings')
          ])
        }
      })
    }
  ])
}

function mountNavigation(options?: {
  props?: CmsNavigationProps
  onClick?: (event: MouseEvent, value: CmsNavigationClickValue) => void
  onClickLite?: (value: CmsNavigationClickValue) => void
  onUpdateCompact?: (value: boolean) => void
  onUpdateMenu?: (value: string | undefined) => void
  slots?: Record<string, () => unknown>
}) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const navigationRef = ref<CmsNavigationExpose>()

  const app = createApp({
    render: () => h(CmsNavigation, {
      'ref': navigationRef,
      ...options?.props,
      'onClick': options?.onClick,
      'onClickLite': options?.onClickLite,
      'onUpdate:compact': options?.onUpdateCompact,
      'onUpdate:menu': options?.onUpdateMenu
    }, options?.slots)
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return { host, navigationRef }
}

describe('CmsNavigation', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    Registry.reset()
    CmsIcon.reset()
    useCmsNavigation().destroyExecute?.()
    useCmsSections().destroyExecute?.()
    registerNavigationPanelStub()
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

    const { host } = mountNavigation({
      props: {
        selected: 'dashboard',
        compact: true,
        adaptive: 'compactMd'
      }
    })

    const topButtons = Array.from(host.querySelectorAll<HTMLButtonElement>('[data-section="top"]'))
    const bottomButtons = Array.from(host.querySelectorAll<HTMLButtonElement>('[data-section="bottom"]'))

    expect(topButtons.map(button => button.textContent)).toEqual(['Dashboard', 'Users'])
    expect(topButtons.map(button => button.getAttribute('data-value'))).toEqual(['dashboard', 'users'])
    expect(bottomButtons.map(button => button.textContent)).toEqual(['Settings'])

    const panel = host.querySelector('.test-navigation-panel')
    expect(panel?.getAttribute('data-selected')).toBe('dashboard')
    expect(panel?.getAttribute('data-compact')).toBe('true')
    expect(panel?.getAttribute('data-adaptive')).toBe('compactMd')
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

  it('executes matching Registry entry on click and emits click and clickLite events', async () => {
    const executeSpy = vi.fn()
    const onClick = vi.fn()
    const onClickLite = vi.fn()

    Registry.add({
      id: 'nav-reports',
      group: CmsNavigationGroup.top,
      data: {
        label: 'Reports',
        value: 'reports-route'
      },
      execute: executeSpy
    })

    const { host } = mountNavigation({ onClick, onClickLite })
    const button = host.querySelector<HTMLButtonElement>('button[data-value="reports-route"]')!

    button.click()
    await nextTick()

    expect(executeSpy).toHaveBeenCalledTimes(1)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onClickLite).toHaveBeenCalledWith(expect.objectContaining({
      value: 'reports-route'
    }))
  })

  it('does not execute Registry entry when disabled is true', async () => {
    const executeSpy = vi.fn()
    const onClick = vi.fn()

    Registry.add({
      id: 'nav-locked',
      group: CmsNavigationGroup.top,
      data: { label: 'Locked' },
      execute: executeSpy
    })

    const { host } = mountNavigation({
      props: { disabled: true },
      onClick
    })

    const button = host.querySelector<HTMLButtonElement>('button[data-value="nav-locked"]')!
    expect(button.disabled).toBe(true)

    button.click()
    await nextTick()

    expect(executeSpy).not.toHaveBeenCalled()
    expect(onClick).not.toHaveBeenCalled()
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

  it('reflects external ref mutations from useCmsNavigation and forwards slots and exposed methods', async () => {
    const onUpdateCompact = vi.fn()
    const onUpdateMenu = vi.fn()

    const { host, navigationRef } = mountNavigation({
      props: { menu: 'extra' },
      onUpdateCompact,
      onUpdateMenu,
      slots: {
        header: () => h('span', 'Header Brand'),
        footer: () => h('span', 'Footer Version'),
        extra: () => h('span', 'Extra Menu Content')
      }
    })

    const panel = host.querySelector('.test-navigation-panel')!
    const navigation = useCmsNavigation()

    expect(host.querySelector('.test-header')?.textContent).toBe('Header Brand')
    expect(host.querySelector('.test-footer')?.textContent).toBe('Footer Version')
    expect(host.querySelector('.test-extra-menu')?.textContent).toBe('Extra Menu Content')

    // Mutate compact externally via ref
    navigation.navigationCompact.value = true
    await nextTick()
    expect(panel.getAttribute('data-compact')).toBe('true')

    // Toggle via panel event
    host.querySelector<HTMLButtonElement>('.test-emit-compact')!.click()
    host.querySelector<HTMLButtonElement>('.test-emit-menu')!.click()
    await nextTick()

    expect(navigation.navigationCompact.value).toBe(false)
    expect(navigation.navigationMenu.value).toBe('settings')
    expect(onUpdateCompact).toHaveBeenCalledWith(false)
    expect(onUpdateMenu).toHaveBeenCalledWith('settings')

    // Control via exposed methods
    navigationRef.value?.openMenu('profile')
    await nextTick()
    expect(navigation.navigationMenu.value).toBe('profile')

    navigationRef.value?.closeMenu()
    await nextTick()
    expect(navigation.navigationMenu.value).toBeUndefined()

    navigationRef.value?.toggle()
    await nextTick()
    expect(navigation.navigationCompact.value).toBe(true)

    navigationRef.value?.setCompact(false)
    await nextTick()
    expect(navigation.navigationCompact.value).toBe(false)
  })
})
