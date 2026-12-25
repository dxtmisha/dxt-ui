// @vitest-environment node
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { NavigationPanelDesign } from '../NavigationPanelDesign'
import { defaultsNavigationPanel, type NavigationPanelProps } from '../props'
import { components } from './mocks'

const render = async (values: NavigationPanelProps) => {
  const storage: Record<string, unknown> = {}
  ServerStorage.reset()
  ServerStorage.init(() => storage)

  const Panel = defineComponent({
    setup() {
      const design = new NavigationPanelDesign(
        'd1.navigationPanel',
        {
          ...defaultsNavigationPanel,
          listTop: [{ value: 'users', label: 'User list' }],
          ...values
        } as NavigationPanelProps,
        {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-navigationPanel': true } })),
          components
        }
      )

      return design.render()
    }
  })

  return renderToString(createSSRApp({
    render: () => h(Panel, null, { settings: () => h('p', 'Settings menu') })
  }))
}

describe('NavigationPanel (SSR)', () => {
  it('renders both views without DOM globals', async () => {
    expect(typeof window).toBe('undefined')

    const full = await render({})
    const compact = await render({ compact: true, menu: 'settings' })

    expect(full).toContain('<nav')
    expect(full).toContain('User list')
    expect(full).not.toContain('Settings menu')
    expect(compact).toContain('>UL<')
    expect(compact).toContain('Settings menu')
  })

  it('renders the same markup for equal requests', async () => {
    expect(await render({ menu: 'settings' })).toBe(await render({ menu: 'settings' }))
  })
})
