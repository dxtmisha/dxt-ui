// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, effectScope, h, reactive, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { DesignName, ServerStorage } from '@dxtmisha/functional'

import { Drawer } from '../Drawer'
import type { DrawerPosition } from '../basicTypes'
import type { DrawerProps } from '../props'
import { TestDrawer } from './testComponents'

beforeEach(() => {
  ServerStorage.reset()
  const storage: Record<string, unknown> = {}
  ServerStorage.init(() => storage)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('Drawer (SSR)', () => {
  it('runs Drawer orchestrator in Node without browser globals', () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const scope = effectScope()
    const props = reactive<DrawerProps>({
      position: 'left',
      divider: true,
      barsLabel: 'SSR Drawer'
    })
    const element = ref<HTMLElement>()
    const naming = new DesignName('d1.drawer')

    const drawer = scope.run(() => new Drawer(props, element, naming))!
    const windowBinds = drawer.i('window').binds.value

    expect(windowBinds.alignment).toBe('leftFull')
    expect(windowBinds.origin).toBe('leftToRight')
    expect(windowBinds.dense).toBe(true)
    expect(windowBinds.divider).toBe(false)
    expect(windowBinds.ariaLabelledby).toBe(drawer.labelId)

    props.position = 'constructor' as DrawerPosition
    expect(drawer.i('window').binds.value.alignment).toBe('rightFull')
    expect(drawer.i('window').binds.value.origin).toBe('rightToLeft')

    scope.stop()
  })

  it('renders full Drawer hierarchy, position variants, divider toggle, and ARIA linkage in Node SSR', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const fullHtml = await renderToString(createSSRApp({
      render: () => h(
        TestDrawer,
        {
          class: 'ssr-extra-class',
          open: true,
          position: 'left',
          divider: true,
          barsLabel: 'SSR Drawer Title',
          barsDescription: 'SSR Drawer Description',
          actionsList: [{ label: 'Confirm' }, { label: 0 }]
        },
        {
          control: () => h('button', 'Trigger'),
          title: () => h('span', 'Title Extra'),
          header: () => h('div', 'Header Slot'),
          default: () => h('p', 'Body Slot'),
          footer: () => h('div', 'Footer Slot')
        }
      )
    }))

    expect(fullHtml).toContain('data-window-mock="true"')
    expect(fullHtml).toContain('data-open="true"')
    expect(fullHtml).toContain('data-dense="true"')
    expect(fullHtml).toContain('data-divider="false"')
    expect(fullHtml).toContain('data-alignment="leftFull"')
    expect(fullHtml).toContain('data-origin="leftToRight"')
    expect(fullHtml).toContain('d1-drawer--position--left')
    expect(fullHtml).toContain('d1-drawer--divider')
    expect(fullHtml).toContain('ssr-extra-class')
    expect(fullHtml).toContain('SSR Drawer Title')
    expect(fullHtml).toContain('SSR Drawer Description')
    expect(fullHtml).toContain('data-align="right"')
    expect(fullHtml).toContain('Confirm')
    expect(fullHtml).toContain('>0</button>')
    expect(fullHtml).toContain('d1-drawer__title')
    expect(fullHtml).toContain('d1-drawer__header')
    expect(fullHtml).toContain('d1-drawer__body')
    expect(fullHtml).toContain('d1-drawer__footer')

    const topNoDividerHtml = await renderToString(createSSRApp({
      render: () => h(
        TestDrawer,
        {
          position: 'top',
          divider: false
        },
        {
          default: () => h('p', 'Top Drawer')
        }
      )
    }))

    expect(topNoDividerHtml).toContain('d1-drawer--position--top')
    expect(topNoDividerHtml).toContain('data-alignment="topFull"')
    expect(topNoDividerHtml).toContain('data-origin="topToBottom"')
    expect(topNoDividerHtml).not.toContain('d1-drawer--divider')
  })

  it('produces deterministic markup for identical isolated SSR requests', async () => {
    const renderRequest = async (): Promise<string> => {
      ServerStorage.reset()
      const storage: Record<string, unknown> = {}
      ServerStorage.init(() => storage)

      return renderToString(createSSRApp({
        render: () => h(
          TestDrawer,
          {
            open: true,
            position: 'bottom',
            barsLabel: 'Deterministic Drawer'
          },
          {
            default: () => h('p', 'Stable Content')
          }
        )
      }))
    }

    const firstHtml = await renderRequest()
    const secondHtml = await renderRequest()

    expect(firstHtml).toBe(secondHtml)
    expect(firstHtml).toMatch(/aria-labelledby="[^"]+"/)
    expect(firstHtml).toContain('data-alignment="bottomFull"')
    expect(firstHtml).toContain('data-origin="bottomToTop"')
  })

  it('escapes XSS payloads and renders multilingual text safely in SSR', async () => {
    const html = await renderToString(createSSRApp({
      render: () => h(TestDrawer, {
        modelOpen: true,
        barsLabel: '<script>alert("xss")</script>',
        barsDescription: 'Настройки панели — Học tiếng Việt'
      })
    }))

    expect(html).toContain('data-open="true"')
    expect(html).not.toContain('<script>alert("xss")</script>')
    expect(html).toContain('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;')
    expect(html).toContain('Настройки панели — Học tiếng Việt')
  })

  it('isolates state cleanly across separate SSR requests', async () => {
    const firstStorage: Record<string, unknown> = { id: 'request-1' }
    ServerStorage.init(() => firstStorage)
    const firstHtml = await renderToString(createSSRApp({
      render: () => h(TestDrawer, {
        position: 'left',
        barsLabel: 'Request 1 Drawer'
      })
    }))

    ServerStorage.reset()
    const secondStorage: Record<string, unknown> = { id: 'request-2' }
    ServerStorage.init(() => secondStorage)
    const secondHtml = await renderToString(createSSRApp({
      render: () => h(TestDrawer, {
        position: 'right',
        barsLabel: 'Request 2 Drawer'
      })
    }))

    expect(firstHtml).toContain('Request 1 Drawer')
    expect(firstHtml).not.toContain('Request 2 Drawer')
    expect(secondHtml).toContain('Request 2 Drawer')
    expect(secondHtml).not.toContain('Request 1 Drawer')
  })
})
